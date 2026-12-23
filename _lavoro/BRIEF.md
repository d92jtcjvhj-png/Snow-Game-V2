# Big Air Lab – brief comune per gli agenti

Gioco di snowboard cartoon da browser, telefono in verticale (390x844), un solo file `index.html` (three.js 0.187, WebGLRenderer). Testi e commenti del codice in ITALIANO, stile del codice esistente (righe dense, sezioni marcate `/* ==== */`).

## Cosa ha chiesto l'utente (parole sue)
- "guarda tutte le combinazioni di trick x grab, devi analizzare visivamente cosa non va (per esempio il grab: che si veda bene la presa sulla tavola)"
- "tutti i trick deve essere possibile chiuderli. Se non va si può mettere un salto più grande"; difficoltà scelta: "Difficile ma giusto": finestra umana, circa mezzo secondo di margine sul rilascio del grab per i trick base, che si restringe fino a circa 0,2 s per 1440, 1620 e quad. Chi si allena li chiude, chi sbaglia cade.
- "due salti, quello di adesso e quello più grande, stessa mappa stessa discesa, uno di fianco all'altro, si parte e ci son due cartelli, linea M e linea L, si sceglie o con una freccia o cliccando sopra il cartello del salto sulla linea, il rider si sposta per allinearsi con il salto subito in automatico"
- "sposta la visuale più in fuori (zoom out) che così si vede meglio"
- "fai tutto perfetto ricontrollando tutto e sistemando tutto ciò che non va"
Restano valide le richieste precedenti: stile cartoon unico, contorno scuro, colori saturi; punta tavola gialla e coda viola; camera di tre quarti laterale durante il salto; la barra di sinistra (potenza + momento dello stacco) resta com'è; la levetta fuori asse resta dove la lasci; niente emoji come icone, pulsanti >= 48 px; rispetto di prefers-reduced-motion; niente punteggi, audio, nuove piste, marchi. Nessuna risorsa esterna oltre a three.js e Google Fonts. Limiti: max 150 draw call e 300.000 triangoli (oggi 25 e 210.000, più il passaggio ombre).

## Com'è fatto il codice
- `<script>` classico FISICA: `makePHYS(shape)`, `makeSIM(PHYS, tune)`, `LINES = {M, L}` (ognuna con `x` corsia, `PHYS`, `SIM`). M = salto di sempre (labbro z 176), L = più grande (labbro z 187). z cresce in discesa, y in alto; guardando a valle la destra è -x: quindi M sta a DESTRA e L a SINISTRA. La camera sta sul lato -x.
- Modulo: UTILITÀ (`bindLine(id)` cambia T, groundY, slopeAt, SIM, CFG), RIDER (Rig IK, `POSES`, mesh unica con scheletro), MONDO (`heightAt`, `buildSnow`, `buildProps`...), STATO DI GIOCO (`picked`, `pickLine(id)`, `canPick()`, `newRun()`), EFFETTI, ANIMAZIONE (`bodyPose`, `placeRider`...), CAMERA (`placeCamera`), COMANDI, INTERFACCIA (`hud`, `showResult`), CICLO.
- La grafica legge lo stato della SIM (`st`), non lo scrive mai. In aria: tenere il grab chiude e accelera (TUCK 1.2), lasciarlo apre (OPEN .85) e livella l'asse. Potenza barra = velocità di rotazione, levetta = inclinazione asse (su cork, giù misty se frontside / rodeo se backside; senza carica: front/backflip). Barra in aria: lato opposto frena (torsione del busto), stesso lato spinge.

## Banco di prova (cartella /tmp/claude-0/s/750120663453/scratchpad/lib, NON modificarla: copia ciò che ti serve in out/<tuo nome>)
- `GAME=/percorso/index.html node script.cjs`. `const {game}=require('/tmp/claude-0/s/750120663453/scratchpad/lib/drive.cjs')`: pagina vera con orologio virtuale: `g.tick(n)`, `g.until("espressione con st, lab")`, `g.pe(id,tipo,x,y,pointerId)`, `g.shot(file,clip)` (disegna solo qui), `g.info()` dopo uno shot = [draw call, triangoli], `g.logs`, `g.pg` = pagina Playwright, `g.br.close()`. Opzioni `game({touch:true,vp:{width,height},dsf,rm:true})`.
- `const {jump}=require('/tmp/claude-0/s/750120663453/scratchpad/lib/jump.cjs')`: salto completo coi comandi touch, con ganci onApproach/onPop/onGrab/onOpen/onLand (esempio in demo.cjs: tre salti in 2 secondi).
- `const LINES=require('/tmp/claude-0/s/750120663453/scratchpad/lib/sim.cjs').load()`: sola fisica in Node, velocissima.
- `python3 /tmp/claude-0/s/750120663453/scratchpad/lib/mont.py out.png colonne altezza a.png b.png...`: montaggi. Guarda le immagini con lo strumento Read: giudica con gli occhi, non solo con i numeri.
- `window.__lab` nel gioco: line(), pickLine, renderer, scene, camera, cam, anim, rider, quality, input.
- La macchina ha 4 CPU divise fra più agenti: al massimo 2 browser insieme, script brevi (prova su 1 minuto), niente attese a vuoto.

## Regole
- Lavora SOLO nella tua copia (`/tmp/claude-0/s/750120663453/scratchpad/wt/<nome>`, ramo `lavoro/<nome>`) e in `/tmp/claude-0/s/750120663453/scratchpad/out/<nome>`. Altri agenti lavorano in parallelo su altre sezioni dello stesso file: tocca solo ciò che ti è assegnato, niente riformattazioni, così i rami si uniscono senza conflitti.
- Alla fine fai commit sul tuo ramo (niente push, niente PR). Messaggio breve in italiano che finisce con queste due righe:
  Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01FQN3phyUGkd4AAecLnghdd
- Non lanciare altri agenti. Non scrivere nomi di modelli AI nel codice.
- Rapporto finale breve (max 25 righe): cosa hai cambiato e dove, numeri misurati, cosa NON hai verificato o resta imperfetto. Sii onesto: un difetto dichiarato vale più di un "tutto ok".
