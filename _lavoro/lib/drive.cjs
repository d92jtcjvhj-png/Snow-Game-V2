// guida il gioco con un orologio virtuale: avanti veloce senza disegnare, poi scatta
const {open}=require('./shotlib.cjs');const {chromium}=require('playwright');const fs=require('fs');
const INIT=()=>{window.__now=1000;performance.now=()=>window.__now;window.__cbs=[];window.requestAnimationFrame=cb=>{window.__cbs.push(cb);return window.__cbs.length};
 window.__tick=(n=1,ms=1000/60)=>{while(n-->0){window.__now+=ms;const c=window.__cbs;window.__cbs=[];c.forEach(f=>f(window.__now))}};
 window.__until=(src,max=4000)=>{const f=new Function('st','lab','return '+src);let i=0;while(i++<max&&!f(window.__st(),window.__lab))window.__tick(1);return i<max};
 window.__pe=(id,type,x,y,pid=1)=>document.getElementById(id).dispatchEvent(new PointerEvent(type,{pointerId:pid,clientX:x,clientY:y,bubbles:true,cancelable:true,pointerType:'touch'}));
 window.__noRender=()=>{const r=(window.__lab.renderer);window.__draw=r.render.bind(r);r.render=()=>{}}};
module.exports.game=async(opt={})=>{const file=opt.file||process.env.GAME||(()=>{throw Error('manca GAME=/percorso/index.html')})();
 const o=await open('/dev/null',opt);await o.cx.addInitScript(INIT);await o.pg.goto('file://'+file,{waitUntil:'load'});
 await o.pg.waitForFunction(()=>window.__ready||window.__st&&!window.__lab,null,{polling:50,timeout:50000});
 o.pg.setDefaultTimeout(60000);await o.pg.evaluate(()=>{window.__lab.quality.lock=true;window.__noRender()});
 await o.pg.evaluate(()=>document.fonts.ready.then(()=>1));
 o.tick=(n)=>o.pg.evaluate(n=>window.__tick(n),n);o.until=(s,m)=>o.pg.evaluate(([s,m])=>window.__until(s,m),[s,m]);
 o.pe=(...a)=>o.pg.evaluate(a=>window.__pe(...a),a);
 o.shot=async(f,clip)=>{await o.pg.evaluate(()=>window.__draw(window.__lab.scene,window.__lab.camera));await o.pg.screenshot({path:f,clip})};
 o.info=()=>o.pg.evaluate(()=>{const r=window.__lab.renderer.info.render;return[r.calls,r.triangles]});
 return o};
