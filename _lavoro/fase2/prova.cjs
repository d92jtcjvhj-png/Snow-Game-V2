const G=require('./gobba.cjs');const D=Math.PI/180;
const {mk,show,LINES}=G;const KN=205;
for(const [n,sz,sa,mm,ml,la,lx,lr,ll] of [
 ['F',122,18,.080,.015,36,56,17,42],['G',122,18.5,.095,.025,36,56,17,42],['H',122,18.5,.095,.025,37,56,17,41],['I',120,19,.11,.035,37,56,16,41],['J',120,19,.11,.035,36.5,57,17,41]]){
 const base={steepZ:sz,steepAng:sa*D,landAng:la*D,landMax:lx*D,landRamp:lr,landLen:ll,outCurve:18};
 const kM={kCurve:7,kStraight:3,kAng:22*D,deck:14},kL={kCurve:9,kStraight:4,kAng:31*D,deck:20};
 const run=KN-33-6;
 const M=mk({...base,...kM,runLen:run,flatLen:KN-24-run,MU:mm},{...LINES.M.tune}),L=mk({...base,...kL,runLen:run,flatLen:6,MU:ml},{...LINES.L.tune});
 show(n+' M',M);show(n+' L',L);
 let d=0;for(let z=70;z<280;z+=1){const T=M._T; const a=z<KN-33||z>KN-14?0:0; d=Math.max(d,0)}
}
