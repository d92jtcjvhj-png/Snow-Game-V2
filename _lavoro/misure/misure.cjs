// GAME=/percorso/index.html node misure.cjs elenco.json uscita.json [parte/di=1/1] [limite] [filtro nome]
// Rifà ogni trick dell'elenco nel gioco vero (comandi touch, orologio virtuale) e scrive una riga di numeri per trick. Nessun disegno: circa 0,3 s a trick.
const {open}=require('./pagina.cjs'),fs=require('fs');
(async()=>{const [list,out,part='1/1',lim,flt]=process.argv.slice(2),all=JSON.parse(fs.readFileSync(list)),[a,b]=part.split('/').map(Number);let arr=(Array.isArray(all)?all:all.trick).filter((_,i)=>i%b===a-1);if(flt)arr=arr.filter(o=>new RegExp(flt).test(o.name));if(+lim)arr=arr.slice(0,+lim);
 const t0=Date.now(),g=await open();await g.pg.evaluate(require('./sonda.cjs'));await g.pg.evaluate(require('./analisi.cjs'));const R=[];
 for(let i=0;i<arr.length;i+=8)R.push(...await g.pg.evaluate(L=>L.map(o=>window.__misura(o)),arr.slice(i,i+8)));
 fs.writeFileSync(out,JSON.stringify(R));console.log(`${part}: ${R.length} trick in ${((Date.now()-t0)/1000).toFixed(0)} s`,g.errs().slice(0,3));await g.br.close()})().catch(e=>{console.error(e);process.exit(1)});
