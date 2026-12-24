# Partenza (ramo `lavoro/f2-partenza`)

Parte da `lavoro/f2-unito` (b8fe18c, gobba fino a 775f49b). Correzioni dopo il verdetto di v-partenza.

## Correzioni
- Rincorsa: il kicker scelto sta fra 55 e 66% della larghezza da z 105 a 175, il rider gli sta davanti; i tre quarti arrivano negli ultimi 25 m (`rincorsa_telefono.png`, `rincorsa_desktop.png`).
- Cartelli di partenza: affondano dritti nella neve quando il rider arriva a 8,5 m, senza cambiare misura, e tornano solo con Riprova (`cartelli_1280.png`).
- Titolo: niente punte dei cartelli, cavalletti nascosti dietro il rider sul telefono (`titolo.png`).
- Partenza: il tappeto scuro ora si apre in mezzo e non passa più sotto i piedi (`partenza_piedi.png`).
- Impostazioni: fermano scena, discesa e volo; alla chiusura si riprende dal punto esatto. Si chiudono anche toccando fuori o con Esc.
- Pulsanti (Impostazioni, ?, Riprova, Gioca, Riprendi, caselle): rispondono anche con un altro dito già giù; un solo scatto, niente tocchi che attraversano. Prove: `strumenti/due_dita.cjs` (tocchi veri con due dita) e `strumenti/tasti_pulsanti.cjs` (Invio, Spazio, mouse).

## Immagini
- `scena_390.png`: scena intera, un fotogramma ogni 12 (390x844, linea M)
- `scena_375.png`: 375x667, linea M
- `scena_1280.png`: desktop 1280x800, linea M
- `primi_piani.png`: mani, piedi e tavola da vicino
- `scheda.png`: scheda finale, Riprova, cavalletti, slancio, guida
- `meno_animazioni.png`: con prefers-reduced-motion

## Cosa succede
1. Titolo: rider di fronte con la tavola in mano, panorama dietro, kicker nascosti.
2. Gioca: si gira, corre 1,5 s, butta la tavola a 1,98 s (da qui si sceglie), sale, allaccia, impugna i cavalletti. Con la scelta fatta la discesa parte a circa 4,9 s; con un tocco altrove si è ai cavalletti in circa 1,75 s.
3. Senza scelta aspetta senza limite. Dalla scelta alla partenza: 0,9 s.
4. In curva la camera sta dietro; poi segue da dietro col salto scelto in vista e si apre di tre quarti negli ultimi 25 m.
5. Riprova riporta ai cavalletti già allacciato; l'ultima linea è segnata ma non parte da sola.

## Prove
- `strumenti/rincorsa.cjs W H`: posizione del kicker scelto, cartelli, strappi. `strumenti/vicini.cjs`: distanza della camera dai cartelli dei kicker.
- `strumenti/casi.cjs`: doppio tocco, attesa, tocco sul cartello 3D, pollice tenuto giù, tastiera, 8 ripartenze, pausa, rientro dopo 20 s, ridimensionamento, Impostazioni.
- `strumenti/salti.cjs`: 5 salti. Fisica identica al ramo gobba; i risultati cambiano di circa 1 grado (un "clean" diventa "perfect") perché la SIM ora parte un passo (1/120 s) avanti, per togliere un singhiozzo tra slancio e discesa. Togliendo quel passo i 5 salti tornano identici.
- Non rifatte: le 655 combinazioni. Non provato: telefono vero e fluidità reale.
- `strumenti/strappi.cjs` e `piedi.cjs`: scatti di camera e ossa, piedi che scivolano o affondano.
- Strumenti per chi verifica: `../fase2/strumenti_partenza/` (`g.parti('L')` arriva all'inizio della discesa).
