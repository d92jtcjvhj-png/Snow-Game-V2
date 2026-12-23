const fs=require('fs'),path=require('path');const SRC=process.env.GAME||'/tmp/claude-0/s/750120663453/scratchpad/wt/scelta/index.html';
const f=__dirname+'/_h'+process.pid+'.html';fs.writeFileSync(f,fs.readFileSync(SRC,'utf8').replace('window.__st = ','window.__h = heightAt; window.__st = '));process.env.GAME=f;process.on('exit',()=>{try{fs.unlinkSync(f)}catch(e){}});
const {game}=require('../../lib/drive.cjs');exports.game=async o=>{const g=await game(o);await g.pg.evaluate(fs.readFileSync(__dirname+'/page.js','utf8'));return g};
