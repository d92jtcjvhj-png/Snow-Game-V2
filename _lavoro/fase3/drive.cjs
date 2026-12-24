// Versione per la partenza nuova (scena a piedi, cavalletti, scelta M/L). Uso: identico agli originali in lib/, con GAME=/percorso/index.html davanti.
// g.parti('M'|'L') preme Gioca o, dopo un salto, rimette subito il rider ai cavalletti (__lab.toGate, senza aspettare la seggiovia), sceglie la linea e va avanti fino all'inizio della discesa (st.z circa 75).
// g.giro('M'|'L') invece fa il ritorno vero: tiene premuto Spazio in seggiovia fino ai cavalletti, poi parte.
const lib=require('../../../lib/drive.cjs');
// nella pagina: true se la discesa è partita. Funziona anche con meno animazioni e da una scheda finale aperta
const PARTI=()=>{window.__parti=(line)=>{const lab=window.__lab,$=id=>document.getElementById(id);let i=0;
 if(!$('title').hidden)$('start').click();else if(lab.stage.id==='run'||lab.stage.id==='back')lab.toGate();
 while(i++<900&&!lab.pickLine(line))window.__tick(1);while(i++<1500&&lab.stage.id!=='run')window.__tick(1);return lab.stage.id==='run'&&lab.line()===line}};
exports.PARTI=PARTI;
exports.game=async(opt={})=>{const g=await lib.game(opt);await g.pg.evaluate(PARTI);g.parti=async(line='M')=>{if(!await g.pg.evaluate(l=>window.__parti(l),line))throw Error('la discesa non parte: '+line)};
 g.giro=async(line='M')=>{const ok=await g.pg.evaluate(line=>{const lab=window.__lab,key=t=>window.dispatchEvent(new KeyboardEvent(t,{code:'Space',key:' ',bubbles:true,cancelable:true}));let i=0;
  while(i++<200&&lab.stage.id==='run')window.__tick(1);key('keydown');while(i++<3000&&lab.stage.id==='back')window.__tick(1);key('keyup');while(i++<4000&&!lab.pickLine(line))window.__tick(1);while(i++<6000&&lab.stage.id!=='run')window.__tick(1);return lab.stage.id==='run'&&lab.line()===line},line);if(!ok)throw Error('il giro non si chiude: '+line)};return g};
