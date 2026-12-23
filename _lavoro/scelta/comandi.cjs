// comandi veri: tocchi del browser (CDP), mouse e tastiera
const {game}=require('./lib2.cjs');let ko=0;const ok=(n,c,x='')=>{if(!c)ko++;console.log(c?'ok ':'KO ',n,x)};
(async()=>{
 const g=await game({touch:true});const P=g.pg,cdp=await P.context().newCDPSession(P);
 const T=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y,id=0])=>({x,y,id}))});const tap=async(x,y)=>{await T('touchStart',[[x,y]]);await T('touchEnd',[])};
 const mid=id=>P.evaluate(id=>{const r=document.getElementById(id).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width,r.height]},id);
 const S=()=>P.evaluate(()=>{const s=window.__st(),l=window.__lab;return{line:l.line(),lane:s.laneX,x:s.x,z:s.z,held:l.input.barHeld,off:+l.input.barOff.toFixed(2),brake:l.input.brake,ph:s.phase,msg:document.getElementById('msg').textContent,tag:document.getElementById('lineId').textContent,on:[...document.querySelectorAll('.lb.on')].map(b=>b.id).join(),off_:document.getElementById('lines').className,ls:localStorage.getItem('snowproto.line'),vis:getComputedStyle(document.getElementById('lineL')).visibility}});
 const sign=id=>P.evaluate(id=>{const l=window.__lab,s=l.signs[id],v=s.center.clone().project(l.camera);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]},id);
 let b=await mid('start');await tap(b[0],b[1]);await g.tick(20);let s=await S();ok('parte su M, prima volta',s.line=='M'&&s.on=='lineM',s.msg);
 b=await mid('lineL');ok('pulsanti >= 48 px',b[2]>=48&&b[3]>=48,b.slice(2).join('x'));await tap(b[0],b[1]);await g.tick(1);s=await S();ok('tocco pulsante L',s.line=='L'&&s.lane==11&&s.on=='lineL'&&s.tag=='L'&&!s.held,s.msg);await g.tick(30);s=await S();ok('si sposta subito verso L',s.x>.5,s.x.toFixed(2));
 b=await sign('M');await tap(b[0],b[1]);await g.tick(2);s=await S();ok('tocco cartello M',s.line=='M'&&!s.held,b.map(Math.round).join());
 b=await sign('L');ok('  il cartello L sta sotto zoneL?',true,await P.evaluate(([x,y])=>document.elementFromPoint(x,y).id,b));await tap(b[0],b[1]);await g.tick(2);s=await S();ok('tocco cartello L, niente carica',s.line=='L'&&!s.held,b.map(Math.round).join());
 await P.keyboard.press('ArrowRight');await g.tick(2);s=await S();ok('freccia destra = M',s.line=='M');await P.keyboard.press('ArrowLeft');await g.tick(2);s=await S();ok('freccia sinistra = L',s.line=='L');
 // due pollici
 await T('touchStart',[[80,700,1]]);await T('touchMove',[[140,700,1]]);await g.tick(3);s=await S();ok('barra tenuta',s.held&&s.off>0,s.off);const off=s.off;
 b=await mid('lineM');await T('touchStart',[[140,700,1],[b[0],b[1],2]]);await T('touchMove',[[140,700,1]]);await g.tick(3);s=await S();ok('secondo pollice sceglie M, barra intatta',s.line=='M'&&s.held&&s.off==off,s.off);
 b=await sign('L');await T('touchStart',[[140,700,1],[b[0],b[1],3]]);await T('touchMove',[[140,700,1]]);await g.tick(3);s=await S();ok('secondo pollice sul cartello L, barra intatta',s.line=='L'&&s.held&&s.off==off);
 await P.keyboard.down('KeyZ');await P.keyboard.press('ArrowRight');await g.tick(3);s=await S();ok('freccia con altri tasti premuti',s.line=='M');await P.keyboard.up('KeyZ');
 b=await mid('brakeBtn');await T('touchStart',[[140,700,1],[b[0],b[1],4]]);await g.tick(3);s=await S();ok('freno con barra tenuta',s.brake&&s.held);console.log(await P.evaluate(()=>[window.__st().barOff,window.__lab.input.barOff,window.__st().phase]));await T('touchMove',[[140,700,1]]);await T('touchMove',[[80,700,1]]);await P.waitForTimeout(80);await g.tick(2);console.log(await P.evaluate(()=>[window.__st().barOff,window.__lab.input.barOff,window.__st().phase]));await T('touchEnd',[]);await g.tick(3);s=await S();ok('ollie nella scelta',s.ph=='air'&&!s.held);b=await mid('lineM');await tap(b[0],b[1]);await g.tick(1);ok('si sceglie anche durante l\'ollie',(await S()).line=='M');
 await g.until("st.phase=='ground'");b=await mid('lineL');console.log(b,await P.evaluate(([x,y])=>document.elementFromPoint(x,y).outerHTML.slice(0,60),b));await tap(b[0],b[1]);await g.tick(2);s=await S();ok('dopo l\'ollie si sceglie ancora',s.line=='L'&&s.z<114,s.z.toFixed(1));
 const bl=await mid('lineL'),bm=await mid('lineM');await g.until('st.z>115');await g.tick(25);await P.waitForTimeout(400);s=await S();ok('dopo il blocco i cartelli sono spariti',s.vis=='hidden',s.msg);
 const l0=s.line;await tap(bm[0],bm[1]);await P.keyboard.press('ArrowRight');await g.tick(2);s=await S();ok('dopo il blocco nulla cambia (M)',s.line==l0&&!s.held);
 console.log(bl,await P.evaluate(([x,y])=>document.elementFromPoint(x,y).outerHTML.slice(0,60),bl));await T('touchStart',[[bl[0],bl[1]]]);await g.tick(2);s=await S();ok('dopo il blocco quel punto carica la barra',s.line==l0&&s.held);await T('touchEnd',[]);
 await g.until("st.phase=='done'",6000);await g.tick(3);ok('scheda: riga Linea',true,await P.evaluate(()=>document.querySelector('#rRows div').textContent));
 b=await mid('retry');await tap(b[0],b[1]);await g.tick(5);s=await S();ok('Riprova tiene la linea',s.line==l0&&s.lane==(l0=='L'?11:-11)&&s.ls==l0&&s.off_=='',s.msg);
 await P.keyboard.press(l0=='L'?'ArrowRight':'ArrowLeft');await g.tick(2);const l1=(await S()).line;ok('cambia dopo Riprova',l1!=l0);
 // aiuto a metà scelta
 b=await mid('helpBtn');await tap(b[0],b[1]);await g.tick(20);await P.waitForTimeout(400);s=await S();ok('con l\'aiuto aperto i cartelli non rispondono',s.vis=='hidden');
 await P.reload();await P.waitForFunction(()=>window.__ready,null,{polling:50});await P.evaluate(()=>window.__tick(2));s=await S();ok('memorizzata dopo ricarica',s.line==l1,s.line);
 const lg=g.logs.filter(l=>!/GL Driver|GPU stall/.test(l));ok('console pulita',!lg.length,lg.slice(0,3));await g.br.close();
 // desktop: mouse
 const d=await game({vp:{width:1280,height:800}}),D=d.pg;await D.mouse.click(...(await D.evaluate(()=>{const r=document.getElementById('start').getBoundingClientRect();return[r.left+50,r.top+20]})));await d.tick(40);
 const ds=id=>D.evaluate(id=>{const l=window.__lab,s=l.signs[id],v=s.center.clone().project(l.camera);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight,document.elementFromPoint((v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight).id]},id);
 for(const id of ['L','M','L']){const p=await ds(id);await D.mouse.move(p[0],p[1]);const c=await D.evaluate(()=>document.body.style.cursor);await D.mouse.down();await D.mouse.up();await d.tick(2);ok('mouse sul cartello '+id,(await D.evaluate(()=>[window.__lab.line(),window.__lab.input.barHeld])).join()==id+',false',p[2]+' cursore:'+c)}
 await D.mouse.move(640,20);ok('cursore normale altrove',await D.evaluate(()=>document.body.style.cursor==''));
 const kb=await D.evaluate(()=>[...document.querySelectorAll('.lb kbd')].map(k=>getComputedStyle(k).display+k.textContent));ok('frecce visibili su desktop',kb.join()=='inline-block←,inline-block→'||kb.join()=='block←,block→',kb.join());
 const l2=d.logs.filter(l=>!/GL Driver|GPU stall/.test(l));ok('console pulita desktop',!l2.length,l2.slice(0,3));await d.br.close();console.log('FALLITI',ko)})().catch(e=>{console.log(e);process.exit(1)});
