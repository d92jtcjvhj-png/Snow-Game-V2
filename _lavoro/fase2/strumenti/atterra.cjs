// fotogrammi dopo il tocco: node atterra.cjs linea px ax grab [vp]
const {game,jump}=require('./avvio.cjs');(async()=>{const [line,px,ax,grab,vp='390x844']=process.argv.slice(2),[w,h]=vp.split('x').map(Number);const g=await game({touch:w<900,vp:{width:w,height:h},dsf:1,rm:process.env.RM==='1'});await g.tick(5);let i=0;
 const r=await jump(g,{line,px:+px,ax:+ax,grab,g0:.25,g1:+(process.env.G1||1.0),onLand:async()=>{for(let k=0;k<6;k++){await g.shot(`t_${i++}.png`);await g.tick(k<2?6:12)}}});console.log(r);await g.br.close()})();
