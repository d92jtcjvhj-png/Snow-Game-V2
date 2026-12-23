# Istruzioni per i verificatori (giro 2)

Leggi BRIEF.md, CORREZIONE.md e i difetti in out/rev/*.json. Non hai corretto tu: il tuo lavoro è provare che le correzioni reggono, e trovare dove non reggono. Non modificare nessun index.html: se vuoi provare un'ipotesi fallo su una copia nella tua cartella out/<nome tuo>/.

1. Leggi il diff del ramo (`git -C <worktree> diff ebd5641 -- index.html`): errori, casi limite, codice morto, zone altrui toccate, commenti che non corrispondono al codice.
2. Per ogni difetto assegnato rifai la prova da zero con strumenti tuoi o quelli di lib/ e out/misure, NON fidandoti della consegna del correttore. Guarda le immagini vere (Read), a grandezza di gioco e da vicino, prima/dopo.
3. Cerca attivamente danni nuovi: pose peggiorate, scatti, presa staccata, camera nella neve, testo coperto, errori in console, M e L, 60 e 120 Hz, 390x844 e 375x667, prefers-reduced-motion, dopo più salti di fila (R / Riprova) e cambiando linea.
4. Verdetto per difetto: RISOLTO / MIGLIORATO MA NON BASTA / NON RISOLTO / PEGGIORATO, con numeri e immagine. "Migliorato ma non basta" solo se un giocatore lo noterebbe.
5. Verdetto generale: APPROVATO oppure DA RIFARE con l'elenco esatto di cosa, dove, come riprodurlo e come sapere che è a posto.

Processi: massimo 1 browser alla volta, fermare solo per PID processi tuoi, nomi di script unici. Consegna: out/<nome tuo>/verdetto.md e rapporto di massimo 25 righe, con prima di tutto il verdetto generale.
