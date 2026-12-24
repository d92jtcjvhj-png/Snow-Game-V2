const fs=require('fs');const h=fs.readFileSync(process.argv[2],'utf8');
const src=[...h.matchAll(/<script(?![^>]*(?:module|importmap|src))[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes('makePHYS'));
const LINES=new Function('module','window',src+';return LINES;')({},{});
const P=Math.PI,D=P/180,f=u=>{const m=1-u;return Math.sin(P*u)**2-1.5*m*m*Math.sin(2*P*u)**2},g=u=>{const t=Math.max(0,(u-.5)/.5);return t*t*(3-2*t)};
const l=LINES.M,Sm=l.SIM,T=l.PHYS.T,st=Sm.create({});st.laneX=st.x=st.laneTo=l.x;const inp={stickX:0,stickY:0,barHeld:true,barOff:.6,axis:0},log=[];let i=0;
while(st.phase==='ground'&&i++<4000){log.push([st.t,st.z,st.s]);inp.barHeld=st.z>140&&st.z<T.zLip-2;Sm.step(st,inp,1/120)}
const tl=log.at(-1)[0],z0=T.zLip,zAt=t=>log.reduce((p,c)=>Math.abs(c[0]-t)<Math.abs(p[0]-t)?c:p)[1],nat=z0-zAt(tl-2.8);
const out={};
for(const [n,c,e] of[['p30',.3,0],['p60',.6,0],['p100',1,0],['presto',1,1],['tardi',1,-1],['presto5',1,.5],['tardi5',1,-.5],['tardi14',1,-1.4]]){
 const X=1.25+.25*c,E=.9*c,x_=u=>X*f(u)-E*g(u),d=u=>(x_(u+1e-4)-x_(u-1e-4))/2e-4;
 const a=zAt(tl-2.8-e),len=e<=0?nat:zAt(tl-e)-a,k=(X*2*P*P+E*24)/(len*len);let x=0,psi=0,hold=0,pts=[],mx=0,kk=0;
 for(let z=a;z<=z0+1e-6;z+=.25){const u=(z-a)/len;if(u<=1){x=x_(Math.min(u,1));psi=u>.999?0:d(u)/len}else{hold=Math.min(12*D,hold+k*.25);psi=hold;x+=Math.tan(psi)*.25}mx=Math.max(mx,Math.abs(psi));pts.push([z-z0,x,u])}
 out[n]={pts,x,psi:psi/D,start:a-z0};console.log(n,'labbro',x.toFixed(2),'angolo',(psi/D).toFixed(1),'max direzione',(mx/D).toFixed(1),'inizio',(a-z0).toFixed(1));}
fs.writeFileSync('linee2.json',JSON.stringify(out));
