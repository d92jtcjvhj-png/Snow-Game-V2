// carica LINES dal file di gioco: const {LINES,jump}=require('./sim.cjs').load(file)
const fs=require('fs'),vm=require('vm');
exports.load=(file=process.env.GAME,edit=x=>x)=>{const s=fs.readFileSync(file,'utf8'),a=s.indexOf('// Snow prototype physics'),b=s.indexOf('</script>',a);const c=vm.createContext({Math,console});vm.runInContext(edit(s.slice(a,b))+';this.LINES=LINES',c);return c.LINES};
