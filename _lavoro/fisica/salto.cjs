// Come lib/jump.cjs ma con la controrotazione in aria: await salto(g,voce) dove voce è una riga di catalogo.json (trick, stalled, oltre1800)
const {begin}=require('/tmp/claude-0/s/750120663453/scratchpad/lib/jump.cjs');
exports.salto=async(g,o,h={})=>{const lip=await begin(g,o.linea),px=o.px||0;
 await g.pg.evaluate(ax=>{const s=document.getElementById('stick').getBoundingClientRect(),R=s.width/2,y=s.top+R-(ax||0)*(R-16);window.__pe('stick','pointerdown',s.left+R,y,3);window.__pe('stick','pointerup',s.left+R,y,3)},o.asse||0);
 await g.until('st.z>'+(lip-34));await g.pe('zoneL','pointerdown',90,650);await g.pe('zoneL','pointermove',90+px,650);
 if(h.onApproach)await h.onApproach(g);
 await g.until('st.z>'+(lip-1.6));await g.pe('zoneL','pointerup',90+px,650);await g.until("st.phase=='air'");if(h.onPop)await h.onPop(g);
 const ev=[];if(o.grab){ev.push([o.g0,async()=>{await g.pe(o.grab,'pointerdown',330,740,2);if(h.onGrab)await h.onGrab(g)}],[o.g1,async()=>{await g.pe(o.grab,'pointerup',330,740,2);if(h.onOpen)await h.onOpen(g)}])}
 const c=o.controrotazione;if(c)ev.push([c.da,async()=>{await g.pe('zoneL','pointerdown',190,650);await g.pe('zoneL','pointermove',190+c.px,650);if(h.onBrake)await h.onBrake(g)}],[c.a,async()=>{await g.pe('zoneL','pointerup',190+c.px,650)}]);
 ev.sort((a,b)=>a[0]-b[0]);for(const [t,f] of ev){await g.until(`st.airT>${t}||st.phase!='air'`);await f()}
 await g.until("st.phase!='air'");if(h.onLand)await h.onLand(g);await g.until("st.phase=='done'");await g.tick(2);
 return g.pg.evaluate(()=>{const r=window.__st().result;return{name:r.name,quality:r.quality,airT:+r.airT.toFixed(2),errYaw:+r.errYaw.toFixed(1),errTilt:+r.errTilt.toFixed(1),efh:+r.efh.toFixed(2),deg:Math.round(r.realDeg),note:r.note,tip:r.tip}})};
