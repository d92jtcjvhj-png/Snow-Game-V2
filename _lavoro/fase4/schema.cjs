const {chromium}=require('playwright');
const V=14,K=24*Math.PI/180,TAU=.10,DT=1/120;
// pollice: [[durata, posizione -1..1], ...] fino al labbro. Il rider gira quanto il pollice e' fuori dal centro; esce dove punta la tavola
function run(seq){let h=0,x=0,z=0,l=0,p=[[0,0,0]];for(const[d,u]of seq)for(let t=0;t<d;t+=DT){l+=(u-l)*DT/TAU;h+=K*l*DT;x+=V*Math.sin(h)*DT;z+=V*Math.cos(h)*DT;p.push([x,z,u]);}return{p,h:h*180/Math.PI,x,z};}
// apre a sinistra (-) poi gira a destra (+): frontside regular
const good=run([[.5,0],[1.10,-.62],[1.03,.72]]),late=run([[.5,0],[1.38,-.62],[.75,.72]]),early=run([[.5,0],[.80,-.62],[1.33,.72]]);
for(const r of[good,late,early])console.log(r.h.toFixed(1)+'°','x',r.x.toFixed(2));
// tolleranza: errore del cambio in decimi e uscita, per giri piccoli e grandi
for(const c of[.35,.7,1])console.log('carica',c,[-.3,-.2,-.1,-.05,0,.05,.1,.2,.3].map(e=>{const T2=1,a=.62,T1=c*T2/a+.0;return e+': '+run([[T1+e,-a],[T2-e,c]]).h.toFixed(1)+'°'}).join(' '));
const W=1080,col=[190,540,890],LIP=640,S=9,SX=26,cards=[['Giusto','#16a36a',good,'Esci dritto, atterri','in mezzo'],['Troppo presto','#e8452c',early,'Giri troppo: esci','storto e cadi'],['Troppo tardi','#e8452c',late,'Non raddrizzi: esci','storto e cadi']];
let g='';cards.forEach(([t,c,r,a,b],i)=>{const X=col[i],end=r.p[r.p.length-1],f=(p)=>[X+(p[0]-good.x)*SX/1.4,LIP+(end[1]-p[1])*S*1.35];
 // pista, kicker, atterraggio
 g+=`<rect x="${X-150}" y="210" width="300" height="890" rx="18" fill="#eaf3ff"/><rect x="${X-62}" y="250" width="124" height="190" rx="14" fill="#cfe9d8" stroke="#16a36a" stroke-width="3" stroke-dasharray="10 8"/><path d="M${X-70} ${LIP}h140v78h-140z" fill="#c4dcf8"/><path d="M${X-70} ${LIP}h140" stroke="#1f6fe0" stroke-width="9"/>`;
 let s='',last=null;for(const p of r.p){const q=f(p),u=p[2]<0?'#7434e0':p[2]>0?'#f59f00':'#8b9bb8';if(u!==last){if(last)s+=`${q[0]} ${q[1]}" stroke="${last}" fill="none" stroke-width="13" stroke-linecap="round"/>`;s+=`<path d="M${q[0]} ${q[1]} L`;last=u;}else s+=`${q[0].toFixed(1)} ${q[1].toFixed(1)} `;}
 g+=s+`" stroke="${last}" fill="none" stroke-width="13" stroke-linecap="round"/>`;
 const e=f(end),L=300,hx=Math.tan(r.h*Math.PI/180)*L*2.1;g+=`<path d="M${e[0]} ${e[1]-14} L${e[0]+hx} ${e[1]-L}" stroke="${c}" stroke-width="7" stroke-dasharray="4 15" stroke-linecap="round"/><circle cx="${e[0]+hx}" cy="${e[1]-L}" r="17" fill="${c}" stroke="#16224a" stroke-width="5"/>`;
 g+=`<text x="${X}" y="165" text-anchor="middle" font-size="35" font-weight="800" fill="${c}">${t}</text>`;
 g+=`<text x="${X}" y="1150" text-anchor="middle" font-size="27" fill="#16224a">${a}</text><text x="${X}" y="1184" text-anchor="middle" font-size="27" fill="#16224a">${b}</text>`;
});
const step=(y,c,n,t,u)=>`<circle cx="70" cy="${y}" r="30" fill="${c}"/><text x="70" y="${y+11}" text-anchor="middle" font-size="32" font-weight="800" fill="#fff">${n}</text><text x="120" y="${y-6}" font-size="31" font-weight="800" fill="#16224a">${t}</text><text x="120" y="${y+30}" font-size="27" fill="#43527c">${u}</text>`;
const html=`<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1630" font-family="DejaVu Sans, sans-serif"><rect width="1080" height="1630" fill="#fff"/><text x="540" y="70" text-anchor="middle" font-size="42" font-weight="800" fill="#16224a">La S la guidi tu con il pollice sinistro</text><text x="540" y="112" text-anchor="middle" font-size="26" fill="#43527c">Vista dall'alto, backside. Forme un po' esagerate per capirsi</text>${g}
<text x="${col[0]-62}" y="240" font-size="21" fill="#16a36a">atterraggio</text><text x="${col[0]+78}" y="${LIP+8}" font-size="21" fill="#1f6fe0">labbro</text>
${step(1265,'#7434e0',1,'Apri: trascini dal lato opposto','Più apri, più potrai girare forte dopo')}${step(1365,'#f59f00',2,'Cambi: trascini dal lato del trick e carichi','Il momento del cambio decide se esci dritto. È il pezzo difficile')}${step(1465,'#1f6fe0',3,'Stacchi sul labbro','Come adesso: è il pop')}<text x="540" y="1575" text-anchor="middle" font-size="27" font-weight="800" fill="#16224a">Trick piccolo: perdona. Trick grande: basta un attimo e cadi</text></svg>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1630}});await p.setContent(html);await p.screenshot({path:__dirname+'/schema_guidata.png'});await b.close()})();
