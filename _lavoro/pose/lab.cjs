// banco pose: copia di prova del gioco con gli interni esposti + fogli di viste composti in pagina
const L='/tmp/claude-0/s/750120663453/scratchpad/lib/';const {game}=require(L+'drive.cjs'),J=require(L+'jump.cjs');const fs=require('fs');
const GAME=process.env.GAME||'/tmp/claude-0/s/750120663453/scratchpad/wt/pose/index.html';
const EXP=`window.__x={THREE,FLAT,flat,POSES,BIND,LIMB,ANKLE,SIDE,LEN,BONE,BONES,RIDER_SCALE,groundY,placeRider,resetAnim,applyRig,inkScale,sun,canvas,
 get groundY(){return groundY},get slopeAt(){return slopeAt},get T(){return T},get st(){return st},set st(v){st=v},get view(){return view},cam,camera,rider,anim,renderer,scene,quality,puffs,flakes,GRIP:typeof GRIP==='undefined'?null:GRIP,boardRise,Rig};\nwindow.__lab = {`;
const TOOLS=()=>{const X=window.__x,T=X.THREE,V=(x,y,z)=>new T.Vector3(x,y,z);
 const sheet=document.createElement('canvas');const ctx=()=>sheet.getContext('2d');
 window.__sheet=(cols,rows,s)=>{sheet.width=cols*s;sheet.height=rows*s;ctx().fillStyle='#fff';ctx().fillRect(0,0,sheet.width,sheet.height)};
 const cc=new T.PerspectiveCamera(30,1,.1,2000);
 // vista: {k:'game',zoom,crop} oppure {k:'close',dir:[x,y,z],frame:'board'|'world',dist,at:[..]}
 window.__view=(v,cx,cy,s,label)=>{const c=X.camera,r=X.renderer,pr=r.getPixelRatio(),W=innerWidth,H=innerHeight,ink=X.inkScale.value;let cam=c;r.setPixelRatio(1);r.setSize(s,s,false);
  const root=X.rider.root;root.updateMatrixWorld(true);
  if(v.k==='game'){cam=cc;const p=c.position.clone(),look=X.cam.look.clone(),q=c.quaternion.clone();const z=v.zoom||1;p.sub(look).multiplyScalar(z).add(look);cc.position.copy(p);cc.quaternion.copy(q);cc.fov=c.fov;cc.aspect=W/H;cc.near=.3;cc.far=1600;cc.clearViewOffset();cc.updateProjectionMatrix();cc.updateMatrixWorld(true);
   const ctr=root.localToWorld(V(-.1,.62,0)).project(cc),cr=v.crop||200;cc.setViewOffset(W,H,(ctr.x*.5+.5)*W-cr/2,(-ctr.y*.5+.5)*H-cr/2,cr,cr);cc.updateMatrixWorld(true);X.inkScale.value=2*Math.tan(c.fov*Math.PI/360)/H*2}
  else{cam=cc;const at=root.localToWorld(V(...(v.at||[-.1,.55,0]))),d=V(...v.dir).normalize();if(v.frame!=='world')d.applyQuaternion(root.quaternion);const up=V(0,1,0);if(v.frame!=='world')up.applyQuaternion(root.quaternion);if(Math.abs(d.dot(up))>.96)up.set(0,0,1).applyQuaternion(root.quaternion);
   cc.clearViewOffset();cc.fov=v.fov||30;cc.aspect=1;cc.near=.1;cc.position.copy(at).addScaledVector(d,v.dist||5.2);cc.up.copy(up);cc.lookAt(at);cc.up.set(0,1,0);cc.updateProjectionMatrix();cc.updateMatrixWorld(true);X.inkScale.value=2*Math.tan(cc.fov*Math.PI/360)/s*(v.ink||2.4)}
  if(window.__draw)window.__draw(X.scene,cam);else r.render(X.scene,cam);
  ctx().drawImage(X.canvas,cx*s,cy*s,s,s);if(label){ctx().font='13px sans-serif';ctx().fillStyle='#fff';ctx().fillRect(cx*s,cy*s,ctx().measureText(label).width+8,17);ctx().fillStyle='#000';ctx().fillText(label,cx*s+4,cy*s+13)}
  X.inkScale.value=ink;r.setPixelRatio(pr);r.setSize(W,H,false)};
 window.__png=()=>sheet.toDataURL('image/png')};
exports.open=async(o={})=>{const src=o.file||GAME,tmp=__dirname+'/.t_'+process.pid+'_'+Math.floor(Math.random()*1e6)+'.html';let s=fs.readFileSync(src,'utf8');if(!s.includes('window.__lab = {'))throw Error('lab');s=s.replace('window.__lab = {',()=>EXP);fs.writeFileSync(tmp,s);
 const g=await game({touch:true,...o,file:tmp});fs.unlinkSync(tmp);await g.pg.evaluate(TOOLS);
 g.sheet=(c,r,s)=>g.pg.evaluate(a=>window.__sheet(...a),[c,r,s]);g.view=(v,x,y,s,l)=>g.pg.evaluate(a=>window.__view(...a),[v,x,y,s,l]);
 g.png=async f=>fs.writeFileSync(f,Buffer.from((await g.pg.evaluate(()=>window.__png())).split(',')[1],'base64'));
 g.errs=()=>g.logs.filter(l=>!/GL Driver|GPU stall|swiftshader|Automatic fallback/i.test(l));return g};
exports.J=J;
exports.TRICKS={dritto:[0,0],frontside:[65,0],backside:[-65,0],cork:[65,.7],misty:[65,-.7],rodeo:[-65,-.7],frontflip:[0,.7],backflip:[0,-.7]};
exports.GRABS=['Mute','Indy','Nose','Tail'];
