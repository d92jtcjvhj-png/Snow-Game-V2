// dove mettere un cartello o una vela: per ogni posto, distanza minima sullo schermo (in raggi del rider) quando sta davanti, e quanto diventa grande
const A=JSON.parse(require('fs').readFileSync(process.env.J||'path.json'));const Y0=+process.env.Y0||-48.3;
const ev=(x,z,h0,h1,r,lines)=>{let gap=99,big=0,at='';for(const j of A){if(lines&&!lines.includes(j.line))continue;for(const f of j.l){if(f.z<120)continue;const e=f.e,d=[f.x-e[0],f.y+.9-e[1],f.z-e[2]],D=Math.hypot(...d),u=d.map(v=>v/D);
 for(let i=0;i<5;i++){const p=[x-e[0],Y0+h0+(h1-h0)*i/4-e[1],z-e[2]],n=Math.hypot(...p),c=(p[0]*u[0]+p[1]*u[1]+p[2]*u[2])/n;if(c<=0||n>D+1)continue;const a=Math.acos(Math.min(1,c)),R=1.15/D;const g=(a-r/n)/R-1;if(g<gap){gap=g;at=j.line+f.ph[0]+f.z+'/'+n.toFixed(0)+'m'}if(a<.45)big=Math.max(big,r/n/R)}}}return[+gap.toFixed(1),+big.toFixed(1),at]};
module.exports={ev};
if(require.main===module){const [h0,h1,r]=[1.4,4.2,1.15];for(const z of [174,178,182,186,190,193,196])console.log('z'+z,[-9.8,-10.6,-11.5,-13,-15,-17].map(x=>x+': '+ev(x,z,h0,h1,r).join(' ')).join(' | '));
 for(const z of [170,174,178,182,186,190])console.log('L z'+z,[10.2,11,12,13].map(x=>x+': '+ev(x,z,h0,h1,r).join(' ')).join(' | '));}
