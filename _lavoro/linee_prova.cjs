// fattibilità: linee di salto generate da un numero (il giorno), giudicate dalla SIM. Non tocca il gioco.
const B=require('../gobba/base.cjs'),GAME=process.argv[2],N=+process.argv[3]||60;
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const q={},t0=Date.now();let ok=0,perG=[],air=[],top=[],scar={};const rows=[];
for(let d=0;d<N;d++){const r=rng(20261224+d),u=(a,b)=>a+(b-a)*r();
 const deck=u(8,26),ang=u(16,36),st=u(2,5),cu=u(6,11),mu=u(.0,.12),a0=u(30,38),a1=u(40,48),a2=u(50,58);
 const k=`{ deck: ${deck.toFixed(2)}, kStraight: ${st.toFixed(2)}, kCurve: ${cu.toFixed(2)}, kAng: ${ang.toFixed(2)} * Math.PI / 180, mu: ${mu.toFixed(3)}, land: [[0,${a0.toFixed(1)}],[15,${a1.toFixed(1)}],[20,${a2.toFixed(1)}]] }`;
 const ed=s=>{const m=s.match(/M: \{ id: 'M', x: -4\.6, kicker: \{[^}]*\}/);if(!m)throw Error('linea');return s.replace(m[0],`M: { id: 'M', x: -4.6, kicker: ${k}`)};
 let why='';const best={};let sa=null;
 try{const m=B.make(ed,GAME),T=m.LINES.M.PHYS.T;let at=0,zl=0;sa=m.jump({line:'M',px:0},(s)=>{at=s.airT;zl=s.z});const Q=sa&&sa.quality;q[Q]=(q[Q]||0)+1;
  const past=zl-T.zKnuckle;if(past<1)why='corto';else if(past>38)why='lungo';else if(!['perfect','clean'].includes(Q))why='dritto '+Q;
  if(!why){for(let px=11;px<=121;px+=2)for(const G of[null,.6,.9,1.2,1.6,2,2.4]){if(G&&G>at)continue;const x=m.jump({line:'M',px,...(G?{grab:'gMute',g1:G}:{})});if(x&&['perfect','clean'].includes(x.quality)){const D=Math.abs(x.deg||0);best[D]=(best[D]||0)+1}}
   const n=Object.keys(best).filter(D=>D>0).length;if(n<3)why='pochi trick'}
  if(!why){ok++;air.push(at);top.push(Math.max(...Object.keys(best).map(Number)));rows.push([d,deck.toFixed(1),ang.toFixed(0),at.toFixed(2),past.toFixed(0),Object.keys(best).join('/')])}
 }catch(e){why='errore '+e.message}
 if(why)scar[why]=(scar[why]||0)+1}
const mm=a=>a.length?Math.min(...a).toFixed(2)+'-'+Math.max(...a).toFixed(2):'';
console.log('linee',N,'buone',ok,'scartate',JSON.stringify(scar),'| aria',mm(air),'| rotazione massima',mm(top),'| ms per linea',((Date.now()-t0)/N).toFixed(0));
const h={};top.forEach(t=>h[t]=(h[t]||0)+1);console.log('rotazione più grande per linea',JSON.stringify(h));rows.slice(0,12).forEach(r=>console.log('giorno',r[0],'tavolo',r[1],'m labbro',r[2],'° aria',r[3],'s atterra',r[4],'m',r[5]));
