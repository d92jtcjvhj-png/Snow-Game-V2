# Quinto giro, fase 3, out/capo/giro1.html (7218e17): DA RIFARE per tre difetti medi, cura provata in risalita.html / risalita.diff
1. MEDIO, scheda: testi che escono o si coprono (v5_scheda.cjs su 608 esiti, sch.jpg). "Nessuno: barra oltre il labbro" esce di 8 px a 390, 22 a 360, 16 a 320, 1 a 412. "x m prima del knuckle" copre "Come cadere da" fino a 19 px a 360 e 18 a 320. L'etichetta della qualita' tocca la cima del nome in 250 esiti su 614 a 390.
2. MEDIO, inquadratura: atterraggio perfetto, il pugno alzato esce a sinistra. 390 M da 8,2 a 9,9 s dopo l'atterraggio, 81 px, 12,8 % della figura; L 7,1-8,3 s, 77 px; 375 M 8,5-9,4 s, 41 px. Altri esiti a 390: al massimo 9 px. 768 e 1280 mai.
3. MEDIO, in cima a ogni giro e a ogni misura: il seggiolino vuoto passa fra camera e rider da 1,2 a 1,45 s dopo la discesa, lo copre per il 12-30 % (f1.jpg, f2.jpg).
4. LIEVI: seggiolino in discesa che copre il rider fino al 50 % per 0,2-0,3 s, 1,4 s prima dello stop; bandierina gialla davanti alla camera sulla M circa 1,5 s dopo l'atterraggio (fl.jpg); tavola 12-15 cm nella neve per 0,2 s prima di scendere; scheda visibile solo 6,4 s (2,1 tenendo premuto); pulsante 46 px sugli schermi bassi.
5. A POSTO: passaggio SIM-scivolata, seduta, tieni premuto, scelta anticipata, attesa, 8 giri, camera, meno animazioni, fisica identica, 20 salti uguali, 47 chiamate e 283.034 triangoli al massimo.
Non coperto: solo Chromium con schermo e dita simulati, nessun telefono vero, fluidita' non misurata.

---
# Quarto giro, out/capo/fase2d.html: DA RIFARE per la sola guida aperta dalla scheda
1. Ciglio: RISOLTO. "mai" su M e L a 375x667, 390x664, 360x640, 412x700; camera identica a fase2b a 390x844, 768x1024, 1280x800 (vp4_cam.cjs).
2. Icone sulla scheda: RISOLTO, nessuna sovrapposizione in 18 casi (vp4_scheda.cjs). A 360x640 con caduta le icone si nascondono.
   Guida dalla scheda: DA CORREGGERE. "Riparti", Invio e Spazio buttano via il risultato; Esc non fa nulla. Cura provata: guida.html, guida.diff, vp4_guida.cjs.
3. Giro completo: A POSTO a 390, 375, 1280, tre Riprova alternando, console pulita, al massimo 39 chiamate e 242.611 triangoli (vp4_giro.cjs).

---
# Terzo giro, out/capo/fase2b.html: DA RIFARE per una sola riga di camera
1. Pulsanti con un dito già giù: RISOLTO. vp3_dita.cjs (390x844 e 375x667), vp3_mouse.cjs (1280), tasti_pulsanti.cjs.
2. Ciglio alla partenza: DA CORREGGERE. A 375x667 la tavola è coperta del tutto o quasi per 0,50 s (z 81,0-83,9) su M e L, 0,60 s a 360x640, 0,52 s a 390x664, 0,33 s a 412x700; un cavalletto passa davanti alle gambe. A 390x844 e 768x1024 mai.
   - Riprodurre: `node vp3_ciglio.cjs /percorso/index.html L 375 667`. A posto quando dice "mai" in tutte le voci.
   - Cura provata: ciglio.html, ciglio.diff, immagini ciglio.png (righe 1 e 3 prima, 2 e 4 dopo).
3. Già presente prima di questa fase, non bloccante: sulla scheda finale ingranaggio e "?" si vedono ma non rispondono, #result li copre (vp3_scheda.cjs).

---
# Secondo giro, out/capo/partenza2.html (f7fb1eb): APPROVATO
1. Kicker scelto: RISOLTO. Centro 54-66 % da z 105 a 175 (M e L, 375/390/768/1280). Giro camera negli ultimi 15 m: massimo 22 gradi/s sul telefono, 18 a 768, 16 a 1280; nel volo sono 17-21. Immagini q390.png, q1280.png.
2. Cartelli: RISOLTO. Affondano in 0,55 s, scala costante, non tornano fino a Riprova (k390.png, k1280.png, vp2_cartelli.cjs).
3. Titolo: RISOLTO (t2.png, t2z.png).
4. Piedi e tappeto: RISOLTO (p1.png.png, p2.png.png, p3.png).
5. Impostazioni in pausa: RISOLTO (vp2_imp.cjs). Con un dito già giù il secondo tocco non genera il click: apertura simulata via codice.
Non bloccanti: con pollice o grab tenuti l'ingranaggio non risponde al tocco (listener su click); a 1280, linea M, il cartello accanto al kicker diventa molto grande a z 185-190 (s12.png), uguale in partenza1.

---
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
