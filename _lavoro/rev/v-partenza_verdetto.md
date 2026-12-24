# Verdetto v-partenza su out/capo/partenza1.html (0f19055): DA RIFARE, due correzioni piccole
Scena, animazione, tempi, comandi e fisica passano. Le due cose da correggere riguardano solo la discesa subito dopo la partenza.

1. **Kicker sbagliato davanti al rider sulla linea M** (tutte le misure, circa 5 s). Da z 105 a 172 il kicker L sta davanti al rider; la M sta al 92-99 % della larghezza (z 105-150), tagliata, e il suo cartello è fuori. Anche sulla L il kicker scelto è tagliato (90-98 %).
   - Riprodurre: `node vp_z.cjs out M 390 844 "105,120,135,150,165" 8 400`; prima e dopo in `proposta.png` (righe 1-2 linea M, 3-4 linea L).
   - A posto quando: fra z 105 e 175 il centro del kicker scelto sta fra 55 % e 70 % della larghezza, intero, a 390 e 1280.
2. **Cartelli di partenza che si restringono e riappaiono.** Linea M: il cartello M diventa un giocattolo e sparisce in 0,2 s accanto al rider (8,35-8,55 s da Gioca); a 1280x800 riappare enorme a sinistra (9,1-9,3 s). Linea L a 1280: la camera attraversa il cartello M (0,04 m a 9,55 s), già rimpicciolito.
   - Riprodurre: `MOUSE=1 WAIT=15 node vp_seq.cjs out M 1280 800 6 8.0 10.2 2.0 1 6 300`.
   - A posto quando: il cartello affonda dritto nella neve o esce dall'inquadratura, non cambia misura e non torna fino a Riprova.
3. **Titolo, dettaglio.** Le punte dei cartelli di partenza spuntano dal bordo della neve; il cavalletto destro sembra una stampella dietro la tavola (375, 390, 768).
4. **Da decidere, minore.** Pollice appoggiato durante la scena e tolto dopo 0,7 s di discesa: parte un ollie accanto ai cavalletti. È la regola "stacca = ollie", ma chi teneva premuto per accelerare la scena non se lo aspetta.

Proposta provata: `camC.html`, differenze in `proposta.diff` (yawToSee con limite e bordo variabili, tickSigns). Risolve 1, 2 e le punte del titolo.

## Per voce
- Titolo, tempi, scelta: APPROVATO. Animazione: APPROVATO. Camera: DA RIFARE (1, 2). Comandi: APPROVATO. Fisica: APPROVATO. Testi e peso: APPROVATO.
- Non provato: telefono vero, Safari, fluidità reale (qui il disegno è via software).
