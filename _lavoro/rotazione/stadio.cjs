// primo passo del catalogo diviso per linea e verso della levetta: node stadio.cjs M 1
const C=require('./cerca.cjs');const [l,s]=process.argv.slice(2);const {out}=C.studia({N:300,lines:[l],signs:[+s]});require('fs').writeFileSync(__dirname+`/stadio_${l}${s}.json`,JSON.stringify(out));
