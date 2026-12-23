process.env.GAME=process.env.GAME||'/tmp/claude-0/s/750120663453/scratchpad/wt/r2-rotazione/index.html';
const {game}=require('/tmp/claude-0/s/750120663453/scratchpad/lib/drive.cjs'),{salto}=require('./salto.cjs');const J=require('./catalogo.json');
(async()=>{const g=await game({touch:true});const find=n=>[...J.trick,...J.stalled].find(t=>t.nome===n);const D=__dirname;
 let t=find('Frontside Triple Cork 1440 Indy');t={...t,linea:'L',...(t.linea==='L'?{}:{px:t.altraLinea.px,asse:t.altraLinea.asse,g1:t.altraLinea.g1})};
 console.log(await salto(g,t,{onApproach:async g=>{await g.tick(20);await g.shot(D+'/s1.png')},onGrab:async g=>{await g.tick(12);await g.shot(D+'/s2.png')},onOpen:async g=>{await g.tick(4);await g.shot(D+'/s4.png')},onLand:async g=>{await g.tick(3);await g.shot(D+'/s5.png')}}));await g.tick(30);await g.shot(D+'/s6.png');
 // fotogramma con "Apri ora!"
 const {begin}=require('/tmp/claude-0/s/750120663453/scratchpad/lib/jump.cjs');let seq=[],last='';await salto(g,{...t,g1:99},{onGrab:async g=>{for(let i=0;i<400;i++){await g.tick(1);const [m,p,a]=await g.pg.evaluate(()=>[document.getElementById('msg').textContent,window.__st().phase,+window.__st().airT.toFixed(2)]);if(p!=='air')break;if(m!==last){seq.push(a+' '+m);if(m==='Apri ora!'&&!seq.shot){seq.shot=1;await g.shot(D+'/s3.png')}last=m}}}});console.log(seq.join(' | '));
 console.log(g.logs.filter(l=>!/GL Driver|GPU stall/.test(l)));await g.br.close()})();
