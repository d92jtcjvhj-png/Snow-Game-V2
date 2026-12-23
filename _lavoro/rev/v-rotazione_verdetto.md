# Verdetto v-rotazione sul ramo lavoro/r2-rotazione (a0fbd6f)

## Verdetto generale: DA RIFARE, tre punti piccoli. Tutto il resto regge.

Le tre correzioni qui sotto sono una riga ciascuna e le ho provate su una mia copia (`ipotesi.html`, differenze in `ipotesi.diff`): funzionano. Il correttore puo' prenderle o farle a modo suo.

### 1. Scatto nuovo se il pollice si stacca appena dopo il labbro (introdotto da questo ramo)
- Cosa: con un fuori asse (cork, misty, rodeo), staccando da 0 a circa 0,1 s dopo il labbro, tavola e corpo saltano in UN fotogramma di 22 gradi su M e 31 su L (testa 0,6-0,9 m). A 60, 90 e 120 Hz, regular e switch. Nella versione di partenza lo stesso gesto dava al massimo 3 gradi.
- Quanto spesso: 8 dei 9 rilasci in ritardo fuori asse, piu' 2 rilasci esattamente sul labbro, su 120 stacchi a caso.
- Dove: `airQuatVis`, fattore finale di `pitch`. Prima del rilascio lo spin e' 'none' e il fattore vale 1; al rilascio diventa 'spin' con inclinazione gia' piena e cade a circa 0 di colpo.
- Riprodurre: `node f1dbg.cjs $PWD/dopo.html '[{"line":"L","sw":false,"ms":16.6667,"px":64,"ax":-0.39,"early":-0.3,"da":30}]'`. Immagine `tardi.jpg` (prima/dopo), `tardi_ipotesi.jpg` (corretto).
- A posto quando: `node f1c.cjs $PWD/index.html 120` da' 0 "nel ritardo" e negli "altri" solo i due casi a 30 Hz o irregolari (21 e 27 gradi: sono la rotazione normale vista a pochi fotogrammi).
- Provato: quando lo spin parte in volo, ripartire dalla posa mostrata (`q0`, `errT`) con la stessa sfumatura di 0,28 s dello stacco.

### 2. MI6: l'intoppo allo stacco e' passato dal primo al secondo fotogramma
- Cosa: a 60 Hz 38 stacchi su 114 hanno un fotogramma sotto 0,8 del passo (minimo 0,50); a 120 Hz 102 su 114, minimo 0,03, cioe' un fotogramma quasi fermo. Prima: 105 e 114 su 114. Succede anche all'arrivo (in piu' rispetto ai casi in cui il metodo non misura: circa 13 a 60 Hz, 45 a 120 Hz). La consegna misurava solo il primo fotogramma.
- Dove: `placeRider`, riga di `a.lag`. Al cambio di fase `interpolate()` mostra lo stato nuovo (k=1), al fotogramma dopo torna indietro a k<1 e `lag` non viene ricalcolato.
- A posto quando: `node passo.cjs $PWD/index.html` da' 0 allo stacco a 60 e 120 Hz.
- Provato: ricalcolare `lag` anche nel primo fotogramma in cui `prev.phase === st.phase` di nuovo. Risultato 0/114 a 60 e 120 Hz (0,92-1,05).

### 3. MI1 negli atterraggi sporchi: la coda della tavola sparisce nella neve
- Cosa: atterraggi "sketchy" con asse o flip storto di 20-37 gradi: 44 su 69 con la tavola oltre 5 cm sotto la neve, fino a 48 cm, da 0,25 a 0,45 s dopo l'arrivo. Prima 55 su 61, fino a 149 cm. Negli atterraggi puliti e' risolto.
- Dove: `placeRider`, `lift` si spegne a 0,2-0,35 s ma il raddrizzamento sporco dura 0,62 s (`errD`).
- Riprodurre: `node sporchi.cjs`; Quad Frontflip Mute L, levetta 0,94, grab lasciato a 2,12 s. Immagine `coda.jpg` (sopra adesso, sotto corretto).
- Provato: spegnere `lift` dopo `errD`. Risultato 0 su 69.

## Difetto per difetto
| Difetto | Verdetto | Numeri (prima -> dopo) | Immagine |
|---|---|---|---|
| F1, MI10 | RISOLTO il difetto originale, ma vedi punto 1 | scatti di 110-120 gradi: 9 su 120 -> 0 | tardi.jpg |
| A2 | RISOLTO | Misty 180 M: volo/fine 117/771 -> 178/154 gradi/s; Rodeo 540 M 280/709 -> 273/232 | f_d_00, f_d_01 |
| A3, MI13 | RISOLTO | su 340 trick, fine oltre 1,4 volte il volo e sopra 300 gradi/s: 18 -> 5 | f_d_* |
| A7 | RISOLTO | flip, fine/volo mediana 1,02 -> 0,63, massimo 2,09 -> 0,81 | f_d_05, f_d_06 |
| D3, B4, E1 | RISOLTO | doppi e oltre, inversioni viste uguali al nome: 79/139 -> 139/139; su 9000 salti a caso 99,9% dal 720 in su | f_d_03..13 |
| B3, D6 | RISOLTO, con eccezione lieve | singoli 0/47 -> 46/47; ma il 10% dei Misty/Rodeo 360-540 a caso (360 con poca carica) non si capovolge. "Da 360 in su sempre" non e' vero | - |
| F4 | RISOLTO | Tail tenuto a terra 17,8 -> 6,0 gradi/fotogramma, testa 0,63 -> 0,18 m, la rotta non gira piu'. Gli altri grab 1,6 -> 6,0 (non si nota) | - |
| F9 | RISOLTO | dopo la caduta accelerava (M 34 -> 49 km/h); ora 34, 22, 14, 7, 2 km/h in 1,6 s; strada 13,7 -> 4,5 m | - |
| F11 | RISOLTO | nel gioco 35 rincorse su 60 finivano a terra -> 0; motore: 0 cadute su circa 27.000 ollie senza barra tenuta in aria; il 180 gira nell'88-91% | - |
| E2 | RISOLTO | tavola dopo il tocco: prima 10, -89, -20, +26 ... +97 gradi/s (avanti e indietro); ora 164 che cala fino a 63 | e2.jpg |
| MI1 | RISOLTO sui puliti, MIGLIORATO MA NON BASTA sugli sporchi (punto 3) | in aria oltre 8 cm: 25 -> 0 trick su 340 | coda.jpg |
| MI2 | RISOLTO | ultimi 0,35 s, errore mediano 12,4 -> 1,8 gradi, massimo 75 -> 4,2 | - |
| MI4, F12 | MIGLIORATO, basta | 8x 2880 col grab fino a terra: tavola nella neve 166 -> 0 cm, ultimo tratto 1244-1559 -> 1018-1031 gradi/s (17 per fotogramma). Arriva ancora storto di 32 gradi, ma e' oltre il catalogo e il gioco lo giudica sporco | neve.jpg |
| MI5 | RISOLTO | passo a fine corsa 2,17 -> 1,03; fuori norma 340 -> 0 | - |
| MI6 | MIGLIORATO MA NON BASTA (punto 2) | vedi sopra | - |

## I 655 trick x grab si chiudono? Si', in simulazione
Giocatore simulato mio: 40 giocatori, 14 prove ciascuno, errori di mano, reazione 0,20-0,35 s, impara dai testi del gioco. Frontside/Backside e i quattro grab sono identici nella fisica (verificato), quindi 138 combinazioni per linea coprono tutto. Conta solo nome giusto e atterraggio almeno pulito.
- Entro 5 prove: minimo 40%. Entro 10: minimo 68%. Nessun trick sotto il 35%.
- Al singolo salto i grandi restano duri: 14-26% (senza grab da 1260 in su, Triple 1080, Quad 1440, Double e Quad 1620, tutti gli 1800 fuori asse).
- Finestre "pulito": 360 0,85-1,25 s; 540 0,60-0,82; 720 0,45-0,65; 900 0,35-0,53; 1080 0,28-0,42; 1260 0,25-0,38; da 1440 a 1800 0,20-0,33.
- Unico sotto 0,2 s: Double Cork/Misty/Rodeo 1800 con grab (solo L), 0,17 s pulito e 0,35 per restare in piedi. Era gia' cosi' prima (0,17-0,18): non e' colpa del ramo, si puo' lasciare.
- Difficolta' invariata: su 8000 gesti identici l'esito cambia in 18.
- Double 1260 con grab: sulla L ancora comodo, 0,27-0,30 s pulito e 0,68-0,78 per restare in piedi, 57% al singolo salto, 98% entro 5 prove. Sulla M 0,23 e 0,35, 51%, 100% entro 5.

## "Apri ora!" e consigli
- 9000 salti a caso, reazione 0,20-0,35 s: gli spin restano in piedi nel 99-100%, puliti 81-94%; i flip in piedi 94-97%.
- Per Triple 1080, Quad e 5x il primo avviso arriva prima del trick grande: bisogna tenere e seguire il secondo o terzo. Come prima.
- Consigli seguiti alla lettera: migliorano nel 95-100% dei casi ("per il perfetto, carica" 76-86%). "Tieni il grab un po' di piu'" da solo arriva a pulito nel 27-60%, l'alternativa "carica di piu'" nel 95-99%.

## A occhio
15 sequenze fitte (`f_d_00..14.jpg`): raddrizzamento graduale, inversioni leggibili, corpo che segue il pendio, arrivi credibili. Il piu' rapido in fondo e' Double Misty 720 / Quad Misty 1440 (da 115 a 40 gradi in 0,2-0,25 s), leggibile.

## Danni nuovi cercati
Nessun errore in console, nessun NaN; camera sempre almeno 2 m sopra la neve; prese cambiate o doppie, barra in aria, 375x667 con movimento ridotto (40 salti); 24 salti di fila cambiando linea danno lo stesso salto della pagina fresca.

## Limiti
Giocatore simulato, non una persona vera. Pagina senza schermo reale: la fluidita' sul telefono non e' provata. La tabella dei 340 trick e' a 60 Hz; a 120 Hz ho rifatto passo, stacchi e prove disordinate, non tutta la tabella.

# Ricontrollo dei tre punti (e9823b2, da105e8): APPROVATO
- Punto 1, rilascio dopo il labbro: `f1c.cjs` 120 stacchi, scatti nel ritardo 8 -> 0. Negli "altri" restano i due casi a 30 Hz / irregolari. Immagine `w_tardi.jpg`.
- Punto 2, passo allo stacco: `passo.cjs` 38 e 102 su 114 -> 0 e 0 (60 e 120 Hz), passo 0,92-1,05.
- Punto 3, coda nella neve: `sporchi.cjs` 44 su 69 -> 0.
- I 56 e 59 casi all'ARRIVO non sono un intoppo: sono tutti e soli gli atterraggi "perfect", dove il gioco rallenta apposta il tempo a 0,32 per 0,38 s (`slowT`, gia' presente prima del ramo). Fotogramma per fotogramma su Frontflip, Frontside 720 e Cork 1080 a 60 e 120 Hz (`quattro.cjs`): 10,6 -> 4,1 m/s costanti per 0,38 s -> 13,1; dentro ogni tratto lo scarto massimo e' 10%. Spento il rallentamento su una copia (`senzarall.html`) i casi sono 0 su 114 a 60 e a 120 Hz. Immagine `w_perfetti.jpg`.
- Misty/rodeo con poca carica (`mist.cjs`, 13962 gesti uguali sulle due versioni): 360 capovolti 90,4% -> 100% senza grab, 78,2% -> 99,9% col grab; esito cambiato in 5, nome in 5 (180 che diventano 360, a cavallo del limite). Finestre dei Misty 180-720 identiche su M e L (`mistfin.cjs`), giocatore che impara invariato (`umanom.cjs`). Un Misty 180 su quattro circa ora si capovolge (prima 12-20%): il nome resta giusto. Immagine `w_misty.jpg`.
- Qualita' diversa a 30/60/120 Hz (`hzq.cjs`, 170 trick): 30 casi, 26 fra perfetto e pulito e 4 fra pulito e sporco, quindi non solo il primo confine; nome mai diverso. Identico nella versione di partenza, stessi 30 casi. Viene dal comando letto a fotogrammi: la mia mano simulata lascia il grab 0,03-0,09 s piu' tardi a 30 Hz che a 120 (`hzc.cjs`).
