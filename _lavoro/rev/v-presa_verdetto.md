# Verdetto v-presa (unito1.html): DA RIFARE, due punti piccoli. Tutto il resto approvato.

## Da rifare
### 1. La camera in volo gira troppo e torna indietro
- Cosa: per mostrare la mano la camera ruota da circa 58 gradi fino a -6 e poi torna, in 1,5 s. In 68 prese su 126 cambia verso almeno due volte (prima: 0). Percorso mediano 90 gradi (prima 41). In 75 su 126 arriva all'estremo quando la presa e' gia' finita. Nei 180/360 frontside gira insieme al rider e il giro quasi non si vede (Frontside 180 Nose: 7% della rotazione apparente).
- Dove: `seekHand` (riga 2452), `pickStyle` (2411, 2415), `VIEWS` (2394).
- Come rivederlo: vv_00, vv_02, vv_03, vv_05.jpg (sopra unito1, sotto la mia prova). Il caso peggiore e' la presa tardiva sulla L (vv_05: yaw 59 -> 5 -> 55 -> 18).
- Cura provata in v_105_5.html: limite 1,8 -> 1,05 rad/s (60 gradi/s) nei 4 punti, e viste solo da yaw 0,5 in su in `VIEWS` e `yaws`.

| versione (126 prese, 390x844) | mano vista | sotto 60% / 35% | yaw max mediana/p90 | 2+ inversioni | percorso | atterraggio in vista M / L, mediana (min) |
|---|---|---|---|---|---|---|
| prima della presa | 62,6% | 53 / 18 | 30/30 | 0 | 41 | 1,12 (1,11) / 0,78 (0,72) |
| unito1, 103 gradi/s | 81,2% | 13 / 6 | 75/90 | 68 | 90 | 0,83 (0,65) / 0,72 (0,51) |
| 80 gradi/s | 79,9% | 16 / 6 | 63/76 | 69 | 85 | 0,83 (0,66) / 0,72 (0,51) |
| 60 gradi/s | 78,0% | 19 / 6 | 56/70 | 55 | 75 | 0,87 (0,66) / 0,73 (0,51) |
| 40 gradi/s | 76,2% | 26 / 7 | 45/62 | 33 | 66 | 0,90 (0,69) / 0,74 (0,51) |
| **60 gradi/s e yaw >= 0,5** | 75,4% | 28 / 6 | 44/61 | **16** | 58 | 0,95 (0,67) / 0,78 (0,64) |

- Il solo limite di velocita' non basta: sono le viste sotto 0,5 a far andare e tornare la camera.
- Costo della cura: Nose 82 -> 70%, Mute 74 -> 69, Indy 73 -> 68, Tail 94 -> 93. Restano deboli Backside 720 Mute (0%), Frontside Misty 720 Mute (4%) e Nose (8%), Misty 900 Mute (15%). Contro la versione di prima: 55 prese migliori di oltre 10 punti, 1 peggiore.
- A 375x667: 78,6 -> 72,7% (prima della presa 60,8), inversioni 67 -> 17.
- E' a posto quando: `node giro.cjs camp.json x.json <file>` e `python3 an.py x.json` danno al massimo 20 prese con 2+ inversioni, p90 fino a 62 gradi/s, mano vista almeno 75%, non piu' di 6 prese sotto 35%.

### 2. Il gatto delle nevi rosso sta proprio dietro la mano
- Cosa: guanto e casco rossi sopra il gatto rosso con la lama gialla, tra 0,5 e 0,8 s su M e tra 0,5 e 1,3 s su L. Il guanto ci passa sopra in 27 prese su 126 (fino al 36% della presa). Prima della presa: 0.
- Dove: `CAT`, riga 1533.
- Come rivederlo: u/Z.jpg (Frontside 180 Tail, M, 0,62 s), fogli fg/006, 011, 016, 017, 021, 022, 023.
- Cura: con il punto 1 il guanto non ci finisce quasi piu' sopra (1 presa), ma nei misty il gatto resta accanto al rider. Meglio anche spostarlo o cambiargli colore. La posizione nuova non l'ho provata.
- E' a posto quando `node gatto.cjs camp.json <file>` da' al massimo 1 presa.

## Approvato
- Presa: 35 famiglie x 5 (175 trick) guardate; mano giusta nel punto giusto, sagome belle, flip e cork ottimi. Visibilita' dichiarata 81,8%, trovata 81,2%. Nomi giusti 175/175 e 126/126.
- Pose: aperta non piu' rigida, raccolta, ingresso, uscita, atterraggi anche in switch, giacca da sotto. Il braccio davanti al viso dura pochi fotogrammi: giocando non si nota. Rodeo 360 Indy resta una palla con la mano nascosta (20%).
- Atterraggio: mai sotto 0,50 s nel quadro a 390x844, mai sotto 0,73 s nel quadro a 375x667 sulle 126 prese. Il caso da 0,31 s (Backside Double Cork 720 Indy, M, 375x667) e' confermato da check.cjs: unico sotto 0,6 s.
- Bussola: punto rosso giusto nei 4 grab, regular e switch. Testi senza sovrapposizioni ai tre formati (a 375x667 si sfiorano di 1 px).
- Stalled: 60 casi a caso su 220, nomi giusti 60/60, mano vista 77%.
- Compenetrazioni: massimo 8 cm per 3-4 fotogrammi nelle prese normali; cambiando grab di corsa fino a 15 cm per 6 fotogrammi (prima fino a 16 cm per 24).
- Scatti di camera: nessuno. Movimento ridotto: camera calma (massimo 16 gradi/s), mano vista 62%. A 120 Hz stessi nomi e stessa visibilita' (40 prese).
- Unione: rider seduto dopo la caduta su M e L, tavola a fine corsa sulla L al massimo 3 cm sotto la neve (7 cm nel solo fotogramma del tocco), 34 chiamate, 229.162 triangoli, console pulita, 6 salti di fila cambiando linea senza problemi.

## Note, non da rifare
- A 375x667 il punto di atterraggio passa sotto i bottoni grab fino a 0,30 s dall'arrivo. Era identico prima della presa.

## Limiti della prova
- Tutto su browser senza scheda video e guardando sequenze di immagini, non su un telefono vero.
- Stalled: 60 su 220. Posizione nuova del gatto: non provata.
