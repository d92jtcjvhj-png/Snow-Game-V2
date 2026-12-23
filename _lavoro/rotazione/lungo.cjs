// Secondo passaggio sul catalogo: per ogni trick con grab cerca un gesto in cui la presa dura quanto dice "Apri ora!" e che sta al centro della finestra.
// uso: node lungo.cjs parte/di  -> lungo_<parte>.json  { "nome|linea": gesto }
const C=require('./cerca.cjs'),{make}=require('./base.cjs'),fs=require('fs');const {trained,wideG1,Q}=C;const m=make();
const J=JSON.parse(fs.readFileSync(__dirname+'/catalogo.json'));const [a,b]=(process.argv[2]||'1/1').split('/').map(Number);
const names=new Map();for(const t of J.trick){if(t.grab!=='gMute'||/^Back(side)/.test(t.nome))continue;const l=[[t.linea,t.px,t.asse]];if(t.altraLinea)l.push([t.altraLinea.linea,t.altraLinea.px,t.altraLinea.asse]);for(const [line,px,ax] of l)names.set(t.nome+'|'+line,{line,px,ax})}
const now=(g)=>{let t=null;m.jump({...g,g1:99},(st,S,k)=>{if(t!==null||k&1||!st.grabbing||!st.apex)return;if(S.openHint(st)==='now')t=st.airT});return t};
const out={};let i=0;for(const [K,g0] of names){if(i++%b!==a-1)continue;const nm=K.split('|')[0],flip=/flip/.test(nm),line=g0.line,cand=[];
 if(/^Straight/.test(nm)){const g={line,px:0,ax:0,grab:'gMute',g0:.25};out[K]={...g,g1:+(now(g)+.2).toFixed(2)};continue}
 const axs=flip?[]:g0.ax?[...new Set([0,.04,-.04,.08,-.08,.14,-.14,.2].map(d=>+(Math.sign(g0.ax)*Math.min(1,Math.max(.21,Math.abs(g0.ax)+d))).toFixed(2)))]:[0];
 const G=[];if(flip)for(let x=.2;x<=1.001;x+=.01)G.push({px:0,ax:+(x*Math.sign(g0.ax)).toFixed(2)});else for(const ax of axs)for(let px=11;px<=123;px+=1.5)G.push({px,ax});
 for(const h of G){const g={line,...h,grab:'gMute',g0:.25};
  // scarto veloce: il nome deve uscire per qualche durata lunga
  const t=now(g);if(t===null)continue;g.g1=+(t+.2).toFixed(3);const x=m.jump({...g,early:1.6});if(x.name!==nm||Q[x.quality]<2)continue;
  let e=0,w=9;for(const d of [-.05,0,.05,.09]){const y=m.jump({...g,g1:g.g1+d,early:1.6});w=Math.min(w,y.name===nm?Q[y.quality]:-1);e+=Math.max(y.errYaw,y.errTilt)}cand.push([w,-e,g])}
 cand.sort((p,q)=>q[0]-p[0]||q[1]-p[1]);let best=null;const seen=[];for(const [w,,g] of cand){if(w<1||seen.length>=10)break;if(seen.some(s=>Math.abs(s.px-g.px)<4&&Math.abs(s.ax-g.ax)<.05))continue;seen.push(g);const t=trained(m,g,nm,200,21),win=wideG1(m,g,nm);
  const margin=Math.min(g.g1-win[0],win[1]-g.g1),s=t.ok+.15*t.perf+.35*Math.min(.3,margin);if(!best||s>best.s)best={s,g,ok:t.ok,perf:t.perf,win,margin}}
 out[K]=best?{...best.g,ok:best.ok,perf:best.perf,win:best.win}:null}
fs.writeFileSync(__dirname+`/lungo_${a}.json`,JSON.stringify(out));const v=Object.entries(out);console.log(v.length,'senza gesto lungo:',v.filter(x=>!x[1]).map(x=>x[0]).join(', ')||'nessuno')
