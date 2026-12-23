// film.cjs elenco.json fuori.jpg [vicino|gioco] [px cella] [dist|ritaglio]  -> una riga per caso, celle ai momenti chiesti + metriche per fotogramma
const {game}=require('/tmp/claude-0/s/750120663453/scratchpad/lib/drive.cjs'),fs=require('fs');
const PAGE=()=>{
 const lab=window.__lab,DR=[['hip',.17],['chest',.17],['head',.20],['knee',.10],['el',.08],['wr',.08],['ha',.08]];
 window.__film=(o,near,PX,D,cols)=>{const S=()=>window.__st(),tick=()=>{window.__tick(1);meter()},pe=window.__pe,cam=lab.camera,r=lab.renderer,H=Math.round(PX*1.06);
  const c=document.createElement('canvas');c.width=cols*(PX+3);c.height=H+20;const x=c.getContext('2d');x.fillStyle='#14182f';x.fillRect(0,0,c.width,c.height);let col=0;const PU=[];lab.scene.traverse(q=>{if(q.isPoints)PU.push(q)});PU.forEach(q=>q.visible=!o.senza);
  const cw=near?PX:D,ch=near?H:Math.round(D*1.06);r.setSize(cw,ch,false);
  const PT=[];lab.scene.traverse(q=>{if(q.isPoints&&q.material.uniforms&&q.material.uniforms.h)PT.push(q.material.uniforms.h)});const setH=(f,hh)=>{const v=hh/(2*Math.tan(f*Math.PI/360));PT.forEach(u=>u.value=v)};
  const cell=(txt)=>{const v={...cam.view},W=innerWidth,HH=innerHeight,p=lab.rider.root.position,m=lab.rider.root.matrixWorld.elements,up=.8,w=cam.position.clone().set(p.x+m[4]*up,p.y+m[5]*up,p.z+m[6]*up);
   if(near){const cp=cam.position.clone(),q=cam.quaternion.clone(),f=cam.fov,d=w.clone().sub(cp).normalize();if(o.dir){d.set(...o.dir).normalize()}cam.clearViewOffset();cam.fov=30;cam.aspect=cw/ch;cam.position.copy(w).addScaledVector(d,-(o.dist||D));cam.lookAt(w);cam.updateProjectionMatrix();cam.updateMatrixWorld();setH(30,ch*devicePixelRatio);window.__draw(lab.scene,cam);cam.position.copy(cp);cam.quaternion.copy(q);cam.fov=f;cam.aspect=W/HH}
   else{cam.clearViewOffset();cam.updateMatrixWorld();const s=w.project(cam),sx=(s.x*.5+.5)*W,sy=(-s.y*.5+.5)*HH;cam.setViewOffset(W,HH,sx-cw/2,sy-ch/2,cw,ch);setH(cam.fov,HH*devicePixelRatio);window.__draw(lab.scene,cam)}
   cam.setViewOffset(v.fullWidth||W,v.fullHeight||HH,v.offsetX||0,v.offsetY||0,v.width||W,v.height||HH);cam.updateMatrixWorld();
   const X=col*(PX+3);x.drawImage(r.domElement,X,18,PX,H);x.fillStyle='rgba(20,24,47,.72)';x.fillRect(X,18+H-15,PX,15);x.fillStyle='#fff';x.font='11px sans-serif';x.fillText(txt,X+3,18+H-4);col++};
  // metriche
  const M={scatto:[],sotto:[9,'',0],qstep:[0,0]};let P1=null,P2=null,q1=null,landT=null,clk=0;
  function meter(){const s=S(),R=lab.rider.rig,mw=lab.rider.root.matrixWorld,o0=lab.anim.pos,cur={},V3=o0.constructor;
   const pts=[['testa',R.head,.2],['bacino',R.hip,.17],['petto',R.chest,.17],['manoN',R.ha[0],.08],['manoT',R.ha[1],.08],['ginN',R.knee[0],.1],['ginT',R.knee[1],.1],['gomN',R.el[0],.08],['gomT',R.el[1],.08],['punta',new V3(0,.06,.8),0],['coda',new V3(0,.06,-.8),0]];
   const tag=s.phase==='air'?'aria '+s.airT.toFixed(2):landT!==null?'dopo '+(clk-landT).toFixed(2):s.phase+' z'+s.z.toFixed(0);
   for(const [n,p,rad] of pts){const w=p.clone().applyMatrix4(mw);const gy=w.y-lab.heightAt(w.x,w.z)-rad*1.25*.7;if(n!=='punta'&&n!=='coda'&&gy<M.sotto[0])M.sotto=[+gy.toFixed(2),n,tag];cur[n]=w.sub(o0)}
   if(P2)for(const n in cur){const j=cur[n].clone().sub(P1[n]).sub(P1[n].clone().sub(P2[n])).length();if(j>.16&&s.z>84)M.scatto.push([+j.toFixed(2),n,tag])}
   P2=P1;P1=cur;const q=lab.anim.q;if(q1){const a=2*Math.acos(Math.min(1,Math.abs(q.dot(q1))))*180/Math.PI;if(a>M.qstep[0])M.qstep=[+a.toFixed(1),tag]}q1=q.clone();clk+=1/60}
  const until=(f,max=4000)=>{let i=0;while(i++<max&&!f(S()))tick();return i<max};
  document.getElementById('title').hidden?document.getElementById('retry').click():document.getElementById('start').click();window.__tick(2);lab.pickLine(o.line);
  const lip=LINES[o.line].PHYS.T.zLip,st=document.getElementById('stick').getBoundingClientRect(),RR=st.width/2,y=st.top+RR-(o.ax||0)*(RR-16);
  const shots=[...o.shots];let big=false,ph='ground';
  // sequenza di comandi
  const E=[];const at=(f,d)=>E.push({f,d});
  if(o.brake){at(s=>s.z>95,()=>pe('brakeBtn','pointerdown',300,630,4));at(s=>s.z>95+o.brake,()=>pe('brakeBtn','pointerup',300,630,4))}
  if(o.oz){at(s=>s.phase==='ground'&&s.z>o.oz-6,()=>{pe('zoneL','pointerdown',90,650);pe('zoneL','pointermove',90+(o.opx||0),650)});at(s=>s.z>o.oz,()=>pe('zoneL','pointerup',90+(o.opx||0),650));if(o.ob)at(s=>s.phase==='air'&&s.airT>.1,()=>{pe('zoneL','pointerdown',90,650);pe('zoneL','pointermove',90+o.ob,650)});if(o.ob)at(s=>s.phase!=='air',()=>pe('zoneL','pointerup',90+o.ob,650));at(s=>s.phase==='ground',()=>{})}
  at(s=>s.z>Math.min(lip-36,140)&&s.phase==='ground',()=>{pe('stick','pointerdown',st.left+RR,y,3);pe('stick','pointerup',st.left+RR,y,3)});
  if(!o.nohold){at(s=>s.z>lip-34&&s.phase==='ground',()=>{pe('zoneL','pointerdown',90,650);pe('zoneL','pointermove',90+(o.px||0),650)});
   if(o.late===undefined)at(s=>s.z>lip-(o.early||1.6),()=>pe('zoneL','pointerup',90+(o.px||0),650));else at(s=>s.phase==='air'&&s.airT>=o.late,()=>pe('zoneL','pointerup',90+(o.px||0),650))}
  const A=(o.ev||[]).map(e=>({...e})),B=(o.bar||[]).map(e=>({...e}));
  let ei=0,guard=0,land=null;
  while(guard++<3000){const s=S();while(ei<E.length&&E[ei].f(s)){E[ei].d();ei++}
   big=s.phase==='air'&&s.takeoff&&s.takeoff.onKicker;
   if(big){for(const e of A)if(!e.done&&s.airT>=e.t){e.done=1;pe(e.id,e.up?'pointerup':'pointerdown',330,740,2)}
    for(const b of B){if(!b.on&&s.airT>=b.t0){b.on=1;pe('zoneL','pointerdown',90,650,5);pe('zoneL','pointermove',90+b.px,650,5)}if(b.on===1&&s.airT>=b.t1){b.on=2;pe('zoneL','pointerup',90,650,5)}}}
   tick();const n=S();
   if(land===null&&(n.phase==='ride'||n.phase==='crash')){land=clk;landT=clk;for(const id of ['gNose','gMute','gIndy','gTail'])if(o.lascia!==0)pe(id,'pointerup',330,740,2)}
   const isBig=n.phase==='air'&&n.takeoff&&n.takeoff.onKicker;
   for(let i=0;i<shots.length;i++){const h=shots[i];if(h.done)continue;let ok=false,tx='';
    if(h.lip!==undefined&&n.phase==='ground'&&lip-n.z<=h.lip){ok=true;tx='labbro -'+h.lip}
    if(h.z!==undefined&&n.z>=h.z){ok=true;tx='z '+h.z}
    if(h.o!==undefined&&n.phase==='air'&&!isBig&&n.airT>=h.o){ok=true;tx='ollie '+h.o}
    if(h.t!==undefined&&isBig&&n.airT>=h.t){ok=true;tx=n.airT.toFixed(2)+'s'}
    if(h.g!==undefined&&isBig&&lab.anim.tGround<=h.g){ok=true;tx='-'+h.g+' ('+n.airT.toFixed(2)+')'}
    if(h.p!==undefined&&land!==null&&clk-land>=h.p){ok=true;tx='+'+h.p+(n.phase==='crash'?' caduta':'')}
    if(ok){h.done=1;cell(tx)}}
   if(shots.every(h=>h.done)&&n.phase==='done')break;if(land!==null&&clk-land>4)break}
  if(!S().result)until(s=>s.result,3000);until(s=>s.phase==='done',400);for(const i of [1,5])pe('zoneL','pointerup',90,650,i);for(const id of ['gNose','gMute','gIndy','gTail'])pe(id,'pointerup',330,740,2);pe('brakeBtn','pointerup',300,630,4);if(L_())pe('zoneL','pointerup',90,650);function L_(){return lab.input.barHeld}
  const R=S().result||{};x.fillStyle=R.quality==='crash'?'#ff8a7a':'#ffd23a';x.font='bold 13px sans-serif';x.fillText(`${o.tag||o.name||''}  =>  ${R.name} [${R.quality}] ${R.note||''}  linea ${o.line} ${(R.airT||0).toFixed(2)}s  err ${(R.errYaw||0).toFixed(0)}/${(R.errTilt||0).toFixed(0)}  efh ${(R.efh||0).toFixed(1)}`,4,13);
  M.scatto.sort((a,b)=>b[0]-a[0]);M.scatto=M.scatto.slice(0,6);
  return{img:c.toDataURL('image/png'),res:{tag:o.tag,nome:R.name,q:R.quality,nota:R.note,tip:R.tip,airT:+(R.airT||0).toFixed(2),err:[+(R.errYaw||0).toFixed(1),+(R.errTilt||0).toFixed(1)],efh:+(R.efh||0).toFixed(2),...M}}}};
module.exports={PAGE};
if(require.main===module)(async()=>{const [list,out,mode='vicino',px='240',d='7.2']=process.argv.slice(2),arr=JSON.parse(fs.readFileSync(list));
 const g=await game({touch:true,dsf:2});await g.pg.evaluate(PAGE);const cols=Math.max(...arr.map(o=>o.shots.length)),tmp=[],log=[];
 for(const [i,o] of arr.entries()){const r=await g.pg.evaluate(([o,n,p,d,c])=>window.__film(o,n,p,d,c),[o,mode==='vicino',+px,+d,cols]);const f=out.replace(/\.\w+$/,'')+`_${i}.png`;fs.writeFileSync(f,Buffer.from(r.img.split(',')[1],'base64'));tmp.push(f);log.push(r.res);console.log(JSON.stringify(r.res))}
 fs.writeFileSync(out.replace(/\.\w+$/,'')+'.json',JSON.stringify(log,null,1));const e=g.logs.filter(l=>!/GL Driver|GPU stall/.test(l));if(e.length)console.log('LOG',e.slice(0,3));await g.br.close();
 require('child_process').execFileSync('python3',['-c',`import sys
from PIL import Image
a=[Image.open(f).convert('RGB') for f in sys.argv[2:]];w=max(i.width for i in a);h=sum(i.height for i in a);c=Image.new('RGB',(w,h));y=0
for i in a:c.paste(i,(0,y));y+=i.height
c.save(sys.argv[1],quality=92)`,out,...tmp]);tmp.forEach(f=>fs.unlinkSync(f))})();
