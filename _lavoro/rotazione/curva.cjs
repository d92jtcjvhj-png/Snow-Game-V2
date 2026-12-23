// curve di un salto, sola fisica: node curva.cjs '{"line":"M","px":17,"ax":-0.3}' [prima]
const {make}=require('./base.cjs');const g=JSON.parse(process.argv[2]);const m=make(null,process.argv[3]==='prima'?__dirname+'/prima.html':undefined,true);
const o=[];const r=m.jump({tl:.09,...g},(st,S,i)=>{if(i%12===0&&st.spin){const u=S.qRot(S.airQuat(st),[0,1,0]);o.push([st.airT.toFixed(2),(st.spin.phi||st.spin.theta).toFixed(0),st.spin.tilt.toFixed(0),(Math.acos(Math.max(-1,Math.min(1,u[1])))*57.3).toFixed(0),st.inv,st.spin.over?'C':'-'].join('/'))}});
console.log(r.name,r.quality,'yaw',r.errYaw.toFixed(0),'tilt',r.errTilt.toFixed(0),'aria',r.airT.toFixed(2),'\n t/phi/asse/inclinazione/inv\n',o.join('  '));
