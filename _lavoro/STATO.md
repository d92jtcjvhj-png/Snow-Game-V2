# Stato del lavoro (aggiornato dal capo a ogni tappa)
Richiesta: due linee M/L affiancate con cartelli, camera più larga, tutti i trick x grab guardati, ciclo correttore <-> verificatore finché è tutto a posto, poi artifact "Big Air Lab" aggiornato (slug 0d0cf527-b0ca-4281-9b93-2e2da84d47ff) e avviso all'utente.

Fatto e unito in index.html: fisica a due linee, tutti i trick chiudibili (655/655 nel gioco vero), mondo con portale e cartelli, scelta linea (cartelli, pulsanti, frecce), camera più larga, guanti rossi e grab ridisegnati.
In corso: revisione visiva. Revisori A-F e "misure" scrivono in out/rev/*.json (copie in rev/). Finiti: A, B.
Da fare: riunire i difetti, correttori (uno per area: pose/presa, scie-effetti-camera, mondo), verificatore diverso, ripetere finché approva; regressione (scelta/check.cjs, scelta/comandi.cjs, fisica/verifica.cjs, pose/num.cjs, console, draw call < 150, triangoli < 300k); togliere _lavoro/ dal ramo; commit, push, aggiornare l'artifact, resoconto in italiano.
Se il contenitore è nuovo: ricreare lo scratchpad da questa cartella, `npm i three@0.187.0` accanto a lib/, i percorsi negli script puntano a /tmp/claude-0/s/750120663453/scratchpad.
