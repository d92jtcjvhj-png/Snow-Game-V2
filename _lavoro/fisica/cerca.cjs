// Per ogni nome di trick (lato Frontside, l'altro è speculare) cerca il gesto migliore e misura finestra e giocatore allenato.
// uso: node cerca.cjs [veloce]   oppure  require('./cerca.cjs').studia({edit,lines,N})
const {make}=require('./base.cjs');
const Q={crash:0,sketchy:1,clean:2,perfect:3};
const rng=(s)=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const gauss=(r)=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(2*Math.PI*r());
const SIG={px:3,g1:.07,g0:.07,ax:.03,tl:.18};
const noisy=(g,r)=>({...g,px:g.px+SIG.px*gauss(r),ax:g.ax+SIG.ax*gauss(r),g0:Math.max(.02,g.g0+SIG.g0*gauss(r)),g1:g.g1+SIG.g1*gauss(r),c0:g.c0===undefined?undefined:g.c0+SIG.g0*gauss(r),c1:g.c1===undefined?undefined:g.c1+SIG.g1*gauss(r),tl:.009+r()*(SIG.tl-.009)});
const bare=(r)=>r.grab?r.name.slice(0,-r.grab.length-1):r.name;
const degOf=(n)=>{const m=n.match(/(\d+)$/);return m?+m[1]:/flip/.test(n)?(/Triple/.test(n)?1080:/Double/.test(n)?720:360):0};
const trained=(m,g,name,N=400,seed=1)=>{const r=rng(seed);let ok=0,perf=0,clean=0,crash=0;for(let i=0;i<N;i++){const x=m.jump(noisy(g,r));if(x.quality==='crash')crash++;if(x.quality!=='crash'&&x.name===name){ok++;if(x.quality==='perfect')perf++;if(x.quality!=='sketchy')clean++}}return{ok:ok/N,perf:perf/N,clean:clean/N,crash:crash/N}};
// intervallo continuo attorno al valore scelto
const span=(m,g,name,key,step,lo,hi)=>{const good=(v)=>{const x=m.jump({...g,[key]:v});return x.quality!=='crash'&&x.name===name};if(!good(g[key]))return[0,0];let a=g[key],b=a;while(a-step>=lo&&good(a-step))a-=step;while(b+step<=hi&&good(b+step))b+=step;return[+a.toFixed(3),+b.toFixed(3)]};
const wideG1=(m,g,name)=>{const T=m.jump(g).airT;return span(m,g,name,'g1',.01,(g.g0??.25)+.02,T)};
const widePx=(m,g,name)=>span(m,g,name,'px',.5,0,130);  // oltre 120 la barra è a fondo scala: il dito può sbagliare senza danno
const AX=[.22,.3,.38,.46,.52,.56,.6,.64,.7,.76,.82,.88,.94,1];
const table=(m,line,grab,ax,g0=.25)=>{const T=m.jump({line}).airT+.1,cells=[],pxs=[],g1s=[];for(let p=11;p<=124;p+=grab?2:1)pxs.push(p);if(grab)for(let t=g0+.17;t<T;t+=.04)g1s.push(t);else g1s.push(0);
 for(const px of pxs)for(const g1 of g1s){const x=m.jump({line,px,ax,grab,g0,g1,tl:.09});cells.push([bare(x),Q[x.quality]])}return{pxs,g1s,cells,line,ax,grab,g0}};
const smoothScore=(t,k)=>{ // media pesata con gli errori del giocatore, su carica e rilascio
 const P=t.pxs.length,G=t.g1s.length,dp=t.pxs[1]-t.pxs[0],dg=G>1?t.g1s[1]-t.g1s[0]:1,wp=[],wg=[];for(let i=-4;i<=4;i++)wp.push(Math.exp(-.5*(i*dp/3)**2));for(let i=-6;i<=6;i++)wg.push(G>1?Math.exp(-.5*(i*dg/.1)**2):i?0:1);
 const by=new Map();t.cells.forEach(([n,q],i)=>{if(q>0){if(!by.has(n))by.set(n,new Float64Array(P*G));by.get(n)[i]=1+.02*q}});
 for(const [n,a] of by){const tmp=new Float64Array(P*G);let best=-1,bi=0;for(let i=0;i<P;i++)for(let j=0;j<G;j++){let s=0,w=0;for(let d=-4;d<=4;d++){const u=Math.min(P-1,i+d);const v=wp[d+4];w+=v;if(u>=0)s+=v*a[u*G+j]}tmp[i*G+j]=s/w}
  for(let i=0;i<P;i++)for(let j=0;j<G;j++){let s=0,w=0;for(let d=-6;d<=6;d++){const v=wg[d+6];w+=v;const u=j+d;if(u>=0&&u<G)s+=v*tmp[i*G+u]}if(s/w>best){best=s/w;bi=i*G+j}}
  if(best>.05)k(n,best,{line:t.line,px:t.pxs[Math.floor(bi/G)],ax:t.ax,grab:t.grab,g0:t.g0,g1:+t.g1s[bi%G].toFixed(3)})}};
exports.studia=({edit,lines=['M','L'],N=400,grabs=['gMute',null],signs=[1,-1],axs=AX,only,top=3}={})=>{const m=make(edit),cand=new Map(),add=(n,s,g)=>{if(only&&!only(n))return;const K=n+'|'+(g.grab||'')+'|'+g.line;if(!cand.has(K))cand.set(K,[]);cand.get(K).push([s,g])};
 for(const line of lines)for(const grab of grabs){for(const ax of [0,...axs.flatMap(a=>signs.map(s=>a*s))])for(const g0 of grab?[.25,.6]:[.25]){if(g0>.3&&ax)continue;smoothScore(table(m,line,grab,ax,g0),add)}
  // flip e salto dritto: niente carica, conta la levetta
  for(const s of signs)for(let a=.2;a<=1.0001;a+=.02)for(let g1=grab?.45:0;g1<(grab?3.5:.01);g1+=.1){const g={line,px:0,ax:+(a*s).toFixed(2),grab,g0:.25,g1:+g1.toFixed(2)},x=m.jump(g);if(x.quality!=='crash')add(bare(x),1-Math.max(x.errTilt,x.errYaw)/60,g)}
  {const g={line,px:0,ax:0,grab,g0:.25,g1:1.2};add('Straight air',1,g)}}
 const out=[];for(const [K,l] of cand){const [n,gr,line]=K.split('|');l.sort((a,b)=>b[0]-a[0]);let best=null;const seen=[];for(const [,g] of l){if(seen.length>=(/flip/.test(n)?12:top))break;if(/flip/.test(n)&&seen.some(h=>Math.abs(h.ax-g.ax)<.03&&Math.abs(h.g1-g.g1)<.15))continue;seen.push(g);const nm=n+(g.grab?' Mute':''),t=trained(m,g,nm,150,3);if(!best||t.ok+.1*t.perf>best.t.ok+.1*best.t.perf)best={g,t}}
  const nm=n+(best.g.grab?' Mute':''),t=trained(m,best.g,nm,N,7),x=m.jump({...best.g,tl:.09});const w=best.g.grab?wideG1(m,best.g,nm):/flip/.test(n)?span(m,best.g,nm,'ax',.01,.2,1):widePx(m,best.g,nm);
  out.push({name:n,deg:degOf(n),grab:best.g.grab,line,g:best.g,...t,win:+(w[1]-w[0]).toFixed(2),w,q:x.quality,at:x.airT})}
 return{m,out}};
Object.assign(exports,{rng,gauss,noisy,bare,degOf,trained,span,wideG1,widePx,SIG,Q,AX});
exports.caso=(m,line,N=6000,seed=5)=>{ // giocatore che preme a caso
 const r=rng(seed);const o={};for(let i=0;i<N;i++){const g={line,px:(r()*2-1)*125,ax:r()<.5?0:r()*2-1,grab:r()<.8?'gMute':null,g0:.1+r()*.9,tl:.009+r()*.17};g.g1=g.g0+.15+r()*(m.LINES[line].id==='M'?2.3:3.2);const x=m.jump(g);const d=x.deg||0,k=d>=1080?'1080+':d>=720?'720-900':d>0?'<720':'altro';(o[k]=o[k]||{n:0,crash:0,perfect:0,clean:0,sketchy:0}).n++;o[k][x.quality]++}for(const k in o)for(const q of ['crash','perfect','clean','sketchy'])o[k][q]=+(o[k][q]/o[k].n*100).toFixed(1);return o};
const need=(r)=>{const d=r.deg,flip=/flip/.test(r.name);const ok=d<=720?.75:d<=1080?.6:d<=1260?.45:.3;const w=r.grab?(d<=720?.5:d<=1080?.35:d<=1260?.25:.2):flip?0:(d<=720?12:d<=1080?8:5);return{ok,w}};
exports.need=need;
exports.stampa=(out,all)=>{const by={};for(const r of out){const K=r.name+(r.grab?' +grab':'');(by[K]=by[K]||[]).push(r)}
 const rows=Object.entries(by).map(([K,l])=>{l.sort((a,b)=>b.ok-a.ok);return[K,l]}).sort((a,b)=>a[1][0].deg-b[1][0].deg||a[0].localeCompare(b[0]));let fail=0;
 for(const [K,l] of rows){const b=l[0],n=need(b),bad=[];const okl=l.filter(x=>x.ok>=need(x).ok&&x.win>=need(x).w);const c=okl[0]||b;if(!okl.length){if(c.ok<n.ok)bad.push('ALLENATO');if(c.win<n.w)bad.push('FINESTRA')}if(c.deg>=1080&&c.perf>.45)bad.push('TROPPI PERFETTI');if(bad.length)fail++;
  if(all||bad.length)console.log(K.padEnd(34),c.line,`px${c.g.px} ax${c.g.ax} g1 ${c.g.g1}`.padEnd(28),'ok',(c.ok*100).toFixed(0).padStart(3),'perf',(c.perf*100).toFixed(0).padStart(3),'puliti',(c.clean*100).toFixed(0).padStart(3),'fin',c.win,l.length>1?`(${l.find(x=>x!==c).line}: ${(l.find(x=>x!==c).ok*100).toFixed(0)}% ${l.find(x=>x!==c).win})`:'',bad.join(' '))}
 console.log('nomi',rows.length,'sotto soglia',fail)};
if(require.main===module){console.time('t');const {m,out}=exports.studia({N:300});exports.stampa(out,true);console.log('a caso M',JSON.stringify(exports.caso(m,'M')),'\na caso L',JSON.stringify(exports.caso(m,'L')));console.timeEnd('t')}
