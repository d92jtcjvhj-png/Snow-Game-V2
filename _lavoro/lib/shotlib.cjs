const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const B=__dirname+'/node_modules/';
module.exports.open=async(file,opt={})=>{
 const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const cx=await br.newContext({viewport:opt.vp||{width:390,height:844},deviceScaleFactor:opt.dsf||1,hasTouch:!!opt.touch,isMobile:!!opt.touch,reducedMotion:opt.rm?'reduce':'no-preference'});
 const pg=await cx.newPage();const logs=[];
 pg.on('console',m=>logs.push(m.type()+': '+m.text()));pg.on('pageerror',e=>logs.push('PAGEERROR '+e.stack));
 await pg.route(/cdn\.jsdelivr\.net/,r=>{const m=r.request().url().match(/npm\/three@0\.187\.0\/(.*)$/);r.fulfill({contentType:'text/javascript',headers:{'access-control-allow-origin':'*'},body:fs.readFileSync(B+'three/'+m[1])})});
 await pg.route(/cdnjs\.cloudflare\.com/,r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync(B+'three-r128/build/three.min.js')}));
 await pg.goto('file://'+file,{waitUntil:'load'});
 return{br,cx,pg,logs}};
