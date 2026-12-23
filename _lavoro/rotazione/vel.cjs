// velocità e inclinazione VISTE fotogramma per fotogramma: GAME=... node vel.cjs elenco.json fuori.json [passo ms=16.667]
// per ogni trick: massimo in volo (gradi/s) prima degli ultimi 0,45 s e negli ultimi 0,45 s, inclinazioni massime a ogni passaggio, primi fotogrammi a terra
const {game}=require('/tmp/claude-0/s/750120663453/scratchpad/lib/drive.cjs'),fs=require('fs');
const PAGE=()=>{const lab=window.__lab;window.__run=(o,ms)=>{const pe=window.__pe,S=()=>window.__st(),T=()=>window.__tick(1,ms);const until=(f,max=9000)=>{let i=0;while(i++<max&&!f(S()))T();return i<max};
 document.getElementById('title').hidden?document.getElementById('retry').click():document.getElementById('start').click();T();T();lab.pickLine(o.line);
 const lip=LINES[o.line].PHYS.T.zLip,st=document.getElementById('stick').getBoundingClientRect(),R=st.width/2,y=st.top+R-(o.ax||0)*(R-16);
 pe('stick','pointerdown',st.left+R,y,3);pe('stick','pointerup',st.left+R,y,3);
 until(s=>s.z>lip-34);pe('zoneL','pointerdown',90,650);pe('zoneL','pointermove',90+(o.px||0),650);until(s=>s.z>lip-(o.early||1.6));pe('zoneL','pointerup',90+(o.px||0),650);until(s=>s.phase==='air');
 let held=false,ctr=0;const g0=o.grab?(o.g0??.25):9,g1=o.grab?(o.g1??1.2):9,F=[];const V=lab.anim.pos.constructor;
 const rec=()=>{const q=lab.rider.root.quaternion,u=new V(0,1,0).applyQuaternion(q);F.push([S().phase==='air'?S().airT:-1,q.x,q.y,q.z,q.w,u.y,S().inv,lab.anim.tGround,S().spin?S().spin.tilt:0])};rec();
 while(S().phase==='air'){const t=S().airT;if(o.grab&&!held&&t>g0&&t<g1){held=true;pe(o.grab,'pointerdown',330,740,2)}if(held&&t>=g1){held=false;pe(o.grab,'pointerup',330,740,2)}
  if(o.c0!==undefined){if(!ctr&&t>o.c0&&t<o.c1){ctr=1;pe('zoneL','pointerdown',90,650,5);pe('zoneL','pointermove',90+(o.cpx||0),650,5)}if(ctr===1&&t>=o.c1){ctr=2;pe('zoneL','pointerup',90,650,5)}}
  T();rec()}
 if(held)pe(o.grab,'pointerup',330,740,2);if(ctr===1)pe('zoneL','pointerup',90,650,5);const nAir=F.length-1;for(let i=0;i<24;i++){T();rec()}
 until(s=>s.phase==='done');const r=S().result;
 return{name:r.name,q:r.quality,inv:r.inv,T:r.airT,errYaw:r.errYaw,errTilt:r.errTilt,F,nAir}}};
const an=(r,ms)=>{const {F,nAir}=r,dt=ms/1000,w=[];for(let i=1;i<F.length;i++){const a=F[i-1],b=F[i];w.push(2*Math.acos(Math.min(1,Math.abs(a[1]*b[1]+a[2]*b[2]+a[3]*b[3]+a[4]*b[4])))*57.2958/dt)}
 const T=F[nAir-1][0];let mid=0,end=0,first=0;for(let i=0;i<nAir-1;i++){const t=F[i+1][0];if(t<.35)first=Math.max(first,w[i]);else if(t<T-.45)mid=Math.max(mid,w[i]);else end=Math.max(end,w[i])}
 // passaggi: minimi locali di up
 const mins=[];for(let i=2;i<nAir-2;i++)if(F[i][5]<F[i-1][5]&&F[i][5]<=F[i+1][5]&&F[i][5]<.9)mins.push([+F[i][0].toFixed(2),Math.round(Math.acos(Math.max(-1,F[i][5]))*57.3)]);
 return{want:r.want,name:r.name,q:r.q,inv:r.inv,T:+r.T.toFixed(2),err:[+r.errYaw.toFixed(1),+r.errTilt.toFixed(1)],stacco:Math.round(first),mid:Math.round(mid),end:Math.round(end),giri:mins,terra:w.slice(nAir-3,nAir+6).map(Math.round)}};
module.exports={PAGE,an};
if(require.main===module)(async()=>{const [list,out,ms=16.6667]=process.argv.slice(2),A=JSON.parse(fs.readFileSync(list));const g=await game({touch:true,dsf:1});await g.pg.evaluate(PAGE);const res=[];const t0=Date.now();
 for(const o of A){const r=await g.pg.evaluate(([o,m])=>window.__run(o,m),[o,+ms]);r.want=o.name;res.push({...an(r,+ms),F:A.length<30?r.F.map(x=>x.map(v=>+v.toFixed(4))):undefined})}
 fs.writeFileSync(out,JSON.stringify(res));if(A.length<30)for(const r of res){const {F,...x}=r;console.log(JSON.stringify(x))}console.log(res.length,((Date.now()-t0)/1000).toFixed(0)+' s',g.logs.filter(l=>!/GL Driver|GPU stall/.test(l)).slice(0,5));await g.br.close()})();
