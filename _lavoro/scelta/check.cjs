// controllo automatico: testa, tavola, bacino, mani contro bordi dello schermo e controlli, a ogni fotogramma
const {game}=require('./lib2.cjs');
const J=[['dritto',{}],['540 mute',{px:40,grab:'gMute'}],['720 indy lungo',{px:60,grab:'gIndy',g1:1.9}],['1440 tail',{px:110,grab:'gTail',g1:2.2}],['cork',{px:-60,ax:.6,grab:'gIndy',g1:1.5}],['misty nose',{px:70,ax:-1,grab:'gNose',g1:1.6}],['frontflip frenato',{ax:.7,brake:18}],['backflip',{ax:-1,grab:'gMute'}],['corto frenata lunga',{px:50,brake:45,grab:'gMute'}],['fortissimo freno',{px:-80,brake:70}],['senza pop',{nopop:1}],['pop presto',{px:60,early:9}],['ollie poi salto',{hop:120,px:40,grab:'gIndy'}],['ollie nella scelta',{hop:84,px:-40}],['cambio M/L',{pickAt:.4,pick2:[2.2,'X'],px:40}],['cambio al blocco',{pickAt:.4,pick2:[4.7,'X'],px:40}]];
(async()=>{const sizes=(process.argv[2]||'390x844').split(',');let bad=0;for(const sz of sizes){const [W,H]=sz.split('x').map(Number);const g=await game({touch:W<1000,vp:{width:W,height:H},rm:process.argv[3]=='rm'});const st=process.argv[3]=='notch'?47:0,sb=st?34:0;if(st)await g.pg.evaluate(([a,b])=>{const s=document.documentElement.style;s.setProperty('--st',a+'px');s.setProperty('--sb',b+'px');window.dispatchEvent(new Event('resize'))},[st,sb]);
 for(const line of ['M','L'])for(const [n,o0] of J){const o={...o0,line};if(o.pick2){o.line=line=='M'?'L':'M';o.pick2=[o.pick2[0],line]}
  const r=await g.pg.evaluate(o=>window.__run(o),o);const m={};const upd=(k,v,f)=>{if(!(k in m)||v<m[k][0])m[k]=[+v.toFixed(0),f.ph,f.z|0]};
  let hmin=1e9,vmax=0,clr=1e9,dv=0,prev=null,pv=null;
  for(const f of r.log){const P=Object.values(f.pts),x0=Math.min(...P.map(p=>p[0]))-5,x1=Math.max(...P.map(p=>p[0]))+5,y0=Math.min(...P.map(p=>p[1]))-5,y1=Math.max(...P.map(p=>p[1]))+5;
   upd('bordoSx',x0,f);upd('bordoDx',W-x1,f);upd('alto',y0,f);upd('basso',H-y1,f);
   // rettangoli dei controlli secondo la fase: distanza (negativa = coperto)
   const R=[];if(f.ph!='done'&&f.t>.02){R.push(['testiAlti',W/2-150,72+st,W/2+150,105+st]);if(f.ph=='air')R.push(['trick',W/2-95,116+st,W/2+95,152+st],...(f.z<=114?[]:[['bussola',0,(H>700?164:140)+st,122,(H>700?281:257)+st]]),['grab',W-182,H-206-sb,W-16,H-16]);if(f.ph=='ground'){R.push(['barra%',W/2-98,116+st,W/2+98,200+st],['freno',W-166,H-244-sb,W,H]);if(f.z<=114&&f.z>75.5)R.push(['pulsL',12,H-326-sb,160,H-260-sb],['pulsM',W-160,H-326-sb,W-12,H-260-sb])}}
   for(const[k,a,b,c,d]of R){const dx=Math.max(a-x1,x0-c),dy=Math.max(b-y1,y0-d);upd(k,Math.max(dx,dy),f)}
   const h=y1-y0-10;if(f.ph=='ground'&&f.z>120)hmin=Math.min(hmin,h);clr=Math.min(clr,f.clr);
   const c=f.cp,q=f.q;if(prev&&f.t>.05&&f.t>prev.t&&f.ph!='done'){const dq=2*Math.acos(Math.min(1,Math.abs(q[0]*prev.q[0]+q[1]*prev.q[1]+q[2]*prev.q[2]+q[3]*prev.q[3])))*180/Math.PI*60;vmax=Math.max(vmax,dq);if(pv!==null)dv=Math.max(dv,Math.abs(dq-pv));pv=dq}prev=f}
  const neg=Object.entries(m).filter(([k,v])=>v[0]<(k.startsWith('bordo')?6:0));bad+=neg.length;
  const air=r.log.filter(f=>f.ph=='air'&&f.z>170),vis=air.find(f=>f.vis);
  console.log(sz,line,n.padEnd(20),r.res.slice(0,4).join(' ').padEnd(44),'| min',Object.entries(m).map(([k,v])=>k+':'+v[0]).join(' '),'| h',hmin.toFixed(0),'neve',clr.toFixed(1),'rot°/s',vmax.toFixed(0),'strappo',dv.toFixed(1),'atterr. da',vis?vis.tG:'-',neg.length?'  <<<<< '+neg.map(([k,v])=>k+v.join('/')).join(' '):'')}
 const l=g.logs.filter(l=>!/GL Driver|GPU stall/.test(l));if(l.length)console.log(l);await g.br.close()}console.log('PROBLEMI',bad)})();
