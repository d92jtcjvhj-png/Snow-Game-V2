const {open}=require('./pagina.cjs'),fs=require('fs');(async()=>{const g=await open();await g.pg.evaluate(require('./sonda.cjs'));await g.pg.evaluate(require('./analisi.cjs'));
const o=JSON.parse(process.argv[2]),expr=process.argv[3];console.log(await g.pg.evaluate(([o,e])=>{const r=__misura(o);return new Function('F','r','o',e)(__F(),r,o)},[o,expr]));console.log(g.errs());await g.br.close()})()
