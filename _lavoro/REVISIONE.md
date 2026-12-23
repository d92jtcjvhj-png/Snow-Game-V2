# Istruzioni per i revisori visivi

Leggi prima BRIEF.md (stessa cartella). Il gioco unito è /home/user/Snow-Game-V2/index.html: per te è in SOLA LETTURA. Non correggi niente: trovi i difetti, li provi, li descrivi. Un altro agente li correggerà, poi qualcuno rifarà il controllo.

Fogli già pronti: ogni foglio ha 5 righe (nome del trick, poi Nose, Mute, Indy, Tail) e 9 momenti dalla vera camera di gioco, ritaglio di 112 px CSS ingrandito circa 1,8 volte: stacco +0,1 s, quattro momenti con la presa, apertura, arrivo, +0,15 s, +0,9 s. Apri OGNI foglio assegnato con Read, uno per uno, e guarda ogni riga. Niente campioni, niente salti: scrivi per ogni foglio che l'hai visto.

## Cosa cercare
1. Presa: si vede bene quale mano tiene quale punto della tavola? È la presa giusta (Nose = punta gialla, Tail = coda viola, Mute = mano davanti sul lato punte vicino al piede davanti, Indy = mano dietro sul lato punte tra gli attacchi)? La mano è staccata, sprofondata, coperta?
2. Corpo: arti che si compenetrano, spalle/gomiti/polsi/collo innaturali, testa girata male, buchi o macchie nella mesh, sagoma illeggibile.
3. Rotazione: si legge? La tavola (gialla/viola) si vede? Nei cork/misty/rodeo/flip il corpo è davvero inclinato o capovolto quando il nome lo dice? Il numero di inversioni è credibile?
4. Coperture: scia colorata, sbuffi, oggetti di scena, neve o reti davanti a testa o presa; colori che si confondono con lo sfondo.
5. Stacco, arrivo, atterraggio, uscita: pose credibili, piedi e tavola sulla neve, niente corpo nella neve, continuità fra i momenti.
6. Monotonia o bruttezza: una posa che stona rispetto alle altre, brutta anche se "corretta".

Quando un fotogramma ti insospettisce, NON fidarti del ritaglio: rifai quel trick da vicino e nei fotogrammi prima e dopo. Strumenti: `GAME=/home/user/Snow-Game-V2/index.html node /tmp/claude-0/s/750120663453/scratchpad/lib/fogli.cjs elenco.json cartella 5 112 1/1 vicino` (elenco = voci prese da out/capo/trick.json o extra.json; "vicino" = primo piano dalla stessa direzione), oppure uno script tuo con drive.cjs. Al massimo 1 browser per volta a testa, script brevi.

## Consegna
Scrivi /tmp/claude-0/s/750120663453/scratchpad/out/rev/<tuo nome>.json: lista di oggetti {id, gravita: "grave"|"media"|"lieve", categoria, trick: [nomi esatti colpiti], fogli:[...], momento, descrizione, causa_probabile (funzione o posa nel codice, se la trovi in fretta), prova: percorso immagine, come_verificare}. Un difetto = una causa: se lo stesso problema colpisce 40 trick è UNA voce con l'elenco dei trick (o la regola che li descrive). Gravità onesta: "grave" = si nota giocando a velocità normale; "media" = si nota guardando bene o al rallentatore; "lieve" = pignoleria. Se una cosa va bene non inventare difetti.
Rapporto finale: massimo 20 righe, prima i gravi, più quanti fogli hai guardato davvero.
