// casi limite misurati: cambio di grab in volo, presa subito dopo lo stacco, tenuta fino a terra, controrotazione, linea L, hop in switch
const {open,J}=require('./lab.cjs'),N=require('./num.cjs');(async()=>{const g=await open({file:process.argv[2]||undefined});await N.rec(g);const D=(id)=>g.pe(id,'pointerdown',330,740,2),U=(id)=>g.pe(id,'pointerup',330,740,2);
 const run=async(name,o,body)=>{await N.start(g);const lip=await J.begin(g,o.line||'M');await g.pg.evaluate(ax=>{const s=document.getElementById('stick').getBoundingClientRect(),R=s.width/2,y=s.top+R-(ax||0)*(R-16);window.__pe('stick','pointerdown',s.left+R,y,3);window.__pe('stick','pointerup',s.left+R,y,3)},o.ax||0);
  await g.until('st.z>'+(lip-34));await g.pe('zoneL','pointerdown',90,650);await g.pe('zoneL','pointermove',90+(o.px||0),650);await g.until('st.z>'+(lip-1.6));await g.pe('zoneL','pointerup',90+(o.px||0),650);await g.until("st.phase=='air'");
  await body();await g.until("st.phase=='done'");await g.tick(40);const L=await N.stop(g);const q=await g.pg.evaluate(()=>__st().result.quality);
  const s=N.sum(name,L,{n:5});const gaps=L.filter(f=>f.ph==='air'&&f.grab&&f.t>.35&&f.err===undefined).length;console.log(JSON.stringify(s).replace(/"/g,'').replace('low:','\n     low:'),q,'fotogrammi col bottone premuto e mano in viaggio:',gaps)};
 const at=t=>g.until('st.airT>'+t+"||st.phase!='air'");
 await run('cambio Mute>Indy>Nose>Tail',{},async()=>{let t=.3,p=null;for(const k of['gMute','gIndy','gNose','gTail','gMute']){await at(t);if(p)await U(p);await D(k);p=k;t+=.3}await at(t);await U(p)});
 await run('cambio Mute>Nose>Mute',{px:60},async()=>{let t=.3,p=null;for(const k of['gMute','gNose','gMute','gNose']){await at(t);if(p)await U(p);await D(k);p=k;t+=.3}await at(t);await U(p)});
 await run('raffica .08s',{},async()=>{let t=.2,p=null;for(const k of['gMute','gIndy','gNose','gTail','gIndy','gTail','gNose','gMute','gIndy','gTail','gMute','gNose']){await at(t);if(p)await U(p);await D(k);p=k;t+=.08}await at(t);await U(p)});
 await run('presa a 0.01',{},async()=>{await at(.01);await D('gIndy');await at(1);await U('gIndy')});
 for(const k of['gMute','gIndy','gNose','gTail'])await run('tenuto a terra '+k,{},async()=>{await at(.2);await D(k);await g.until("st.phase!='air'");await U(k)});
 for(const [k,px] of [['gMute',50],['gIndy',50],['gNose',50],['gTail',50],['gMute',-50],['gIndy',-50],['gNose',-50],['gTail',-50]])await run('controrotazione '+k+' '+px,{px},async()=>{await at(.2);await D(k);await at(.5);await g.pe('zoneL','pointerdown',90,650);await g.pe('zoneL','pointermove',90-Math.sign(px)*110,650);await at(1.4);await g.pe('zoneL','pointerup',90,650);await at(1.5);await U(k)});
 await run('controrotazione aperto',{px:50},async()=>{await at(.3);await g.pe('zoneL','pointerdown',90,650);await g.pe('zoneL','pointermove',-20,650);await at(1.4);await g.pe('zoneL','pointerup',90,650)});
 await run('dritto shifty',{},async()=>{await at(.3);await g.pe('zoneL','pointerdown',90,650);await g.pe('zoneL','pointermove',200,650);await at(.6);await D('gMute');await at(1);await g.pe('zoneL','pointermove',-20,650);await at(1.4);await U('gMute');await g.pe('zoneL','pointerup',90,650)});
 await run('L cork Indy',{line:'L',px:70,ax:.6},async()=>{await at(.25);await D('gIndy');await at(1.7);await U('gIndy')});
 await run('L backflip Tail',{line:'L',ax:-.8},async()=>{await at(.25);await D('gTail');await at(1.9);await U('gTail')});
 console.log(g.errs());await g.br.close()})()
