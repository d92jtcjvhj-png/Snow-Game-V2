# v-gobba su out/capo/fase2a.html: DA RIFARE (solo ritocchi di aspetto e camera; fisica e trick approvati)
1. Vela rossa M in volo. builders cartelli/vele, riga 1932. Da ~0,27 a ~0,95 s dopo lo stacco, 390x844 e 1280x800. Provato: x -20/-20,8, z 9 m piu a monte.
2. Rincorsa 390x844: kicker scelto tagliato (M 53-88% visibile z112-160, L 55-79% z112-148). Righe 2747 (.80 -> .66) e 2880 (1.2 -> 1.36). Provato: intero ovunque.
3. Area azzurra piatta fuori pista accanto all'atterraggio M. Righe 1678 e 1660. Provato.
4. 1280x800, M, z~144: bandierina a x -16,5 davanti al rider (25% coperto, fino al 22% dello schermo a 1920). Righe 1936-1937. Provato: x -21 e rete a -22.
5. Minori: cartello M enorme a 1280 vicino al labbro; abeti in pista z>=343 (riga 1762, preesistenti); attacco dei kicker tagliato di netto.
Copia di prova con i punti 1-4: ip_finale.html. Immagini: k390.png, k1280.png (dopo), m390a-c.png, m1280a-b.png, coperto_1280.png (prima).
Non fatto: 120 Hz; frenata estrema non confrontata con prima.html; mano visibile non misurata (8 trick guardati); 655 trick non rigiocati su ip_finale.html.

# Secondo giro, su out/capo/fase2b.html: APPROVATO
Vele in volo: 0 pixel in 2738 fotogrammi d'aria (375, 390, 1280, 1920; M e L). Coperture del rider: 390 0 su 4270; 1280 2 su 5329, al 7% (attacco rampa L, z 175-176).
Fuori pista: rf0.png, rf1.png, rf2.png (sopra fase2a, sotto fase2b). Giri: r_M_390.png, r_L_390.png, r_M_1280.png, r_L_1280.png. Viste libere: rv.png. FISICA identica byte per byte.

# Fase 3, parte MONDO, su out/capo/mondo1.html: DA RIFARE per due correzioni da una riga (seggiovia)
1. chairAt (riga ~2171): il dondolio usa un indice non riportato al giro: il posto dichiarato al rider si scosta fino a 5,6 cm dal seggiolino disegnato. Provato: indice modulo CHAIRS -> 0. Script vg_lift2.cjs, copia ip_lift.html.
2. Ombra del seggiolino (riga 2287) opaca e azzurra sopra tappeto blu e riga gialla. Provato: MultiplyBlending. Immagine ombra.png.
Da sapere: seggiolini in discesa a 0,5-1,2 m dalla neve dove il rider attraversa x 19,2 (z 288-298). Cartello M a 1280: vg_cart.cjs, mm.png.
