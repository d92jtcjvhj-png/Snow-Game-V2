# Partenza (ramo `lavoro/f2-partenza`)

Già unito con `lavoro/f2-gobba` fino a 798ef6c (mondo nuovo e cartelli tondi).

## Immagini
- `scena_390.png`: scena intera, un fotogramma ogni 9 (390x844, linea L)
- `scena_375.png`: 375x667, linea M
- `scena_1280.png`: desktop 1280x800, linea M
- `primi_piani.png`: mani, piedi e tavola da vicino
- `scheda.png`: scheda finale, Riprova, cavalletti, slancio, guida
- `meno_animazioni.png`: con prefers-reduced-motion

## Cosa succede
1. Titolo: rider di fronte con la tavola in mano, panorama dietro, kicker nascosti.
2. Gioca: si gira, corre 1,5 s, butta la tavola a 1,98 s (da qui si sceglie), sale, allaccia, impugna i cavalletti. Con la scelta fatta la discesa parte a circa 4,9 s; con un tocco altrove si è ai cavalletti in circa 1,75 s.
3. Senza scelta aspetta senza limite. Dalla scelta alla partenza: 0,9 s.
4. In curva la camera sta dietro; in linea col salto si apre di tre quarti come prima.
5. Riprova riporta ai cavalletti già allacciato; l'ultima linea è segnata ma non parte da sola.

## Prove
- `strumenti/casi.cjs`: doppio tocco, attesa, tocco sul cartello 3D, pollice tenuto giù, tastiera, 8 ripartenze, pausa, rientro dopo 20 s, ridimensionamento.
- `strumenti/salti.cjs`: 5 salti. Fisica identica al ramo gobba; i risultati cambiano di circa 1 grado (un "clean" diventa "perfect") perché la SIM ora parte un passo (1/120 s) avanti, per togliere un singhiozzo tra slancio e discesa. Togliendo quel passo i 5 salti tornano identici.
- Non rifatte: le 655 combinazioni. Non provato: telefono vero e fluidità reale.
- `strumenti/strappi.cjs` e `piedi.cjs`: scatti di camera e ossa, piedi che scivolano o affondano.
- Strumenti per chi verifica: `../fase2/strumenti_partenza/` (`g.parti('L')` arriva all'inizio della discesa).
