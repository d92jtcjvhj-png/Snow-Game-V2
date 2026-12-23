# Seconda fase: nuova mappa e nuova partenza

Leggi prima BRIEF.md (progetto, mappa del codice, banco di prova, regole) e le regole di CORREZIONE.md (worktree, commit, processi, niente push). Poi questo.

## Parole dell'utente
"modifichi la mappa di gioco, i due salti sono su due "gobbe diverse", devono stare sulla stessa gobba come nell'immagine. Nessuna scritta M o L sopra il salto ma solamente un cartello di fianco al salto e all'inizio come nella foto. Schermata iniziale con il rider in una postazione pre partenza, inquadratura frontale verso valle che si vede il panorama dietro, poi si schiaccia su gioca e il rider si mette in postazione di partenza che è centrale su due kicker, e dà la scelta per decidere su che kicker andare, quando scegli il rider parte e curva per allinearsi con il salto (sinistra o destra); nel momento in cui il rider si allinea con il salto la telecamera fa uno zoom out e si "storta" come adesso."
"il rider ha la tavola in mano, c'è l'inquadratura su di lui davanti, premi gioca, il rider si gira, in circa 1-2 secondi arriva alla postazione, butta la tavola, allaccia e va. Tutto quanto dura massimo 5-6 secondi, e nel momento in cui butta la tavola si può già scegliere se andare sul kicker M o L, perché quando si avvicina alla postazione e butta la tavola si vedono i kicker. Prima, nella schermata iniziale, non si vedono i kicker. Si vedono anche i cartelli vicino, si può iniziare a scegliere, lui finisce di allacciarsi e poi si parte." "il rider farà animazione di darsi lo slancio prima di partire." "M è quello di prima e L è quello nuovo che abbiamo fatto: uno ha il flat più grande e l'altro più piccolo, uno è più alto e l'altro è più basso."

## Foto di riferimento (guardale con Read; non copiarne i marchi, non metterle nel repository)
/root/.claude/uploads/3ac016b7-0dc4-5c74-bf0b-f0c24368a831/
1. f5544927-image.jpg: due kicker di neve affiancati, quasi attaccati, pareti laterali verticali, spigoli netti, neve battuta a righe, bandiere a vela dietro il labbro, montagne larghe sullo sfondo.
2. cea7a32f-image.jpg: cartello tondo su palo dello stesso colore, una lettera bianca al centro.
3. 9faccc84-image.jpg: gazebo pieghevoli in fila sulla neve, panorama dietro, reti arancioni, tavole e borse per terra, transenne.
4. 9631d34d-image.jpg: postazione di partenza: due cavalletti ad A ai lati, il rider da dietro li impugna, busto piegato in avanti, tavola già rivolta a valle.

## Decisioni prese
1. Titolo: rider DI FRONTE, in piedi vicino al gazebo con la tavola in mano; camera verso valle; dietro montagne e panorama; kicker NON visibili.
2. Gioca -> si gira, 1-2 s e arriva alla postazione centrale (x 0), butta la tavola, si allaccia, slancio sui cavalletti, via. Massimo 5-6 s in tutto. Da quando butta la tavola si vedono i due kicker coi cartelli e si può scegliere (cartello, pulsante, freccia). Un tocco altrove può accelerare la scena.
3. Senza scelta: aspetta senza limite dondolando sui cavalletti. Alla scelta: slancio e via.
4. Partito, la linea non si cambia più. Curva morbida a sinistra o destra, si allinea; quando è allineato la camera fa zoom out e va di tre quarti come oggi.
5. Riprova: dai cavalletti già allacciato, nuova scelta, slancio di circa 1 s e via.
6. L a sinistra (x positivo), M a destra (x negativo) guardando a valle; camera in volo dal lato destro come oggi.
7. Kicker vicini (solco stretto), stessa gobba, un solo atterraggio largo.
8. Nessuna lettera su kicker, fianchi, vele, neve. Cartelli tondi su palo: M ROSSO, L NERO, lettera bianca, di fianco ai salti e alla partenza. Stessi colori per pulsanti e targhetta della linea.
9. Resta tutto il resto: comandi, trick, 655 combinazioni chiudibili, stile cartoon, limiti (150 draw call, 300.000 triangoli, un solo index.html, niente marchi, prefers-reduced-motion, nessun punteggio/audio).

## Contratto fra i due agenti (per lavorare in parallelo)
Coordinate: START_Z resta 75; da z -40 a 118 il pendio è uguale a oggi (15 gradi costanti) su tutta la larghezza; corsie L x = +4.6, M x = -4.6; il rider parte da x = 0.
- **"gobba"** possiede: PHYS, SIM, LINES, steerLane, heightAt/normalAt, buildSnow e shader della neve, kicker, atterraggio, tutto il mondo con z > 95 (buildProps, bosco, bandiere, reti), i cartelli tondi (funzione di costruzione, `signs.M/L`, lightSign, tickSigns) compresi i DUE cartelli alla partenza, a x = ±3.4 e z = 90 circa (la posizione esatta sta in una costante START_SIGNS che "partenza" può ritoccare), i colori M rosso / L nero nelle variabili CSS e in JS.
- **"partenza"** possiede: tutto ciò che sta fra z 55 e 88 (gazebo, postazione, cavalletti, oggetti), via il vecchio cancelletto e il portale; stati titolo -> cammino -> butta la tavola -> allaccia -> attesa -> slancio -> discesa; pose del rider a piedi e con la tavola in mano; camera fino all'allineamento; pulsanti e testi della scelta, play/restart/newRun/canPick/pickLine/choose, scheda (Riprova), testi della guida.
- La SIM non avanza finché il rider non finisce lo slancio: alla partenza `st` nasce a START_Z, x 0, velocità START_SPEED (è lo slancio), e il giocatore può già aver scelto. La SIM resta deterministica: "gobba" garantisce che da x 0 steerLane arrivi in corsia prima di z 118 con una curva visibile e naturale, senza cambiare velocità al labbro fra M scelto subito o tardi.
- Ognuno tocca l'altro lato solo se il contratto lo costringe, con modifiche minime e segnalate.
