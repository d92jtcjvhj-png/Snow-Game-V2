// il suggerimento "Apri ora!" è onesto? Giocatore che carica a caso, tiene il grab e apre al primo 'now' con riflessi veri
const {make}=require('./base.cjs'),{rng,gauss}=require('./cerca.cjs');const m=make(process.env.PROVA);const r=rng(11);const N=+process.argv[2]||1500;
for(const line of ['M','L']){const S=m.LINES[line].SIM,seq={perfect:0,clean:0,sketchy:0,crash:0},anti={n:0,crash:0};let never=0,short=0,runs=0,tog=[],same=0,ns=0,calls=0;const bad=[],hist={};
 for(let i=0;i<N;i++){const flip=i%6===0;const g={line,px:flip?0:(r()<.5?-1:1)*(11+r()*112),ax:flip?(r()<.5?-1:1)*(.2+.8*r()):r()<.4?0:(r()*2-1),grab:'gIndy',g0:.2+r()*.2,g1:99,tl:.009+r()*.17};
  // passata 1: tiene fino in fondo e registra il suggerimento a ogni fotogramma
  const log=[];m.jump(g,(st,S,k)=>{if(k&1||!st.grabbing)return;const b=JSON.stringify(st.spin);const t=process.hrtime.bigint();const h=S.openHint(st);ns+=Number(process.hrtime.bigint()-t);calls++;if(i<20&&JSON.stringify(st.spin)!==b)throw Error('openHint tocca lo stato');log.push([st.airT,h])});
  let a=0,sw=0;for(let k=1;k<=log.length;k++)if(k===log.length||(log[k][1]==='now')!==(log[k-1][1]==='now')){const d=(k-a)/60;if(k<log.length&&a>0){runs++;if(d<.09){short++;hist[Math.round(d*60)]=(hist[Math.round(d*60)]||0)+1;if(bad.length<6)bad.push([line,g.px.toFixed(1),g.ax.toFixed(2),log[a][0].toFixed(2),log[a][1],d.toFixed(3)])}sw++}a=k}
  tog.push(sw);
  const f=log.find(x=>x[1]==='now');if(!f){never++;continue}
  const x=m.jump({...g,g1:f[0]+Math.max(.08,.18+.04*gauss(r))});seq[x.quality]++;
  // apre quando NON lo dice, dopo l'apice
  const w=log.filter(x=>x[1]!=='now'&&x[0]>.95);if(w.length){const p=w[Math.floor(r()*w.length)];anti.n++;if(m.jump({...g,g1:p[0]+.18}).quality==='crash')anti.crash++}}
 const n=N-never;console.log(line,'segue il primo "Apri ora!":',Object.entries(seq).map(([k,v])=>k+' '+(v/n*100).toFixed(1)+'%').join(', '),'| mai suggerito',(never/N*100).toFixed(1)+'%','| apre quando non lo dice: cade',(anti.crash/anti.n*100).toFixed(0)+'%','| cambi medi per volo',(tog.reduce((a,b)=>a+b)/N).toFixed(1),'fasi <0,09 s:',short+'/'+runs,'| costo',(ns/calls/1e3).toFixed(1)+' us','durate brevi in fotogrammi',JSON.stringify(hist));if(bad.length)console.log(bad.map(x=>x.join(' ')).join('\n'))}
