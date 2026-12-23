// stesso gesto a 30, 60 e 120 fps nel gioco vero: node fps.cjs elenco.json [uno ogni N]
const {game}=require('/tmp/claude-0/s/750120663453/scratchpad/lib/drive.cjs'),{PAGE,an}=require('./vel.cjs'),fs=require('fs');
(async()=>{const A=JSON.parse(fs.readFileSync(process.argv[2])).filter((_,i)=>i%(+process.argv[3]||1)===0);const g=await game({touch:true,dsf:1});await g.pg.evaluate(PAGE);let n=0,nome=0,q=0,peggio=0;const rank={crash:0,sketchy:1,clean:2,perfect:3},top=[[],[],[]];
 for(const o of A){const R=[];for(const [k,ms] of [1000/30,1000/60,1000/120].entries()){const r=await g.pg.evaluate(([o,m])=>window.__run(o,m),[o,ms]);const x=an(r,ms);R.push(x);top[k].push(Math.max(x.mid,x.end))}
  n++;const okN=R.every(r=>r.name===o.name),okQ=R.every(r=>r.q===R[0].q);nome+=okN;q+=okQ;if(R.some(r=>rank[r.q]<2))peggio++;if(!okN||R.some(r=>rank[r.q]<2))console.log(o.name,o.line,R.map(r=>`${r.name===o.name?'=':r.name} ${r.q} ${r.err.join('/')}`).join(' | '))}
 console.log(`${n} trick a 30/60/120 fps: nome uguale ${nome}, stessa qualità ${q}, meno che pulito in almeno uno ${peggio}`);console.log('errori pagina',g.logs.filter(l=>!/GL Driver|GPU stall/.test(l)).slice(0,3));await g.br.close()})();
