// sceglie da solo gli strumenti giusti: partenza nuova (../strumenti_partenza) se il gioco ha le tappe della partenza, altrimenti lib/
const fs=require('fs'),nuova=/window\.__lab = \{[^\n]*\bstage\b/.test(fs.readFileSync(process.env.GAME,'utf8')),D=nuova?'../strumenti_partenza/':'../../../lib/';
module.exports={...require(D+'drive.cjs'),...require(D+'jump.cjs'),nuova};
