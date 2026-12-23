# Istruzioni per i correttori (giro 2)

Leggi prima BRIEF.md (stessa cartella: parole dell'utente, mappa del codice, banco di prova). Lavori SOLO nel tuo worktree e sul tuo ramo; altri due correttori lavorano in parallelo sullo stesso file, quindi tocca solo le tue zone e tieni le modifiche piccole e locali (niente riformattazioni, niente spostamenti di codice). I difetti sono in out/rev/{A,B,D,F}.json (presto anche C, E, misure): per ognuno ci sono descrizione, causa probabile, prova e come verificarlo. Leggi per intero le voci assegnate a te.

Metodo, per ogni difetto: riproducilo nel worktree (GAME=<worktree>/index.html), trova la causa vera, correggila alla radice, rifai la stessa prova e guarda l'immagine prima/dopo a grandezza vera (Read). Se una correzione peggiora altro, cambiala. Se un difetto non esiste o la cura è peggio del male, dillo con la prova.

Regole:
- Script tuoi con nomi unici in out/<nome tuo>/, massimo 1 browser alla volta, esecuzioni di circa un minuto. Ferma solo processi avviati da te, per PID: MAI pkill per nome.
- Non modificare lib/, i file degli altri agenti, né /home/user/Snow-Game-V2 (l'unione la fa il capo).
- Codice leggibile e commentato in italiano nello stile del file, nessun identificativo di modello, un solo index.html, niente nuove dipendenze; entro 150 draw call e 300.000 triangoli; funziona anche con prefers-reduced-motion.
- Commit piccoli sul tuo ramo (con le due righe di attribuzione usate nei commit esistenti: `git log -1`). Niente push. Salva spesso: l'usage può finire e un altro deve poter riprendere dal ramo.
- Il lavoro passerà a un verificatore diverso, che rifà le prove da zero e te lo rimanda se non va.

Consegna: out/<nome tuo>/consegna.md con una riga per difetto (id, corretto/no, come, misura prima -> dopo, immagine) e rapporto finale di massimo 25 righe: cosa è corretto, cosa no e perché, rischi per le zone degli altri.
