// Cosa sta davanti e dietro al rider lungo tutto il percorso (raggi veri contro la scena). node copre.cjs [vp] [salti: M:60:0:gMute,...]  RM=1 movimento ridotto  PATH=1 stampa il percorso della camera
const {game,jump}=require('./avvio.cjs');
(async()=>{const vp=(process.argv[2]||'390x844').split('x').map(Number),J=(process.argv[3]||'M:60:0:gMute,M:-60:.6:gIndy,M:0:0:gNose,L:60:0:gMute,L:-100:-.7:gTail,L:0:.9:gIndy').split(',').map(s=>s.split(':'));
 const g=await game({touch:vp[0]<900,vp:{width:vp[0],height:vp[1]},dsf:1,rm:process.env.RM==='1'});await g.tick(5);
 await g.pg.evaluate(async()=>{const T=await import('three'),L=window.__lab,rc=new T.Raycaster(),t0=window.__tick,V=(x,y,z)=>new T.Vector3(x,y,z);let n=0;window.__log=[];
  const vis=m=>{for(let q=m;q;q=q.parent)if(!q.visible)return false;return true},mine=m=>{for(let q=m;q;q=q.parent)if(q===L.rider.root)return true;return false};
  const solid=[];L.scene.traverse(m=>{if(!m.isMesh||!m.geometry.attributes.position||mine(m))return;const mt=m.material;if(mt.isShaderMaterial&&!m.geometry.attributes.uv)return;if(m.renderOrder<=-6||mt.transparent)return;if(mt.side===1)return;const a=m.geometry.attributes;if(!(a.color||m.isInstancedMesh||a.uv))return;solid.push(m)});
  window.__solid=solid.map(m=>[m.type,m.geometry.attributes.position.count,m.material.type,!!m.geometry.attributes.wind]);
  const snow=(a,b)=>{const p=V();for(let i=1;i<60;i++){p.lerpVectors(a,b,i/60);if(p.y<L.heightAt(p.x,p.z)-.02)return true}return false};
  window.__tick=k=>{while(k-->0){t0(1);const s=window.__st();if(!window.__on||n++%3)continue;const a=L.anim,e=L.camera.position,P=solid.filter(vis);let f=0,sn=0;const who=[],back=[];const pts=[[0,1.65,0],[0,1.1,0],[0,.6,0],[0,.15,.55],[0,.15,-.55],[0,1,.45],[0,1,-.45]];
    const q=L.rider.root.quaternion;for(const c of pts){const t=V(...c).sub(V(0,.9,0)).applyQuaternion(q).add(V(0,.9,0)).add(a.pos),d=t.clone().sub(e),l=d.length();d.normalize();rc.set(e,d);rc.near=.05;rc.far=l+120;const h=rc.intersectObjects(P,false);
     const x=h.find(h=>h.distance<l-.7);if(x){f++;who.push([+x.point.x.toFixed(1),+x.point.z.toFixed(1),+x.distance.toFixed(1),x.object.geometry.attributes.wind?'vela':x.object.isInstancedMesh?'albero':'oggetto'])}if(snow(e,t.clone().addScaledVector(d,-.8)))sn++;
     const y=h.find(h=>h.distance>l+.7);if(y&&!x)back.push([+y.point.x.toFixed(0),+y.point.y.toFixed(0),+y.point.z.toFixed(0),+(y.distance-l).toFixed(0),y.object.geometry.attributes.wind?'vela':y.object.isInstancedMesh?'albero':'oggetto'])}
    window.__log.push({ph:a.phase,air:+(s.airT||0).toFixed(2),z:+a.pos.z.toFixed(1),x:+a.pos.x.toFixed(1),y:+a.pos.y.toFixed(1),e:[e.x,e.y,e.z].map(v=>+v.toFixed(1)),f,sn,who,back})}};
 });
 for(const [line,px,ax,grab] of J){await g.pg.evaluate(()=>{window.__log=[];window.__on=true});const r=await jump(g,{line,px:+px,ax:+ax,grab,g0:.25,g1:1.6});const l=await g.pg.evaluate(()=>{window.__on=false;return window.__log});
  const T=l.filter(f=>f.f),S=l.filter(f=>f.sn),B=l.filter(f=>f.back.length);console.log(`${line} ${px} ${ax} ${grab}: ${r.name} | fotogrammi ${l.length} | davanti: oggetti ${T.length}, neve ${S.length} | dietro entro 120 m: ${B.length}`);
  const g2={};for(const f of T){const k=f.ph+' '+f.who[0][3]+' x'+Math.round(f.who[0][0]/2)*2+' z'+Math.round(f.who[0][1]/3)*3;(g2[k]=g2[k]||[]).push(f.z)}for(const k in g2)console.log('   DAVANTI',k,'rider z',g2[k][0],'..',g2[k].at(-1),'x'+g2[k].length);
  if(S.length)console.log('   NEVE',S.map(f=>f.ph[0]+f.z).join(' ').slice(0,200));
  const g3={};for(const f of B)for(const b of f.back){const k=f.ph+' '+b[4]+' x'+Math.round(b[0]/4)*4+' z'+Math.round(b[2]/6)*6;(g3[k]=g3[k]||[]).push([f.z,b[3]])}for(const k in g3)if(g3[k].length>1)console.log('   dietro',k,'rider z',g3[k][0][0],'..',g3[k].at(-1)[0],'a',g3[k][0][1],'m, x'+g3[k].length);
  if(process.env.JSON_)(global.__all=global.__all||[]).push({line,px:+px,ax:+ax,l:l.map(({ph,air,x,y,z,e})=>({ph,air,x,y,z,e}))});
  if(process.env.PATH_)for(const f of l.filter((_,i)=>i%8===0))console.log('   ',f.ph,f.air,'rider',f.x,f.y,f.z,'camera',f.e.join(' '))}
 if(process.env.JSON_)require('fs').writeFileSync(process.env.JSON_,JSON.stringify(global.__all));
 console.log(g.logs.filter(l=>!/GL Driver|GPU stall/.test(l)));await g.br.close()})();
