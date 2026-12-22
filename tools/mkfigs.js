// Builds question-bank/figures.js from figsrc.js (diagrams and their problem numbers) and eqsrc.js (key relations per topic).
// Run: node tools/mkfigs.js
const path=require('path');
const fs=require('fs');
delete require.cache[require.resolve('./figsrc.js')];
const {F,MAPQ,MAPS}=require('./figsrc.js');
global.window={};require(path.join(__dirname,'../question-bank/questions.js'));const QB=window.QB;
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};
const m={};
for(const [k,ns] of Object.entries(MAPQ))for(const n of ns){if(!QB[n-1])throw new Error('no q '+n);if(!F[k])throw new Error('no fig '+k);const h=hash(QB[n-1].q);m[h]=m[h]||['',''];if(m[h][0])throw new Error('dup q fig '+n);m[h][0]=k}
for(const [k,ns] of Object.entries(MAPS))for(const n of ns){if(!QB[n-1])throw new Error('no q '+n);if(!F[k])throw new Error('no fig '+k);const h=hash(QB[n-1].q);m[h]=m[h]||['',''];if(m[h][1])throw new Error('dup s fig '+n);m[h][1]=k}
const mm={};for(const h in m)mm[h]=m[h].join('|');
// key relations per topic
const e=require('./eqsrc.js');
// answers whose first sentence is a list, shown as separate points to tick
const l={};for(const n of [1,100,230,243,343])l[hash(QB[n-1].q)]=1;
const out='// Built by mkfigs.js. Figures, their problems and the key equations per topic.\nwindow.FG='+JSON.stringify({f:F,m:mm,e,l})+';\n';
fs.writeFileSync(path.join(__dirname,'../question-bank/figures.js'),out);
const used=new Set([...Object.keys(MAPQ),...Object.keys(MAPS)]);
console.log('figures',Object.keys(F).length,'unused',Object.keys(F).filter(k=>!used.has(k)),'questions with a figure',Object.keys(mm).length,'bytes',out.length);
console.log('eq counts',Object.fromEntries(Object.entries(e).map(([k,v])=>[k,v.length])));
