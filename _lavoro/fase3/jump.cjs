// Versione per la partenza nuova (scena a piedi, cavalletti, scelta M/L). Uso: identico agli originali in lib/, con GAME=/percorso/index.html davanti.
// La differenza: g.parti('M'|'L') preme Gioca o rimette subito il rider ai cavalletti, sceglie la linea appena si può e va avanti fino all'inizio della discesa (st.z circa 75).
// Salto guidato nel gioco vero (comandi touch): await jump(g,{line:'L',px:60,ax:.5,grab:'gIndy',g0:.25,g1:1.6,brake:0,early:1.6,onFrame})
// px = trascinamento della barra (+ = Frontside, - = Backside; 10 px soglia, 120 = 100%), ax = levetta -1..1, g0/g1 = istanti (airT) di presa e rilascio.
const LIP=(g)=>g.pg.evaluate(()=>LINES[window.__lab.line()].PHYS.T.zLip);
exports.begin=async(g,line)=>{if(g.parti)await g.parti(line);else{await g.pg.evaluate(require('./drive.cjs').PARTI);await g.pg.evaluate(l=>window.__parti(l),line)}return LIP(g)};
exports.jump=async(g,o={})=>{const lip=await exports.begin(g,o.line||'M');const px=o.px||0;
 if(o.brake){await g.until('st.z>95');await g.pe('brakeBtn','pointerdown',300,630,4);await g.until('st.z>'+(95+o.brake));await g.pe('brakeBtn','pointerup',300,630,4)}
 await g.pg.evaluate(ax=>{const s=document.getElementById('stick').getBoundingClientRect(),R=s.width/2,y=s.top+R-(ax||0)*(R-16);window.__pe('stick','pointerdown',s.left+R,y,3);window.__pe('stick','pointerup',s.left+R,y,3)},o.ax||0);
 await g.until('st.z>'+(lip-34));await g.pe('zoneL','pointerdown',90,650);await g.pe('zoneL','pointermove',90+px,650);
 if(o.onApproach)await o.onApproach(g);
 await g.until('st.z>'+(lip-(o.early||1.6)));await g.pe('zoneL','pointerup',90+px,650);await g.until("st.phase=='air'");
 if(o.onPop)await o.onPop(g);
 if(o.grab){await g.until("st.airT>"+(o.g0??.25)+"||st.phase!='air'");await g.pe(o.grab,'pointerdown',330,740,2);if(o.onGrab)await o.onGrab(g);await g.until("st.airT>"+(o.g1??1.2)+"||st.phase!='air'");await g.pe(o.grab,'pointerup',330,740,2);if(o.onOpen)await o.onOpen(g)}
 await g.until("st.phase!='air'");if(o.onLand)await o.onLand(g);await g.until("st.phase=='done'||st.result");
 return g.pg.evaluate(()=>{const r=window.__st().result;return{name:r.name,quality:r.quality,airT:+r.airT.toFixed(2),errYaw:+r.errYaw.toFixed(1),errTilt:+r.errTilt.toFixed(1),efh:+r.efh.toFixed(2),kmh:+r.takeoffKmh.toFixed(1)}})};
