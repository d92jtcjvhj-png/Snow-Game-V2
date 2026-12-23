# Stato del lavoro (aggiornato dal capo a ogni tappa)
Richiesta: due linee M/L affiancate con cartelli, camera più larga, tutti i trick x grab guardati, ciclo correttore <-> verificatore finché è tutto a posto, poi artifact "Big Air Lab" aggiornato (slug 0d0cf527-b0ca-4281-9b93-2e2da84d47ff) e avviso all'utente.

Fatto e unito in index.html: fisica a due linee, tutti i trick chiudibili (655/655 nel gioco vero), mondo con portale e cartelli, scelta linea (cartelli, pulsanti, frecce), camera più larga, guanti rossi e grab ridisegnati.
In corso (23/12 18:45 UTC): tutti i revisori e le misure finiti (rev/*.json). Tre correttori al lavoro in parallelo secondo CORREZIONE.md, ognuno nel suo ramo locale lavoro/r2-*: "presa" (pose, camera in volo, bussola), "rotazione" (SIM, airQuatVis, groundQuat), "effetti" (scie, sbuffi, materiali, mondo, scheda).
Rotazione: primo verdetto DA RIFARE su 3 punti, rifatti in da105e8 e in nuova verifica (lavoro/r2-rotazione, copia in rami/r2-rotazione.patch), in verifica da "v-rotazione". Effetti: consegnati (lavoro/r2-effetti 931505b, contiene rotazione), APPROVATI da "v-effetti" (resta: slope a fine corsa su L, vedi verdetto punto 1-3, da mettere nell unione). Presa: contiene ormai effetti e rotazione, sta chiudendo la consegna.
Poi: verificatori diversi (uno per area) -> eventuale ritorno al correttore; unione dei tre rami; fogli rifatti per tutti i trick e guardati tutti; regressione (scelta/check.cjs, scelta/comandi.cjs, fisica/verifica.cjs, pose/num.cjs, misure, console, draw call < 150, triangoli < 300k); togliere _lavoro/ dal ramo; commit, push, aggiornare l'artifact, resoconto in italiano.
Se il contenitore è nuovo: ricreare lo scratchpad da questa cartella, `npm i three@0.187.0` accanto a lib/, i percorsi negli script puntano a /tmp/claude-0/s/750120663453/scratchpad.

# SECONDA FASE, da fare dopo il giro attuale (richiesta dell'utente del 23/12, 20:05 UTC, parole sue)
"Finito tutto voglio che modifichi la mappa di gioco, da come ho visto dai fotogrammi i due salti sono su due "gobbe diverse", devono stare sulla stessa gobba come nell'immagine che ti allego. Nessuna scritta M o L sopra il salto ma solamente un cartello di fianco al salto e all'inizio come ti allego nella foto.
Schermata Iniziale con il rider in una postazione pre partenza che ti mando immagine come riferimento, inquadratura frontale verso valle che si vede il panorama dietro, poi si schiaccia su gioca/play e il rider si mette in postazione di partenza che ê centrale su due kicker, ti mando foto della postazione, e dà la scelta per decidere su che kicker andare, quando scegli il rider parta e curva per allinearsi con il salto (sinistra o destra) nel momento in cui il rider si allinea con il salto la telecamera fa uno zoom out e si "storta" come da gioco non definito.
se hai domande fammele /grill-me:grill-me poi tieni tutto a mente e procedi a farlo dopo avere terminato quello a cui stai lavorando adesso"
NOTA: le immagini NON sono arrivate (solo testo). Risposte alle domande qui sotto:
- FOTO arrivate (in /root/.claude/uploads/3ac016b7-0dc4-5c74-bf0b-f0c24368a831/, non metterle nel repository, niente marchi nel gioco):
  1. f5544927: due kicker di neve affiancati, quasi attaccati (un solco stretto fra i due), pareti laterali verticali e spigoli netti, neve battuta a righe; sinistra più basso e più avanti, destra più alto e grande; bandiere a vela dietro il labbro; montagne ampie sullo sfondo. Tutto sulla stessa gobba.
  2. cea7a32f: cartello TONDO su palo dello stesso colore, piantato nella neve di fianco al salto: disco verde con una lettera bianca al centro. Nel gioco: M disco ROSSO, L disco NERO, lettera bianca.
  3. 9faccc84: gazebo pieghevoli (nero, blu, verde lime) in fila sulla neve con panorama di montagne dietro, reti arancioni, tavole e borse per terra, transenne.
  4. 9631d34d: postazione di partenza: due cavalletti ad A in metallo/legno ai lati, il rider visto da dietro li impugna con le due mani, busto piegato in avanti, tavola già rivolta a valle; davanti una rampetta di neve con soglia scura.
- Grandezze: L resta più grande di M, come adesso (M = salto di prima, tavolo più corto e più basso; L = quello nuovo, tavolo più lungo e più alto), ma sulla stessa gobba, vicini.
- Nessuna lettera dipinta su kicker, fianchi e vele: solo i cartelli tondi di fianco ai salti e alla partenza.
- Gazebo alla partenza; sotto/davanti la postazione con i due cavalletti. Il rider fa l'animazione di darsi lo slancio (tira indietro e spinge sui cavalletti) prima di partire.
- DECISIONI FINALI (intervista finita, niente altre domande da fare):
  1. Titolo: rider DI FRONTE, in piedi vicino al gazebo con la tavola in mano, camera verso valle, dietro panorama di montagne; i kicker NON si vedono ancora.
  2. Gioca: il rider si gira, in 1-2 s arriva alla postazione, butta la tavola a terra, si allaccia, si dà lo slancio sui cavalletti e parte. Tutto al massimo 5-6 s. La camera gli va dietro: da quando butta la tavola si vedono i due kicker coi cartelli e si può GIÀ scegliere M o L (cartello, pulsante o freccia). La scelta fatta presto non taglia l'animazione in modo brutto: finisce di allacciarsi e parte. Un tocco può accelerare la scena.
  3. Se non si è scelto: aspetta senza limite di tempo dondolando sui cavalletti; alla scelta slancio e via.
  4. Partito, la linea non si cambia più. Il rider curva a sinistra o a destra e si allinea al salto; quando è allineato la camera fa zoom out e passa di tre quarti come adesso.
  5. Riprova: si riparte dai cavalletti già allacciati, si sceglie di nuovo M o L con un tocco, slancio (circa 1 s) e via. Niente scena iniziale.
  6. Lati: L a sinistra, M a destra guardando a valle (come adesso), camera in volo dal lato destro come adesso.
  7. Kicker vicini (solco stretto), stessa gobba, un solo atterraggio largo. L più alto e tavolo più lungo, M più basso e tavolo più corto, come adesso. Tutti i 655 trick restano chiudibili.
  8. Nessuna lettera su kicker/fianchi/vele. Cartelli tondi su palo: M rosso, L nero, lettera bianca, di fianco ai salti e alla partenza; stessi colori per pulsanti e targhetta della linea.
