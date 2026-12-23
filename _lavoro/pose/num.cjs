// misura fotogramma per fotogramma: contatto palmo-lamina, compenetrazioni fra capsule, gomiti, testa, scatti, neve
const {open,J,GRABS,TRICKS}=require('./lab.cjs');const fs=require('fs');
const REC=()=>{const X=window.__x,T=X.THREE,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),R=X.rider.rig;
 const t0=window.__tick;window.__tick=(n=1,ms)=>{while(n-->0){t0(1,ms);window.__rec&&window.__rec()}};
 // distanza fra segmenti
 const seg=(p1,q1,p2,q2)=>{const d1=q1.clone().sub(p1),d2=q2.clone().sub(p2),r=p1.clone().sub(p2),a=d1.dot(d1)+1e-9,e=d2.dot(d2)+1e-9,f=d2.dot(r),c=d1.dot(r),b=d1.dot(d2),den=a*e-b*b;let s=den>1e-9?Math.min(1,Math.max(0,(b*f-c*e)/den)):0,t=(b*s+f)/e;if(t<0){t=0;s=Math.min(1,Math.max(0,-c/a))}else if(t>1){t=1;s=Math.min(1,Math.max(0,(b-c)/a))}return p1.clone().addScaledVector(d1,s).distanceTo(p2.clone().addScaledVector(d2,t))};
 const caps=()=>{const o={};for(const i of[0,1]){o['uarm'+i]=[R.sh[i].clone().lerp(R.el[i],.35),R.el[i],.078];o['farm'+i]=[R.el[i],R.wr[i],.068];o['hand'+i]=[R.wr[i],R.ha[i],.055];o['thigh'+i]=[R.hipJ[i].clone().lerp(R.knee[i],.3),R.knee[i],.100];o['shin'+i]=[R.knee[i],X.ANKLE[i].clone().add(V(-.02,.04,0)),.100];o['boot'+i]=[X.ANKLE[i].clone().add(V(-.10,-.19,0)),X.ANKLE[i].clone().add(V(.03,-.10,0)),.065]}
  o.belly=[R.hip,R.chest,.165];o.chest=[R.chest,R.neck.clone().lerp(R.chest,.3),.155];o.head=[R.head,R.head,.175];return o};
 const pairs=[];for(const i of[0,1])for(const a of['uarm','farm','hand'])for(const b of['thigh0','thigh1','shin0','shin1','boot0','boot1','belly','chest','head'])if(!(a==='uarm'&&b==='chest'))pairs.push([a+i,b]);
 pairs.push(['farm0','farm1'],['hand0','hand1'],['hand0','farm1'],['hand1','farm0'],['uarm0','farm1'],['uarm1','farm0'],['thigh0','head'],['thigh1','head'],['shin0','shin1'],['thigh0','thigh1'],['thigh0','chest'],['thigh1','chest'],['shin0','chest'],['shin1','chest']);
 const m=new T.Matrix4(),binv=X.rider.mesh.skeleton.boneInverses;
 const J3=['hip','chest','neck','head'],J2=['knee','el','wr','sh'];
 window.__start=()=>{window.__log=[];let pr=null,pv=null;window.__rec=()=>{const st=X.st,a=X.anim,h=a.hold||null;const f={ph:a.phase,t:+(X.view.airT||0).toFixed(3),at:+a.t.toFixed(3),grab:st.curGrab,tg:+a.tGround.toFixed(2)};
  // contatto vero: osso della mano applicato al punto del palmo in posa neutra
  if(h)for(const i of[0,1]){const k=h[i];if(k.w>=1&&k.s>=1){const b=X.LIMB(i).hand,p=X.BIND.ha[i].clone().applyMatrix4(X.rider.bones[b].matrixWorld.clone().multiply(binv[b])).applyMatrix4(X.rider.root.matrixWorld.clone().invert());f.err=p.distanceTo(X.POSES[k.to].edge)*X.RIDER_SCALE;f.held=k.to}}
  const c=caps();let pen=[];for(const[A,B]of pairs){const d=seg(c[A][0],c[A][1],c[B][0],c[B][1])-c[A][2]-c[B][2];if(d<-.03)pen.push([A,B,+(-d).toFixed(3)])}f.pen=pen;
  f.el=[0,1].map(i=>{const u=R.sh[i].clone().sub(R.el[i]),v=R.wr[i].clone().sub(R.el[i]);return Math.round(u.angleTo(v)*57.3)});f.kn=[0,1].map(i=>Math.round(R.hipJ[i].clone().sub(R.knee[i]).angleTo(X.ANKLE[i].clone().sub(R.knee[i]))*57.3));
  f.leg=[0,1].map(i=>+R.hipJ[i].distanceTo(X.ANKLE[i]).toFixed(3));f.st=[0,1].map(i=>+(R.sh[i].distanceTo(R.wr[i])/(X.LEN.upper+X.LEN.fore)).toFixed(3));
  const cq=R.q[3].clone().invert(),lk=R.look.clone().applyQuaternion(cq);f.hy=Math.round(Math.atan2(lk.z,-lk.x)*57.3);f.hp=Math.round(Math.asin(Math.max(-1,Math.min(1,lk.y)))*57.3);
  f.hs=+Math.min(R.head.distanceTo(R.sh[0]),R.head.distanceTo(R.sh[1])).toFixed(3);
  // scatti: accelerazione dei giunti nel riferimento della tavola (cm per fotogramma^2) e della radice
  const pts={};for(const k of J3)pts[k]=R[k].clone();for(const k of J2)for(const i of[0,1])pts[k+i]=R[k][i].clone();pts.root=X.rider.root.position.clone().sub(a.pos);const qs={};for(const[k,i]of[['farm0',13],['farm1',22],['hand0',14],['hand1',23],['head',5],['chest',3],['uarm0',11],['uarm1',20],['shin0',9],['shin1',18]])qs[k]=X.rider.bones[i].quaternion.clone();qs.root=X.rider.root.quaternion.clone();
  if(pr&&!f.first){let mx=[0,''],mv=[0,''];const vel={};for(const k in pts){vel[k]=pts[k].clone().sub(pr.pts[k]);const v=vel[k].length()*125;if(v>mv[0])mv=[+v.toFixed(1),k];if(pv){const ac=vel[k].distanceTo(pv[k])*125;if(ac>mx[0])mx=[+ac.toFixed(1),k]}}f.acc=mx;f.vel=mv;let mr=[0,''];for(const k in qs){const an=qs[k].angleTo(pr.qs[k])*57.3;if(an>mr[0])mr=[+an.toFixed(0),k]}f.rot=mr;pv=vel}
  pr={pts,qs};
  // punto più basso del corpo rispetto alla neve
  let low=9;for(const[k,r]of[['hip',.17],['chest',.17],['neck',.1],['head',.19]]){const p=R[k].clone().applyMatrix4(X.rider.root.matrixWorld);low=Math.min(low,p.y-r*1.25-X.groundY(p.z))}for(const i of[0,1])for(const[k,r]of[['knee',.1],['el',.075],['wr',.07],['ha',.06]]){const p=R[k][i].clone().applyMatrix4(X.rider.root.matrixWorld);const d=p.y-r*1.25-X.groundY(p.z);if(d<low){low=d;f.lowk=k+i}}f.low=+low.toFixed(3);
  window.__log.push(f)}}};
exports.rec=async g=>{await g.pg.evaluate(REC)};
exports.start=g=>g.pg.evaluate(()=>window.__start());exports.stop=g=>g.pg.evaluate(()=>{window.__rec=null;return window.__log});
// riassunto di un salto
exports.sum=(name,L,o={})=>{const air=L.filter(f=>f.ph==='air'),held=L.filter(f=>f.err!==undefined);const pen={};for(const f of L)for(const[A,B,d]of f.pen){const k=(f.held?'* ':'  ')+A+'-'+B;if(!pen[k]||pen[k][0]<d)pen[k]=[d,f.ph,f.ph==='air'?f.t:f.at,(pen[k]?.[3]||0)+1];else pen[k][3]++}
 const mx=(k,F=L)=>F.reduce((m,f)=>f[k]&&f[k][0]>m[0]?[f[k][0],f[k][1],f.ph,f.ph==='air'?f.t:f.at]:m,[0]);
 const first=air.find(f=>f.err!==undefined);
 return{name,err:held.length?+(100*Math.max(...held.map(f=>f.err))).toFixed(2):null,held:held.length,t0:first?.t,elb:held.length?[Math.min(...held.map(f=>f.el[f.held==='Mute'||f.held==='Nose'?0:1])),Math.max(...held.map(f=>f.el[f.held==='Mute'||f.held==='Nose'?0:1]))]:null,elMin:Math.min(...L.map(f=>Math.min(...f.el))),st:Math.max(...L.map(f=>Math.max(...f.st))),sth:held.length>25?Math.max(...held.slice(20,-1).map(f=>f.st[f.held==='Mute'||f.held==='Nose'?0:1])):null,leg:Math.max(...L.map(f=>Math.max(...f.leg))),acc:mx('acc'),vel:mx('vel'),rot:mx('rot'),head:[Math.max(...L.map(f=>Math.abs(f.hy))),Math.min(...L.map(f=>f.hp)),Math.max(...L.map(f=>f.hp))],hs:Math.min(...L.map(f=>f.hs)),low:L.reduce((m,f)=>f.low<m[0]?[f.low,f.lowk,f.ph,f.ph==='air'?f.t:f.at]:m,[9]),pen:Object.entries(pen).filter(e=>e[1][0]>(o.pen||.045)).sort((a,b)=>b[1][0]-a[1][0]).slice(0,o.n||6).map(([k,v])=>k+' '+v.join('/'))}};
if(require.main===module)(async()=>{const g=await open({file:process.argv[2]||undefined});await exports.rec(g);
 const only=process.argv[3];for(const T in TRICKS)for(const G of GRABS){if(only&&!only.split(',').includes(T)&&!only.split(',').includes(G))continue;await exports.start(g);const r=await J.jump(g,{line:'M',px:TRICKS[T][0],ax:TRICKS[T][1],grab:'g'+G,g0:.15,g1:1.35});const s=exports.sum(T+' '+G,await exports.stop(g));console.log(JSON.stringify(s).replace(/"/g,''),r.quality)}
 console.log(g.errs());await g.br.close()})();
