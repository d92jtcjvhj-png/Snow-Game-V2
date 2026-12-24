# Verdetto v-effetti: lavoro/r2-effetti (931505b) contro lavoro/r2-rotazione (a0fbd6f)

GENERALE: APPROVATO. I difetti assegnati sono risolti e non ho trovato danni nuovi che un giocatore noti.
PRIMA DI PUBBLICARE va corretto un difetto VECCHIO (c'e' gia' in ebd5641), molto visibile, che nessuno aveva segnalato: tavola sepolta a fine corsa sulla L (sotto, punto 1).

Strumenti miei: ve.cjs (salto guidato, stesso seme casuale prima e dopo), mis.cjs (pixel), film.cjs, mano.cjs, rall.cjs, scheda.cjs, testi_v.cjs, serie.cjs, pieno.cjs, toni.cjs, interro.cjs.

| Difetto | Verdetto | Misura rifatta da me | Immagine |
|---|---|---|---|
| A4 B2 D1 F2 MI11 scie | RISOLTO | 16 salti M e L, 2630 istanti: 28 px di scie sul rider (rumore), max 0,1% del rider. Controllo su "prima", 2 salti: 8.524 px di scie, max 62,6% con gli sbuffi | s1_0..3, s7_0 |
| F3 F8 sbuffi in caduta | RISOLTO | 127 px in tutto contro 31.897 in 2 soli salti "prima"; la nuvola resta grande | z2, s8_1, s8_2 |
| F15 ollie | RISOLTO | sbuffo sotto la tavola, piedi visibili | s8_0 |
| A9 B9 linee | RISOLTO | 0 px (prima 458 in 2 salti) | s1_* |
| A13 D9 onda | RISOLTO | 1 px (prima 326 in 2 salti) | s8_0, s8_3 |
| A12 B10 F14 pali e rete | RISOLTO | a occhio: palo bianco, non si confonde piu' con la gamba | s1_0, t0_dopo |
| A11 giallo in ombra | RISOLTO | arancio, mai oliva | mano_dopo |
| A10 D7 macchie | RISOLTO | nessuna macchia | s2_0, s2_1, s4_0 |
| D8 C1 tavola di taglio, schegge | RISOLTO | in aria sempre striscia gialla e viola col contorno chiuso; resta l'unghia alla partenza (punto 2) | s3_0, s9_ab, s9_cd |
| C2 occhiali | RISOLTO | bordo pulito a grandezza di gioco e da vicino | s4_0 |
| E3 attacchi | RISOLTO | tallone non buca piu' lo schienale | s3_0, s3_1 |
| F16 scheda | RISOLTO a 390x844, MIGLIORATO a 375x667 | cadute, rider libero dopo: 390 da 0,52-0,68 a 0,32-0,43 s; 375 da 0,73-0,90 a 0,47-0,65 s (la scheda entra a 0,28 s) | pa, pc |
| F16 testi | RISOLTO | 1500 atterraggi (529 cadute) a 375x667: 0 contraddizioni, 0 testi che scorrono | testi_v.cjs |
| MI7 rallentatore | RISOLTO | escursione a schermo 11-19 -> 2-5 px, a 60 e 120 Hz | rall.cjs |

## Domande del capo
- Volume: il rider e' piu' piatto. Pixel in ombra su giacca, casco e guanti: prima 0-9% (quasi tutte macchie), dopo 0-1%. A grandezza di gioco si legge meglio; pieghe e toni restano nel titolo e in rincorsa. Non blocca.
- Ombra sulla neve: c'e' sempre in rincorsa, arrivo e caduta; in aria manca solo in 1 campione per salto, come prima.
- Tavola: bella di taglio e di piatto, da vicino e da lontano. Il guanto la stringe ancora in modo credibile nei 4 grab, da 6 direzioni.
- Scie: fanno leggere la rotazione, anche nel 1080 piatto; non creano errori di profondita'.
- Sbuffi: pop, arrivo e caduta hanno ancora forza.
- Rider davanti a cio' che lo copre: no. Partenza, portale, volo, arrivo e caduta su M e L: fuori dalla sagoma vera solo il filo di contorno della tavola (max 171 px su immagine a 1,5x, L z 179). Non misurato con movimento ridotto.
- Console pulita. Massimo 36 draw call e 231.040 triangoli in 8 salti di fila cambiando linea. Visti: 375x667, 390x844, 1280x800, qualita' bassa, movimento ridotto.

## Da correggere
1. VECCHIO, molto visibile. Linea L, dopo un atterraggio riuscito: nell'immagine finale dietro la scheda meta' tavola e lo scarpone a valle sono sotto la neve (0,44 m). Visto in tutti e 3 gli atterraggi riusciti sulla L che ho guardato a fondo. Immagine sepolta.jpg (sinistra ora, destra corretto).
   Causa: riga 2134, `anim.slope` usa `view.z`, fermo a fine corsa, mentre il rider scivola ancora di `anim.coast` nel raccordo.
   Cura provata sulla mia copia (fix.html): `: view.z + anim.coast * Math.cos(anim.slope)` al posto di `: view.z`. Punta e coda passano da -0,44 a -0,03 m; M e caduta su L invariate (s11.jpg).
   A posto quando: `node interro.cjs fix` da' punta e coda oltre -0,05 m fino a fine corsa.
2. Lieve, facoltativo. Nei primi 2 s di ogni discesa (z 75-85) la tavola e' sullo spigolo e un lato entra nella neve di 0,09 m. C'era gia'; ora il contorno la disegna come una piccola unghia nera sulla punta (via.jpg). Cura: alzare la tavola di mezza larghezza per il seno dell'inclinazione.
3. Lieve, testo: nello Straight air "piu' dei 0° che servivano" va scritto "degli 0°".
