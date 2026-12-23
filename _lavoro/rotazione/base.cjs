// motore di prova: rifà il salto coi soli comandi, senza browser. Stessa sequenza di jump.cjs (2 passi SIM per fotogramma)
// come lib/sim.cjs ma con new Function invece di vm: dieci volte più svelto
const fs=require('fs');const load=(file,edit)=>{const s=fs.readFileSync(file,'utf8'),a=s.indexOf('// Snow prototype physics'),b=s.indexOf('</script>',a);return new Function('const module={};'+edit(s.slice(a,b))+';return LINES')()};
const GAME=process.env.GAME||'/tmp/claude-0/s/750120663453/scratchpad/wt/r2-rotazione/index.html';
const DT=1/120,GR={gNose:[1,0,1],gMute:[1,0,0],gIndy:[0,0,0],gTail:[0,1,0]};
const clone=(o)=>{const c={...o};c.takeoff=o.takeoff&&{...o.takeoff};c.grabTimes={...o.grabTimes};c.spin=o.spin&&{...o.spin};c.pending=o.pending&&{...o.pending};return c};
const pxOff=(px)=>{const a=Math.max(0,Math.abs(px)-10)/110;return a<=0?0:Math.sign(px)*Math.min(1,.1+.9*a)};
// stessa matematica, forme più svelte (controllate da veloce() in fondo): hypot -> radice, quaternione -> formula chiusa per l'inversione
const fast=(s)=>{const a='const up = qRot(airQuat(st), [0, 1, 0]);';if(!s.includes(a))throw Error('riga inversioni cambiata');return 'const hyp3=(a,b,c=0)=>Math.sqrt(a*a+b*b+c*c);\n'+s.replace(/Math\.hypot/g,'hyp3').replace(a,"const up = [0, s2.mode==='flip' ? Math.cos(s2.theta*DEG) : s2.mode==='none' ? 1 : (1+Math.cos(2*s2.tilt*DEG))/2 + (1-Math.cos(2*s2.tilt*DEG))/2*Math.cos(s2.phi*DEG)];")};
exports.make=(edit,file=GAME,slow)=>{
 const ed=edit||(x=>x),LINES=load(file,s=>slow?ed(s):fast(ed(s))),cache={};
 const start=(line,brake=0,tol=false)=>{const key=line+brake+tol;if(cache[key])return clone(cache[key]);
  const l=LINES[line],S=l.SIM,T=l.PHYS.T;const st=S.create({tolerance:tol});st.laneX=l.x;const inp={stickX:0,stickY:0,barHeld:false,barOff:0,grabF:false,grabR:false,axis:0,brake:false};
  let i=0;while(st.z<T.zLip-9){inp.brake=!!brake&&st.z>95&&st.z<95+brake;inp.barHeld=st.z>T.zLip-34;S.step(st,inp,DT);if(++i>9999)throw Error('fermo')}
  cache[key]=st;return clone(st)};
 // g: {line,px,ax,grab,g0,g1,brake,early(m) | tl(s prima del labbro),c0,c1,cb(barra in aria, px)}
 const jump=(g,hook)=>{const l=LINES[g.line||'M'],S=l.SIM,T=l.PHYS.T,st=start(g.line||'M',g.brake,g.tol);
  const inp={stickX:0,stickY:0,barHeld:true,barOff:pxOff(g.px||0),grabF:false,grabR:false,axis:Math.abs(g.ax||0)<.2?0:Math.max(-1,Math.min(1,g.ax)),brake:false};
  const z1=g.tl!==undefined?null:T.zLip-(g.early??1.6);let i=0;
  while(st.phase==='ground'){if(z1!==null){if(!(i&1)&&st.z>z1)inp.barHeld=false}else if((T.zLip-st.z)/(st.s*.93)<=g.tl)inp.barHeld=false;S.step(st,inp,DT);if(++i>5000)throw Error('mai staccato')}
  inp.barHeld=false;inp.barOff=0;const G=g.grab&&GR[g.grab],g0=g.g0??.25,g1=g.g1??1.2;i=0;
  while(st.phase==='air'){if(!(i&1)){const on=G&&st.airT>g0&&st.airT<=g1;inp.grabF=!!(on&&G[0]);inp.grabR=!!(on&&!G[0]);inp.stickX=on?G[1]:0;inp.stickY=on?G[2]:0;
    if(g.cb){const c=st.airT>g.c0&&st.airT<=(g.c1??99);inp.barHeld=c;inp.barOff=c?pxOff(g.cb):0}}
   if(hook)hook(st,S,i);S.step(st,inp,DT);if(++i>2000)throw Error('mai atterrato')}
  return st.result||st.hop};
 return{LINES,jump,start,clone}};
exports.pxOff=pxOff;exports.GR=GR;
