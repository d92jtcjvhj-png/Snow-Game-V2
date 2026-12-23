# Consegna "effetti" (ramo lavoro/r2-effetti)

Immagini e script in /tmp/claude-0/s/750120663453/scratchpad/out/r2-effetti/. `base.html` = file di partenza, `fin3.html` = file finale (uguale al ramo).
Pixel del rider = pixel interni di rider e tavola (dpr 2) che cambiano quando si nasconde l'effetto; sono esclusi quelli sepolti nella neve (`misura2.cjs`).

| Difetto | Corretto | Come | Misura prima -> dopo | Immagine |
|---|---|---|---|---|
| A4 B2 D1 F2 MI11 scie davanti al rider | sì | disegnate prima del rider e senza profondità, più strette, sfumate alla tavola, durata in secondi | @SCIE@ | z8.jpg, z9.jpg (prima sopra, dopo sotto) |
| F3 F8 sbuffi sulla caduta e sul viso | sì | nuvola dietro al rider, fiocchi più piccoli e sparsi, seguono il pendio | 14 trick chiusi male (10 cadute), 126 istanti: 157.023 px in 93 istanti, max 78,1% -> 0; la neve resta abbondante (1.162.008 -> 997.391 px di sbuffi) | f5b.jpg |
| F15 sbuffo più grande dell'ollie | sì | in rincorsa 55% dei fiocchi e del diametro, 42% della spinta | a occhio | f13a.jpg |
| A9 B9 linee davanti al corpo | sì | escluso il settore fra camera e rider, e disegnate dietro | @LINEE@ | z8.jpg |
| A13 D9 onda gialla sulla tavola | sì | disegnata prima del rider | @ONDA@ | hd_L.jpg |
| A12 B10 F14 palo, rete | sì | pali bianchi con fasce, rete e corda bianche, azzurre e acciaio | a occhio | A12.jpg |
| A11 giallo oliva in ombra | sì | tinta d'ombra propria della tavola: il giallo va verso l'arancio | a occhio | z4a.jpg |
| A10 D7 macchie sulla giacca | sì | rider e tavola non ricevono più ombre (causa provata accendendo e spegnendo) | a occhio | z2a.jpg, z2b.jpg |
| D8 C1 tavola di taglio, schegge | sì | lamina colorata piena, contorno chiuso con normali saldate, seconda passata a terra | spessore locale 2,0 -> 3,9 cm; lunghezza e punti di presa invariati | z8.jpg, z9.jpg |
| C2 dentini sotto gli occhiali | sì alla scala di gioco | normali del contorno mediate, contorno arretrato per parte | a occhio; a 5 ingrandimenti resta qualche segno | z5a.jpg prima, z5c.jpg dopo |
| E3 tallone nello schienale | sì | schienale 1,7 cm più indietro e più largo | a occhio | E3.jpg |
| MI7 sobbalzo nel rallentatore | sì | l'inseguimento usa il tempo del rider, rallentatore con entrata e uscita graduali | scarto max su 9 fotogrammi: 5,3 / 7,1 / 5,2 px -> 0,5 / 0,7 / 0,6 px | `mi7.cjs` |
| F16 scheda sopra il rider | sì in verticale | camera più rapida, scheda dopo 0,28 s, rialzo più pronto sulla sponda di neve | rider sopra la scheda da +0,55 s a +0,33 s (390x844) | fine0.jpg prima, fine2.jpg dopo |
| F16 numeri in contraddizione | sì | un solo errore; la rotazione dice "più/meno dei W° che servivano" | testo | fine3.jpg |

Fuori elenco: cancelletto viola e bianco (il rosso confondeva il guanto nel titolo), rider più lontano dai pulsanti nella scheda.
