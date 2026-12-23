// Parte condivisa: apre il gioco (copia temporanea con gli interni esposti), rifà un trick e chiama un gancio a ogni fotogramma.
const L='/tmp/claude-0/s/750120663453/scratchpad/lib/';const {game}=require(L+'drive.cjs'),fs=require('fs');
const EXP=`window.__x={THREE,POSES,BIND,LIMB,ANKLE,SIDE,LEN,BONE,BONES,RIDER_SCALE,heightAt,get groundY(){return groundY},get slopeAt(){return slopeAt},get T(){return T},get st(){return st},get view(){return view},get SIM(){return SIM},
 cam,camera,rider,anim,renderer,scene,quality,puffs,input,boardRise,BOARD_W,BOARD_LEN,ribbonAt:null,inkScale,canvas,get hist(){return null}};\nwindow.__lab = {`;
exports.open=async(o={})=>{const src=o.file||process.env.GAME;if(!src)throw Error('manca GAME=/percorso/index.html');const tmp=__dirname+'/.t_'+process.pid+'_'+Math.floor(Math.random()*1e6)+'.html';let s=fs.readFileSync(src,'utf8');if(!s.includes('window.__lab = {'))throw Error('lab');s=s.replace('window.__lab = {',()=>EXP);fs.writeFileSync(tmp,s);
 let g;try{g=await game({touch:true,...o,file:tmp})}finally{fs.unlinkSync(tmp)}await g.pg.evaluate(GUIDA);g.errs=()=>g.logs.filter(l=>!/GL Driver|GPU stall|swiftshader|Automatic fallback/i.test(l));return g};
// window.__salto(voce, gancio): stessi comandi touch di fogli.cjs, gancio(momento) dopo ogni fotogramma dal primo in aria fino a "fine" + coda
const GUIDA=()=>{const X=window.__x,lab=window.__lab;
 const until=(f,max=6000)=>{let i=0;while(i++<max&&!f(window.__st()))window.__tick(1);return i<max};
 window.__salto=(o,hook,tail=30)=>{const pe=window.__pe,S=()=>window.__st();
  document.getElementById('title').hidden?document.getElementById('retry').click():document.getElementById('start').click();window.__tick(2);if(o.fase)window.__tick(1,o.fase);lab.pickLine(o.line);
  const lip=LINES[o.line].PHYS.T.zLip,sb=document.getElementById('stick').getBoundingClientRect(),R=sb.width/2,y=sb.top+R-(o.ax||0)*(R-16);
  if(o.brake){until(s=>s.z>95);pe('brakeBtn','pointerdown',300,630,4);until(s=>s.z>95+o.brake);pe('brakeBtn','pointerup',300,630,4)}
  pe('stick','pointerdown',sb.left+R,y,3);pe('stick','pointerup',sb.left+R,y,3);
  until(s=>s.z>lip-34);pe('zoneL','pointerdown',90,650);pe('zoneL','pointermove',90+(o.px||0),650);until(s=>s.z>lip-(o.early||1.6));pe('zoneL','pointerup',90+(o.px||0),650);
  const c={press:-1,rel:-1,held:false,n:0};let ctr=false;const g0=o.grab?(o.g0??.25):9,g1=o.grab?(o.g1??1.2):9;
  hook('prima',c);{let i=0;while(i++<600&&S().phase!=='air'){window.__tick(1);if(S().phase==='air')break;hook('rampa',c)}}
  const air=()=>S().phase==='air';hook('aria',c);
  while(air()){const t=S().airT;if(o.grab&&!c.held&&c.press<0&&t>g0&&t<g1){c.held=true;c.press=t;pe(o.grab,'pointerdown',330,740,2)}if(c.held&&t>=g1){c.held=false;c.rel=t;pe(o.grab,'pointerup',330,740,2)}
   if(o.c0!==undefined){if(!ctr&&t>o.c0&&t<o.c1){ctr=true;pe('zoneL','pointerdown',90,650,5);pe('zoneL','pointermove',90+(o.cpx||0),650,5)}if(ctr&&t>=o.c1){ctr=false;pe('zoneL','pointerup',90,650,5)}}
   window.__tick(1);if(air())hook('aria',c)}
  if(c.held){pe(o.grab,'pointerup',330,740,2);c.held=false}if(ctr)pe('zoneL','pointerup',90,650,5);
  hook('terra',c);let i=0;while(S().phase!=='done'&&i++<600){window.__tick(1);hook(S().phase==='done'?'fine':'terra',c)}
  for(i=0;i<tail;i++){window.__tick(1);hook('fine',c)}return S().result}};
