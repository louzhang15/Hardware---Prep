/* Account sync for the question bank and theory lab.
   Signs people in with Firebase Authentication (email and password) and keeps one
   Firestore document per person at progress/{uid}. Security rules let each person
   read and write only their own document. Plain fetch calls, no SDK.
   The site works without it: with an empty config.js this file does nothing. */
(() => {
  'use strict';
  const C = window.HT_CLOUD || {};
  if (!C.apiKey || !C.projectId) return;

  const AUTH = 'https://identitytoolkit.googleapis.com/v1/accounts:';
  const TOKEN = 'https://securetoken.googleapis.com/v1/token';
  const DOC = 'https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(C.projectId) +
    '/databases/(default)/documents/progress/';
  const K_AUTH = 'ht-cloud-auth', K_META = 'ht-cloud-meta';
  const isKey = k => /^(hqb-(status|notes|days|role|field)$|htl-)/.test(k);
  const LS = localStorage, P = Storage.prototype, setItem = P.setItem, removeItem = P.removeItem;

  const read = (k, d) => { try { return JSON.parse(LS.getItem(k)) || d; } catch (e) { return d; } };
  const write = (k, v) => setItem.call(LS, k, JSON.stringify(v));
  let auth = read(K_AUTH, null);
  let meta = read(K_META, { uid: null, at: null, dirty: false });
  let state = 'idle', lastError = '', timer = 0, applying = false, busy = false;

  /* ---------- local data ---------- */
  const collect = () => {
    const o = {};
    for (let i = 0; i < LS.length; i++) { const k = LS.key(i); if (isKey(k)) o[k] = LS.getItem(k); }
    return o;
  };
  const apply = data => {
    let changed = false;
    applying = true;
    try {
      const have = collect();
      for (const k in have) if (!(k in data)) { removeItem.call(LS, k); changed = true; }
      for (const k in data) if (isKey(k) && have[k] !== data[k]) { setItem.call(LS, k, data[k]); changed = true; }
    } finally { applying = false; }
    return changed;
  };
  const parse = s => { try { return JSON.parse(s); } catch (e) { return undefined; } };
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  // Joins two copies of one value. `mine` wins where both sides hold different text.
  const mergeVal = (mine, theirs) => {
    if (mine == null || mine === '') return theirs;
    if (theirs == null || theirs === '') return mine;
    const a = parse(mine), b = parse(theirs);
    if (Array.isArray(a) && Array.isArray(b)) return JSON.stringify([...new Set([...b, ...a])]);
    if (isObj(a) && isObj(b)) {
      const o = { ...b };
      for (const k in a) o[k] = typeof a[k] === 'number' && typeof b[k] === 'number' ? Math.max(a[k], b[k]) : a[k];
      return JSON.stringify(o);
    }
    return mine;
  };
  const merge = (mine, theirs) => {
    const o = {};
    for (const k of new Set([...Object.keys(mine), ...Object.keys(theirs)])) o[k] = mergeVal(mine[k], theirs[k]);
    return o;
  };

  /* ---------- Firebase calls ---------- */
  const MESSAGES = {
    EMAIL_EXISTS: 'That email already has an account. Choose Sign in.',
    EMAIL_NOT_FOUND: 'Email or password is wrong.',
    INVALID_PASSWORD: 'Email or password is wrong.',
    INVALID_LOGIN_CREDENTIALS: 'Email or password is wrong.',
    INVALID_EMAIL: 'Enter a valid email address.',
    MISSING_PASSWORD: 'Enter your password.',
    WEAK_PASSWORD: 'Use a password of at least 6 characters.',
    USER_DISABLED: 'This account is disabled.',
    TOO_MANY_ATTEMPTS_TRY_LATER: 'Too many attempts. Try again in a few minutes.',
    OPERATION_NOT_ALLOWED: 'Email sign-in is not switched on for this site yet.',
    PASSWORD_LOGIN_DISABLED: 'Email sign-in is not switched on for this site yet.'
  };
  const explain = e => {
    const raw = String((e && e.message) || e || '');
    const code = raw.split(/[ :]/)[0];
    if (MESSAGES[code]) return MESSAGES[code];
    if (/API key not valid/i.test(raw)) return 'The site sync settings are wrong (API key).';
    if (/PERMISSION_DENIED|insufficient permissions/i.test(raw)) return 'The account database rules are not set up yet.';
    if (/database .* does not exist|NOT_FOUND/i.test(raw)) return 'The account database is not set up yet.';
    if (/Failed to fetch|NetworkError|Load failed/i.test(raw)) return 'No connection. Your work is kept in this browser.';
    return raw || 'Something went wrong. Try again.';
  };
  const call = async (url, opt) => {
    const r = await fetch(url, opt);
    let j = null;
    try { j = await r.json(); } catch (e) { /* empty body */ }
    if (!r.ok) { const err = new Error((j && j.error && (j.error.message || j.error.status)) || 'HTTP ' + r.status); err.status = r.status; throw err; }
    return j;
  };
  const post = (url, body) => call(url + '?key=' + encodeURIComponent(C.apiKey), {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
  });
  const saveAuth = a => { auth = a; if (a) write(K_AUTH, a); else removeItem.call(LS, K_AUTH); };
  const saveMeta = () => write(K_META, meta);
  const session = j => saveAuth({
    uid: j.localId || j.user_id, email: j.email || (auth && auth.email) || '',
    refresh: j.refreshToken || j.refresh_token, token: j.idToken || j.id_token,
    exp: Date.now() + (Number(j.expiresIn || j.expires_in) || 3600) * 1000
  });
  const token = async () => {
    if (!auth) throw new Error('Signed out');
    if (auth.token && Date.now() < auth.exp - 60000) return auth.token;
    try {
      const j = await call(TOKEN + '?key=' + encodeURIComponent(C.apiKey), {
        method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(auth.refresh)
      });
      session(j);
      return auth.token;
    } catch (e) {
      if (e.status === 400 || e.status === 401 || e.status === 403) { saveAuth(null); render(); }
      throw e;
    }
  };
  const getRemote = async () => {
    try {
      const j = await call(DOC + auth.uid, { headers: { Authorization: 'Bearer ' + await token() } });
      const f = (j && j.fields) || {};
      return { data: parse((f.data && f.data.stringValue) || '{}') || {}, at: Number((f.at && f.at.integerValue) || 0) };
    } catch (e) { if (e.status === 404) return null; throw e; }
  };
  const putRemote = async (data, keepalive) => {
    const at = Date.now();
    await call(DOC + auth.uid, {
      method: 'PATCH', keepalive: !!keepalive,
      headers: { Authorization: 'Bearer ' + await token(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields: { data: { stringValue: JSON.stringify(data) }, at: { integerValue: String(at) } } })
    });
    meta = { uid: auth.uid, at, dirty: false }; saveMeta();
  };

  /* ---------- sync ---------- */
  const editing = () => { const a = document.activeElement; return !!a && /^(TEXTAREA|INPUT)$/.test(a.tagName) && !a.closest('#htc-dlg'); };
  const setState = (s, err) => { state = s; lastError = err || ''; render(); };
  const sync = async () => {
    if (!auth || busy) return;
    busy = true; setState('busy');
    try {
      const remote = await getRemote();
      const local = collect();
      let next = null;                       // data to write to this browser
      if (meta.uid !== auth.uid) {
        // First sync of this browser with this account.
        next = meta.uid == null ? merge(local, remote ? remote.data : {}) : (remote ? remote.data : {});
        if (meta.uid == null || !remote) await putRemote(next); else { meta = { uid: auth.uid, at: remote.at, dirty: false }; saveMeta(); }
      } else if (remote && remote.at !== meta.at) {
        // Another device saved since this browser last synced.
        if (meta.dirty) { next = merge(local, remote.data); await putRemote(next); }
        else if (editing()) { busy = false; setState('ok'); return; }
        else { next = remote.data; meta.at = remote.at; saveMeta(); }
      } else if (meta.dirty || !remote) {
        await putRemote(local);
      }
      const changed = next ? apply(next) : false;
      setState('ok');
      if (changed) { busy = false; location.reload(); return; }
    } catch (e) {
      setState(auth ? 'error' : 'idle', explain(e));
    }
    busy = false;
  };
  const push = async keepalive => {
    clearTimeout(timer);
    if (!auth || !meta.dirty || meta.uid !== auth.uid) return;
    if (busy) { timer = setTimeout(push, 1500); return; }
    busy = true; if (!keepalive) setState('busy');
    try { await putRemote(collect(), keepalive); setState('ok'); }
    catch (e) { setState(auth ? 'error' : 'idle', explain(e)); }
    busy = false;
  };
  const touch = () => {
    if (applying) return;
    if (!meta.dirty) { meta.dirty = true; saveMeta(); }
    if (!auth) return;
    clearTimeout(timer); timer = setTimeout(push, 1500);
  };
  P.setItem = function (k, v) {
    const watched = this === LS && isKey(String(k)), before = watched ? this.getItem(k) : null;
    setItem.call(this, k, v);
    if (watched && before !== String(v)) touch();
  };
  P.removeItem = function (k) {
    const watched = this === LS && isKey(String(k)) && this.getItem(k) !== null;
    removeItem.call(this, k);
    if (watched) touch();
  };
  addEventListener('pagehide', () => { if (auth && meta.dirty && meta.uid === auth.uid) push(true); });
  let lastSync = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { if (auth && meta.dirty && meta.uid === auth.uid) push(true); }
    else if (auth && Date.now() - lastSync > 60000) { lastSync = Date.now(); sync(); }
  });
  addEventListener('storage', e => { if (e.key === K_AUTH) { auth = read(K_AUTH, null); render(); } if (e.key === K_META) meta = read(K_META, meta); });

  /* ---------- sign in, sign out ---------- */
  const enter = async (mode, email, password) => {
    const j = await post(AUTH + (mode === 'create' ? 'signUp' : 'signInWithPassword'), { email, password, returnSecureToken: true });
    session({ ...j, email: j.email || email });
    render();
    lastSync = Date.now();
    await sync();
  };
  const leave = async () => {
    try { await push(); } catch (e) { /* keep going */ }
    saveAuth(null); setState('idle');
  };

  /* ---------- interface ---------- */
  const el = (tag, props, kids) => {
    const n = document.createElement(tag);
    for (const k in props || {}) { if (k === 'text') n.textContent = props[k]; else if (k in n && k !== 'list' && k !== 'form') n[k] = props[k]; else n.setAttribute(k, props[k]); }
    for (const c of kids || []) n.append(c);
    return n;
  };
  const CSS = `
.htc-b{height:44px;padding:0 14px;border-radius:6px;border:1.5px solid var(--line);background:none;color:var(--ink);font:600 14px Inter,system-ui,sans-serif;cursor:pointer;display:inline-flex;align-items:center;gap:8px;max-width:220px;transition:border-color .15s,color .15s}
.htc-b:hover{border-color:var(--blue);color:var(--blue)}
.htc-b span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.htc-dot{flex:none;width:8px;height:8px;border-radius:50%;background:var(--mute)}
.htc-dot[data-s=ok]{background:var(--ok)}.htc-dot[data-s=error]{background:var(--red)}.htc-dot[data-s=busy]{background:var(--org)}
#htc-dlg{border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);padding:0;width:min(400px,calc(100vw - 32px));font:400 15px/1.5 Inter,system-ui,sans-serif;box-shadow:0 12px 32px rgba(0,0,0,.18)}
#htc-dlg::backdrop{background:rgba(0,0,0,.45)}
#htc-dlg form{display:grid;gap:14px;padding:22px}
#htc-dlg h2{margin:0;font:700 19px/1.3 Inter,system-ui,sans-serif}
#htc-dlg p{margin:0;color:var(--mute);font-size:14px}
#htc-dlg label{display:grid;gap:6px;font-weight:600;font-size:14px}
#htc-dlg input{height:44px;padding:0 12px;border-radius:6px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);font:400 16px Inter,system-ui,sans-serif;width:100%;box-sizing:border-box}
#htc-dlg input:focus-visible,#htc-dlg button:focus-visible,.htc-b:focus-visible{outline:2px solid var(--blue);outline-offset:2px}
.htc-row{display:flex;gap:10px;flex-wrap:wrap}
.htc-row button{flex:1 1 140px;height:44px;border-radius:6px;border:1.5px solid var(--line);background:none;color:var(--ink);font:600 15px Inter,system-ui,sans-serif;cursor:pointer}
.htc-row button.pri{background:var(--pri);border-color:var(--pri);color:var(--onpri)}
.htc-row button:disabled{opacity:.6;cursor:default}
.htc-link{justify-self:start;background:none;border:0;padding:0;color:var(--blue);font:500 14px Inter,system-ui,sans-serif;cursor:pointer;text-decoration:underline}
.htc-msg{min-height:21px;font-size:14px;color:var(--red)}.htc-msg[data-ok]{color:var(--ok)}
.htc-x{position:absolute;top:10px;right:10px;width:36px;height:36px;border:0;border-radius:6px;background:none;color:var(--mute);font-size:22px;line-height:1;cursor:pointer}
.htc-x:hover{background:var(--tint);color:var(--ink)}`;
  let btn, label, dot, dlg;
  const statusLine = () =>
    state === 'busy' ? 'Saving to your account.' :
    state === 'error' ? lastError :
    meta.dirty ? 'Changes are waiting to save.' : 'Everything is saved to your account.';
  function render() {
    if (!btn) return;
    if (auth) {
      label.textContent = auth.email || 'Account';
      dot.hidden = false; dot.dataset.s = state === 'idle' ? 'ok' : state;
      btn.setAttribute('aria-label', 'Account ' + (auth.email || '') + '. ' + statusLine());
      btn.title = statusLine();
    } else {
      label.textContent = 'Sign in'; dot.hidden = true;
      btn.setAttribute('aria-label', 'Sign in to save your progress to an account'); btn.title = '';
    }
    if (dlg && dlg.open && dlg.dataset.view === 'account') { const s = dlg.querySelector('.htc-msg'); if (s) { s.textContent = statusLine(); if (state === 'error') s.removeAttribute('data-ok'); else s.setAttribute('data-ok', ''); } }
  }
  const openDialog = () => {
    if (!dlg) { dlg = el('dialog', { id: 'htc-dlg' }); dlg.setAttribute('aria-labelledby', 'htc-h'); document.body.append(dlg); dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); }); }
    dlg.textContent = '';
    const close = el('button', { type: 'button', className: 'htc-x', text: '×' }); close.setAttribute('aria-label', 'Close'); close.addEventListener('click', () => dlg.close());
    const msg = el('div', { className: 'htc-msg' }); msg.setAttribute('role', 'status'); msg.setAttribute('aria-live', 'polite');
    const form = el('form', { noValidate: true });
    if (auth) {
      dlg.dataset.view = 'account';
      const syncB = el('button', { type: 'button', className: 'pri', text: 'Sync now' });
      const out = el('button', { type: 'button', text: 'Sign out' });
      syncB.addEventListener('click', async () => { lastSync = Date.now(); if (meta.dirty) await push(); await sync(); });
      out.addEventListener('click', async () => { out.disabled = true; await leave(); dlg.close(); });
      msg.textContent = statusLine(); if (state !== 'error') msg.setAttribute('data-ok', '');
      form.append(el('h2', { id: 'htc-h', text: 'Your account' }),
        el('p', { text: 'Signed in as ' + auth.email + '. Solved questions, answers and notes save to this account and load on any device.' }),
        msg, el('div', { className: 'htc-row' }, [syncB, out]));
    } else {
      dlg.dataset.view = 'signin';
      const email = el('input', { type: 'email', name: 'email', autocomplete: 'email', required: true, inputMode: 'email' });
      const pass = el('input', { type: 'password', name: 'password', autocomplete: 'current-password', required: true, minLength: 6 });
      const inB = el('button', { type: 'submit', className: 'pri', text: 'Sign in' });
      const upB = el('button', { type: 'button', text: 'Create account' });
      const forgot = el('button', { type: 'button', className: 'htc-link', text: 'Forgot password?' });
      const run = async mode => {
        msg.removeAttribute('data-ok');
        if (!email.value.trim()) { msg.textContent = MESSAGES.INVALID_EMAIL; email.focus(); return; }
        if (pass.value.length < 6) { msg.textContent = MESSAGES.WEAK_PASSWORD; pass.focus(); return; }
        inB.disabled = upB.disabled = true; msg.textContent = mode === 'create' ? 'Creating your account.' : 'Signing in.';
        try { await enter(mode, email.value.trim(), pass.value); if (dlg.open) dlg.close(); }
        catch (e) { msg.textContent = explain(e); inB.disabled = upB.disabled = false; }
      };
      form.addEventListener('submit', e => { e.preventDefault(); run('signin'); });
      upB.addEventListener('click', () => run('create'));
      forgot.addEventListener('click', async () => {
        msg.removeAttribute('data-ok');
        if (!email.value.trim()) { msg.textContent = 'Enter your email first.'; email.focus(); return; }
        try { await post(AUTH + 'sendOobCode', { requestType: 'PASSWORD_RESET', email: email.value.trim() }); } catch (e) { if (!/EMAIL_NOT_FOUND/.test(e.message)) { msg.textContent = explain(e); return; } }
        msg.setAttribute('data-ok', ''); msg.textContent = 'If that email has an account, a reset link is on its way.';
      });
      form.append(el('h2', { id: 'htc-h', text: 'Save your progress' }),
        el('p', { text: 'Sign in to keep solved questions, answers and notes in an account. They load on any device. The site also works without an account.' }),
        el('label', { text: 'Email' }, [email]), el('label', { text: 'Password' }, [pass]),
        msg, el('div', { className: 'htc-row' }, [inB, upB]), forgot);
    }
    dlg.append(close, form);
    if (!dlg.open) dlg.showModal();
  };
  const mount = () => {
    const theme = document.querySelector('[data-theme-btn]');
    if (!theme || btn) return;
    document.head.append(el('style', { text: CSS }));
    dot = el('i', { className: 'htc-dot', hidden: true }); label = el('span', { text: 'Sign in' });
    btn = el('button', { type: 'button', className: 'htc-b' }, [dot, label]);
    btn.addEventListener('click', openDialog);
    theme.before(btn);
    render();
    if (auth) { lastSync = Date.now(); sync(); }
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', mount); else mount();
})();
