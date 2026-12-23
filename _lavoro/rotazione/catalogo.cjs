// Catalogo di tutte le combinazioni trick x grab: gesto migliore, finestra, giocatore allenato -> catalogo.json
// uso: node catalogo.cjs   (5-9 minuti, dipende dal carico)
const C=require('./cerca.cjs'),fs=require('fs');const {rng,trained,wideG1,widePx,span,degOf,Q}=C;
console.time('tempo');
// se ci sono i quattro pezzi di stadio.cjs li riunisce: per ogni nome, grab e linea resta il gesto migliore
const pezzi=['M1','M-1','L1','L-1'].map(k=>__dirname+'/stadio_'+k+'.json');let m,out;
if(pezzi.every(f=>fs.existsSync(f))){m=require('./base.cjs').make();const u=new Map();for(const f of pezzi)for(const r of JSON.parse(fs.readFileSync(f))){const k=r.name+'|'+(r.grab?1:0)+'|'+r.line;if(!u.has(k)||r.ok+.1*r.perf>u.get(k).ok+.1*u.get(k).perf)u.set(k,r)}out=[...u.values()]}else ({m,out}=C.studia({N:300}));
const GRABS=[[null,''],['gNose',' Nose'],['gMute',' Mute'],['gIndy',' Indy'],['gTail',' Tail']];
const mult=n=>n===2?'Double ':n===3?'Triple ':n===4?'Quad ':n>4?n+'x ':'';
// nomi che hanno senso
const sensati=['Straight air'];for(const f of ['Frontflip','Backflip'])for(const n of [1,2,3])sensati.push(mult(n)+f);
for(let d=180;d<=1800;d+=180){sensati.push('Frontside '+d);for(const t of ['Cork','Misty'])for(let n=1;n<=Math.max(1,Math.floor(d/360));n++)sensati.push(`Frontside ${mult(n)}${t} ${d}`)}
const spec=n=>n.replace('Frontside','Backside').replace('Misty','Rodeo');
const isFlip=n=>/flip/.test(n);
// affina: fra i gesti quasi equivalenti per il giocatore allenato sceglie quello che, fatto preciso, atterra meglio
const affina=(g,nm)=>{const base=trained(m,g,nm,200,21).ok;const c=[];const G=g.grab?[0,.02,-.02,.04,-.04,.07,-.07,.1,-.1]:[0],P=isFlip(nm)?[0]:[0,1,-1,2,-2],A=isFlip(nm)?[0,.01,-.01,.02,-.02,.03,-.03]:[0];
 for(const dp of P)for(const dg of G)for(const da of A){const h={...g,px:Math.min(120,g.px+dp),ax:+(g.ax+da*Math.sign(g.ax)).toFixed(3),g1:+(g.g1+dg).toFixed(3)};if(Math.abs(h.ax)>1)continue;let worst=9,err=0;for(const e of [0,.017,-.017]){const x=m.jump({...h,g1:h.g1+e,early:1.6});worst=Math.min(worst,x.name===nm?Q[x.quality]:-1);err+=Math.max(x.errYaw,x.errTilt)}c.push([worst,-err-Math.abs(dp)-Math.abs(dg)*20,h])}
 c.sort((a,b)=>b[0]-a[0]||b[1]-a[1]);for(const [w,,h] of c.slice(0,14))if(w>=1&&trained(m,h,nm,200,21).ok>=base-.04)return h;return g};
const scheda=(g,nm)=>{const t=trained(m,g,nm,1000,77),x=m.jump({...g,early:1.6}),w=g.grab?wideG1(m,g,nm):isFlip(nm)?span(m,g,nm,'ax',.005,-1,1):nm.startsWith('Straight')?[0,10]:widePx(m,g,nm);
 return{finestra:{su:g.grab?'rilascio (s)':isFlip(nm)?'levetta (0-1)':'carica (px)',da:w[0],a:w[1],ampiezza:+(w[1]-w[0]).toFixed(2)},allenato:{atterra:Math.round(t.ok*100),perfetto:Math.round(t.perf*100),pulitoOMeglio:Math.round(t.clean*100),cade:Math.round(t.crash*100)},atteso:{qualita:x.quality,gradi:Math.round(x.realDeg),errTavola:+x.errYaw.toFixed(1),errInclinazione:+x.errTilt.toFixed(1),aria:+x.airT.toFixed(2),efh:+x.efh.toFixed(2)}}};
const by=new Map();for(const r of out){const k=r.name+'|'+(r.grab?1:0);if(!by.has(k))by.set(k,[]);by.get(k).push(r)}
const fai=(n,conGrab)=>{const l=by.get(n+'|'+(conGrab?1:0));if(!l)return null;const nm=n+(conGrab?' Mute':'');
 const v=l.filter(r=>r.ok>.02).map(r=>{const g=affina(r.g,nm);return{g,line:r.line,s:scheda(g,nm)}});if(!v.length)return null;
 v.sort((a,b)=>b.s.allenato.atterra-a.s.allenato.atterra);let b=v[0];const M=v.find(x=>x.line==='M');if(M&&M!==b&&M.s.allenato.atterra>=b.s.allenato.atterra-3)b=M;
 // chi raggiunge anche la finestra richiesta passa davanti a chi ha solo una percentuale più alta
 const okk=x=>{const q=C.need({name:n,deg:degOf(n),grab:conGrab});return x.s.allenato.atterra/100>=q.ok&&x.s.finestra.ampiezza>=q.w};if(!okk(b)){const alt=v.find(okk);if(alt)b=alt}
 return{b,altra:v.find(x=>x!==b)}};
const voce=(n,grab,suff,r,flipSide)=>{const g=r.b.g,s=flipSide?-1:1;return{nome:(flipSide?spec(n):n)+suff,linea:r.b.line,px:(g.px*s)||0,asse:g.ax||0,grab,g0:grab?g.g0:null,g1:grab?+g.g1.toFixed(3):null,brake:0,controrotazione:g.cb?{px:g.cb*s,da:g.c0,a:g.c1}:null,finestra:r.b.s.finestra,allenato:r.b.s.allenato,atteso:r.b.s.atteso,altraLinea:r.altra?{linea:r.altra.line,px:(r.altra.g.px*s)||0,asse:r.altra.g.ax,g1:r.altra.g.g1,finestra:r.altra.s.finestra.ampiezza,atterra:r.altra.s.allenato.atterra}:null}};
const lista=(nomi)=>{const trick=[],manca=[];for(const n of nomi)for(const cg of [0,1]){const r=fai(n,cg);if(!r){manca.push(n+(cg?' + grab':''));continue}for(const [id,suff] of GRABS){if(!!id!==!!cg)continue;trick.push(voce(n,id,suff,r));if(n.startsWith('Frontside'))trick.push(voce(n,id,suff,r,true))}}return{trick,manca}};
const main=lista(sensati);
const oltreNomi=[...new Set(out.filter(r=>!sensati.includes(r.name)&&r.ok>=.2).map(r=>r.name))];const oltre=lista(oltreNomi);
// ---- Stalled: stesso gesto più una controrotazione tenuta almeno 0,3 s nella prima parte del volo e poi lasciata
const stalled=[],mancaS=[];for(const n of sensati){if(!n.startsWith('Frontside'))continue;for(const cg of [0,1]){const r=by.get(n+'|'+cg);if(!r)continue;const nm='Stalled '+n+(cg?' Mute':'');let best=null;
 for(const x of r)for(const cb of [-120,-70])for(const c0 of [.3,.45])for(const d of [.45,.7,1])for(const dp of [0,4,-4])for(const dg of cg?[0,.15,-.15]:[0]){const g={...x.g,px:Math.max(11,Math.min(123,x.g.px+dp)),g1:x.g.g1+dg,cb,c0,c1:c0+d};if(m.jump(g).name!==nm)continue;const t=trained(m,g,nm,60,5).ok;if(!best||t>best.t+.03)best={t,g,line:x.line}}
 if(!best){mancaS.push('Stalled '+n+(cg?' + grab':''));continue}const g=affina(best.g,nm);const e={b:{g,line:best.line,s:scheda(g,nm)}};for(const [id,suff] of GRABS){if(!!id!==!!cg)continue;stalled.push(voce('Stalled '+n,id,suff,e));stalled.push(voce('Stalled '+n,id,suff,e,true))}}}
// ---- riepilogo
const R=t=>{const d=degOf(t.nome.replace(/ (Nose|Mute|Indy|Tail)$/,'')),q=C.need({name:t.nome,deg:d,grab:t.grab});return{d,ok:t.allenato.atterra>=q.ok*100,w:t.finestra.ampiezza>=q.w,p:d<1080||isFlip(t.nome)||t.allenato.perfetto<=45}};
const sotto=main.trick.filter(t=>{const x=R(t);return!(x.ok&&x.w&&x.p)});
const json={note:'px = trascinamento barra (+ Frontside, - Backside), asse = levetta, tempi in secondi di volo (airT), carica dal labbro -34 m, stacco 1,6 m prima del labbro. Nomi Frontside misurati, Backside speculari.',trick:main.trick,stalled,oltre1800:oltre.trick,nonOttenibili:[...main.manca,...mancaS],aCaso:{M:C.caso(m,'M'),L:C.caso(m,'L')}};
fs.writeFileSync(__dirname+'/catalogo.json',JSON.stringify(json,null,1));
console.log('trick',main.trick.length,'stalled',stalled.length,'oltre',oltre.trick.length,'| non ottenibili:',json.nonOttenibili.join(', ')||'nessuno');
console.log('sotto soglia:',sotto.filter(t=>t.nome.startsWith('Back')?0:1).map(t=>`${t.nome} ${t.linea} fin ${t.finestra.ampiezza} all ${t.allenato.atterra}% perf ${t.allenato.perfetto}%`).join('\n  ')||'nessuno');
const fasce={};for(const t of main.trick){const x=R(t),f=isFlip(t.nome)?'flip':t.nome.startsWith('Straight')?'dritto':x.d<=720?'<=720':x.d<=1080?'900-1080':x.d===1260?'1260':'1440+',k=f+(t.grab?' grab':' senza');(fasce[k]=fasce[k]||[]).push(t)}
for(const [k,l] of Object.entries(fasce)){const mm=f=>{const a=l.map(f);return Math.min(...a)+'-'+Math.max(...a)};console.log(k.padEnd(16),'finestra',mm(t=>t.finestra.ampiezza),'| allenato',mm(t=>t.allenato.atterra)+'%','| perfetti',mm(t=>t.allenato.perfetto)+'%','| linee',['M','L'].map(x=>x+':'+l.filter(t=>t.linea===x).length).join(' '))}
const qs={};main.trick.forEach(t=>qs[t.atteso.qualita]=(qs[t.atteso.qualita]||0)+1);console.log('qualità del gesto preciso',qs);
console.log('a caso',JSON.stringify(json.aCaso));console.timeEnd('tempo');
