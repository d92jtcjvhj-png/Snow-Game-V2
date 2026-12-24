# Consegna "gobba" (ramo lavoro/f2-gobba)

Immagini: `confronto.jpg` (sopra prima, sotto adesso), `giro.png` (giro intero col codice unito a "partenza"), `viste.png` (camera libera: kicker, rifugio, dall'alto), `schermo_375.png`, `schermo_1280.png`, `meno_animazioni.png`. Il ramo contiene già lavoro/f2-partenza fino a f7fb1eb.

## 1. Fisica
Una sola pista (rincorsa 15° e 20°, tavolo da z 166, bordo a z 205, atterraggio 35°-46°-57°, uscita) e due kicker appoggiati sopra. Corsie M -4,6 e L +4,6, partenza da x 0.

| salto dritto / con Mute | stacco | aria | altezza sul labbro (tempo di salita) | caduta equivalente |
|---|---|---|---|---|
| M prima | 49,2 km/h | 2,52 / 2,57 s | 0,63 s | 1,06 |
| M adesso | 49,0 km/h | 2,53 / 2,60 s | 0,63 s | 1,12 |
| L prima | 54,4 km/h | 3,48 / 3,60 s | 0,88 s | 0,93 |
| L adesso | 57,3 km/h | 3,46 / 3,62 s | 0,92 s | 0,64 |

- Labbro M: z 191, alto 2,6 m. Labbro L: z 185, alto 5,1 m.
- Corsia: in linea (5 cm) a z 102, curva massima 18°. La velocità al labbro è identica con scelta alla partenza, a z 90 o a z 105.

## 2-4. Mondo
- Via gradone, sassi, staccionata, portale, lettere su neve, fianchi e vele. `heightAt` e `groundY` coincidono sotto i due salti (scarto 0 su tutta la corsa).
- Kicker: rampa azzurra con spigoli bianchi e blu, labbro blu, pareti quasi a piombo di neve pressata, ombra netta calcolata. Solco di circa 1,2 m.
- Una zona di atterraggio e una riga rossa del bordo in comune.
- Cartelli tondi: due alla partenza (`START_SIGNS`, x ±6,6 z 92) e uno accanto a ogni kicker (M x -23,2 z 180; L x 15,8 z 173,6). M rosso, L nero; `--lm`, `--ll`, `LINE_COL`.
- Montagne vere (maglia unica, creste, roccia, boschi e abeti sparsi), colline boscose, reti arancioni, vele rosse e nere. Seggiovia e gatto delle nevi dal lato della camera.

## 5. Trick
- 655 su 655 ottenibili, tutti "perfect" col gesto preciso, nomi giusti 655/655. `catalogo.json`, `trick.json`, `extra.json`, `tutti_extra.json`.
- Finestre a parità di linea (`perlinea.cjs`): uguali entro pochi centesimi su M. Su L: 1260 0,60 -> 0,63, 900-1080 0,75 -> 0,79, 1440+ 0,43 -> 0,41, fino a 720 1,07 -> 1,04, flip 0,83 -> 0,80 s; il giocatore simulato riesce 1-3 punti in meno.
- Peggiorano davvero solo i 5x Cork/Misty 1800 con grab: 0,44 -> 0,32 s, stessa riuscita (44%).
- Double Cork/Misty 1080 con grab nel catalogo passa da 0,70 a 0,46 s perché ora il gesto scelto è sulla M; sulla L la finestra è 0,82.
- "Apri ora!" (9000 salti a caso) e consigli (13000 casi): stessi risultati di prima. Consigli che migliorano 97,4 -> 97,2%.

## 6. Camera e prestazioni
- Oggetti davanti al rider: 0 fotogrammi a 390x844, 1280x800 e con meno animazioni (6, 6 e 4 salti; l'ultimo caso misurato prima dei due ultimi commit, solo estetici). Codice unito a 390x844: 0 su 4 salti. In volo dietro al rider, entro 120 m: niente (prima gatto, piloni, alberi e staccionata).
- Mano visibile nella presa: 80,0 -> 79,4% su 105 prese, 74,6 -> 74,8% su altre 131 (tutte Mute). Campione, non tutte le 524.
- 27-34 draw call, 217-221 mila triangoli (prima 26-37 e 224-231 mila); disegno software 16-28% più rapido. Console pulita.

## Difetti e cose da sapere
- Righe toccate fuori zona: sbuffi di neve (posizione del comignolo e controllo a terra con `heightAt`). Il cancello di partenza vecchio resta solo nel mio ramo.
- L stacca 3 km/h più forte di prima: serve per avere la stessa aria con l'atterraggio in comune.
- Durante la rincorsa (non in volo) rete e alberi passano dietro al rider, a 30-80 m; su schermo largo più spesso. Sono voluti (reti e bosco della foto).
- A 375x667, col codice unito, la barra tra i cavalletti copre i piedi del rider per 3-4 fotogrammi alla partenza (zona di "partenza").
- `copre.cjs` segna "neve" sui piedi dopo l'atterraggio nei formati verticali: succedeva anche prima (sulla L), è lo sguardo radente al pendio. Nelle foto rider e tavola si vedono interi.
- Non provato su un telefono vero.
- START_SIGNS non è a x ±3,4 z 90 come nel contratto: lì il rider ci passava addosso.

## Ritocchi (dopo il verdetto di v-gobba, su f7fb1eb)
1. Vele: M a x -21,7/-22,8 z 198/200, L a x 11,2/12,7 z 173/174. Contate sulla geometria vera, 18 salti per formato (`vele.cjs`): 0 fotogrammi in aria con una vela nel quadro a 375, 390, 1280 e 1920, su M e su L.
2. Fuori pista: da vicino lingue di neve al vento, increspature e cordolo del battipista; il triangolo azzurro piatto non c'è più.
3. Bandierine e rete dal lato della camera spostate da x -16,5/-17,1 a -20/-20,6. Pixel del rider coperti (30 salti per formato sulle due linee, un fotogramma ogni 5, soglia 7%): 0 su 5337 a 390 e a 1280. Era già 0 su f7fb1eb, grazie alla nuova camera di rincorsa.
4. Cartello M più in fuori: al massimo 23% dello schermo a 1280 e 27% a 1920 (prima oltre il 100%). Abeti di fondo tutti oltre 25 m dalla mezzeria. Attacco dei kicker sfumato nella pista, riga blu rastremata.
5. Freno tenuto fino al labbro: è fisica, non toccata. Traiettoria identica in dc86aa7 (`freno_prima_adesso.png`): a 1,8 km/h il rider cade a 0,35 m (M) e 0,45 m (L) dalla parete, e la tavola sporge di più. Con il freno tenuto dall'inizio ci vogliono 3,5-4 minuti; succede anche frenando solo negli ultimi 20 m.
Fisica: testo identico a f7fb1eb e stesso risultato su 5 salti. Draw call 27-41, triangoli 217-243 mila (il massimo è alla scelta del salto), console pulita, tempo per fotogramma come prima. Immagini: `ritocchi_390.png`, `ritocchi_1280.png`.
Strumenti nuovi: `quadri.cjs` (registra la camera), `postazioni.cjs` (quanto si vede un oggetto in un posto), `vele.cjs`, `foto.cjs`.
