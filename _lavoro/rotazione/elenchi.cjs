// trick.json, extra.json e tutti_extra.json per i fogli, con lo stesso ordine di quelli del capo ma con i gesti della fisica nuova.
// Con il grab usa il gesto "presa lunga" di lungo.cjs (rilascio 0,2 s dopo "Apri ora!"); se per quel nome non esiste resta quello del catalogo.
const fs=require('fs'),{make}=require('./base.cjs'),m=make();const J=JSON.parse(fs.readFileSync('catalogo.json'));
let lungo={};for(const f of fs.readdirSync('.').filter(f=>/^lungo_\d+\.json$/.test(f)))Object.assign(lungo,JSON.parse(fs.readFileSync(f)));
const C=new Map([...J.trick,...J.stalled,...J.oltre1800].map(t=>[t.nome,t]));const Q={crash:0,sketchy:1,clean:2,perfect:3};
const fronte=n=>n.replace('Backside','Frontside').replace('Rodeo','Misty').replace(/ (Nose|Indy|Tail)$/,' Mute');
const n3=x=>+x.toFixed(3);let usati=0,corti=[],mancano=[];
// il 5x 2520 chiede di aprirsi presto: gesto trovato con meglio.cjs
const voce=n=>{if(/5x (Cork|Misty|Rodeo) 2520/.test(n)){const s=/Backside/.test(n)?-1:1;return{name:n,line:'L',px:120*s,ax:/Cork/.test(n)?.5:-.5,grab:C.get(n).grab,g0:.25,g1:2.4,brake:0}}const t=C.get(n);if(!t){mancano.push(n);return null}const s=/Backside/.test(n)?-1:1;
 if(t.grab&&!/^Stalled/.test(n)){const l=['M','L'].map(k=>[k,lungo[fronte(n)+'|'+k]]).filter(x=>x[1]);
  // linea del catalogo, salvo che la presa lunga lì riesca molto meno
  l.sort((a,b)=>(b[1].ok??1)+(b[0]===t.linea?.12:0)-(a[1].ok??1)-(a[0]===t.linea?.12:0));const g=l[0]&&l[0][1];
  if(g&&(g.ok===undefined||g.ok>=.45)){usati++;return{name:n,line:l[0][0],px:g.px*s||0,ax:g.ax||0,grab:t.grab,g0:.25,g1:n3(g.g1),brake:0}}corti.push(n)}
 const o={name:n,line:t.linea,px:t.px||0,ax:t.asse||0,grab:t.grab||null};if(t.grab){o.g0=t.g0;o.g1=t.g1}o.brake=0;if(t.controrotazione){o.c0=n3(t.controrotazione.da);o.c1=n3(t.controrotazione.a);o.cpx=t.controrotazione.px}return o};
const prova=(L,f)=>{const q={};let nomi=0,sotto=[];for(const o of L){const r=m.jump({line:o.line,px:o.px,ax:o.ax,grab:o.grab,g0:o.g0,g1:o.g1,cb:o.cpx,c0:o.c0,c1:o.c1,early:1.6});q[r.quality]=(q[r.quality]||0)+1;if(r.name!==o.name)nomi++;if(Q[r.quality]<2)sotto.push(o.name)}
 fs.writeFileSync(f,JSON.stringify(L));console.log(f,L.length,JSON.stringify(q),'nomi diversi',nomi,'meno che pulito',sotto.length,sotto.slice(0,12).join(', '))};
const da=f=>JSON.parse(fs.readFileSync('../capo/'+f)).map(o=>voce(o.name)).filter(Boolean);
prova(da('trick.json'),'trick.json');const u1=usati,c1=[...new Set(corti.map(fronte))];console.log('presa lunga:',u1,'| solo presa corta:',c1.length,c1.join(', '));
prova(da('extra.json'),'extra.json');prova(da('tutti_extra.json'),'tutti_extra.json');console.log('mancano',new Set(mancano).size,[...new Set(mancano)].slice(0,20).join(', '));
