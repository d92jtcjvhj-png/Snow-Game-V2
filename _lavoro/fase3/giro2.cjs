// giro intero con un trick vero sulla versione unita: S, volo, seggiovia con scheda, cavalletti
const G=require('../f4-curva/gioca.cjs'),T=require('../f4-curva/trick.json');
(async()=>{const[,,name,dt0,out,w=390,h=844]=process.argv,t=T.find(t=>t.name===name);if(!t)throw Error('trick?');const g=await G.game({touch:!(+w>+h),dsf:1,w:+w,h:+h,width:+w,height:+h,vp:{width:+w,height:+h}}),pg=g.pg;
 const err=[];pg.on('console',m=>m.type()==='error'&&err.push(m.text()));pg.on('pageerror',e=>err.push(String(e)));
 await pg.evaluate(G.PAGE);const o={...t,dt0:+dt0,t0:G.right(t.line,t.brake)-0};console.log(JSON.stringify(await pg.evaluate(o=>window.__go(o),o)));
 let now=0;const Z=[.1,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18.5,20,21];
 for(let i=0;i<Z.length;i++){const n=Math.round((Z[i]-now)*60);await pg.evaluate(n=>{for(let i=0;i<n;i++)window.__tick(1)},n);now=Z[i];await g.shot(`${out}_${String(i).padStart(2,'0')}.png`)}
 console.log(JSON.stringify(await pg.evaluate(()=>({stage:window.__lab.stage.id,over:[...document.querySelectorAll('#rRows div')].map(d=>d.textContent)}))),'errori',err.length,err[0]||'');await g.br.close()})().catch(e=>{console.error(e);process.exit(1)});
