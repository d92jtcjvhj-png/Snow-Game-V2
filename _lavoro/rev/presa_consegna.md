# Consegna "presa" (ramo lavoro/r2-presa, unito a rotazione da105e8 e a effetti 931505b)

## Come leggere i numeri
- **Mano vista, misura severa** (quella chiesta): fotogrammi di presa con almeno METÀ guanto visibile, mesh vera, tutte le 524 prese di trick.json. `corse.cjs` + `severa.cjs`, dati in prima.json e tut.json.
- `out/misure/misure.cjs` conta la mano già oltre il 40% e solo ogni 0,1 s: dà numeri più belli (69% -> 87%, nessun trick sotto il 35%). Non è il criterio chiesto: vale quella severa.
- "Prima" usa gli elenchi vecchi, "dopo" quelli nuovi di out/rotazione: stesso nome di trick, ma comandi spesso diversi. Sulle sole 48 prese con comandi identici il guadagno (soglia 40%) è 68% -> 82%, minore del 69% -> 87% generale.
- Giro finale sul codice unito: out/misure/dopo_presa_unito (solo trick.json, 655). out/misure/dopo_presa (con extra.json) è PRIMA dell'ultima unione.

## Mano sulla tavola, prima -> dopo (misura severa)
| | media | trick <35% |
|---|---|---|
| Tutte (524) | 62,8% -> 81,8% | 103 -> 6 |
| Nose | 55 -> 80 | 46 -> 0 |
| Mute | 54 -> 75 | 29 -> 3 |
| Indy | 57 -> 78 | 20 -> 3 |
| Tail | 85 -> 94 | 8 -> 0 |

| famiglia | media | Nose | Mute | Indy | Tail |
|---|---|---|---|---|---|
| Dritto | 97 -> 96 | 87 -> 82 | 100 -> 100 | 100 -> 100 | 100 -> 100 |
| In asse | 58 -> 78 | 75 -> 89 | 51 -> 69 | 40 -> 66 | 67 -> 88 |
| Cork | 79 -> 86 | 71 -> 75 | 70 -> 86 | 74 -> 86 | 100 -> 100 |
| Misty | 44 -> 74 | 26 -> 75 | 35 -> 60 | 40 -> 69 | 76 -> 89 |
| Rodeo | 45 -> 79 | 27 -> 85 | 36 -> 66 | 43 -> 75 | 76 -> 92 |
| Flip | 93 -> 100 | 100 -> 100 | 83 -> 99 | 94 -> 100 | 97 -> 100 |

Trick sotto il 60%: 213 -> 52. Famiglie sotto il 60%: 61 -> 5 su 131. Buio continuo oltre 0,35 s: 39 -> 2 trick (massimo 0,65 -> 0,45 s).

## Difetti
| id | esito | come | misura prima -> dopo | immagine |
|---|---|---|---|---|
| A1 B1 B7 D2 | IN GRAN PARTE, obiettivo non raggiunto del tutto | la camera prevede dove sarà la mano e ci si sposta; la tavola si inclina di conseguenza; ingombri tarati sulla sagoma vera | tabelle sopra | pd_prima.jpg / pd_dopo.jpg, fogli/ |
| MI9 | quasi: resta 1 trick | come sopra | meno di 0,2 s di fila: 51 -> 1 (Backside 720 Indy) su 615 comuni | |
| Punto rosso sulla bussola | sì | #cHand nel punto afferrato | non c'era -> c'è | scr_375_0.6.png |
| Bussola sul testo a 375x667 | sì | scende di 16 px | bordo alto 140 -> 156, testo finisce a 148 | scr_375_1.3.png |
| B5 MI12 | sì | piega del busto a campana | picco testa 20 -> 11,5 m/s; mano sulla tavola in 0,18 -> 0,20 s | |
| MI3 | sì | rilascio con molla unica | singhiozzo p95 5,2 -> 0 cm/f | |
| MI8 | sì | testa e livello frenati | oltre 20° a fotogramma: 19 -> 0 su 615 comuni (12 con la sola rotazione) | |
| dietroNeve | sì, ma merito di rotazione | il loro ramo era già a 0; la mia camera più mobile non lo peggiora | 46 -> 0 su 615 comuni | |
| Compenetrazioni | sì | mano che aggira le ginocchia | oltre 12 cm: 57 -> 0 su 615 comuni; Stalled/Mute (extra.json, prima dell'ultima unione) ne ha 10, circa 13 cm | |
| A5 D5 B8 C4 | sì, a occhio | pose nuove | nessuna misura | fogli/, a2.jpg |
| C3 | a occhio, non misurato | la testa si prepara nell'ultimo mezzo secondo | nessuna misura | fogli/foglio_004.jpg |
| F7 F5 A8 | IN PARTE | bracci liberi spostati | testa coperta dal braccio libero: Nose misty 12 -> 2%, Mute misty 13 -> 3%, Mute cork 5 -> 0%, Nose cork 9 -> 8% (fermo), Indy misty 0 -> 9% (PEGGIO) | nose.jpg |
| C5 | IN PARTE | braccia aperte asimmetriche | tempo con un braccio puntato in camera: aperto FS 13 -> 8%, BS 18 -> 12%; dopo l'arrivo BS 28 -> 24%, BS flip 7 -> 28% (PEGGIO, pochi fotogrammi) | |
| F6 | IN PARTE, misty PEGGIO | | testa coperta dal busto: Indy cork 15 -> 5%, Mute cork 7 -> 4%; misty Nose 0 -> 13%, Mute 0 -> 10%, Indy 1 -> 13% | |
| A6 B6 F13 E4 | sì | fondo giacca chiuso e scuro, carré che si chiude sulla spalla | a occhio | g_prima.jpg / g_dopo.jpg |
| Pallina bianca sulla spalla | sì | stesso carré | a occhio | cad.jpg |
| D4 | sì, a occhio | la mano lascia 0,16 s prima del contatto e le gambe cercano la neve | nessuna misura propria (tavola sotto la neve 20 -> 0 è merito di rotazione) | fogli/foglio_007.jpg |
| Pose dopo l'arrivo | IN PARTE | arrivo diverso per verso e tipo | a +0,9 s i trick si somigliano ancora quasi tutti | fogli/ |
| Presa sulla tavola più spessa | va bene, nulla da cambiare | dita sotto, pollice sopra | distanza entro 1,5 cm in 508 prese su 524 | mano_dopo.jpg |

## Casi deboli rimasti
- Sotto il 35%: Backside Rodeo 360 Indy 13%, Frontside Misty 900 Mute 22%, Frontside 720 Indy 25%, Backside 720 Mute 25%, Backside Rodeo 540 Indy 33%, Frontside Misty 720 Mute 33%.
- Famiglie sotto il 60%: Frontside Misty 900 51, Frontside Misty 720 52, Backside Rodeo 360 57, Backside Rodeo 540 58, Backside 720 59.
- NON sono impossibili: per quelli provati (Rodeo 360, 720, Misty 720; tetto.cjs) una vista fissa buona esiste, quasi sempre con la tavola inclinata. La camera non ci arriva in tempo entro 1,8 rad/s: è un limite scelto, non geometrico.
- 15 prese su 524 sono peggiorate di oltre 10 punti (283 migliorate): le più nette Backside Cork 720 Nose 100 -> 67, Backside 720 Nose 100 -> 75, Backside 720 Mute 40 -> 25.
- 16 prese tenute fino a terra segnano 30-88 cm di distanza mano-tavola: è il distacco voluto di D4 (3-4 fotogrammi), ma prima quel numero era 0.
- Trick "Stalled" (extra.json, prima dell'ultima unione, soglia 40%): Frontside 540 Mute 0%, Backside Rodeo 540 Mute 33%.

## Costi e rischi
- La camera in volo gira di più: massimo 30 -> 102°/s, mediana dei picchi 67°/s. Con animazioni ridotte 16°/s, ma lì la camera non cerca la mano e la visibilità NON è misurata.
- L'atterraggio si vede un po' più tardi (32 salti di check.cjs): 390x844 mediana 1,11 -> 0,96 s, minimo 0,86 -> 0,64; 375x667 mediana 1,27 -> 1,10, minimo 0,76 -> 0,31 (Backside Double Cork 720 Indy).
- Gatto delle nevi rosso e piloni finiscono spesso dietro al rider (pd_dopo.jpg): meno contrasto con guanti e casco. Zona "mondo".
- 234 atterraggi passano da perfect a clean: vengono dai comandi dei nuovi elenchi, non da questo ramo. SIM/PHYS identici a da105e8 e, a comandi uguali, 167 esiti uguali su 167.
- 36 chiamate di disegno, 231.488 triangoli, nessun errore in console, nomi giusti 655/655, nessuna caduta.
- I fogli in fogli/ (14 famiglie x 5, guardati tutti) e nose.jpg, mano_dopo.jpg, cad.jpg sono di prima dell'ultima unione, che tocca rilascio, stacco e misty/rodeo 360; pd_dopo.jpg è sul codice finale.
- Non rifatti sulla versione finale: num.cjs ed extra.cjs (compenetrazioni coperte da misure.cjs), jerk.cjs, vis.cjs (al loro posto vista.cjs).
