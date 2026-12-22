// Figure source for the question bank. Run mkfigs.js to build bank/figures.js.
const f1 = n => Math.round(n * 10) / 10;
const L = (x1, y1, x2, y2, c = 'i') => `<path d="M${x1} ${y1}L${x2} ${y2}" class="${c}"/>`;
const P = (d, c = 'i') => `<path d="${d}" class="${c}"/>`;
const R = (x, y, w, h, c = 'i', r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ''} class="${c}"/>`;
const C = (x, y, r, c = 'i') => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const T = (x, y, s, c = '', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}"${c ? ` class="${c}"` : ''}>${s}</text>`;
const A = (x1, y1, x2, y2, c = 'a') => { const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, bx = x2 - ux * 7, by = y2 - uy * 7; return L(x1, y1, f1(bx), f1(by), c) + `<path d="M${x2} ${y2}L${f1(bx - uy * 3.2)} ${f1(by + ux * 3.2)}L${f1(bx + uy * 3.2)} ${f1(by - ux * 3.2)}Z" class="${c} hd"/>`; };
const AA = (x1, y1, x2, y2, c = 'm') => A((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, c) + A((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, c);
const HV = (x, y1, y2, s = -1) => { let o = L(x, y1, x, y2); for (let y = y1 + 2; y <= y2 - 6; y += 8) o += L(x, y, x + s * 7, y + 7, 'm'); return o; };
const HH = (x1, x2, y) => { let o = L(x1, y, x2, y); for (let x = x1 + 8; x <= x2; x += 8) o += L(x, y, x - 7, y + 7, 'm'); return o; };
const RZ = (x, y, c = 'i') => P(`M${x} ${y}h4l3 -5l6 10l6 -10l6 10l3 -5h4`, c);
const RV = (x, y, c = 'i') => P(`M${x} ${y}v4l-5 3l10 6l-10 6l10 6l-5 3v4`, c);
const G = (x, y) => P(`M${x} ${y}v6M${x - 8} ${y + 6}h16M${x - 5} ${y + 10}h10M${x - 2} ${y + 14}h4`);
const CV = (x, y) => P(`M${x} ${y}v6M${x - 8} ${y + 6}h16M${x - 8} ${y + 10}h16M${x} ${y + 10}v6`);
const PL = (pts, c = 'i') => P('M' + pts.map(p => f1(p[0]) + ' ' + f1(p[1])).join('L'), c);
const AX = (x0, y0, w, h, xl, yl) => A(x0, y0, x0 + w, y0, 'm') + (h ? A(x0, y0, x0, y0 - h, 'm') : '') + T(x0 + w, y0 + 14, xl, '', 'end') + (yl ? T(x0 + 4, y0 - h + 4, yl, '', 'start') : '');
const TRI = (x, y) => P(`M${x} ${y}l-8 14h16Z`, 'f');
const DOT = (x, y, c = 'i') => `<circle cx="${x}" cy="${y}" r="2.4" class="${c} hd"/>`;
const curve = (fn, x0, x1, n = 40) => { const a = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; a.push(fn(x)); } return a; };

const F = {};
F.cant = ['Cantilever fixed at the wall with a load F at the free end',
  HV(50, 30, 130) + R(50, 72, 200, 16, 'f') + A(250, 26, 250, 70) + T(262, 40, 'F', 'b') + AA(50, 118, 250, 118) + T(150, 134, 'L') + T(40, 148, 'fixed end', '', 'start') + T(250, 104, 'free end')];
F.ssb = ['Beam on two end supports with a load F',
  R(50, 66, 220, 14, 'f') + TRI(58, 80) + TRI(262, 80) + HH(40, 80, 94) + HH(244, 284, 94) + A(160, 22, 160, 64) + T(172, 36, 'F', 'b') + AA(58, 124, 262, 124) + T(160, 140, 'L') + A(58, 112, 58, 97, 'm') + A(262, 112, 262, 97, 'm') + T(70, 112, 'R1', '', 'start') + T(250, 112, 'R2', '', 'end')];
F.sect = ['Common cross sections. Material far from the neutral axis adds the most stiffness',
  R(22, 46, 34, 60, 'f') + P('M88 46h44v10h-17v40h17v10h-44v-10h17v-40h-17Z', 'f') + C(188, 76, 30, 'f') + C(188, 76, 21, 'bg') + C(268, 76, 30, 'f') + L(10, 76, 310, 76, 'd') + T(39, 128, 'Rectangle') + T(110, 128, 'I-beam') + T(188, 128, 'Tube') + T(268, 128, 'Solid round') + T(160, 150, 'dashed line: neutral axis') + AA(14, 46, 14, 106) + T(8, 30, 'h', '', 'start') + AA(22, 38, 56, 38) + T(39, 30, 'b')];
F.shaft = ['Shaft in torsion. Shear stress is zero at the center and largest at the surface',
  R(40, 56, 150, 44, 'f', 4) + P('M40 56a8 22 0 0 0 0 44', 'i') + P('M190 56a8 22 0 0 1 0 44a8 22 0 0 1 0 -44', 'f') + P('M26 60a12 22 0 0 0 0 36', 'a') + P('M26 96l-5 -7M26 96l6 -6', 'a') + P('M204 96a12 22 0 0 0 0 -36', 'a') + P('M204 60l-6 6M204 60l5 7', 'a') + T(18, 50, 'T', 'b') + T(212, 50, 'T', 'b') + C(262, 70, 30, 'f') + L(232, 70, 292, 70, 'd') + P('M262 70L292 56V70', 'a') + DOT(262, 70) + T(262, 122, 'τ grows with radius')];
F.vessel = ['Thin-walled cylinder under internal pressure p',
  R(50, 48, 200, 64, 'f', 32) + T(150, 84, 'p', 'b') + AA(150, 40, 150, 22, 'a') + AA(150, 120, 150, 138, 'a') + T(160, 20, 'hoop stress', '', 'start') + AA(262, 80, 290, 80, 'a') + AA(38, 80, 10, 80, 'a') + T(276, 68, 'axial') + L(90, 48, 90, 112, 'd') + L(210, 48, 210, 112, 'd') + T(150, 152, 'wall thickness t, radius r')];
F.buckle = ['Slender column under an axial load P',
  HH(120, 200, 140) + TRI(160, 126) + L(160, 30, 160, 126, 'i') + P('M160 30Q196 78 160 126', 'd') + A(160, 4, 160, 28) + T(172, 16, 'P', 'b') + C(160, 30, 3, 'f') + AA(110, 30, 110, 126) + T(100, 82, 'L', '', 'end') + T(200, 82, 'buckled shape', '', 'start')];
F.conc = ['Stress flows around a hole and crowds at its edge, so local stress is about 3 times the average',
  R(40, 30, 240, 100, 'f') + C(160, 80, 18, 'bg') + [44, 58, 102, 116].map(y => P(`M40 ${y}H280`, 'm')).join('') + P('M40 72H120Q160 50 200 72H280', 'm') + P('M40 88H120Q160 110 200 88H280', 'm') + A(40, 80, 12, 80) + A(280, 80, 308, 80) + T(12, 70, 'σ', 'b', 'start') + T(308, 70, 'σ', 'b', 'end') + DOT(160, 61, 'w') + DOT(160, 99, 'w') + T(160, 22, 'peak ≈ 3σ at the hole edge', 'wt')];
F.ss = ['Stress against strain. The slope of the straight part is the modulus E',
  AX(40, 136, 250, 118, 'strain ε', 'stress σ') + PL([[40, 136], [84, 66]].concat(curve(x => [x, 66 - 34 * Math.sin((x - 84) / 150 * Math.PI * 0.9)], 84, 230, 30)).concat([[250, 44]]), 'a') + PL([[40, 136], [64, 40]], 'w') + DOT(84, 66) + T(90, 78, 'yield', '', 'start') + DOT(166, 32) + T(166, 24, 'ultimate (UTS)') + DOT(250, 44, 'a') + T(258, 34, 'fracture', '', 'start') + DOT(64, 40, 'w') + T(70, 38, 'brittle', 'wt', 'start') + T(74, 114, 'slope E', 'b', 'start') + T(200, 92, 'ductile', 'at') + T(120, 150, 'elastic | plastic', '')];
F.sn = ['S-N curve. Steel flattens at an endurance limit, aluminum keeps falling',
  AX(40, 136, 250, 116, 'cycles N (log)', 'stress amplitude') + PL([[48, 34], [150, 84], [280, 84]], 'a') + PL([[48, 44], [150, 96], [280, 122]], 'i') + L(150, 84, 150, 136, 'd') + T(150, 150, '10⁶') + T(284, 78, 'steel', 'at', 'end') + T(232, 132, 'aluminum', '', 'middle') + T(214, 74, 'endurance limit', '', 'middle')];
F.bolt = ['Bolted joint. Preload stretches the bolt and clamps the plates',
  R(60, 62, 200, 22, 'f') + R(60, 84, 200, 22, 'f') + R(151, 40, 18, 88, 'bg') + R(140, 40, 40, 14, 'f', 2) + R(140, 114, 40, 14, 'f', 2) + L(160, 54, 160, 114, 'd') + AA(196, 46, 196, 122, 'a') + T(204, 50, 'bolt tension', '', 'start') + A(110, 34, 110, 60, 'm') + A(110, 134, 110, 108, 'm') + T(110, 28, 'clamp force') + A(60, 73, 30, 73) + A(260, 95, 290, 95) + T(30, 64, 'F', 'b') + T(290, 86, 'F', 'b')];
F.ladder = ['Ladder on a rough floor against a smooth wall',
  HV(230, 14, 136, 1) + HH(60, 244, 136) + L(120, 136, 230, 36, 'i') + L(118, 136, 228, 36, 'i') + A(175, 86, 175, 122) + T(183, 116, 'W', 'b', 'start') + A(260, 36, 232, 36, 'm') + T(262, 30, 'N wall', '', 'start') + A(120, 160, 120, 138, 'm') + T(110, 156, 'N floor', '', 'end') + A(86, 130, 114, 130, 'w') + T(84, 124, 'friction', 'wt', 'end') + P('M146 136A26 26 0 0 0 139 118', 'm') + T(156, 130, 'θ', '', 'start')];
F.tip = ['Box pushed sideways at height h. It slides or tips about the far corner',
  HH(50, 270, 130) + R(130, 50, 70, 80, 'f') + A(92, 74, 128, 74) + T(92, 66, 'F', 'b') + A(165, 90, 165, 122) + T(173, 112, 'W', 'b', 'start') + AA(112, 74, 112, 130) + T(104, 104, 'h', '', 'end') + DOT(200, 130, 'w') + T(208, 118, 'tipping corner', 'wt', 'start') + A(150, 142, 126, 142, 'w') + T(124, 154, 'friction μN', 'wt', 'middle') + AA(130, 40, 200, 40) + T(165, 32, 'b')];
F.ramp = ['Block on a ramp at angle θ',
  P('M40 136H280L280 46Z', 'f') + P('M168 64l36 -13.5l8 21l-36 13.5Z', 'f2') + A(190, 73, 190, 116) + T(198, 112, 'mg', 'b', 'start') + A(190, 73, 176, 36, 'm') + T(170, 30, 'N') + A(200, 62, 236, 48.5, 'w') + T(240, 40, 'friction', 'wt', 'start') + P('M90 136A50 50 0 0 0 87 119', 'm') + T(100, 130, 'θ', '', 'start')];
F.msd = ['Mass on a spring and a damper',
  HV(40, 30, 130) + P('M40 60h16l5 -8l10 16l10 -16l10 16l10 -16l10 16l5 -8h24') + P('M40 100h44M84 90v20h30M84 90h30M100 100h40M100 93v14') + R(140, 46, 70, 68, 'f') + T(175, 84, 'm', 'b') + A(210, 80, 250, 80) + T(252, 72, 'F(t)', 'b', 'start') + T(86, 44, 'k') + T(96, 126, 'c') + A(150, 136, 200, 136, 'm') + T(206, 140, 'x', '', 'start') + HH(120, 240, 114)];
F.rth = ['Heat flows from the junction to the air through resistances in series',
  [30, 104, 178, 252].map((x, i) => C(x + 6, 80, 5, 'f') + T(x + 6, 62, ['T junction', 'T case', 'T sink', 'T air'][i])).join('') + [41, 115, 189].map((x, i) => L(x, 80, x + 14, 80) + RZ(x + 14, 80) + L(x + 46, 80, x + 58, 80) + T(x + 30, 104, ['R jc', 'R cs', 'R sa'][i])).join('') + A(36, 126, 258, 126) + T(147, 144, 'heat flow Q, with ΔT = Q × R at each step')];
F.sink = ['Finned heat sink on a chip with air moving through the fins',
  R(120, 118, 80, 12, 'f2') + T(160, 146, 'chip') + R(70, 104, 180, 14, 'f') + [78, 100, 122, 144, 166, 188, 210, 232].map(x => R(x, 40, 10, 64, 'f')).join('') + A(14, 60, 62, 60) + A(14, 84, 62, 84) + T(14, 48, 'airflow', 'at', 'start') + A(258, 60, 306, 60, 'w') + A(258, 84, 306, 84, 'w') + T(306, 48, 'warm air', 'wt', 'end') + A(160, 116, 160, 96, 'w')];
F.pipe = ['Same flow rate through a narrower pipe',
  P('M40 50H130L170 66H300M40 110H130L170 94H300') + A(56, 80, 112, 80) + A(190, 80, 270, 80) + T(84, 70, 'v') + T(230, 112, 'faster') + AA(28, 50, 28, 110) + T(20, 84, 'D', '', 'end') + AA(308, 66, 308, 94) + T(302, 58, 'D/2', '', 'end') + T(160, 140, 'Q = v × A stays the same')];
F.cool = ['Lumped cooling. The gap to ambient shrinks by 63% every time constant τ',
  AX(40, 136, 250, 116, 'time', '') + PL(curve(x => [x, 110 - 76 * Math.exp(-(x - 40) / 60)], 40, 280), 'a') + L(40, 110, 285, 110, 'd') + T(284, 104, 'T ambient', '', 'end') + T(46, 30, 'T start', '', 'start') + L(100, 82, 100, 136, 'd') + T(100, 150, 'τ = ρVc / hA') + DOT(100, 82, 'a')];
F.stack = ['Three parts stacked inside a housing leave a gap',
  P('M30 40V120H290V40', 'i') + R(34, 60, 80, 56, 'f') + R(114, 60, 50, 56, 'f') + R(164, 60, 96, 56, 'f') + T(74, 92, 'A ± a') + T(139, 92, 'B ± b') + T(212, 92, 'C ± c') + AA(260, 50, 290, 50, 'w') + T(275, 40, 'gap', 'wt') + AA(30, 138, 290, 138) + T(160, 154, 'housing H ± h')];
F.gdt = ['A round position zone accepts more good parts than a square ± zone',
  R(54, 44, 60, 60, 'f') + C(84, 74, 42.4, 'a') + DOT(84, 74) + T(84, 136, '± zone inside round zone') + T(84, 24, '57% more area', 'at') + R(170, 60, 28, 28) + R(198, 60, 52, 28) + R(250, 60, 20, 28) + R(270, 60, 20, 28) + R(290, 60, 20, 28) + C(184, 74, 7) + L(174, 74, 194, 74) + L(184, 64, 184, 84) + T(224, 79, '⌀0.14', 'b') + T(260, 79, 'A', 'b') + T(280, 79, 'B', 'b') + T(300, 79, 'C', 'b') + T(240, 110, 'feature control frame')];
F.mold = ['Injection mold. Plastic enters through the gate and the part stays on the core',
  R(60, 20, 200, 50, 'f') + R(60, 80, 200, 60, 'f') + P('M100 76V50H220V76H206V62H114V76Z', 'f2') + R(156, 20, 8, 30, 'f2') + T(160, 14, 'sprue and gate', 'at') + L(40, 76, 60, 76, 'd') + L(260, 76, 312, 76, 'd') + T(288, 68, 'parting') + T(288, 92, 'line') + T(74, 38, 'cavity', '', 'start') + T(74, 128, 'core', '', 'start') + L(130, 140, 130, 64, 'm') + L(190, 140, 190, 64, 'm') + T(160, 154, 'ejector pins')];
F.draft = ['Draft is a small taper on walls so the part releases from the mold',
  P('M40 120V44H110V120', 'i') + T(75, 140, 'no draft: drags') + P('M190 120L200 44H260L270 120', 'a') + L(190, 120, 190, 44, 'd') + T(230, 140, '1° to 2° draft: releases') + A(75, 36, 75, 12, 'm') + A(230, 36, 230, 12, 'm') + T(160, 20, 'pull direction')];
F.rib = ['A thick rib cools slowly and pulls a sink mark into the opposite face',
  P('M20 50H74Q80 56 86 50H140V64H92V120H68V64H20Z', 'f') + T(80, 40, 'sink mark', 'wt') + T(80, 138, 'rib as thick as the wall') + P('M180 50H300V64H247V120H233V64H180Z', 'f') + T(240, 138, 'rib 50 to 60% of the wall') + T(240, 40, 'flat face', 'at')];
F.bell = ['Process spread against the spec limits',
  AX(30, 130, 270, 0, 'measured value', '') + PL(curve(x => [x, 128 - 92 * Math.exp(-Math.pow((x - 176) / 30, 2) / 2)], 70, 282, 60), 'a') + L(70, 24, 70, 130, 'w') + L(250, 24, 250, 130, 'w') + T(70, 18, 'LSL', 'wt') + T(250, 18, 'USL', 'wt') + L(176, 36, 176, 130, 'd') + T(176, 30, 'mean') + L(160, 20, 160, 130, 'm') + T(150, 14, 'target', '', 'end') + AA(176, 112, 206, 112) + T(191, 106, 'σ')];
F.bath = ['Bathtub curve of failure rate over product life',
  AX(40, 136, 250, 116, '', 'failure rate') + T(160, 100, 'time in service') + PL(curve(x => [x, 112 - 80 * Math.exp(-(x - 46) / 22) - 70 * Math.exp((x - 284) / 26)], 46, 280, 60), 'a') + L(104, 30, 104, 136, 'd') + L(216, 30, 216, 136, 'd') + T(74, 150, 'early failures') + T(160, 150, 'useful life') + T(250, 150, 'wear out')];
F.line = ['A line of stations. The slowest one sets the output',
  [[20, '30 s'], [96, '45 s'], [172, '30 s'], [248, '25 s']].map((s, i) => R(s[0], 54, 54, 44, i === 1 ? 'f2' : 'f', 4) + T(s[0] + 27, 74, 'Station ' + (i + 1)) + T(s[0] + 27, 90, s[1], 'b') + (i < 3 ? A(s[0] + 56, 76, s[0] + 74, 76, 'm') : '')).join('') + A(4, 76, 18, 76, 'm') + A(304, 76, 318, 76, 'm') + T(160, 130, 'cycle time per station')];
F.cyl = ['Pneumatic cylinder. Force is pressure times piston area',
  R(50, 50, 150, 60, 'f') + R(140, 54, 12, 52, 'f2') + R(152, 74, 110, 12, 'f2') + A(60, 80, 132, 80) + T(96, 70, 'p', 'b') + A(264, 80, 304, 80) + T(288, 70, 'F', 'b') + AA(40, 50, 40, 110) + T(32, 84, 'd', '', 'end') + T(125, 132, 'F = p × π d² / 4')];
F.loop = ['Feedback loop. The controller acts on the error e = r − y',
  A(10, 80, 44, 80, 'm') + C(54, 80, 10, 'f') + T(54, 84, 'Σ') + T(20, 72, 'r') + T(40, 98, '−') + A(64, 80, 92, 80, 'm') + T(78, 72, 'e') + R(92, 62, 70, 36, 'f', 4) + T(127, 84, 'Controller') + A(162, 80, 192, 80, 'm') + T(177, 72, 'u') + R(192, 62, 60, 36, 'f', 4) + T(222, 84, 'Plant') + A(252, 80, 306, 80, 'm') + T(296, 72, 'y') + P('M276 80V130H54', 'm') + A(54, 130, 54, 92, 'm') + T(165, 146, 'measured output fed back')];
F.step = ['Step responses. Less damping gives faster rise and more overshoot',
  AX(40, 136, 250, 116, 'time', 'output') + L(40, 66, 285, 66, 'd') + T(284, 60, 'setpoint', '', 'end') + PL(curve(x => { const t = (x - 40) / 26, z = 0.25, wd = Math.sqrt(1 - z * z); return [x, 136 - 70 * (1 - Math.exp(-z * t) * (Math.cos(wd * t) + z / wd * Math.sin(wd * t)))]; }, 40, 280, 80), 'w') + PL(curve(x => { const t = (x - 40) / 26; return [x, 136 - 70 * (1 - (1 + t) * Math.exp(-t))]; }, 40, 280, 60), 'a') + PL(curve(x => { const t = (x - 40) / 26; return [x, 136 - 70 * (1 - 1.155 * Math.exp(-0.268 * t) + 0.155 * Math.exp(-3.732 * t))]; }, 40, 280, 60), 'i') + T(92, 22, 'ζ = 0.25', 'wt', 'start') + T(150, 84, 'ζ = 1', 'at', 'start') + T(190, 110, 'ζ = 2', '', 'start')];
F.bode = ['Bode plot. Read phase margin at the 0 dB crossing and gain margin at −180°',
  L(40, 14, 40, 74, 'm') + L(40, 44, 300, 44, 'd') + T(36, 48, '0 dB', '', 'end') + PL([[40, 20], [110, 20], [190, 44], [290, 90]], 'a') + L(40, 88, 40, 150, 'm') + L(40, 138, 300, 138, 'd') + T(36, 142, '−180°', '', 'end') + PL(curve(x => [x, 96 + 50 / (1 + Math.exp(-(x - 200) / 26))], 40, 296, 50), 'a') + L(190, 44, 190, 138, 'd') + AA(190, 116, 190, 138, 'w') + T(184, 128, 'PM', 'wt', 'end') + L(243, 44, 243, 138, 'd') + AA(243, 44, 243, 68, 'w') + T(249, 60, 'GM', 'wt', 'start') + T(300, 12, 'gain', '', 'end') + T(300, 92, 'phase', '', 'end') + T(170, 158, 'frequency (log)')];
F.divider = ['Resistor divider driving a load',
  T(60, 16, '5 V', 'b') + L(60, 22, 60, 30) + RV(60, 30) + T(46, 50, 'R1', '', 'end') + L(60, 62, 60, 76) + DOT(60, 70) + RV(60, 76) + T(46, 96, 'R2', '', 'end') + G(60, 108) + L(60, 70, 150, 70) + T(110, 62, 'Vout', 'b') + L(150, 70, 150, 76) + RV(150, 76) + T(166, 96, 'load', '', 'start') + G(150, 108) + T(240, 60, 'The load sits in') + T(240, 76, 'parallel with R2')];
F.rc = ['RC low-pass filter',
  T(24, 66, 'Vin', 'b') + L(40, 70, 70, 70) + RZ(70, 70) + T(86, 56, 'R') + L(102, 70, 200, 70) + DOT(150, 70) + CV(150, 70) + T(166, 84, 'C', '', 'start') + G(150, 86) + T(216, 74, 'Vout', 'b', 'start') + T(160, 134, 'cutoff f = 1 / (2π R C)')];
const OPA = P('M150 44V116L214 80Z', 'f') + T(160, 66, '−') + T(160, 102, '+');
F.opinv = ['Inverting amplifier. Gain = −Rf / Rin',
  OPA + T(20, 62, 'Vin', 'b') + L(36, 62, 60, 62) + RZ(60, 62) + T(76, 50, 'Rin') + L(92, 62, 150, 62) + DOT(120, 62) + L(120, 62, 120, 24) + L(120, 24, 150, 24) + RZ(150, 24) + T(166, 14, 'Rf') + L(182, 24, 240, 24) + L(240, 24, 240, 80) + L(214, 80, 270, 80) + DOT(240, 80) + T(276, 84, 'Vout', 'b', 'start') + L(150, 98, 130, 98) + G(130, 98) + T(110, 86, 'virtual ground', '', 'end')];
F.opnon = ['Non-inverting amplifier. Gain = 1 + Rf / Rg',
  OPA + T(100, 102, 'Vin', 'b', 'end') + L(106, 98, 150, 98) + L(150, 62, 120, 62) + L(120, 62, 120, 24) + L(120, 24, 150, 24) + RZ(150, 24) + T(166, 14, 'Rf') + L(182, 24, 240, 24) + L(240, 24, 240, 80) + L(214, 80, 270, 80) + DOT(240, 80) + T(276, 84, 'Vout', 'b', 'start') + DOT(120, 62) + L(120, 62, 56, 62) + L(56, 62, 56, 70) + RV(56, 70) + T(42, 90, 'Rg', '', 'end') + G(56, 102)];
const NM = (x, y) => P(`M${x} ${y}v10M${x - 8} ${y + 10}h16M${x - 8} ${y + 16}h16M${x} ${y + 16}v10M${x - 22} ${y + 13}h12`) ;
F.pullup = ['Open-drain bus. Devices only pull low and the resistor pulls the line high',
  T(60, 16, 'VDD', 'b') + L(60, 22, 60, 28) + RV(60, 28) + T(46, 48, 'Rp', '', 'end') + L(60, 60, 60, 70) + L(30, 70, 290, 70) + T(292, 60, 'SDA or SCL', '', 'end') + [130, 220].map((x, i) => DOT(x, 70) + NM(x, 70) + G(x, 96) + T(x - 26, 100, 'device ' + (i + 1), '', 'end')).join('') + DOT(60, 70) + CV(270, 70) + G(270, 86) + T(282, 100, 'bus C', '', 'start')];
F.buck = ['Buck converter power stage',
  T(22, 54, 'Vin', 'b') + L(38, 58, 70, 58) + P('M70 58l22 -10M96 58h24') + T(84, 40, 'switch') + DOT(120, 58) + P('M120 58h14q6 -14 12 0q6 -14 12 0q6 -14 12 0h14') + T(152, 40, 'L') + L(184, 58, 270, 58) + T(276, 62, 'Vout', 'b', 'start') + P('M120 58V80M112 92h16M120 80l-8 12h16ZM112 80h16M120 92V112') + T(104, 90, 'D', '', 'end') + G(120, 112) + DOT(214, 58) + L(214, 58, 214, 78) + CV(214, 78) + G(214, 94) + T(230, 92, 'C', '', 'start') + T(160, 150, 'Vout = duty × Vin')];
F.timing = ['Data must hold still from setup time before the clock edge to hold time after it',
  T(30, 46, 'clk', 'b', 'end') + P('M40 54H120V26H200V54H280') + T(30, 106, 'data', 'b', 'end') + P('M40 90H78L90 114H170L182 90H280M40 114H78L90 90H170L182 114H280') + L(120, 16, 120, 134, 'd') + AA(92, 132, 120, 132, 'a') + AA(120, 132, 168, 132, 'w') + T(104, 150, 't setup', 'at') + T(150, 150, 't hold', 'wt') + T(130, 104, 'stable')];
F.diode = ['Diode current against voltage',
  A(30, 96, 300, 96, 'm') + A(150, 150, 150, 10, 'm') + T(300, 110, 'V', '', 'end') + T(158, 18, 'I', '', 'start') + PL([[70, 150], [72, 104], [80, 98], [150, 96], [196, 94], [206, 84], [214, 50], [218, 16]], 'a') + L(204, 92, 204, 100, 'm') + T(204, 114, '≈ 0.7 V') + T(240, 40, 'forward', 'at') + T(72, 84, 'breakdown', '', 'middle') + T(112, 112, 'leakage')];
F.bridge = ['Wheatstone bridge with one strain gauge. For a small change, Vout ≈ V × ΔR / 4R',
  P('M160 20L230 80L160 140L90 80Z', 'm') + [[125, 50, 'R1'], [195, 50, 'R2'], [125, 110, 'R3'], [195, 110, 'gauge']].map((r, i) => R(r[0] - 12, r[1] - 7, 24, 14, i === 3 ? 'f2' : 'f', 2) + T(r[0] + (i % 2 ? 22 : -22), r[1] + (i < 2 ? -6 : 14), r[2], i === 3 ? 'at' : '', i % 2 ? 'start' : 'end')).join('') + DOT(160, 20) + DOT(160, 140) + DOT(90, 80) + DOT(230, 80) + L(90, 80, 140, 80, 'a') + L(180, 80, 230, 80, 'a') + C(160, 80, 12, 'f') + T(160, 84, 'V', 'b') + T(160, 12, 'V excitation') + T(160, 156, 'ground')];
F.arm2 = ['Two-link planar arm',
  A(40, 136, 290, 136, 'm') + A(40, 136, 40, 16, 'm') + T(290, 150, 'x', '', 'end') + T(48, 22, 'y', '', 'start') + L(40, 136, 150, 90, 'arm') + L(150, 90, 236, 40, 'arm') + C(40, 136, 5, 'f') + C(150, 90, 5, 'f') + DOT(236, 40, 'a') + T(244, 36, '(x, y)', 'at', 'start') + T(90, 100, 'L1') + T(184, 54, 'L2') + P('M76 136A36 36 0 0 0 73 122', 'm') + T(84, 130, 'θ1', '', 'start') + L(150, 90, 196, 71, 'd') + P('M184 76A36 36 0 0 0 181 72', 'm') + T(200, 84, 'θ2', '', 'start')];
F.joint = ['One joint holding a mass at arm length r. Holding torque = m g r',
  HV(50, 40, 130) + L(50, 84, 240, 84, 'arm') + C(50, 84, 6, 'f') + R(228, 70, 28, 28, 'f2', 3) + T(242, 88, 'm', 'b') + A(242, 100, 242, 140) + T(252, 134, 'm g', 'b', 'start') + AA(50, 116, 242, 116) + T(146, 132, 'r') + P('M76 66A30 30 0 0 0 76 102', 'a') + P('M76 66l-1 9M76 66l8 3', 'a') + T(92, 60, 'τ', 'b', 'start')];
F.tq = ['DC motor. Torque falls in a straight line with speed, and power peaks at half the no-load speed',
  AX(40, 136, 250, 116, '', '') + T(46, 20, 'torque', '', 'start') + DOT(40, 36, 'a') + L(40, 36, 270, 136, 'a') + PL(curve(x => [x, 136 - 4 * 62 * ((x - 40) / 230) * (1 - (x - 40) / 230)], 40, 270, 40), 'w') + T(72, 38, 'stall torque', 'at', 'start') + T(270, 150, 'no-load speed', '', 'end') + L(155, 74, 155, 136, 'd') + T(155, 66, 'max power', 'wt')];
F.gear = ['Gear pair. A small gear driving a large one trades speed for torque',
  C(70, 80, 34, 'f') + C(156, 80, 52, 'f') + DOT(70, 80) + DOT(156, 80) + T(70, 132, 'N1 teeth') + T(156, 150, 'N2 teeth') + P('M52 56A30 30 0 0 1 88 56', 'a') + P('M88 56l-9 -1M88 56l-2 -9', 'a') + P('M186 44A46 46 0 0 0 126 44', 'w') + P('M126 44l9 -2M126 44l3 -9', 'w') + T(70, 40, 'fast', 'at') + T(156, 22, 'slow, more torque', 'wt') + T(224, 84, 'ratio = N2 / N1', '', 'start')];
F.belt = ['Belt-driven axis. One motor turn moves the carriage by pulley teeth times belt pitch',
  C(60, 90, 22, 'f') + C(260, 90, 22, 'f') + L(60, 68, 260, 68) + L(60, 112, 260, 112) + DOT(60, 90) + DOT(260, 90) + R(140, 54, 44, 22, 'f2', 3) + T(162, 46, 'carriage') + A(186, 60, 224, 60) + T(60, 136, 'motor pulley') + T(260, 136, 'idler') + P('M40 72A26 26 0 0 1 80 72', 'a') + T(160, 150, 'belt tension on both spans')];
F.fridge = ['Refrigerator in a sealed room. It moves heat from inside to its back and adds its motor work',
  R(20, 16, 280, 128, 'i', 4) + R(120, 44, 70, 92, 'f') + T(155, 70, 'cold') + T(155, 86, 'inside') + R(190, 54, 8, 72, 'f2') + A(204, 76, 246, 76, 'w') + A(204, 100, 246, 100, 'w') + T(250, 64, 'heat out', 'wt', 'start') + A(64, 88, 116, 88) + T(66, 78, 'heat in', 'at', 'start') + P('M155 136V150H300', 'm') + T(296, 140, 'electric power in', '', 'end') + T(30, 34, 'sealed room', '', 'start')];
F.pwm = ['PWM. The average follows the duty cycle',
  [[30, 0.25], [80, 0.5], [130, 0.75]].map(r => { let d = `M40 ${r[0] + 26}`; for (let i = 0; i < 4; i++) d += `v-26h${60 * r[1]}v26h${60 * (1 - r[1])}`; return P(d) + L(40, r[0] + 26 - 26 * r[1], 280, r[0] + 26 - 26 * r[1], 'da') + T(286, r[0] + 18, r[1] * 100 + '%', 'b', 'start'); }).join('') + T(160, 16, 'same frequency, different on time')];
F.bear = ['Plain bushing slides on a film. A ball bearing rolls',
  C(84, 76, 44, 'f') + C(84, 76, 32, 'f2') + C(84, 76, 26, 'bg') + C(84, 76, 26, 'f') + T(84, 80, 'shaft') + T(84, 140, 'bushing: sliding contact') + C(234, 76, 46, 'f') + C(234, 76, 24, 'f') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => C(f1(234 + 35 * Math.cos(i * Math.PI / 4)), f1(76 + 35 * Math.sin(i * Math.PI / 4)), 8, 'f2')).join('') + T(234, 80, 'shaft') + T(234, 140, 'ball bearing: rolling contact')];

// Which figure goes with which question number. q = shown with the problem, s = shown with the solution.
const MAPQ = {
  cant: [1, 3, 4, 5, 6, 8, 15, 243, 244, 245, 419, 423], ssb: [7, 247], sect: [2, 13, 17, 242, 403, 435], shaft: [19, 21], vessel: [20, 246, 355],
  buckle: [16], bolt: [32, 33, 34, 421, 441], ladder: [36], tip: [37], ramp: [340], msd: [27, 39, 411], rth: [366, 427, 446], sink: [69, 74, 257, 383],
  pipe: [78], stack: [84, 85, 92, 93, 400], mold: [101, 102, 425, 426], bell: [124, 125, 376, 402], line: [137, 142, 413], cyl: [140],
  loop: [152, 153, 157, 167], divider: [190], rc: [189], pullup: [168, 191, 283], buck: [169, 184], bridge: [133, 438], arm2: [201, 202, 203, 204],
  joint: [205, 211], gear: [206, 303, 412], belt: [453, 454, 455], fridge: [65, 456], bear: [223, 457]
};
const MAPS = {
  conc: [18, 221, 417], ss: [41, 42, 43, 44, 48, 51, 254, 325, 350, 380], sn: [45, 56, 252], rth: [71, 382], cool: [67, 72, 76], gdt: [95, 324],
  draft: [118], rib: [112, 424], bath: [136], line: [138], loop: [272], step: [158, 460], bode: [155], opinv: [170], opnon: [274], timing: [193, 356, 364],
  diode: [275], tq: [285], pwm: [197], bell: [126]
};
module.exports = { F, MAPQ, MAPS };
