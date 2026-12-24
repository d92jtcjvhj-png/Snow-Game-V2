// Versione per la partenza nuova (scena a piedi, cavalletti, scelta M/L). Uso: identico agli originali in lib/, con GAME=/percorso/index.html davanti.
// La differenza: g.parti('M'|'L') preme Gioca o Riprova, sceglie la linea appena si può e va avanti fino all'inizio della discesa (st.z circa 75).
const lib=require('../../../lib/drive.cjs');
// nella pagina: true se la discesa è partita. Funziona anche con meno animazioni e da una scheda finale aperta
const PARTI=()=>{window.__parti=(line)=>{const lab=window.__lab,$=id=>document.getElementById(id);let i=0;
 if(!$('title').hidden)$('start').click();else if(lab.stage.id==='run')$('retry').click();
 while(i++<900&&!lab.pickLine(line))window.__tick(1);while(i++<1500&&lab.stage.id!=='run')window.__tick(1);return lab.stage.id==='run'&&lab.line()===line}};
exports.PARTI=PARTI;
exports.game=async(opt={})=>{const g=await lib.game(opt);await g.pg.evaluate(PARTI);g.parti=async(line='M')=>{if(!await g.pg.evaluate(l=>window.__parti(l),line))throw Error('la discesa non parte: '+line)};return g};
