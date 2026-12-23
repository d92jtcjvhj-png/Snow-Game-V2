# Consegna "rotazione" (ramo lavoro/r2-rotazione)

| id | corretto | come | misura prima -> dopo | immagine |
|---|---|---|---|---|
| F1, MI10 | sì | `slopeAt` entro 6 cm dal labbro misura dal lato in cui si è: vale per SIM, tavola, camera, anello, sbuffi | stacchi con ribaltamento >30 gradi 130 -> 0 su 1659; massimo 119,9 -> 4,9 gradi/fot. | - |
| A2 | sì | asse di misty/rodeo senza grab livellato per gradi (`level()`), pendenza distribuita sul volo | Misty 180 fine 738 -> 154 gradi/s; Misty 540 693 -> 232 | f1_cmp.png |
| A3, MI13 | sì | velocità di raddrizzamento proporzionale a inclinazione/tempo rimasto; chi apre tardi ha gli stessi 150 gradi/s, `forecast()` resta esatto | arrivo >1,4x giro 97 -> 0 trick; p95 15,4 -> 11,9 gradi/fot. | f1_cmp.png |
| D3, B4, E1 | sì | inversione contata solo oltre 105 gradi; due regimi (coricato o a testa in giu); tweak e pendenza non la nascondono più | doppi e oltre con inversioni viste = nome 115/160 -> 160/160; inclinazione minima contata 84 -> 114 gradi | f2_cmp.png |
| D6, B3 | sì | misty/rodeo da 360 in su: il primo giro è sempre capovolto | singoli con un'inversione vista 0/40 -> 40/40 | f2_cmp.png |
| A7, F12 | sì | pendenza d'atterraggio su tutta la discesa | Triple Frontflip fine 904 -> 315 gradi/s; massimo di tutti 1329 -> 859 | f1_cmp.png |
| F4 | sì | col grab tenuto a terra stickX non sterza | Tail tenuto: nessuno scatto (prima 18 gradi) | f3_cmp.png |
| MI5, MI6 | sì | passo continuo a stacco, atterraggio e fine corsa | passo stacco 0,77 -> 1,01; passo fine 1,96 -> 0,98 | - |
| F9 | sì | in caduta freno proprio (`FALL_STOP`, `FALL_DRAG`), durata uguale (1,61 s) | M 32->47 km/h diventa 32->2 km/h; strada 11,6 -> 4,2 m | f4_cmp.png |
| F11 | sì | `ollieSpin`: sotto 35% di carica torna dritto, sopra è un 180 | cadute su tutte le cariche/posizioni/switch: 0 (prima quasi sempre dal 34-40% in su) | f4_cmp.png |
| E2 | sì | busto che porta avanti la rotazione, errore consumato subito; la tavola non gira sulla neve | tocco max 23,1 -> 11,8 gradi/fot. | f3_cmp.png |
| MI1 | sì | anche le punte della tavola contano nell'appoggio | tavola nella neve >8 cm 58 -> 7 trick (solo 8x 2880); corpo nella neve 11 -> 0 | - |
| MI2 | sì | bussola senza pendenza né tweak | errore medio/max 12,5/32,8 -> 0,5/0,5 gradi | - |
| (nuovo) | sì | la curva di rincorsa restava congelata in volo e inclinava la tavola di lato appena atterrati | rollio a 0,1 s: 6 -> 0,1 gradi (mediana su 94 trick) | - |
| MI4 | no | gli 8x 2880 si chiudono solo tenendo il grab fino a terra: toccano ancora piegati e "sketchy", come prima | assetto al tocco fino a 49 gradi | f3_cmp.png |

Catalogo con la fisica nuova: 655/655 ottenibili, nessuno sotto soglia, finestre e percentuali in linea (vedi `node fasce.cjs catalogo_prima.json catalogo.json`).
Unica differenza: Double Cork/Misty 1260 con grab, finestra 0,61 -> 0,29 s perché il gesto migliore ora è sulla linea M.
`trick.json` ed `extra.json`: gesti con rilascio 0,2 s dopo "Apri ora!"; per 80 voci (10 nomi per grab e lato: Triple 1080, Quad 1440/1620/1800, 5x 1800) la presa lunga non esiste, come prima, e resta il gesto corto del catalogo.
Misure complete in out/misure/dopo_rotazione (lanciate prima dell'ultima correzione, quella del rollio a terra; dopo ricontrollati 94 trick in m5.json).

## Secondo giro (dopo il verdetto di v-rotazione)

| id | corretto | come | misura prima -> dopo | immagine |
|---|---|---|---|---|
| Rilascio dopo il labbro | sì | `airQuatVis`: la pendenza della rampa sfuma in 0,28 s da quando il giro comincia davvero (`anim.spinT`) | `f1c.cjs` 120: nel ritardo 8 su 9 -> 0; resta la rotazione normale a 30 Hz o a passo irregolare | - |
| MI6 | sì | `placeRider`: `lag` ricalcolato per tutto il tempo in cui la vista non interpola e nel fotogramma dopo | `passo.cjs` stacco: 38 e 102 su 114 -> 0 e 0 (60 e 120 Hz), passo 0,92-1,05 | - |
| MI1 sporchi | sì | l'appoggio sulla neve si spegne dopo `errD`, quando il corpo ha finito di raddrizzarsi | `sporchi.cjs`: 44 su 69 -> 0 | f5_cmp.png |
| D6/B3 poca carica | sì | soglia di "almeno un giro" da 330 a 230 gradi stimati | misty/rodeo 360 a caso non capovolti: senza grab 9% -> 0%, col grab 23% -> 3%; 540: 0%. Finestre dei 52 misty del catalogo ed esiti di 12000 gesti identici | - |
