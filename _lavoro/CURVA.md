# CURVA PRESALTO (la "S"), decisa con l'utente il 24/12

Schizzo approvato: `schema_curva_S_2.png` (formule in `out/fase3/curva/linee2.cjs`). Origine: vecchio Snow Game, `vecchio/snow-game/src/physics/approach.ts` e FEATURES.md A4 (sola lettura).
Qui la FISICA CAMBIA, con il permesso dell'utente. Tutto quello che non e' scritto sotto resta identico.

## Decisioni dell'utente
1. La S parte quando inizi a caricare di lato e dura 2,8 s (M circa 45 m prima del labbro, L 48). Vista dall'alto: apre circa 0,8 m dal lato opposto, curva grande fino a 1,5 m, rientra, si raddrizza sul labbro sulla lamina di stacco. Forma approvata.
2. Al momento giusto si esce DRITTI ma spostati dal centro, dalla parte opposta alla curva grande: piu' carica = piu' spostato, circa 1,3 m a carica piena (l'utente: "farei anche un po' di piu' laterale" rispetto a 90 cm). Sempre zona centrale, mai a bordo.
   Regular frontside = esce di talloni, a DESTRA; backside = di punta, a SINISTRA. In switch al contrario (switch frontside/Cab a sinistra, switch backside a destra). Quindi conta il verso reale: chi gira a sinistra (antiorario, phi > 0) esce a destra, chi gira a destra esce a sinistra.
3. Finestra di errore: entro 0,3 s di anticipo o ritardo si esce comunque dritti.
4. Troppo presto: la S finisce prima e il rider continua a curvare: esce storto nel verso della rotazione, fino a 12 gradi, deriva in volo (M circa 8 m, L circa 11). Troppo tardi: la S non e' finita, esce storto dal lato opposto (circa 8 gradi a 1 s di ritardo).
5. Uscire storti abbassa la qualita': poco storto al massimo Pulito, molto storto al massimo Sporco. Si cade solo se si atterra fuori pista o se il trick e' sbagliato.
6. Carica all'ultimo (meno di circa 1 s dal labbro, S quasi non partita): meno rotazione, fino a un quarto in meno a parita' di carica.
7. Nessun segno in pista. Lo dice solo la scheda (presto, tardi di quanto). L'aiuto nelle impostazioni si vedra' piu' avanti: NON farlo adesso.
8. Nomi in switch: oggi sono scambiati (barra a destra in switch scrive Cab ma gira di schiena). Correggere SOLO i nomi: barra a destra in switch = Switch Backside, a sinistra = Cab. Barra e verso di rotazione non cambiano.

## Regole di progetto (mie)
- Al momento giusto il salto deve dare nome, gradi e qualita' identici a oggi: cambia solo x. Straight air e flip senza carica laterale: nessuna S.
- La finestra si ottiene allungando o accorciando un po' la S; fuori finestra conta il tempo oltre 0,3 s, cosi' l'effetto cresce senza gradini.
- Anticipo enorme (carica dai cavalletti): finita la S il rider va dritto e la curva in piu' parte solo nell'ultimo tratto. Mai fuori dal kicker, mai oltre 12 gradi.
- La S si somma allo spostamento verso la corsia. Freno: la S segue la velocita' vera. Cambio lato durante la carica: la S riparte dall'altro lato, senza scatti (di solito = tardi). Rilascio prima del kicker: rientra morbido.
- Deterministica, nella SIM a passo fisso 1/120: la grafica legge lo stato e non inventa piu' la curva (via la curva finta degli ultimi 26 m in groundQuat).

## Aggiunte, decise con l'utente il 24/12 sera
9. Pop perso nel passo esatto del labbro (errore gia' nella v8): CORREGGERE, pop pieno (ipotesi_pop.diff).
10. Senza la S (curva "Assente") oltre a girare meno il massimo e' PULITO: per il Perfetto serve la curva. Vale solo per i trick con carica laterale: Straight air e flip senza carica restano come oggi.
