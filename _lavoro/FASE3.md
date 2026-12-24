# FASE 3 — cose chieste dall'utente dopo aver provato il gioco ("Molto figo, mi piace")
Leggi prima BRIEF.md (regole generali: stile cartoon, FISICA intoccabile, limiti) e FASE2.md se non li hai già in mente. Base di partenza: commit 33c4013 (tutti i 655 trick a posto, nessuno scatto). Il gioco è un solo index.html.

## Parole dell'utente (sue, non cambiarle)
- "non mi piace che spariscono i cartelli dei salti, quindi togliamo i 2 all'inizio e teniamo solamente i 2 vicino al kicker. Li facciamo un po' più piccoli, così sono entrambi centrati vicino al salto, perché quello M è molto a destra mentre quello L è perfetto a sinistra, dove voglio che sia"
- "quando scelgo il salto non voglio che ci sia la freccia che faccia vedere dove vado, ma vada in automatico" = via le punte rosse/nere sulla neve. I due pulsanti a freccia L/M in basso gli piacciono: RESTANO identici.
- "sembra che stia andando a 2 all'ora, cioè quando si dà il drop e parte e fino alla discesa in fondo. Non dà un senso di velocità". La velocità vera non è un problema: va aumentata la PERCEZIONE. FISICA invariata.
- "quando atterri il rider vada in automatico in fondo alla pista, poi ci sia una seggiovia dietro la linea dei kicker che riporti su il rider fino in cima in automatico, e si può tenere schiacciato per fare andare la risalita più veloce. Non è che si salta, lo tieni per accelerare. Quando arriva su scende e si rimette alla postazione subito, dove puoi ripartire."
- Prese: va bene non vedere la mano quando il rider dà la schiena; va bene qualche grado di inclinazione nei giri in asse.

## Decisioni
1. Subito dopo l'atterraggio: SOLO nome del trick e qualità, grandi, senza coprire il rider. Intanto il rider scivola da solo fino in fondo e va verso la seggiovia. Dopo una caduta: si rialza, si scrolla la neve, scivola in fondo e sale lo stesso.
2. Seggiovia a SINISTRA guardando a valle (x positivo), dall'altra parte della linea dei kicker rispetto alla camera di volo: così si vede sullo sfondo durante il salto, senza mai passare davanti al rider né confondersi con lui.
3. Salita: circa 12 s dal fondo ai cavalletti; tenendo premuto circa 4 s. Vale tenere premuto ovunque sullo schermo (e Spazio/Invio/R da tastiera); accelera anche la scivolata in fondo. Accelerazione e rallentamento morbidi, niente salti di scena, niente dissolvenze. Nessun tasto per saltare.
4. Camera in salita: dal lato ESTERNO della seggiovia (x più grande del rider), tre quarti, vicina: rider seduto grande nella metà alta dello schermo, dietro di lui sfilano pista e kicker quando li supera, poi si apre il panorama della valle. La camera ci arriva con una sola spazzata continua: volo di lato a destra -> dietro al rider in fondo -> lato esterno; in cima torna dietro ai cavalletti senza strappi.
5. Scheda completa del trick (nome, qualità, consiglio, diagramma, dati) in basso, mentre è seduto. Al posto di "Riprova": un pulsante largo da tenere premuto, "Tieni premuto: più veloce". La scheda si chiude da sola in cima.
6. In cima scende dal seggiolino, scivola ai cavalletti già allacciato, e da lì è come la "Riprova" di oggi: aspetta la scelta L/M senza limite di tempo, slancio, via.
7. prefers-reduced-motion: tutto funziona, senza spazzate ampie né dondolii.

## Limiti
Sul telefono massimo 150 draw call e 300.000 triangoli (oggi 42 e 244.000: restano circa 50.000 triangoli per TUTTO il nuovo, quindi seggiolini in instancing e pochi poligoni). Niente file esterni, niente marchi, niente personaggi nuovi (seggiolini vuoti). La SIM resta la stessa a lettera: la grafica legge `st` e non lo modifica. I 655 trick, i nomi e gli atterraggi devono restare identici.
Compatibilità con gli strumenti di prova: `__lab.pickLine`, `__lab.stage`, `$('retry')` sono usati da out/fase2/strumenti_partenza/*.cjs per ripartire. Se cambiano, aggiorna lì la funzione PARTI in una COPIA tua e segnalalo.

## Contratto fra "mondo" e "risalita" (stesso nome, stessa forma, per unire senza sorprese)
```
const LIFT = { x: <x della fune di salita>, xDown: <x della fune di discesa>, zLow: <z dove ci si siede>, zHigh: <z dove si scende>, gap: <metri fra i seggiolini> };
const lift = { s: 0, v: LIFT.idle, mine: null };          // s = metri di fune passati, v = m/s adesso (LIFT.idle quando nessuno sale)
liftLen                                                    // metri di fune da zLow a zHigh
chairAt(d, out)  -> { seat: Vector3 (dove appoggia il bacino), yaw, swing }   // seggiolino a d metri da zLow lungo la salita (0..liftLen); continuo e senza spigoli ai sostegni
tickLift(dt)                                               // fa avanzare la fune e aggiorna gli instancing; chiamata una volta per fotogramma
nextChair()     -> d del primo seggiolino che sta per arrivare a zLow
```
"risalita" comanda solo lift.v e lift.mine; "mondo" disegna. La neve dove si cammina/scivola è sempre snowAt(x, z).

## Regole di lavoro
Ognuno nel suo worktree e sul suo ramo, commit piccoli, niente push. Massimo 1 browser per volta, ferma solo i tuoi processi per PID, mai pkill. Guarda davvero gli screenshot (390x844, 375x667, 1280x800). Screenshot e prove fuori dal repository, in out/fase3/<nome>/.
