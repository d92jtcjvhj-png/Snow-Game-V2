// Versione per la partenza nuova (scena a piedi, cavalletti, scelta M/L). Uso: identico agli originali in lib/, con GAME=/percorso/index.html davanti.
// La differenza: g.parti('M'|'L') preme Gioca o rimette subito il rider ai cavalletti, sceglie la linea appena si può e va avanti fino all'inizio della discesa (st.z circa 75).
// Fogli di contatto: rifà ogni trick nel gioco vero e lo fotografa in 9 momenti dalla camera di gioco (o da vicino).
// GAME=... node fogli.cjs elenco.json cartella [righe per foglio=8] [ritaglio css=150] [parte/di] [vicino]
const {game}=require('./drive.cjs'),fs=require('fs');
const PAGE=()=>{
 const lab=window.__lab,T=THREE_=>0;let CW=150,CH=150,near=false;
 window.__sheet=(n,cw,isNear)=>{CW=cw;CH=Math.round(cw*1.06);near=isNear;const c=document.createElement('canvas');c.width=9*200+8;c.height=n*(212+22)+4;const x=c.getContext('2d');x.fillStyle='#14182f';x.fillRect(0,0,c.width,c.height);window.__sh={c,x,row:0};lab.renderer.setSize(CW,CH,false)};
 const cell=(col,txt)=>{const cam=lab.camera,r=lab.renderer,v=cam.view,W=innerWidth,H=innerHeight,p=lab.rider.root.position,m=lab.rider.root.matrixWorld.elements,up=.8;
  const w=cam.position.clone().set(p.x+m[4]*up,p.y+m[5]*up,p.z+m[6]*up),keep={...v};
  if(near){const cp=cam.position.clone(),q=cam.quaternion.clone(),f=cam.fov;const d=w.clone().sub(cp).normalize();cam.clearViewOffset();cam.fov=30;cam.aspect=CW/CH;cam.position.copy(w).addScaledVector(d,-7.2);cam.lookAt(w);cam.updateProjectionMatrix();cam.updateMatrixWorld();window.__draw(lab.scene,cam);cam.position.copy(cp);cam.quaternion.copy(q);cam.fov=f;cam.aspect=W/H}
  else{cam.clearViewOffset();cam.updateMatrixWorld();const s=w.project(cam),sx=(s.x*.5+.5)*W,sy=(-s.y*.5+.5)*H;cam.setViewOffset(W,H,sx-CW/2,sy-CH/2,CW,CH);window.__draw(lab.scene,cam)}
  cam.setViewOffset(keep.fullWidth||W,keep.fullHeight||H,keep.offsetX||0,keep.offsetY||0,keep.width||W,keep.height||H);cam.updateMatrixWorld();
  const {x,row}=window.__sh,X=4+col*200,Y=22+row*234;x.drawImage(r.domElement,X,Y,198,210);x.fillStyle='rgba(20,24,47,.72)';x.fillRect(X,Y+194,198,16);x.fillStyle='#fff';x.font='12px sans-serif';x.fillText(txt,X+4,Y+206)};
 const until=(f,max=4000)=>{let i=0;while(i++<max&&!f(window.__st()))window.__tick(1);return i<max};
 window.__trick=(o)=>{const pe=window.__pe,S=()=>window.__st();
  if(!window.__parti(o.line))throw Error('la discesa non parte');
  const lip=LINES[o.line].PHYS.T.zLip,st=document.getElementById('stick').getBoundingClientRect(),R=st.width/2,y=st.top+R-(o.ax||0)*(R-16);
  if(o.brake){until(s=>s.z>95);pe('brakeBtn','pointerdown',300,630,4);until(s=>s.z>95+o.brake);pe('brakeBtn','pointerup',300,630,4)}
  pe('stick','pointerdown',st.left+R,y,3);pe('stick','pointerup',st.left+R,y,3);
  until(s=>s.z>lip-34);pe('zoneL','pointerdown',90,650);pe('zoneL','pointermove',90+(o.px||0),650);until(s=>s.z>lip-(o.early||1.6));pe('zoneL','pointerup',90+(o.px||0),650);until(s=>s.phase==='air');
  const x=window.__sh.x,air=()=>S().phase==='air',row=window.__sh.row;let col=0,held=false,ctr=false;
  const g0=o.grab?(o.g0??.25):9,g1=o.grab?(o.g1??1.2):9,vyT=S().vy/9.9,F=(S().flight||{T:2.6}).T;
  const times=o.grab?[.1,Math.min(g0+.28,g1-.02),mid(g0+.28,g1-.04,.33),mid(g0+.28,g1-.04,.67),g1-.04,g1+.2]:[.1,F*.2,F*.36,F*.52,F*.68,F*.84];function mid(a,b,t){return a+(b-a)*t}
  times.sort((a,b)=>a-b);let near2=false,lastA=0;
  while(air()){const t=S().airT;if(o.grab&&!held&&t>g0&&t<g1){held=true;pe(o.grab,'pointerdown',330,740,2)}if(held&&t>=g1){held=false;pe(o.grab,'pointerup',330,740,2)}
   if(o.c0!==undefined){if(!ctr&&t>o.c0&&t<o.c1){ctr=true;pe('zoneL','pointerdown',90,650,5);pe('zoneL','pointermove',90+(o.cpx||0),650,5)}if(ctr&&t>=o.c1){ctr=false;pe('zoneL','pointerup',90,650,5)}}
   window.__tick(1);if(!air())break;while(col<times.length&&S().airT>=times[col]&&col<6){cell(col,times[col].toFixed(2)+'s');col++}
   if(!near2&&lab.anim.tGround<.09){near2=true;cell(6,'arrivo '+S().airT.toFixed(2)+'s')}}
  if(held)pe(o.grab,'pointerup',330,740,2);if(ctr)pe('zoneL','pointerup',90,650,5);
  window.__tick(9);cell(7,'+0,15s');window.__tick(45);cell(8,'+0,9s');until(s=>s.result);const r=S().result;
  x.fillStyle=r.quality==='crash'?'#ff8a7a':'#ffd23a';x.font='bold 15px sans-serif';x.fillText(`${row+1}. ${r.name}  [${r.quality}]  linea ${o.line}  ${r.airT.toFixed(2)}s  errore ${r.errYaw.toFixed(0)}°/${r.errTilt.toFixed(0)}°`+(o.name&&o.name!==r.name?`   ATTESO: ${o.name}`:''),6,16+row*234);
  window.__sh.row++;return{name:r.name,want:o.name,quality:r.quality,airT:r.airT,errYaw:r.errYaw,errTilt:r.errTilt}};
 window.__save=()=>window.__sh.c.toDataURL('image/jpeg',.9)};
module.exports={PAGE};
if(require.main===module)(async()=>{const [list,dir,rows='8',cw='150',part='1/1',nr]=process.argv.slice(2),all=JSON.parse(fs.readFileSync(list)),arr=Array.isArray(all)?all:all.trick,[a,b]=part.split('/').map(Number),n=+rows;fs.mkdirSync(dir,{recursive:true});
 const g=await game({touch:true,dsf:2});await g.pg.evaluate(PAGE);const out=[];
 for(let s=0;s*n<arr.length;s++){if(s%b!==a-1)continue;const chunk=arr.slice(s*n,s*n+n);await g.pg.evaluate(([n,c,v])=>window.__sheet(n,c,v),[chunk.length,+cw,nr==='vicino']);for(const o of chunk){const r=await g.pg.evaluate(o=>window.__trick(o),o);out.push(r)}
  fs.writeFileSync(`${dir}/foglio_${String(s+1).padStart(3,'0')}.jpg`,Buffer.from((await g.pg.evaluate(()=>window.__save())).split(',')[1],'base64'))}
 fs.writeFileSync(`${dir}/esiti_${a}.json`,JSON.stringify(out));const bad=out.filter(r=>r.want&&(r.want!==r.name||r.quality==='crash'));console.log(`${out.length} trick, nome diverso o caduta: ${bad.length}`,bad.slice(0,8).map(r=>`${r.want} -> ${r.name} ${r.quality}`),g.logs.filter(l=>!/GL Driver|GPU stall/.test(l)).slice(0,3));await g.br.close()})();
