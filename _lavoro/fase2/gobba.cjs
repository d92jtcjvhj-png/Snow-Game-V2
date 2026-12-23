// prova di profili condivisi: node gobba.cjs index.html
const fs=require('fs');const h=fs.readFileSync((process.env.IDX||process.argv[2]),'utf8');let m=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).find(s=>s.includes('makePHYS'));
m=m.replace('MU = 0.06','MU = shape.MU ?? 0.06');
m=m.replace(/if \(typeof module[^\n]*/,'module.exports={LINES,makePHYS,makeSIM};');const mod={exports:{}};new Function('module',m)(mod);const {LINES,makePHYS,makeSIM}=mod.exports;
function jump(SIM,brake=0,charge=0){const st=SIM.create({});const i={stickX:0,stickY:0,axis:0,barHeld:false,brake:false,grabF:false,grabR:false};let v=0;const T=SIM._T;
 for(let n=0;n<120*40&&st.phase!=='done';n++){const tl=(T.zLip-st.z)/Math.max(1,st.s);i.brake=st.phase==='ground'&&st.z>80&&brake>0&&st.t<brake+1&&st.t>1;i.barHeld=st.phase==='ground'&&tl<1.2&&tl>0.04;SIM.step(st,i,1/120);if(st.result&&!v){v=1;break}}
 const r=st.result||{};return {kmh:(r.takeoffKmh||0).toFixed(1),air:(r.airT||0).toFixed(2),efh:(r.efh||0).toFixed(2),dk:(r.dKnuckle||0).toFixed(1),t:st.t.toFixed(1),q:r.quality,pop:(r.popQ||0).toFixed(2)}}
function mk(shape,tune){const P=makePHYS(shape),S=makeSIM(P,tune);S._T=P.T;return S}
const show=(n,s)=>console.log(n.padEnd(26),['0','.5','1','1.6'].map(b=>{const j=jump(s,+b);return `${j.kmh}km/h ${j.air}s efh${j.efh} dk${j.dk} ${j.q}`}).join(' | '),'zLip',s._T.zLip.toFixed(1),'kn',s._T.zKnuckle.toFixed(1),'t',jump(s).t);
module.exports={LINES,makePHYS,makeSIM,mk,jump,show};
if(require.main===module){for(const k of ['M','L']){LINES[k].SIM._T=LINES[k].PHYS.T;show(k+' adesso',LINES[k].SIM)}}
