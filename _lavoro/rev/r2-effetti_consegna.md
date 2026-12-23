# Consegna "effetti" (ramo lavoro/r2-effetti)

Immagini e script in /tmp/claude-0/s/750120663453/scratchpad/out/r2-effetti/. `base.html` = file di partenza, `finale.html` = ramo già unito a lavoro/r2-rotazione (a0fbd6f). Dopo la misura è cambiato solo lo spostamento laterale della camera nella scheda (.14 -> .17).
Pixel del rider = pixel interni di rider e tavola (dpr 2) che cambiano quando si nasconde l'effetto; sono esclusi quelli sepolti nella neve (`misura2.cjs`).
Dopo: 64 trick di out/rotazione/trick.json, 1145 istanti. Prima: 20 trick della lista vecchia, 351 istanti (la base ha un'altra fisica, i trick non sono gli stessi uno a uno).
Controllo dello strumento: sul mio file prima dell'unione (fin3.html, stesso codice degli effetti), con gli effetti forzati davanti (`CTRL=1`, 5 trick), conta 41.512 px di scie, 4.500 di linee, 69.951 di sbuffi, 9.172 di onda. Quindi lo zero non è un errore della maschera.

| Difetto | Corretto | Come | Misura prima -> dopo | Immagine |
|---|---|---|---|---|
| A4 B2 D1 F2 MI11 scie davanti al rider | sì | disegnate prima del rider e senza profondità, più strette, sfumate alla tavola, durata in secondi | 121.167 px in 289 istanti, max 19,9% del rider -> 0 | z8.jpg, z9.jpg (prima sopra, dopo sotto) |
| F3 F8 sbuffi sulla caduta e sul viso | sì | nuvola dietro al rider, fiocchi più piccoli e sparsi, seguono il pendio | 14 trick storpiati (10 cadute prima, 9 dopo), 126 istanti: 157.023 px in 93 istanti, max 78,1% -> 0; la neve resta abbondante (1.162.008 -> 1.141.744 px di sbuffi) | f5u.jpg |
| F15 sbuffo più grande dell'ollie | sì | in rincorsa 55% dei fiocchi e del diametro, 42% della spinta | a occhio | f13u.jpg |
| A9 B9 linee davanti al corpo | sì | escluso il settore fra camera e rider, e disegnate dietro | 8.312 px in 46 istanti, max 3,8% -> 0 | z8.jpg |
| A13 D9 onda gialla sulla tavola | sì | disegnata prima del rider | 4.887 px in 65 istanti, max 1,9% -> 0 | hd_L.jpg |
| A12 B10 F14 palo, rete | sì | pali bianchi con fasce, rete e corda bianche, azzurre e acciaio | a occhio | A12.jpg |
| A11 giallo oliva in ombra | sì | tinta d'ombra propria della tavola: il giallo va verso l'arancio | a occhio | z4a.jpg |
| A10 D7 macchie sulla giacca | sì | rider e tavola non ricevono più ombre (causa provata accendendo e spegnendo) | a occhio | z2a.jpg, z2b.jpg |
| D8 C1 tavola di taglio, schegge | sì | lamina colorata piena, contorno chiuso con normali saldate, seconda passata a terra | spessore locale 0,020 -> 0,039; lunghezza e punti di presa invariati | z8.jpg, z9.jpg |
| C2 dentini sotto gli occhiali | sì alla scala di gioco | normali del contorno mediate, contorno arretrato per parte | a occhio; a 5 ingrandimenti resta qualche segno | z5a.jpg prima, z5c.jpg dopo |
| E3 tallone nello schienale | sì | schienale più indietro (x .055 -> .072) e più largo | a occhio | E3.jpg |
| MI7 sobbalzo nel rallentatore | sì | l'inseguimento usa il tempo del rider, rallentatore con entrata e uscita graduali | sui perfetti, strappo in un fotogramma: mediana 6,0 -> 1,2 px, max 8,2 -> 2,6; pulito e storto senza rallentatore: come prima (mediana 2-4 px, è l'impatto) | `passo.cjs`, `mi7.cjs` |
| F16 scheda sopra il rider | sì in verticale | camera più rapida, scheda dopo 0,28 s, rialzo più pronto sulla sponda di neve | 390x844: rider tutto sopra la scheda da +0,55 s a +0,33 s; con la scheda più alta (testo lungo) +0,40 s, quindi per circa 0,1 s la scheda che appare sfiora ancora le gambe | fine0.jpg prima, u_caduta.jpg dopo |
| F16 numeri in contraddizione | sì | un solo errore; "più/meno dei W° che servivano" solo oltre 8°; se la tavola arriva inclinata oltre 20° lo dice | 90 schede (40 cadute) coi trick nuovi a 375x667: 0 contraddizioni con nome, inversioni e nota, nessun testo che scorre (`testi.cjs`) | u_caduta.jpg |

Fuori elenco: cancelletto viola e bianco (il rosso confondeva il guanto nel titolo), rider più lontano dai pulsanti nella scheda.

## Controlli sul file unito
Giri interi: u_M.jpg (375x667), u_L.jpg (375x667, linea M), u_L2.jpg (390x844, linea L), u_D.jpg (1280x800), u_low.jpg (pochi effetti, TIER=3), u_rm.jpg (movimento ridotto).
Massimo 36 draw call e 229.946 triangoli, nessun errore in console.
Caduta che frena: sbuffi e traccia seguono il rider e si fermano con lui (f5u.jpg). Ollie a 180: f13u.jpg.

## Visto ma non toccato
- 375x667: la bussola copre l'inizio del testo in volo ("773° · 2 INV. · MUTE"), zona presa: u_L.jpg.
- Pallina bianca sulla spalla nella posa seduta dopo la caduta, zona presa: f5u.jpg, colonna +2.
