---
title: "Mini PC"
description: "Architettura, fisica del raffreddamento, consumi e usi dei computer compatti."
materia: informatica
tags: [hardware, mini-pc, architettura-dei-calcolatori, raffreddamento, efficienza-energetica, homelab]
livello: intermedio
creata: 2026-12-10
aggiornata: 2026-12-10
prerequisiti: []
---

> [!abstract] In sintesi
> Un mini PC è un computer completo racchiuso in un volume di pochi litri o meno, costruito quasi sempre
> con componenti nati per i portatili. La sua storia va dai primi "cubi" del 2001 al Mac mini (2005),
> all'Intel NUC (2012) fino alle macchine per l'intelligenza artificiale locale del 2025-2026.
> L'idea centrale della lezione è che **un mini PC è un compromesso governato dalla fisica**: il volume
> limita il calore che si può smaltire, il calore limita la potenza sostenibile e la potenza limita le
> prestazioni. Capire questo vincolo (e le scelte di architettura che ne derivano: SoC mobili, memoria
> saldata, connettività esterna) permette di valutare con lucidità che cosa un mini PC può fare e che
> cosa no.

## Perché è importante

Per decenni "computer da scrivania" ha voluto dire una scatola di 30-50 litri sotto il tavolo, piena di
schede di espansione, dischi e ventole. Questa forma rispondeva a un problema preciso: i componenti erano
grandi, consumavano molto, scaldavano molto e si cambiavano spesso. Negli ultimi vent'anni tre fenomeni
hanno eroso le ragioni di quella forma. I processori per portatili sono diventati abbastanza veloci per
quasi tutti gli usi quotidiani; la grafica integrata nel processore ha reso superflua la scheda video per
la maggior parte delle persone; i dischi a stato solido nel formato M.2 hanno sostituito i dischi
meccanici da 3,5 pollici. A quel punto la domanda è diventata ovvia: perché tenere una scatola enorme e
quasi vuota?

Il mini PC è la risposta a quella domanda, e oggi (2026) è una categoria matura e affollata: macchine da
ufficio fissate dietro un monitor, server domestici che consumano quanto una lampadina, centri multimediali,
nodi di calcolo per l'industria e, da ultimo, "scatole per l'AI" capaci di far girare modelli linguistici
di grandi dimensioni sulla scrivania. Capire come sono fatti serve a due cose. La prima è pratica: scegliere
bene, senza farsi guidare dalle sigle del marketing. La seconda è formativa: il mini PC è un caso di studio
eccellente di come **termodinamica, elettronica e architettura dei calcolatori** si intreccino in un
oggetto concreto.

## Prerequisiti

Non esistono ancora nel database lezioni propedeutiche. Per seguire la lezione bastano alcune nozioni,
richiamate qui in breve:

- **Componenti di un computer**: il processore (CPU) esegue le istruzioni; la memoria RAM conserva dati e
  programmi in uso, è veloce ma volatile; la memoria di massa (disco o SSD) conserva i dati in modo
  permanente; la scheda grafica (GPU) calcola le immagini e, sempre più spesso, svolge calcoli paralleli.
- **Unità di misura**: il watt (W) misura la potenza, cioè l'energia per unità di tempo; il
  kilowattora (kWh) misura l'energia; il bit e il byte (8 bit) misurano l'informazione. Nelle velocità di
  trasmissione si usano i gigabit al secondo (Gbit/s) e i gigabyte al secondo (GB/s): attenzione al
  fattore 8 tra i due.
- **Calore e temperatura**: il calore passa spontaneamente da un corpo più caldo a uno più freddo; più
  grande è la differenza di temperatura, più veloce è il flusso.

## 1. Che cos'è un mini PC

### 1.1 L'intuizione: un PC che rinuncia allo spazio

Immaginiamo di aprire un vecchio PC desktop. Troveremo una scheda madre grande come un foglio A4, un
alimentatore delle dimensioni di un mattone, una scheda video lunga trenta centimetri, gabbie per dischi
spesso vuote. Ora immaginiamo di togliere tutto ciò che non è indispensabile: la scheda video, perché la
grafica è già dentro il processore; le gabbie per i dischi, perché un SSD M.2 è grande come una gomma da
masticare; l'alimentatore interno, sostituito da un alimentatore esterno "a mattoncino" come quello dei
portatili. Ciò che resta è una scheda madre poco più grande di un palmo, un dissipatore con una piccola
ventola e un involucro. Questo è, essenzialmente, un mini PC.

### 1.2 Una definizione operativa

Non esiste una norma internazionale che definisca "mini PC". Il termine è commerciale e i suoi confini si
sono spostati nel tempo. Possiamo però darne una definizione operativa che cattura ciò che accomuna gli
oggetti chiamati così.

> [!note] Definizione
> **Mini PC** (*mini PC*, anche *small form factor PC* nell'accezione più stretta): computer da tavolo
> completo e autonomo, privo di schermo e tastiera integrati, il cui volume è dell'ordine di un litro o
> meno (fino a pochi litri nelle varianti più potenti), che per ottenere questa compattezza adotta
> processori, memorie e moduli di archiviazione di derivazione portatile, rinuncia agli slot di
> espansione standard per schede di dimensioni piene e di norma usa un alimentatore esterno.

Tre elementi di questa definizione sono essenziali. Il primo è l'**autonomia**: un mini PC è un computer
intero, non un accessorio. Il secondo è la **derivazione mobile** dei componenti: è questo, più del
volume in sé, a distinguere un mini PC da un desktop compatto costruito con componenti desktop. Il terzo è
l'**assenza di espansione interna** per schede video o altre schede a piena dimensione: l'espansione, se
c'è, passa da porte esterne.

### 1.3 Una tassonomia dei fattori di forma

Il **fattore di forma** (*form factor*) è l'insieme di dimensioni, forma e disposizione dei componenti di
un dispositivo. Attorno al mini PC esiste una famiglia di fattori di forma vicini, che conviene ordinare
dal più grande al più piccolo.

```mermaid
flowchart TD
    A["Computer da tavolo"] --> B["Desktop tradizionale<br/>(ATX, 30-50 litri)"]
    A --> C["Small Form Factor (SFF)<br/>componenti desktop, 3-15 litri"]
    A --> D["Mini PC<br/>componenti mobili, circa 0,5-3 litri"]
    A --> E["Formati estremi"]
    C --> C1["Case Mini-ITX"]
    C --> C2["PC business 'tiny' da 1 litro<br/>(a volte con CPU desktop a basso consumo)"]
    D --> D1["UCFF / NUC 4x4 pollici"]
    D --> D2["Mini PC 'box' dei produttori indipendenti"]
    D --> D3["Mac mini"]
    D --> D4["Mini PC per AI con memoria unificata ampia"]
    E --> E1["Stick PC"]
    E --> E2["Single-board computer<br/>(es. Raspberry Pi)"]
```

**Small form factor (SFF).** In senso stretto indica desktop ridotti che usano ancora componenti desktop:
una scheda madre **Mini-ITX** (*Mini-ITX*, 17 × 17 cm), un processore su zoccolo desktop, a volte persino
una scheda video vera. Sono più piccoli di un desktop tradizionale ma restano nell'ordine di alcuni litri.
A metà strada stanno i PC aziendali da circa un litro, che ServeTheHome ha battezzato collettivamente
"TinyMiniMicro" dai nomi delle tre serie più diffuse (Lenovo ThinkCentre *Tiny*, HP EliteDesk/Elite
*Mini*, Dell OptiPlex *Micro*): scatole minuscole che talvolta montano processori desktop a basso consumo
(la serie "T" di Intel) e alimentatori esterni.

**UCFF e NUC.** L'**ultra compact form factor** (UCFF) è la classe introdotta da Intel nel 2012 con il
**NUC** (*Next Unit of Computing*): una scheda madre di circa 4 × 4 pollici (circa 10 × 10 cm) con
processore per portatili saldato. È il modello da cui discende gran parte dei mini PC attuali, tanto che
alcuni produttori usano ancora la sigla "NUC" o "4x4" nel nome dei propri prodotti.

**Mini PC "box".** È la categoria più numerosa oggi: scatole di forma e dimensione variabili (spesso
attorno al mezzo litro-un litro), progettate dai singoli produttori con schede madri proprietarie e
processori mobili Intel o AMD.

**Mac mini.** Il computer compatto di Apple, nato nel 2005, appartiene a pieno titolo alla categoria:
dal 2020 usa processori Apple Silicon basati su architettura ARM, con memoria integrata nel package del
chip.

**Mini PC per l'intelligenza artificiale.** Dal 2025 è emersa una sottocategoria di macchine compatte,
dal volume di uno-tre litri, costruite attorno a chip con molta memoria condivisa tra CPU e GPU (fino a
128 GB e oltre), pensate per eseguire localmente modelli di intelligenza artificiale. Esempi sono i
sistemi basati su AMD Ryzen AI Max ("Strix Halo") e su NVIDIA GB10 (DGX Spark).

**Stick PC.** Computer completi nel formato di una grossa chiavetta, da inserire direttamente nella porta
HDMI di un televisore. L'esempio più noto è l'Intel Compute Stick (2015). La categoria è stata di fatto
abbandonata: il volume è così piccolo che il processore non può dissipare più di pochi watt.

**Single-board computer (SBC).** Computer interi su una sola scheda, spesso senza involucro, nati per la
didattica, la prototipazione e l'elettronica (il **Raspberry Pi** è il caso più famoso). Un SBC può
fungere da mini PC, ma la sua natura è diversa: espone piedini di ingresso/uscita per l'elettronica,
usa processori ARM per sistemi embedded e ha prestazioni e memoria più limitate.

### 1.4 Dove stanno i confini

I confini sono sfumati e conviene dirlo chiaramente. Un PC "tiny" aziendale con processore desktop da 35 W
è un SFF o un mini PC? Un Raspberry Pi 5 in una scatola con un SSD è un SBC o un mini PC? Un sistema
DGX Spark, venduto come "supercomputer personale per l'AI", è un mini PC? La risposta dipende dal criterio
scelto (volume, origine dei componenti, uso previsto). Il criterio più utile, che adotteremo in tutta la
lezione, è **fisico**: ciò che conta è quanta potenza termica l'oggetto riesce a smaltire in modo
sostenuto. Da questo dato discendono quasi tutte le altre caratteristiche, come vedremo nel capitolo 4.

> [!example] Esempio: tre oggetti a confronto
> - Un Raspberry Pi 5 ha un picco di consumo dichiarato di circa 12 W: può restare senza ventola o con un
>   piccolo dissipatore attivo.
> - Un mini PC con processore Intel Core Ultra della serie 3 ("Panther Lake") misurato nel 2026 sale a
>   83 W per circa 30 secondi e poi si assesta a 64 W: servono una ventola e un dissipatore adeguati.
> - Un desktop con processore di fascia alta e scheda video dedicata può superare i 500 W: servono un
>   case grande e più ventole.
>
> Tre ordini di grandezza di potenza termica corrispondono a tre ordini di grandezza di volume.

## 2. Storia del computer compatto

### 2.1 Prima del mini PC: cubi e schede ridotte (2001)

L'idea di un PC piccolo non nasce con un singolo prodotto. Già negli anni Novanta esistevano computer
"thin client" e sistemi industriali compatti. Due eventi del 2001, però, segnano l'inizio della cultura
del PC compatto per il grande pubblico.

Il primo è lo **Shuttle SV24**, un piccolo computer in alluminio a forma di cubo che usava componenti
desktop (processori Socket 370, memoria PC133) su una scheda madre proprietaria. Shuttle stessa lo
presenta come uno dei primi PC compatti di successo commerciale; da esso nacque nel 2002 la linea di
"barebone" XPC, di cui l'azienda aveva venduto un milione di unità entro il 2004. Le fonti dell'epoca
precisano che prodotti compatti esistevano anche prima: il merito di Shuttle è aver reso popolare il
formato a cubo.

Il secondo è il **Mini-ITX**, un formato di scheda madre di 17 × 17 cm presentato da VIA Technologies nel
novembre 2001 e commercializzato con le schede EPIA dal 2002. A differenza della scheda proprietaria di
Shuttle, il Mini-ITX era uno standard aperto: chiunque poteva produrre schede e case compatibili. È ancora
oggi il formato di riferimento per i PC compatti costruiti con componenti desktop.

### 2.2 Il Mac mini (2005)

L'11 gennaio 2005, al Macworld Expo di San Francisco, Apple presentò il **Mac mini**: un computer di circa
16,5 × 16,5 cm di base e 5 cm di altezza, pesante circa 1,3 kg, con processore PowerPC G4 da 1,25 o
1,42 GHz e un prezzo di partenza di 499 dollari statunitensi. La formula era nuova: un computer senza
schermo, tastiera e mouse, da collegare alle periferiche che l'utente già possedeva. Per ottenere quelle
dimensioni Apple usò soluzioni tipiche dei portatili, tra cui un alimentatore esterno (portato all'interno
solo con il ridisegno del 2010).

Il Mac mini ha attraversato tutte le transizioni di Apple: processori Intel dal 2006, un involucro
"unibody" in alluminio più sottile nel 2010, la memoria e l'SSD sempre più integrati (con il modello 2018
l'SSD diventò saldato), e nel novembre 2020 il passaggio ad Apple Silicon con il chip M1. Il modello
dell'ottobre 2024 (chip M4 e M4 Pro) ha ridotto l'ingombro a 5 × 5 pollici (12,7 × 12,7 cm), meno della metà
della generazione precedente, con un prezzo di partenza di 599 dollari e 16 GB di memoria. Il 25 agosto
2026 Apple ha annunciato la versione con chip **M6** e **M5 Pro**, uscita il 22 settembre 2026, con lo
stesso involucro del 2024 (dettagli nel capitolo 9).

### 2.3 L'Intel NUC e la nascita dell'UCFF (2012-2023)

Alla fine del 2012 Intel mise in vendita il primo **NUC**, il modello DC3217: una scatola di circa 10 cm di
lato e 5 cm di altezza con un processore per ultrabook Core i3-3217U (architettura Ivy Bridge, 1,8 GHz,
17 W), grafica integrata HD 4000, due slot per memoria SO-DIMM DDR3 (fino a 16 GB) e uno slot mSATA per
l'SSD. Il kit "barebone", senza memoria, disco né sistema operativo, costava poco meno di 300 dollari.
Le recensioni dell'epoca (Engadget, marzo 2013) lo giudicarono promettente ma ancora destinato agli
appassionati.

L'importanza del NUC fu soprattutto di **piattaforma di riferimento**: Intel dimostrò che un processore per
portatili, una scheda di 4 × 4 pollici e un alimentatore esterno bastavano per un PC desktop credibile. Nel
decennio successivo il NUC si moltiplicò in molte linee (modelli per ufficio, per il gaming con grafica
dedicata, schede "compute element" per sistemi modulari) e decine di produttori adottarono il formato.

Nel luglio 2023 Intel annunciò l'uscita dal mercato dei NUC e firmò con ASUS un accordo preliminare
(*term sheet*, 18 luglio 2023): ASUS avrebbe creato una nuova divisione per produrre, vendere e
assistere i NUC dalla 10ª alla 13ª generazione, con una **licenza non esclusiva** sui progetti e il diritto
di svilupparne di nuovi. ASUS ha assunto la linea dal 1° settembre 2023, con una cerimonia formale a Taipei
il 2 ottobre 2023, e da allora ha continuato a produrre NUC con il proprio marchio (per esempio la serie
NUC 15 Pro, annunciata nel febbraio 2025). La scelta di Intel si inseriva in una strategia più ampia di
abbandono delle attività non centrali: produrre chip rende margini molto superiori a quelli di un PC
completo, che richiede assistenza post-vendita e ricerca e sviluppo dedicate.

### 2.4 Stick PC e single-board computer

Il primo **Raspberry Pi** uscì nel 2012, lo stesso anno del NUC, con un obiettivo opposto: un computer
economicissimo per insegnare la programmazione. Il successo fu enorme (della sola quarta generazione, con i
suoi derivati, sono state prodotte e vendute oltre 14 milioni di unità nei quattro anni successivi al lancio
del 2019). Il **Raspberry Pi 5**, annunciato il 28 settembre 2023 a 60 dollari (4 GB) e 80 dollari (8 GB),
usa un SoC Broadcom BCM2712 con quattro core ARM Cortex-A76 a 2,4 GHz e, per la prima volta, un chip di
ingresso/uscita progettato internamente (RP1). Espone una linea PCIe 2.0 per collegare un SSD M.2 tramite
una scheda aggiuntiva: un segnale chiaro di quanto il confine tra SBC e mini PC si sia assottigliato.

All'estremo opposto della miniaturizzazione, nell'aprile 2015 Intel lanciò il **Compute Stick**, un PC
completo nel formato di una chiavetta HDMI. Le recensioni (Engadget, Tom's Hardware) lo trovarono
affascinante ma troppo lento: il volume minuscolo imponeva processori Atom da pochi watt. La seconda
generazione (2016) migliorò, ma la categoria non decollò, e il prodotto è stato poi ritirato.

### 2.5 La svolta dell'efficienza: Apple Silicon (2020)

Il 10 novembre 2020 Apple presentò il chip **M1** e, con esso, il primo Mac mini con processore progettato
internamente su architettura ARM. Il punto rilevante per la storia dei mini PC non è solo la velocità, ma il
**rapporto prestazioni/consumo**: un chip progettato per i portatili, con memoria integrata nel package e
un'architettura molto efficiente, dimostrò che un computer piccolo e quasi silenzioso poteva competere con
desktop molto più grandi nelle attività quotidiane e in parte di quelle professionali. Questa pressione
competitiva ha spinto Intel e AMD verso processori mobili sempre più efficienti, e quindi sempre più adatti
ai mini PC.

### 2.6 L'esplosione dei produttori indipendenti

Negli anni Venti è cresciuta una schiera di produttori, in gran parte cinesi, specializzati in mini PC:
tra i più noti Minisforum, Beelink, GMKtec, Geekom e molti altri. Il loro modello è rapido e
"orizzontale": prendono l'ultima generazione di processori mobili Intel e AMD, la inseriscono in
schede madri e involucri propri e lanciano nuovi modelli a ritmo quasi mensile, spesso con memoria e
disco già inclusi e prezzi aggressivi. L'uscita di Intel dal mercato ha lasciato loro ulteriore spazio.

Il rovescio della medaglia è un mercato affollato e disomogeneo. Una analisi di XDA Developers del gennaio
2026 contava 39 modelli sul solo sito di GMKtec, molti quasi indistinguibili, e notava che qualità
costruttiva, raffreddamento, aggiornamenti del firmware e assistenza variano molto da un produttore
all'altro. I marchi tradizionali (ASUS, MSI, Lenovo, HP, Dell) offrono meno modelli, di solito con
assistenza più strutturata.

### 2.7 Il presente: AI locale e crisi della memoria (2025-2026)

Dal 2025 due fenomeni hanno ridisegnato il mercato. Il primo è l'arrivo di chip con molta memoria
condivisa e grafica integrata potente, pensati per eseguire modelli di intelligenza artificiale in locale:
AMD Ryzen AI Max ("Strix Halo", presentato a inizio 2025) e NVIDIA GB10 (in vendita dal 15 ottobre 2025
nel DGX Spark e nei sistemi derivati di vari produttori). Il secondo è un forte rincaro della memoria DRAM
nel 2026, causato dalla domanda dei centri dati per l'AI, che ha fatto salire i prezzi di tutti i computer,
e in modo particolare di quelli con molta memoria (capitolo 9).

```mermaid
timeline
    title Tappe del computer compatto
    2001 : Shuttle SV24 (cubo con componenti desktop)
         : VIA presenta il Mini-ITX (17 x 17 cm)
    2005 : Mac mini (PowerPC G4, 499 dollari)
    2012 : Intel NUC (4 x 4 pollici, Core i3 da 17 W)
         : Primo Raspberry Pi
    2015 : Intel Compute Stick
    2020 : Mac mini con Apple M1
    2023 : Intel cede la linea NUC ad ASUS
         : Raspberry Pi 5
    2024 : Mac mini M4 (5 x 5 pollici)
    2025 : AMD Strix Halo, NVIDIA DGX Spark
    2026 : Rincaro della DRAM, Mac mini M6 / M5 Pro
```

## 3. Architettura: dentro un mini PC

### 3.1 Il SoC: perché i mini PC usano processori per portatili

Un **SoC** (*system on a chip*) è un circuito integrato che riunisce in un unico componente (o in un unico
package con più "chiplet" o "tile") la CPU, la GPU, il controller della memoria, i controller di
ingresso/uscita e, sempre più spesso, un acceleratore per l'intelligenza artificiale. I processori per
portatili sono SoC molto integrati, e questo è il primo motivo per cui i mini PC li adottano: meno chip
separati significa una scheda madre più piccola.

Il secondo motivo è energetico. Per capirlo serve la formula della **potenza dinamica** di un circuito
CMOS, cioè la potenza spesa per commutare i transistor:

$$
P_{\text{din}} = \alpha \, C \, V^2 \, f
$$

dove $\alpha$ è il fattore di attività (la frazione di capacità che commuta a ogni ciclo), $C$ la capacità
elettrica complessiva dei circuiti, $V$ la tensione di alimentazione e $f$ la frequenza di clock. A parole:
la potenza cresce linearmente con la frequenza ma **con il quadrato della tensione**. Poiché per salire di
frequenza bisogna anche alzare la tensione, nella zona alta della curva la potenza cresce all'incirca con il
cubo della frequenza. Ne segue un fatto cruciale per i mini PC: **gli ultimi punti percentuali di
prestazione costano moltissima energia**, e viceversa rinunciare a un po' di frequenza fa risparmiare molta
potenza. I processori per portatili sono progettati e selezionati per lavorare bene nella zona bassa della
curva, quella più efficiente.

> [!example] Esempio: il prezzo degli ultimi gigahertz
> Supponiamo che un processore passi da 3,0 a 3,6 GHz (+20%) e che per farlo la tensione debba salire da
> 0,90 a 1,05 V (+17%). La potenza dinamica diventa
> $\frac{P_2}{P_1} = \frac{1{,}05^2 \cdot 3{,}6}{0{,}90^2 \cdot 3{,}0} \approx 1{,}63$.
> Un 20% di frequenza in più costa circa il 63% di potenza in più (i valori sono illustrativi, ma
> l'andamento è quello reale).

I processori moderni combinano inoltre **core ad alte prestazioni** (*performance cores*, P-core) e
**core efficienti** (*efficiency cores*, E-core), e talvolta core a bassissimo consumo per le attività di
sottofondo. Il sistema operativo assegna i compiti pesanti ai primi e quelli leggeri ai secondi: è così che
un mini PC può consumare pochi watt quando è inattivo e decine di watt sotto carico.

> [!note] Esempio di SoC per mini PC (dati 2026)
> - **Intel Core Ultra serie 3 ("Panther Lake")**, presentata al CES di gennaio 2026: il tile di calcolo è
>   prodotto con il processo Intel 18A; fino a 16 core (4 P-core, 8 E-core, 4 E-core a basso consumo),
>   grafica Xe3 fino a 12 core, NPU fino a 50 TOPS, supporto per LPDDR5X-9600 e DDR5-7200.
> - **AMD Ryzen AI 400 ("Gorgon Point")**, anch'essa presentata al CES 2026: un aggiornamento di frequenza
>   della generazione precedente, con core Zen 5, grafica RDNA 3.5 e NPU fino a 60 TOPS nei modelli di
>   punta.
> - **Intel N100** (serie "Alder Lake-N", 2023): quattro soli E-core, potenza di base di 6 W, un solo
>   canale di memoria e al massimo 16 GB ufficialmente supportati. È il processore dei mini PC economici e
>   di molti server domestici.

### 3.2 x86 contro ARM

Il **set di istruzioni** (*instruction set architecture*, ISA) è il "linguaggio" che il processore
comprende. I PC Windows e Linux tradizionali usano l'ISA **x86-64** (Intel e AMD); smartphone, Raspberry Pi
e Mac recenti usano **ARM**. Per i mini PC questa differenza ha conseguenze concrete:

- **Compatibilità software.** Su x86 gira praticamente tutto il software per PC. Su ARM servono programmi
  compilati apposta o un livello di traduzione: macOS su Apple Silicon ha un ecosistema maturo, Linux su
  ARM è molto diffuso nei server e negli SBC, Windows su ARM ha fatto progressi ma richiede ancora
  attenzione per driver, giochi e software specialistico.
- **Efficienza.** I chip ARM più recenti (Apple Silicon, NVIDIA GB10 con core Cortex-X925 e Cortex-A725
  progettati con MediaTek) sono molto efficienti, ma l'efficienza dipende soprattutto dalla progettazione e
  dal processo produttivo, non dall'ISA in sé. I migliori chip x86 per portatili del 2025-2026 si sono
  avvicinati molto.
- **Offerta.** Il mercato dei mini PC ARM per Windows è rimasto piccolo: nell'ottobre 2024 Qualcomm ha
  cancellato il proprio kit di sviluppo desktop Snapdragon X Elite (899 dollari), rimborsando tutti gli
  ordini, perché "non all'altezza dei propri standard". I mini PC ARM più diffusi restano il Mac mini, i
  Raspberry Pi e i sistemi per l'AI basati su GB10 (con Linux).

### 3.3 Potenza: TDP, power limit e turbo

Il **TDP** (*thermal design power*) è storicamente il valore di potenza termica che il sistema di
raffreddamento deve saper smaltire. Oggi però il TDP da solo dice poco, perché i processori non lavorano a
potenza fissa: superano di molto il valore nominale per brevi periodi. Intel ha sostituito il termine con
una serie di limiti, che conviene conoscere perché nei mini PC sono decisivi.

> [!note] Definizioni (terminologia Intel; AMD usa concetti analoghi con nomi diversi)
> - **Potenza di base del processore** (*Processor Base Power*): la potenza media dissipata alla
>   temperatura limite con un carico di riferimento complesso, verificata in produzione.
> - **PL1** (*Power Limit 1*): il limite di potenza **sostenuta**. Su tempi lunghi la potenza media non
>   può superarlo.
> - **PL2** (*Power Limit 2*): il limite di potenza **di breve durata**, più alto di PL1, che il processore
>   può raggiungere durante il turbo.
> - **Tau** (τ, *Turbo Time Parameter*): la costante di tempo, in secondi, della media mobile con cui il
>   processore confronta la propria potenza con PL1.

Il meccanismo si capisce con un modello semplice. Il processore calcola continuamente una media mobile
esponenziale della potenza assorbita:

$$
\bar{P}(t) = \frac{1}{\tau} \int_{-\infty}^{t} P(s)\, e^{-(t-s)/\tau}\, ds
$$

dove $P(s)$ è la potenza istantanea all'istante $s$ e $\tau$ è la costante di tempo. A parole: $\bar P$ è una
media in cui il passato recente pesa di più e il passato remoto sfuma esponenzialmente. Le regole sono due:
la potenza istantanea non può superare PL2; finché la media $\bar P$ resta sotto PL1, il processore può
restare in turbo. Quando un carico pesante inizia dopo un periodo di riposo, la media è bassa e il
processore può lavorare a PL2; man mano la media sale, e quando raggiunge PL1 il processore scende a PL1.
La durata del turbo è quindi dell'ordine di τ. La documentazione Intel per i processori Core serie 3
indica un valore di τ consigliato di 28 secondi, e osserva che dopo una variazione l'algoritmo impiega
circa 3-5 volte τ per assestarsi.

> [!example] Esempio misurato: un mini PC Panther Lake (2026)
> In una prova pubblicata nel maggio 2026, un mini PC Minisforum con Intel Core Ultra 7 356H raggiunge
> **83 W** all'inizio di un carico pesante su tutti i core, poi dopo circa **30 secondi** si assesta a
> **64 W**, che mantiene. In modalità di risparmio energetico il limite scende a 16 W, con un forte calo
> delle prestazioni. È esattamente il comportamento PL2 → PL1 descritto dal modello.

Il punto cruciale è che **PL1 e PL2 non sono proprietà del processore ma scelte del produttore del
sistema**. Lo stesso chip può essere configurato a 15 W in un portatile sottile, a 28 W in un mini PC
piccolo e a 65 W in un mini PC con un dissipatore generoso. Un caso estremo è l'Intel N100: la sua potenza di
base è di 6 W, ma i produttori di mini PC configurano spesso limiti più alti (per esempio 12 W sostenuti e
20 W di picco). Per questo **due mini PC con lo stesso processore possono avere prestazioni molto diverse**:
la sigla del chip non basta, conta il limite di potenza che il raffreddamento consente di sostenere.

### 3.4 Grafica integrata e NPU

La **grafica integrata** (*integrated GPU*, iGPU) è una GPU contenuta nello stesso SoC della CPU, che usa la
memoria di sistema invece di una memoria video dedicata. Per anni è stata sinonimo di prestazioni minime;
oggi la situazione è cambiata. La GPU Radeon 8060S del Ryzen AI Max+ 395, con 40 *compute unit*, è stata
paragonata dalle prove di Notebookcheck (2025) a una GeForce RTX 4070 per portatili in alcuni test
sintetici, pur restando indietro in altri. Le iGPU più comuni (Intel Arc integrate, Radeon 800M)
permettono giochi leggeri o non recenti a risoluzione e dettagli ridotti.

Il limite strutturale della grafica integrata non è tanto il numero di unità di calcolo quanto la **banda di
memoria**: una GPU ha bisogno di leggere e scrivere enormi quantità di dati, e la memoria di sistema è molto
più lenta di quella delle schede video dedicate. È per questo che i chip con bus di memoria largo (paragrafo
3.5) fanno un salto di qualità.

La **NPU** (*neural processing unit*) è un acceleratore specializzato nelle operazioni tipiche delle reti
neurali (moltiplicazioni di matrici a bassa precisione), progettato per eseguirle consumando molto meno di
CPU e GPU. La sua capacità si misura in **TOPS** (*tera operations per second*, migliaia di miliardi di
operazioni al secondo), di solito su interi a 8 bit. Nel maggio 2024 Microsoft ha fissato per la categoria
"Copilot+ PC" il requisito di una NPU da almeno 40 TOPS, con 16 GB di memoria e 256 GB di archiviazione. Le
NPU del 2026 si collocano tra 50 e 60 TOPS.

> [!warning] Attenzione ai TOPS
> I TOPS sono un valore di picco teorico, spesso calcolato con precisioni e condizioni diverse da un
> produttore all'altro, e talvolta sommato tra CPU, GPU e NPU in un unico numero "di piattaforma" (Intel
> dichiara fino a 180 TOPS complessivi per Panther Lake, di cui circa 50 dalla NPU). Inoltre la NPU è utile
> solo se il software la usa: molti programmi di AI locale, in particolare i modelli linguistici di grandi
> dimensioni, girano soprattutto sulla GPU, dove contano la memoria e la sua banda più dei TOPS della NPU.

### 3.5 La memoria: moduli, saldatura e banda

La memoria è forse il componente in cui le scelte di progetto di un mini PC pesano di più, sia sulle
prestazioni sia sulla longevità. Esistono tre soluzioni principali.

**Moduli SO-DIMM.** Il **SO-DIMM** (*small outline dual in-line memory module*) è il modulo di memoria per
portatili, oggi in tecnologia DDR5. È sostituibile: si può comprare un mini PC con 16 GB e portarlo a 64 o
96 GB in seguito. Lo svantaggio è che il collegamento tramite zoccolo limita le frequenze raggiungibili e
occupa spazio.

**Memoria saldata (LPDDR).** La memoria **LPDDR** (*low power DDR*, oggi LPDDR5X) è saldata sulla scheda madre
o integrata nel package del processore. È più veloce, consuma meno e occupa meno spazio, ma **non si può
espandere né sostituire**: la quantità scelta al momento dell'acquisto è quella per tutta la vita della
macchina.

**LPCAMM2.** Una via di mezzo è il modulo **CAMM2** (*compression attached memory module*), standardizzato
da JEDEC nel dicembre 2023 (JESD318) sulla base di un'idea nata in Dell: un modulo sottile, avvitato a
compressione, disponibile anche in versione LPDDR5X (LPCAMM2), che unisce parte dei vantaggi della memoria
LPDDR con la sostituibilità. La sua diffusione nei mini PC è ancora limitata.

Per confrontare le soluzioni serve la **banda di memoria** (*memory bandwidth*), cioè la quantità di dati
trasferibile al secondo:

$$
B = \frac{w}{8} \times R
$$

dove $B$ è la banda in byte al secondo, $w$ la larghezza complessiva del bus di memoria in bit (si divide per
8 per passare ai byte) e $R$ la velocità di trasferimento in trasferimenti al secondo (il numero nella sigla:
DDR5-5600 significa 5600 milioni di trasferimenti al secondo).

> [!example] Esempio: tre mini PC, tre bande di memoria
> - **Intel N100 con un modulo DDR5-4800 a canale singolo** (bus da 64 bit):
>   $B = 8 \times 4{,}8 \cdot 10^9 \approx 38$ GB/s.
> - **Mini PC con due SO-DIMM DDR5-5600 in doppio canale** (bus da 128 bit):
>   $B = 16 \times 5{,}6 \cdot 10^9 \approx 90$ GB/s.
> - **AMD Ryzen AI Max+ 395 con LPDDR5X-8000 su bus da 256 bit**:
>   $B = 32 \times 8 \cdot 10^9 = 256$ GB/s.
>
> Tra il primo e il terzo c'è un fattore quasi 7. Si capisce perché la grafica integrata dell'N100 sia molto
> limitata e perché un chip come Strix Halo possa invece competere con GPU dedicate di fascia media: il
> bus a 256 bit è possibile proprio perché la memoria è saldata vicino al processore.

Un concetto collegato è la **memoria unificata** (*unified memory*): CPU, GPU e NPU attingono allo stesso
insieme di memoria, invece di avere la GPU una memoria video separata. Apple lo adotta dal chip M1 (2020); il
vantaggio è che i dati non devono essere copiati da una memoria all'altra, e che la GPU può usare una
quantità di memoria enorme rispetto a una scheda video. Nei sistemi Strix Halo con 128 GB, per esempio, fino
a 96 GB possono essere assegnati alla GPU (sotto Windows). Lo svantaggio è che la memoria è condivisa e
finita: ciò che usa la GPU non è disponibile per la CPU, e viceversa.

### 3.6 L'archiviazione: SSD M.2 NVMe

Quasi tutti i mini PC usano SSD nel formato **M.2**, una piccola scheda (tipicamente 22 × 80 mm, sigla
"2280") collegata direttamente al bus PCIe del processore tramite il protocollo **NVMe** (*Non-Volatile
Memory Express*). La velocità massima dipende dalla generazione PCIe e dal numero di linee (*lanes*), di
solito quattro.

| Generazione PCIe | Velocità per linea | Banda utile per linea (circa) | Banda utile x4 (circa) |
|---|---|---|---|
| 3.0 | 8 GT/s | 0,98 GB/s | 3,9 GB/s |
| 4.0 | 16 GT/s | 1,97 GB/s | 7,9 GB/s |
| 5.0 | 32 GT/s | 3,94 GB/s | 15,8 GB/s |

I valori derivano dalla velocità per linea, ridotta della codifica 128b/130b (circa 1,5% di overhead) e
divisa per 8 per passare da bit a byte. Nella pratica, per un uso domestico o d'ufficio la differenza tra
PCIe 4.0 e 5.0 si nota poco; conta di più **quanti slot M.2** ha il mini PC. Due o tre slot permettono di
separare sistema e dati o di realizzare una copia ridondante (RAID 1), cosa importante per un server
domestico. Alcuni mini PC hanno ancora un alloggiamento per un disco SATA da 2,5 pollici; i dischi
meccanici da 3,5 pollici, invece, non entrano.

### 3.7 La connettività: dove finisce l'espansione

Poiché dentro un mini PC non c'è spazio per schede di espansione, **l'espansione passa dalle porte**. Questa è
forse la differenza concettuale più importante rispetto al desktop.

**USB4 e Thunderbolt.** **USB4** è lo standard USB basato sulla specifica Thunderbolt 3 donata da Intel: usa il
connettore USB-C e può trasportare contemporaneamente, "incapsulati" (*tunneling*) nello stesso collegamento,
dati USB, video DisplayPort e collegamenti PCIe. **Thunderbolt** è la variante certificata da Intel, con
requisiti minimi più stringenti.

| Interfaccia | Banda nominale | Banda PCIe incapsulata |
|---|---|---|
| Thunderbolt 4 / USB4 (40 Gbit/s) | 40 Gbit/s | fino a 32 Gbit/s (PCIe 3.0 x4) |
| USB4 versione 2.0 (ottobre 2022) | 80 Gbit/s | dipende dall'implementazione |
| Thunderbolt 5 (annunciato nel settembre 2023) | 80 Gbit/s bidirezionali, fino a 120 Gbit/s in trasmissione con *Bandwidth Boost* | fino a 64 Gbit/s (PCIe 4.0 x4) |

Una sola porta Thunderbolt può collegare una docking station con più monitor, una rete veloce, dischi
esterni e perfino una scheda video esterna. Nel Mac mini con M5 Pro (2026), Apple usa Thunderbolt 5 anche per
collegare tra loro più Mac mini e distribuire su di essi un grande modello di AI.

**OCuLink ed eGPU.** Una **eGPU** (*external GPU*) è una scheda video desktop montata in un box esterno e
collegata al computer. Si può collegare via Thunderbolt/USB4 oppure via **OCuLink** (*Optical-Copper Link*),
un cavo nato per collegare dischi NVMe nei server, che porta all'esterno quattro linee PCIe "nude", senza
incapsulamento. OCuLink ha meno overhead e latenza di Thunderbolt, ma è più spartano: non trasporta
alimentazione, non è pensato per il collegamento a caldo (*hot-plug*) e richiede una porta dedicata o un
adattatore da uno slot M.2. Le prove indipendenti mostrano che una eGPU perde sempre qualcosa rispetto alla
stessa scheda montata in un desktop, e che via Thunderbolt 5 perde più che via OCuLink: in una serie di test
con una RTX 5070 Ti riportata da Tom's Hardware e Notebookcheck (2025), Thunderbolt 5 è risultato in media fino al 14% più
lento di OCuLink nei giochi, con cali più marcati sui minimi di fotogrammi.

**Rete.** Lo standard **2.5GBASE-T** (IEEE 802.3bz, approvato nel settembre 2016) porta l'Ethernet a 2,5 Gbit/s
sui normali cavi di categoria 5e fino a 100 metri. È diventato la norma nei mini PC recenti (e dal 2026 anche
nel Mac mini), e molti modelli per server domestici hanno due porte, utili per realizzare router o firewall.
Alcuni modelli di fascia alta offrono 10 Gbit/s o porte SFP+. Sul fronte senza fili, **Wi-Fi 7** (IEEE
802.11be, certificazione Wi-Fi Alliance dal gennaio 2024) introduce canali da 320 MHz nella banda dei 6 GHz e
la *Multi-Link Operation*, cioè l'uso simultaneo di più bande.

### 3.8 L'alimentazione

Quasi tutti i mini PC usano un **alimentatore esterno**: un mattoncino che converte la tensione di rete in
corrente continua (spesso 19-20 V) o, sempre più spesso, un alimentatore **USB-C Power Delivery**. Spostare
l'alimentatore fuori dall'involucro toglie dall'interno sia ingombro sia una fonte di calore. Alcuni modelli
(il Mac mini, alcuni mini PC di fascia alta) integrano invece l'alimentatore, al prezzo di un involucro un po'
più grande. La potenza dell'alimentatore è un indizio utile: un mini PC con alimentatore da 65 W non potrà
sostenere a lungo 80 W, qualunque cosa dica la scheda tecnica del processore.

## 4. La fisica del raffreddamento

### 4.1 Tutta l'energia diventa calore

Un computer non compie lavoro meccanico: praticamente **tutta l'energia elettrica che assorbe si trasforma in
calore**. Un mini PC che consuma 60 W è, dal punto di vista termico, una stufetta da 60 W. Questo calore va
portato fuori dal chip, poi fuori dall'involucro, poi disperso nell'aria della stanza. Se il percorso non
riesce a smaltirlo al ritmo con cui viene prodotto, la temperatura del chip sale finché non interviene una
protezione. Capire questo percorso è capire il limite fondamentale dei mini PC.

### 4.2 Il modello della resistenza termica

L'ingegneria termica dell'elettronica usa un'analogia potente con i circuiti elettrici: il flusso di calore è
come una corrente, la differenza di temperatura è come una tensione, e ogni strato che il calore deve
attraversare oppone una **resistenza termica** (*thermal resistance*), misurata in kelvin (o gradi Celsius) per
watt.

> [!note] Definizione
> **Resistenza termica** $R_\theta$ (*thermal resistance*): rapporto tra la differenza di temperatura ai capi
> di un percorso termico e la potenza termica che lo attraversa, $R_\theta = \Delta T / P$. Si misura in K/W
> (equivalentemente °C/W). Una resistenza di 1 K/W significa che ogni watt fa salire la temperatura di un
> grado.

Il calore prodotto nella giunzione dei transistor attraversa in serie il package del chip, il materiale di
interfaccia termica (pasta o pad), il dissipatore e infine l'aria. Come per resistori in serie, le resistenze
si sommano:

```mermaid
flowchart LR
    J["Giunzione del chip<br/>T_j"] -- "R_jc<br/>(package)" --> C["Superficie del chip<br/>T_c"]
    C -- "R_cs<br/>(pasta termica)" --> S["Dissipatore<br/>T_s"]
    S -- "R_sa<br/>(dissipatore → aria)" --> A["Aria ambiente<br/>T_a"]
```

$$
T_j = T_a + P \cdot \left( R_{jc} + R_{cs} + R_{sa} \right)
$$

dove $T_j$ è la temperatura della giunzione, $T_a$ quella dell'aria ambiente, $P$ la potenza dissipata,
$R_{jc}$ la resistenza tra giunzione e superficie del chip (*junction-to-case*), $R_{cs}$ quella del
materiale di interfaccia (*case-to-sink*) e $R_{sa}$ quella tra dissipatore e aria (*sink-to-ambient*). A
parole: la temperatura del chip è quella dell'aria più un incremento proporzionale alla potenza e alla
resistenza totale del percorso.

> [!example] Esempio: quanto deve essere bravo il dissipatore?
> Un processore può lavorare fino a $T_{j,\max} = 100\,°C$; l'aria nella stanza (o dentro l'involucro) è a
> $T_a = 30\,°C$. La resistenza totale ammessa è
> $R_{\text{tot}} \le \frac{T_{j,\max} - T_a}{P}$.
> - Per sostenere $P = 28$ W: $R_{\text{tot}} \le 70/28 = 2{,}5$ K/W.
> - Per sostenere $P = 65$ W: $R_{\text{tot}} \le 70/65 \approx 1{,}08$ K/W.
>
> Raddoppiare la potenza sostenibile richiede di più che dimezzare la resistenza termica dell'intero
> percorso. E poiché $R_{jc}$ e $R_{cs}$ sono in buona parte fissate dal chip e dall'interfaccia, quasi
> tutto il miglioramento deve venire dal dissipatore, cioè dalla parte che richiede **volume**.

### 4.3 Convezione: perché il volume conta

L'ultimo tratto del percorso, dal dissipatore all'aria, avviene per **convezione** (*convection*): l'aria a
contatto con le alette si scalda e si allontana, sostituita da aria più fredda. La legge del raffreddamento
di Newton descrive questo scambio:

$$
P = h \, A \, (T_s - T_a)
$$

dove $P$ è la potenza smaltita, $h$ il **coefficiente di scambio termico convettivo** (in W/(m²·K)), $A$ la
superficie di scambio e $T_s - T_a$ la differenza di temperatura tra superficie e aria. Ne segue che
$R_{sa} = 1/(hA)$: per ridurre la resistenza si può aumentare la superficie $A$ (più alette, più grandi)
oppure aumentare $h$ (muovendo l'aria con una ventola).

I valori tipici di $h$ riportati dai manuali di trasmissione del calore sono indicativamente 5-25 W/(m²·K)
per l'aria in **convezione naturale** (aria che si muove solo perché, scaldandosi, sale) e 25-250 W/(m²·K)
per i gas in **convezione forzata** (aria spinta da una ventola).

> [!example] Esempio: quanta superficie serve per 30 W?
> Vogliamo smaltire 30 W con il dissipatore a 40 K sopra l'aria ambiente.
> - In convezione naturale con $h = 10$ W/(m²·K): $A = \frac{30}{10 \cdot 40} = 0{,}075$ m², cioè 750 cm²
>   di superficie di alette.
> - In convezione forzata con $h = 50$ W/(m²·K): $A = \frac{30}{50 \cdot 40} = 0{,}015$ m², cioè 150 cm².
>
> Questo spiega perché i mini PC senza ventola (*fanless*) hanno involucri interamente alettati e restano
> confinati a processori di pochi watt o a limiti di potenza bassi, mentre quelli più potenti hanno
> ventole che girano anche velocemente.

Dentro i mini PC il calore viene spesso trasportato dal chip a un pacco di alette più lontano tramite
**heat pipe** (tubi sigillati in cui un fluido evapora sul lato caldo e condensa sul lato freddo) o **camere
di vapore** (*vapor chamber*, la stessa idea in forma piatta). Servono a "spalmare" il calore su una superficie
più ampia, ma non eliminano il vincolo: alla fine il calore deve passare all'aria attraverso una superficie,
e la superficie richiede spazio.

### 4.4 Ventole e rumore

Se la superficie è poca, si aumenta $h$ facendo girare la ventola più in fretta. Le **leggi di affinità** dei
ventilatori descrivono come cambiano le grandezze al variare della velocità di rotazione $N$, a parità di
ventola:

$$
Q \propto N, \qquad \Delta p \propto N^2, \qquad P_{\text{vent}} \propto N^3
$$

dove $Q$ è la portata d'aria, $\Delta p$ la pressione statica e $P_{\text{vent}}$ la potenza meccanica. Per il
**rumore**, una regola empirica consolidata nell'acustica dei ventilatori dice che il livello di potenza
sonora cresce come $50 \log_{10} N$: **raddoppiare la velocità aumenta il rumore di circa 15 dB**. Poiché
l'orecchio percepisce un aumento di 10 dB come un raddoppio del volume, una ventola che gira al doppio della
velocità sembra quasi tre volte più rumorosa.

Le ventole dei mini PC sono piccole, e una ventola piccola deve girare più veloce di una grande per muovere la
stessa aria: è la ragione fisica per cui un mini PC sotto carico tende a essere più rumoroso, in proporzione,
di un desktop con ventole da 120-140 mm. Un esempio pubblicato su *Electronics Cooling* (2019) mostra il
rovescio positivo: migliorando il materiale di interfaccia termica, la velocità minima necessaria di una
ventola scese da 3900 a 3300 giri al minuto e il rumore calò di circa 5 dBA. Ogni miglioramento nel percorso
termico si può "spendere" in silenzio oppure in potenza.

### 4.5 Thermal throttling e prestazioni sostenute

Quando la temperatura del chip raggiunge il limite, il processore riduce frequenza e tensione per diminuire
la potenza: è il **thermal throttling** (riduzione termica delle prestazioni). È un meccanismo di protezione,
non un guasto. Nei mini PC bisogna però distinguere due fenomeni che spesso si confondono:

1. **Limitazione per potenza** (*power limit throttling*): il processore scende da PL2 a PL1 perché così è
   configurato, anche se la temperatura sarebbe accettabile. È il comportamento previsto (paragrafo 3.3).
2. **Limitazione termica vera e propria**: il processore scende persino sotto PL1 perché il raffreddamento
   non riesce a smaltire nemmeno quella potenza, per esempio con ambiente caldo, prese d'aria ostruite o
   polvere accumulata.

Il concetto chiave è quello di **prestazioni sostenute** (*sustained performance*): ciò che il mini PC fa dopo
dieci minuti di carico, non nei primi trenta secondi. Molti test brevi (un benchmark che dura un minuto)
misurano soprattutto il turbo; per un mini PC destinato a compiti lunghi, come la compilazione di software, la
codifica video o il calcolo di un modello di AI, conta il valore sostenuto, che dipende da PL1 e quindi dal
raffreddamento.

## 5. Consumi ed efficienza energetica

### 5.1 Il consumo a riposo conta più di quanto sembri

Un computer passa gran parte del tempo quasi inattivo. Per un server domestico acceso 24 ore su 24, il
**consumo a riposo** (*idle power*) è spesso più importante del consumo massimo. Qui i mini PC hanno un
vantaggio strutturale: processori mobili progettati per le batterie, pochi componenti, nessuna scheda video
dedicata, alimentatori dimensionati sul carico reale.

Le misure lo confermano. Secondo le misure della rivista tedesca *c't*, riportate in un confronto del
2025-2026 di Anton Ertl (TU Wien), un piccolo PC ASRock DeskMini B860 con Intel Core Ultra 5 225 assorbe a
riposo 8-9 W alla presa, e un DeskMini X600 con Ryzen 8700G 7-9 W; lo stesso Ryzen 8700G montato su una
normale scheda madre ATX con un sistema tradizionale ne assorbe 25-27 W. Lo stesso processore, in un sistema
diverso, consuma a riposo tre volte tanto.

> [!example] Esempio: quanto costa la differenza in un anno?
> Un server domestico resta acceso tutto l'anno: $8760$ ore. Una differenza di 18 W a riposo vale
> $E = 18\ \text{W} \times 8760\ \text{h} \approx 158\ \text{kWh}$ all'anno.
> Con una tariffa ipotetica di 0,30 €/kWh sono circa 47 € all'anno, e in cinque anni circa 235 €:
> una somma paragonabile al prezzo di un mini PC economico.

> [!warning] Le misure di consumo vanno lette con cautela
> Il consumo a riposo varia molto con il sistema operativo, i driver, le impostazioni di risparmio
> energetico, le periferiche collegate e i dischi. Un mini PC con due dischi esterni meccanici può
> consumare a riposo il doppio o il triplo dello stesso mini PC "nudo". I valori indicati sopra sono
> ordini di grandezza, non garanzie.

### 5.2 Efficienza sotto carico: prestazioni per watt

Sotto carico la grandezza da guardare è l'**efficienza energetica** (*performance per watt*): quanto lavoro si
ottiene per ogni joule consumato. Per la formula della potenza dinamica (paragrafo 3.1), un processore che
lavora a frequenza moderata è più efficiente dello stesso processore spinto al massimo. Le prove di
Notebookcheck sul Ryzen AI Max+ 395 lo mostrano bene: in Cinebench 2024 multi-core il punteggio passa da 1310
a 45 W a 1731 a 80 W. Quasi raddoppiando la potenza (+78%), le prestazioni crescono solo del 32%.

Ne deriva una conseguenza poco intuitiva: **per molti carichi, un mini PC configurato a potenza moderata è
quasi altrettanto veloce di un desktop e molto più efficiente**. Il desktop vince nettamente solo quando il
carico è lungo, parallelo e intenso, oppure quando richiede una GPU dedicata.

## 6. Casi d'uso

### 6.1 Ufficio e postazioni di lavoro

È l'uso storico e ancora il più diffuso. Un mini PC fissato con un supporto VESA dietro il monitor libera la
scrivania, consuma poco ed è facile da sostituire. Per navigazione, posta, documenti e videoconferenze basta
un processore di fascia bassa o media; i criteri decisivi sono il numero e il tipo di porte video, la
silenziosità e, nelle aziende, la gestione remota e la durata del supporto del produttore.

### 6.2 Server domestico e homelab

Un **homelab** è un piccolo laboratorio informatico domestico, usato per imparare, sperimentare o ospitare
servizi propri (archiviazione di file e foto, blocco della pubblicità sulla rete, automazione domestica,
gestori di password, siti personali). I mini PC sono diventati la piattaforma preferita per tre motivi: il
consumo a riposo basso (paragrafo 5.1), il silenzio e lo spazio ridotto.

Molti homelab usano un **ipervisore** (*hypervisor*), cioè un software che permette di far girare più
macchine virtuali e container su un solo computer fisico. Proxmox VE, basato su Linux, è una scelta molto
comune. ServeTheHome, nel suo progetto "TinyMiniMicro", ha mostrato come un PC aziendale da un litro (un HP
Elite Mini 600 G9 con Core i7-12700T) possa diventare un server Proxmox con 96 GB di memoria DDR5 SO-DIMM,
8 TB di SSD NVMe e persino una scheda di rete a 10 Gbit/s. Con tre o più mini PC si può costruire un
**cluster**, cioè un insieme di macchine che si sostituiscono a vicenda in caso di guasto.

### 6.3 NAS e archiviazione

Un **NAS** (*network attached storage*) è un dispositivo dedicato a conservare file accessibili dalla rete. Un
mini PC può fare da NAS, ma con un limite fisico: non ha spazio per dischi meccanici da 3,5 pollici, che sono
ancora il supporto più economico per molti terabyte. Le soluzioni sono tre: usare solo SSD (costosi per
grandi capacità), collegare dischi esterni via USB (soluzione fragile per un uso continuo) oppure scegliere
mini PC con più slot M.2 o modelli "ibridi" progettati come NAS. Per pochi terabyte e per l'uso domestico un
mini PC con due SSD in copia è una soluzione elegante; per archivi grandi un NAS tradizionale resta più
adatto.

### 6.4 Centro multimediale

Collegato al televisore, un mini PC funziona da **media center** (*home theater PC*). Qui conta soprattutto la
capacità della GPU integrata di decodificare in hardware i formati video moderni (HEVC, AV1) e di gestire
correttamente l'uscita HDMI (risoluzione, frequenza, HDR, audio multicanale), oltre al silenzio. Anche un
processore economico basta, purché il blocco di decodifica video supporti i formati necessari.

### 6.5 Gioco leggero

Con le iGPU attuali si può giocare a molti titoli non recenti o poco esigenti, e a titoli recenti a
risoluzione e dettagli ridotti, spesso aiutandosi con tecniche di ridimensionamento dell'immagine. Per il
gioco esigente ci sono due strade: chip con iGPU molto potenti (come Strix Halo) oppure una eGPU via OCuLink o
Thunderbolt (paragrafo 3.7), accettando una perdita di prestazioni rispetto al desktop. Alcuni produttori
offrono inoltre mini PC più grandi (diversi litri) con GPU dedicate per portatili, che però si allontanano
dalla definizione stretta.

### 6.6 Edge computing e usi industriali

L'**edge computing** consiste nell'elaborare i dati vicino a dove vengono prodotti (una fabbrica, un negozio,
un incrocio stradale) invece di inviarli a un centro dati remoto. I mini PC industriali, spesso senza ventola,
con alimentazione a tensione variabile e intervallo di temperatura esteso, servono per l'automazione, la
videosorveglianza con analisi delle immagini, i chioschi e la segnaletica digitale. Qui conta l'affidabilità
più delle prestazioni: l'assenza di parti in movimento elimina il principale punto di guasto.

### 6.7 Intelligenza artificiale locale

L'uso emerso più di recente è l'esecuzione locale di **modelli linguistici di grandi dimensioni** (*large
language models*, LLM). Qui la fisica del problema è diversa da quella del gioco, e conviene capirla. Quando
un LLM genera testo, produce un **token** (un frammento di parola) alla volta, e per ogni token deve leggere
dalla memoria praticamente tutti i pesi del modello. La generazione è quindi limitata soprattutto dalla
**banda di memoria**, non dalla potenza di calcolo. Un limite superiore approssimato è:

$$
v_{\max} \approx \frac{B}{M}
$$

dove $v_{\max}$ è il numero massimo di token al secondo, $B$ la banda di memoria e $M$ la dimensione in byte
dei pesi del modello. A parole: ogni token richiede di "far passare" l'intero modello attraverso il bus di
memoria. Il limite è ottimistico, perché ignora la lettura della cache delle chiavi e dei valori (che cresce
con la lunghezza del contesto) e altri costi.

> [!example] Esempio: un modello da 70 miliardi di parametri
> Un modello da 70 miliardi di parametri **quantizzato** a 4 bit (mezzo byte per parametro) occupa circa
> $M \approx 70 \cdot 10^9 \times 0{,}5 = 35$ GB.
> - Su un sistema Strix Halo con $B = 256$ GB/s: $v_{\max} \approx 256/35 \approx 7$ token al secondo.
> - Su un sistema con $B = 90$ GB/s (doppio canale DDR5 SO-DIMM): $v_{\max} \approx 2{,}6$ token al
>   secondo, e servono comunque almeno 48-64 GB di memoria.
> - Su una scheda video dedicata con 12 GB di memoria il modello semplicemente non entra.
>
> Questo spiega la nascita dei "mini PC per l'AI": non vincono per potenza di calcolo, ma perché offrono
> **molta memoria, tutta accessibile alla GPU, con una banda discreta**.

Nel 2025-2026 i sistemi di questa classe sono principalmente tre famiglie:

- **AMD Ryzen AI Max+ 395 ("Strix Halo")**: 16 core Zen 5, GPU con 40 compute unit, fino a 128 GB di
  LPDDR5X-8000 su bus a 256 bit (256 GB/s), NPU da 50 TOPS, potenza configurabile in un intervallo da circa
  45 a 120 W. La stessa AMD vende dal giugno 2026 un proprio mini PC per sviluppatori, il Ryzen AI Halo,
  con 128 GB, a 3.999 dollari negli Stati Uniti.
- **NVIDIA GB10 (DGX Spark e sistemi derivati)**: 20 core ARM, GPU Blackwell, 128 GB di LPDDR5X unificata
  con 273 GB/s dichiarati, rete ConnectX-7 a 200 Gbit/s per collegare due unità, sistema operativo Linux.
  Lanciato a 3.999 dollari nell'ottobre 2025.
- **Apple Mac mini con M5 Pro** (2026): fino a 64 GB di memoria unificata a 307 GB/s e collegamento tra più
  unità via Thunderbolt 5.

Un limite ricorrente di queste macchine, segnalato dalle prove, è l'**elaborazione del prompt** (*prefill*):
la lettura iniziale di un testo lungo è limitata dalla potenza di calcolo, e lì le GPU dedicate e i sistemi
con più capacità di calcolo (come GB10, rispetto a Strix Halo) sono nettamente più veloci. Anche l'ecosistema
software conta: CUDA di NVIDIA è più maturo di ROCm di AMD.

## 7. Mini PC, desktop e portatile a confronto

Il mini PC si colloca in mezzo tra desktop e portatile: ha i componenti del secondo e l'uso stanziale del
primo. La tabella riassume i compromessi in termini qualitativi.

| Aspetto | Mini PC | Desktop tradizionale | Portatile |
|---|---|---|---|
| Volume | circa 0,5-3 litri | circa 20-50 litri | integrato con schermo e batteria |
| Potenza sostenibile | bassa-media (circa 15-120 W per il SoC) | alta (centinaia di watt, GPU inclusa) | bassa (vincolata anche da batteria e spessore) |
| Prestazioni brevi (turbo) | vicine al desktop in molti compiti | massime | simili al mini PC |
| Prestazioni sostenute | limitate dal raffreddamento | le migliori | spesso le peggiori |
| Grafica | integrata; eGPU opzionale | dedicata, sostituibile | integrata o dedicata saldata |
| Espandibilità interna | minima (memoria e SSD, se non saldati) | massima (slot PCIe, dischi, memoria) | minima |
| Riparabilità | variabile; la scheda madre è un pezzo unico | alta, componenti standard | bassa-media |
| Consumo a riposo | molto basso | medio-alto | molto basso |
| Rumore sotto carico | piccole ventole, può essere marcato | grandi ventole, può essere molto silenzioso | simile al mini PC |
| Portabilità | trasportabile, senza schermo | nessuna | massima |

Tre punti meritano un commento.

**Espandibilità.** Il desktop è un sistema **modulare**: CPU, scheda madre, memoria, GPU, alimentatore e dischi
sono componenti standard sostituibili uno per uno. Il mini PC è un sistema **integrato**: CPU e scheda madre
sono un pezzo unico, spesso la memoria è saldata, e l'aggiornamento significa quasi sempre sostituire la
macchina. L'espansione esterna (Thunderbolt, OCuLink) compensa in parte, ma non del tutto.

**Riparabilità.** Un guasto alla scheda madre di un mini PC equivale di fatto alla perdita del computer, a meno
di trovare il ricambio dal produttore. I componenti standard (SSD M.2, moduli SO-DIMM, scheda Wi-Fi M.2) si
sostituiscono facilmente; ventole e alimentatori proprietari dipendono dalla disponibilità di ricambi, che per
i produttori più piccoli può essere limitata.

**Prestazioni sostenute.** A parità di processore, il portatile è di solito il più limitato (vincoli di
spessore e di temperatura della scocca), il mini PC sta in mezzo e il desktop è il più capace. A parità di
volume, invece, il mini PC è il formato che sfrutta meglio la potenza disponibile, perché non deve ospitare
schermo, tastiera e batteria.

## 8. Come scegliere un mini PC: criteri tecnici

I modelli specifici invecchiano in pochi mesi; i criteri restano. Ecco un ragionamento in ordine logico, dal
più importante al meno importante.

**1. Partire dal carico di lavoro, non dal processore.** La prima domanda è che cosa farà la macchina e per
quanto tempo di fila. Ufficio e navigazione richiedono poco; server domestico richiede soprattutto basso
consumo a riposo, memoria e affidabilità; compilazione, montaggio video o AI locale richiedono prestazioni
sostenute, memoria abbondante e, per l'AI, banda di memoria.

**2. Valutare la potenza sostenibile, non solo la sigla del chip.** Come visto nel paragrafo 3.3, lo stesso
processore può comportarsi in modo molto diverso. Le informazioni utili sono il PL1 configurato, la potenza
dell'alimentatore, la presenza di una modalità prestazioni nel firmware e soprattutto le prove indipendenti
di carico prolungato.

**3. Memoria: quantità, tipo, espandibilità.** Se la memoria è saldata, va scelta pensando a tutta la vita
della macchina. Se è in SO-DIMM, conviene verificare il numero di slot (uno solo implica spesso il canale
singolo e una banda dimezzata) e la capacità massima supportata. Per l'AI locale la regola è inversa rispetto
al resto: la quantità di memoria accessibile alla GPU e la sua banda vengono prima di tutto.

**4. Archiviazione.** Numero di slot M.2, generazione PCIe, possibilità di un disco da 2,5 pollici. Per un
server domestico due slot sono quasi indispensabili.

**5. Porte.** Uscite video (numero di monitor, risoluzione e frequenza supportate), USB4/Thunderbolt per
docking ed espansione, OCuLink se si pensa a una eGPU, numero e velocità delle porte Ethernet per server e
router. Le porte sono l'unica espansione possibile: conviene sceglierle con larghezza.

**6. Rumore e raffreddamento.** Per un uso in camera o in soggiorno il rumore a riposo e sotto carico leggero
conta più del rumore al massimo. Un mini PC senza ventola è silenzioso per definizione ma ha potenza
sostenibile bassa.

**7. Firmware, assistenza e durata.** Disponibilità di aggiornamenti del BIOS/UEFI, durata della garanzia,
reperibilità dei ricambi, qualità della documentazione. È il criterio più spesso trascurato e quello in cui i
produttori differiscono di più.

**8. Sistema operativo e architettura.** x86 per la massima compatibilità con Windows e il software PC; macOS
per chi vive nell'ecosistema Apple; ARM con Linux per usi specifici. Verificare il supporto Linux dei
componenti (scheda di rete, Wi-Fi, GPU) se si intende usarlo come server.

> [!tip] Una verifica pratica
> Prima di acquistare, cercare almeno una prova indipendente che riporti tre numeri: consumo a riposo alla
> presa, potenza sostenuta dopo diversi minuti di carico su tutti i core e rumore sotto carico. Questi tre
> valori dicono di un mini PC più di qualunque scheda tecnica.

## 9. Mercato e tendenze (dicembre 2026)

### 9.1 La crisi della memoria

Il fatto dominante del 2026 è il rincaro della DRAM. I tre grandi produttori (Samsung, SK hynix e Micron, che
insieme controllano la quasi totalità del mercato) hanno spostato capacità produttiva verso le memorie ad
alto margine per i server di intelligenza artificiale. Secondo TrendForce, nel primo trimestre del 2026 i
prezzi contrattuali della DRAM convenzionale sono saliti di circa il 93-98% rispetto al trimestre precedente,
con una previsione di un ulteriore +58-63% nel secondo trimestre; secondo previsioni di TrendForce riportate
dalla stampa, una stabilizzazione è attesa solo verso la fine del 2027, con cali nel 2028.

Le conseguenze sui computer compatti sono evidenti. Il Raspberry Pi 5 da 16 GB, lanciato a 120 dollari nel
gennaio 2025, costava 385 dollari dopo l'ultimo aumento del novembre 2026; Eben Upton, amministratore delegato
di Raspberry Pi, ha attribuito i rincari alla mancanza di fornitori alternativi di DRAM da 16 GB, definendo la
situazione "difficile ma in definitiva temporanea". Anche i mini PC per l'AI con 128 GB sono rincarati: il
DGX Spark da 128 GB, lanciato a 3.999 dollari nel 2025, è stato riprezzato a 6.950 dollari, e NVIDIA ha
introdotto nell'ottobre 2026 una versione da 64 GB da 4.999 dollari. Anche il prezzo d'ingresso del Mac mini
è salito: il modello M6 del 2026 parte da 899 dollari, contro i 599 del modello M4 del 2024 (Apple non ha
collegato esplicitamente l'aumento al costo della memoria).

### 9.2 I prodotti del 2026

- **Intel Core Ultra serie 3 ("Panther Lake")**, primo prodotto di largo consumo sul processo Intel 18A, sta
  entrando nei mini PC nel corso del 2026, con prezzi iniziali non inferiori a quelli dei concorrenti AMD.
- **AMD Ryzen AI 400** ha aggiornato la fascia media; la famiglia Ryzen AI Max resta il riferimento per la
  grafica integrata e la memoria unificata ampia.
- **Mac mini (agosto-settembre 2026)**: chip M6 (CPU e GPU a 12 core, 16-32 GB di memoria, fino a 170 GB/s,
  tre porte Thunderbolt 4) a partire da 899 dollari; chip M5 Pro (fino a 18 core CPU e 20 GPU, fino a 64 GB a
  307 GB/s, tre porte Thunderbolt 5) a partire da 1.699 dollari; Ethernet a 2,5 Gbit/s di serie e Wi-Fi 7.
  L'involucro è invariato rispetto al 2024.

### 9.3 Tendenze strutturali

**Più memoria, più vicina al processore.** La direzione è chiara: bus di memoria più larghi e memoria integrata
nel package, perché sia la grafica sia l'AI sono limitate dalla banda. Il prezzo è la perdita di
espandibilità, mitigata solo in parte da moduli come LPCAMM2.

**L'AI come argomento di vendita.** NPU e "TOPS" sono diventati voci obbligate delle schede tecniche, anche se
per molti utenti la NPU resta poco usata; la vera discriminante per l'AI locale è la memoria.

**Il collegamento come espansione.** Thunderbolt 5, USB4 2.0 e OCuLink rendono il mini PC un "nucleo" a cui
aggiungere all'esterno ciò che serve, fino al collegamento di più unità in cluster per l'AI.

**Prospettive (voci non confermate).** Per il 2027-2028 la stampa specializzata riporta indiscrezioni su un
successore di Strix Halo (nome in codice "Medusa Halo") con memoria LPDDR6 e banda fino all'80% superiore, e
sulla famiglia Intel "Nova Lake". AMD e Intel non hanno confermato questi dettagli: vanno considerati
anticipazioni, non fatti.

> [!warning] Da verificare
> I prezzi citati in questo capitolo (Ryzen AI Halo, DGX Spark, Raspberry Pi, Mac mini) sono di listino negli
> Stati Uniti e si riferiscono al 2025-2026; in un mercato della memoria così instabile possono cambiare in
> poche settimane. L'intervallo di potenza di Strix Halo è indicato come 45-120 W da AMD e come 45-125 W da
> alcune prove: le fonti non concordano sul valore massimo.

## Fraintendimenti comuni

**"Stesso processore, stesse prestazioni."** Falso. Le prestazioni dipendono dai limiti di potenza configurati
dal produttore e dalla capacità del raffreddamento di sostenerli (paragrafi 3.3 e 4.5). Due mini PC con lo
stesso chip possono differire di decine di punti percentuali nei carichi prolungati.

**"Il TDP è il consumo del processore."** Falso. Il TDP o la potenza di base sono valori di riferimento per il
progetto termico; il processore può superarli di molto per periodi brevi (PL2) e il produttore può
configurare valori sostenuti diversi.

**"I mini PC sono computer lenti."** Era vero ai tempi del Compute Stick; oggi è falso per la maggior parte
degli usi. Nei compiti brevi o leggeri un buon mini PC è indistinguibile da un desktop. Resta vero che nei
carichi lunghi e intensi, e nel gioco esigente, il desktop è superiore.

**"Più TOPS significa AI più veloce."** Solo in parte. I TOPS della NPU sono un valore di picco, e molti carichi
di AI locale (in particolare gli LLM) girano sulla GPU e sono limitati dalla banda di memoria (paragrafo 6.7).

**"Il thermal throttling indica un difetto."** Non necessariamente. È un meccanismo di protezione previsto. È
anomalo solo se il processore scende stabilmente sotto i limiti di potenza configurati in condizioni normali,
segno di raffreddamento insufficiente, polvere o pasta termica degradata.

**"Con una eGPU un mini PC diventa un desktop da gioco."** Solo in parte. Il collegamento esterno costa sempre
prestazioni rispetto a uno slot interno (di più con Thunderbolt, di meno con OCuLink) e aggiunge costo,
ingombro e complessità, annullando parte dei vantaggi del mini PC.

**"Un mini PC consuma sempre poco."** Consuma poco a riposo; sotto carico, un mini PC di fascia alta può
assorbire 80-130 W. La sua efficienza deriva soprattutto dal basso consumo a riposo e dai processori ottimizzati
per la zona efficiente della curva tensione-frequenza.

**"Il NUC è morto con l'uscita di Intel."** Il marchio e la linea sono passati ad ASUS nel 2023, con licenza non
esclusiva, e ASUS ha continuato a produrre nuovi modelli; il formato UCFF, inoltre, sopravvive in centinaia di
prodotti di altri marchi.

## Riepilogo

- Un **mini PC** è un computer completo di circa mezzo litro-tre litri costruito con componenti di derivazione
  portatile, senza espansione interna per schede a piena dimensione e di solito con alimentatore esterno. I
  suoi confini con SFF, SBC e workstation compatte sono sfumati; il criterio più utile è la potenza termica
  sostenibile.
- La storia va dai **cubi Shuttle e dal Mini-ITX (2001)** al **Mac mini (2005)**, all'**Intel NUC (2012)**, che
  ha fissato il formato UCFF di 4 × 4 pollici, ad **Apple Silicon (2020)**, alla **cessione dei NUC ad ASUS
  (2023)** e all'ascesa dei produttori cinesi, fino ai **mini PC per l'AI** del 2025-2026.
- I mini PC usano **SoC mobili** perché integrati ed efficienti; la potenza dinamica $\alpha C V^2 f$ spiega
  perché le ultime frazioni di prestazione costano molta energia.
- Le prestazioni dipendono dai **limiti di potenza PL1/PL2/τ** configurati dal produttore, non solo dal chip.
- La **memoria** è decisiva: SO-DIMM sostituibili contro LPDDR saldata più veloce; la banda $B = (w/8)R$ va da
  circa 38 GB/s (canale singolo) a 256 GB/s e oltre (bus a 256 bit). La memoria unificata rende possibile
  l'AI locale su macchine compatte.
- L'**espansione passa dalle porte**: USB4/Thunderbolt (fino a 80-120 Gbit/s con Thunderbolt 5), OCuLink per le
  eGPU, Ethernet a 2,5 Gbit/s, Wi-Fi 7.
- La **fisica del raffreddamento** è il vincolo centrale: $T_j = T_a + P\sum R_\theta$ e $P = hA\Delta T$
  mostrano che smaltire più potenza richiede più superficie (volume) o più aria (rumore, che cresce di circa
  15 dB a ogni raddoppio di velocità della ventola).
- I mini PC eccellono nel **consumo a riposo** (spesso 5-10 W), il che li rende ideali come server domestici.
- Casi d'uso: ufficio, homelab e Proxmox, NAS leggeri, media center, gioco leggero, edge computing, AI locale
  (limitata dalla banda di memoria: $v_{\max} \approx B/M$).
- Rispetto al desktop si perdono espandibilità, riparabilità e prestazioni sostenute; rispetto al portatile si
  guadagnano raffreddamento e porte.
- Nel 2026 il mercato è segnato dal **rincaro della DRAM**, dalla corsa alla memoria ampia per l'AI e dal ruolo
  crescente delle interfacce esterne veloci.

## Glossario

- **Banda di memoria** (*memory bandwidth*): quantità di dati trasferibili al secondo tra processore e memoria.
- **CAMM2 / LPCAMM2** (*Compression Attached Memory Module*): standard JEDEC (2023) di modulo di memoria
  sottile e sostituibile, anche in versione LPDDR5X.
- **Convezione** (*convection*): trasferimento di calore tra una superficie e un fluido in movimento; naturale
  se il moto è dovuto al galleggiamento, forzata se prodotto da una ventola.
- **eGPU** (*external GPU*): scheda video desktop in un box esterno collegato via Thunderbolt/USB4 o OCuLink.
- **Edge computing**: elaborazione dei dati vicino al luogo in cui sono prodotti.
- **Fattore di forma** (*form factor*): dimensioni, forma e disposizione dei componenti di un dispositivo.
- **Grafica integrata** (*integrated GPU*, iGPU): GPU contenuta nel SoC che usa la memoria di sistema.
- **Heat pipe**: tubo sigillato che trasporta calore per evaporazione e condensazione di un fluido.
- **Homelab**: laboratorio informatico domestico per sperimentare o ospitare servizi propri.
- **Ipervisore** (*hypervisor*): software che esegue più macchine virtuali su un solo computer fisico.
- **LPDDR** (*Low Power DDR*): memoria a basso consumo, saldata sulla scheda o nel package.
- **M.2 / NVMe**: formato fisico di schede di espansione compatte / protocollo per SSD collegati via PCIe.
- **Memoria unificata** (*unified memory*): unico insieme di memoria condiviso da CPU, GPU e NPU.
- **Mini-ITX**: formato standard di scheda madre di 17 × 17 cm introdotto da VIA nel 2001.
- **Mini PC**: computer completo molto compatto con componenti di derivazione portatile.
- **NAS** (*network attached storage*): dispositivo di archiviazione accessibile via rete.
- **NPU** (*neural processing unit*): acceleratore specializzato per le reti neurali.
- **NUC** (*Next Unit of Computing*): linea di mini PC introdotta da Intel nel 2012, ceduta ad ASUS nel 2023.
- **OCuLink** (*Optical-Copper Link*): cavo e connettore per collegamenti PCIe esterni senza incapsulamento.
- **PL1 / PL2** (*Power Limit 1/2*): limiti di potenza sostenuta e di breve durata dei processori Intel.
- **Prestazioni sostenute** (*sustained performance*): prestazioni mantenute durante un carico prolungato.
- **Resistenza termica** (*thermal resistance*): rapporto tra differenza di temperatura e potenza termica, in K/W.
- **SBC** (*single-board computer*): computer completo su una sola scheda.
- **SFF** (*small form factor*): desktop compatto, tipicamente con componenti desktop.
- **SO-DIMM** (*small outline DIMM*): modulo di memoria sostituibile per portatili e mini PC.
- **SoC** (*system on a chip*): chip che integra CPU, GPU, controller di memoria e di ingresso/uscita.
- **Tau** (τ, *Turbo Time Parameter*): costante di tempo della media mobile della potenza nei processori Intel.
- **TDP** (*thermal design power*): potenza termica di riferimento per il progetto del raffreddamento.
- **Thermal throttling**: riduzione automatica di frequenza e tensione quando il chip raggiunge il limite termico.
- **Thunderbolt / USB4**: interfacce su connettore USB-C che incapsulano dati, video e PCIe.
- **TOPS** (*tera operations per second*): migliaia di miliardi di operazioni al secondo, misura di picco delle NPU.
- **UCFF** (*ultra compact form factor*): classe di PC con scheda di circa 4 × 4 pollici introdotta dal NUC.

## Lezioni correlate

- [[storia-degli-llm|Storia degli LLM]]: da dove vengono i modelli linguistici che oggi si fanno girare in locale sui mini PC
  (capitolo sui casi d'uso: AI locale).

Lezioni che sarebbe naturale scrivere in seguito:

- [[architettura-dei-calcolatori|Architettura dei calcolatori]]: CPU, gerarchia di memoria, bus; il quadro generale in cui si inserisce il SoC.
- [[raffreddamento-dei-componenti-elettronici|Raffreddamento dei componenti elettronici]]: la trasmissione del calore applicata all'elettronica, in profondità.
- [[homelab-e-virtualizzazione|Homelab e virtualizzazione]]: ipervisori, container, Proxmox, cluster domestici.
- [[modelli-linguistici-in-locale|Modelli linguistici in locale]]: quantizzazione, memoria e banda nell'esecuzione degli LLM su hardware personale.
- [[raspberry-pi|Raspberry Pi]]: i single-board computer, la loro storia e i loro usi.

## Per approfondire

- **ServeTheHome, serie "Project TinyMiniMicro"**: la documentazione più ampia sull'uso dei PC da un litro come
  server domestici, con prove di espansione e consumo.
- **Phoronix e Notebookcheck, recensioni di mini PC e processori mobili**: prove tecniche dettagliate con misure di
  consumo, temperatura e prestazioni sostenute, utili per capire come leggere i dati.
- **Documentazione Intel per sviluppatori (EDC), datasheet dei processori Core**: la fonte primaria per capire
  limiti di potenza, Tau e gestione termica.
- **F. P. Incropera et al., *Fundamentals of Heat and Mass Transfer***: il manuale universitario di riferimento
  per conduzione, convezione e coefficienti di scambio termico.
- **D. A. Nelson, "Managing Cooling Fan Noise in Product Design", *Electronics Cooling* (2019)**: introduzione
  chiara al rapporto tra raffreddamento e rumore dei ventilatori.
- **J. Hennessy e D. Patterson, *Computer Architecture: A Quantitative Approach***: per la potenza nei
  circuiti CMOS, la gerarchia di memoria e il concetto di banda.

## Fonti

**Documentazione ufficiale e specifiche tecniche**
- Apple, "Apple Introduces Mac mini", comunicato stampa, 11 gennaio 2005. https://www.apple.com/newsroom/2005/01/11Apple-Introduces-Mac-mini/
- Apple, "Mac mini (original) - Technical Specifications", supporto Apple. https://support.apple.com/kb/sp65
- Apple, "Introducing the next generation of Mac", comunicato stampa, 10 novembre 2020. https://www.apple.com/uk/newsroom/2020/11/introducing-the-next-generation-of-mac/
- Apple, "Apple's new Mac mini is more mighty, more mini, and built for Apple Intelligence", comunicato stampa, ottobre 2024. https://www.apple.com/newsroom/2024/10/apples-new-mac-mini-is-more-mighty-more-mini-and-built-for-apple-intelligence
- Apple, "Apple unveils a more powerful Mac mini featuring the all-new M6 and M5 Pro", comunicato stampa, 25 agosto 2026. https://www.apple.com/newsroom/2026/08/apple-unveils-a-more-powerful-mac-mini-featuring-the-all-new-m6-and-m5-pro/
- Apple, "The new Mac mini and Mac Studio are available today", 22 settembre 2026. https://www.apple.com/newsroom/2026/09/the-new-mac-mini-and-mac-studio-are-available-today/
- Intel, "Intel and ASUS Agree to Term Sheet to Take Intel NUC Systems Product Line Forward", 18 luglio 2023. https://www.intel.com/content/www/us/en/newsroom/news/intel-nuc-systems-agreement.html
- ASUS, "ASUS Officially Takes Over Intel NUC Product Lines at Signing Ceremony", ottobre 2023. https://press.asus.com/news/press-releases/asus-intel-nuc-signing-ceremony
- ASUS, "ASUS Announces NUC 15 Pro", febbraio 2025. https://www.asus.com/news/woauc3wulqzwydyt
- Intel, *Intel Core Processor (Series 3) Datasheet, Volume 1 of 2*, sezione "Processor Base Power, Thermal and Power Specifications", 2026. https://edc.intel.com/content/www/us/en/design/platforms/core-processor-series-3-datasheet-volume-1-of-2/processor-base-power-thermal-and-power-specifications/
- Intel, "Intel Processor N100 – Specifications", ARK. https://www.intel.com/content/www/us/en/products/sku/231803/intel-processor-n100-6m-cache-up-to-3-40-ghz/specifications.html
- Intel, "Intel Introduces Thunderbolt 5 Connectivity Standard" e *Thunderbolt 5 Technology Brief*, settembre 2023. https://www.intel.com/content/www/us/en/newsroom/news/intel-introduces-thunderbolt-5-standard.html
- Intel, scheda ARK "Intel Compute Stick STCK1A8LFC". https://ark.intel.com/products/86613/
- AMD, scheda prodotto "AMD Ryzen AI Max+ 395" e guida commerciale "Ryzen AI Max Series". https://www.amd.com/en/products/processors/laptop/ryzen/ai-300-series/amd-ryzen-ai-max-plus-395.html
- USB Implementers Forum, "USB4" e "USB-IF Announces Publication of New USB4 Specification to Enable USB 80Gbps Performance", 17 ottobre 2022. https://www.usb.org/usb4
- Raspberry Pi Ltd, "Introducing: Raspberry Pi 5!", 28 settembre 2023. https://www.raspberrypi.com/news/introducing-raspberry-pi-5/
- Raspberry Pi Ltd, "Raspberry Pi 5 – Product page". https://www.raspberrypi.com/products/raspberry-pi-5/
- JEDEC, comunicato sulla pubblicazione dello standard CAMM2 (JESD318), 5 dicembre 2023 (via Business Wire). https://www.businesswire.com/news/home/20231205959139/en/
- IEEE 802.3, "IEEE P802.3bz 2.5G/5GBASE-T Task Force". https://grouper.ieee.org/groups/802/3/bz/index.html
- Wi-Fi Alliance, "Wi-Fi Alliance introduces Wi-Fi CERTIFIED 7", gennaio 2024. https://wi-fi.org/news-events/newsroom/wi-fi-alliance-introduces-wi-fi-certified-7
- Microsoft, "Windows 11 specifications" (requisiti Copilot+ PC). https://www.microsoft.com/windows/windows-11-specifications
- Qualcomm, "What on earth is a Copilot+ PC?", giugno 2024. https://www.qualcomm.com/news/onq/2024/06/what-on-earth-is-a-copilot-plus-pc
- TrendForce, "Rapid Contract Price Surge Drives 1Q26 DRAM Industry Up 81% QoQ", 1 giugno 2026. https://www.trendforce.com/presscenter/news/20260601-13070.html

**Testi accademici e materiale didattico**
- M. Davies, N. Crago, K. Sankaralingam, C. Kozyrakis, "LIMINAL: Exploring The Frontiers of LLM Decode Performance", arXiv:2507.14397, 2025. https://arxiv.org/abs/2507.14397
- D. A. Nelson, "Managing Cooling Fan Noise In Product Design", *Electronics Cooling*, 20 marzo 2019. https://www.electronics-cooling.com/2019/03/managing-cooling-fan-noise-in-product-design/
- B. Rose, "Important Parameters for Optimizing DC Fan Operation", DigiKey TechZone, 30 dicembre 2019. https://www.digikey.com/en/articles/important-parameters-for-optimizing-dc-fan-operation
- DigiKey, "A thermal management example (part one)". https://forum.digikey.com/t/a-thermal-management-example-part-one/13243
- F. A. Morrison, Michigan Technological University, "Typical values of heat transfer coefficient" (da Incropera et al.). https://pages.mtu.edu/~fmorriso/cm3120/typical_values_heat_transfer_coefficient.pdf
- University of New Mexico, ECE321, Lecture 13 (potenza dinamica CMOS). https://www.unm.edu/~pzarkesh/ECE321/lectures/lecture13.pdf
- University of Cambridge, Computer Laboratory, *System on Chip Design*, note su DVFS. https://www.cl.cam.ac.uk/teaching/1516/SysOnChip/sp2-power/zhp6fdfdbef0.html
- A. Ertl, TU Wien, "Deskmini B860 and Core Ultra 5 225" (misure di consumo, con dati di c't). https://www.complang.tuwien.ac.at/anton/deskmini-b860.html

**Testate tecniche e altre fonti**
- Engadget, "Intel NUC review: a little desktop PC that holds big promise", marzo 2013. https://www.engadget.com/2013-03-23-intel-nuc-review.html
- Engadget, "Intel Compute Stick review: nothing more than a prototype for now", maggio 2015. https://www.engadget.com/2015-05-30-intel-compute-stick-review.html
- Tom's Hardware, "Intel Compute Stick Review", 2015. https://www.tomshardware.com/reviews/intel-compute-stick,4126-14.html
- Tom's Hardware, "The Mini-ITX Mainboard is 10 Years Old", 2011. https://www.tomshardware.com/news/via-mini-itx-mainboard-motherboard-nano,14127.html
- HotHardware, "Shuttle's SV24 Mini Barebones System", 2001. https://hothardware.com/reviews/shuttles-sv24-mini-barebones-system?page=1
- DigiTimes, "The Small-Form-Factor trend: From concept to convergence", 27 gennaio 2005. https://apps.digitimes.com/news/a20050127PR209.html
- Low End Mac, "Mac mini (Early 2005)". https://lowendmac.com/mini/index.html
- H. Oakley, "A brief history of the Mac mini", *The Eclectic Light Company*, 11 gennaio 2025. https://eclecticlight.co/2025/01/11/a-brief-history-of-the-mac-mini/
- H. Oakley, "Explainer: Unified memory", *The Eclectic Light Company*, 2021. https://eclecticlight.co/2021/10/23/explainer-unified-memory/
- MacRumors, "Mac mini" (roundup aggiornato a settembre-ottobre 2026). https://www.macrumors.com/roundup/mac-mini/
- R. Edmonds, "Intel's NUC is dead and its replacements are a mess", XDA Developers, 30 gennaio 2026. https://www.xda-developers.com/after-intel-nuc-mini-pc-market-mess/
- ServeTheHome, "Perfect Project TinyMiniMicro: Pushing a 1L PC as a Server Concept". https://www.servethehome.com/perfect-project-tinyminimicro-pushing-a-1l-pc-as-a-server-concept-intel-hp-sabrent-crucial/
- ServeTheHome, "Introducing Project TinyMiniMicro: Home Lab Revolution". https://www.servethehome.com/introducing-project-tinyminimicro-home-lab-revolution/
- Notebookcheck, "AMD Ryzen AI Max+ 395 Analysis – Strix Halo to rival 7945HX", 2025. https://www.notebookcheck.net/AMD-Ryzen-AI-Max-395-Analysis-Strix-Halo-to-rival-7945HX-Laptop.963274.0.html
- Notebookcheck, "Thunderbolt 5 Peladn Link S-3 eGPU performance compared with OCuLink and native desktop system", 3 ottobre 2025. https://www.notebookcheck.net/Thunderbolt-5-Peladn-Link-S-3-eGPU-performance-compared-with-OCuLink-and-native-desktop-system.1130786.0.html
- Tom's Hardware, "OCuLink outpaces Thunderbolt 5 in Nvidia RTX 5070 Ti tests", 2025. https://www.tomshardware.com/pc-components/gpus/oculink-outpaces-thunderbolt-5-in-nvidia-rtx-5070-ti-tests-latter-up-to-14-percent-slower-on-average-in-gaming-benchmarks
- Hackaday, "PCIe For Hackers: External PCIe And OCuLink", 13 dicembre 2023. https://hackaday.com/2023/12/13/pcie-for-hackers-external-pcie-and-oculink
- LinuxLinks, "Minisforum M2 – Intel Panther Lake mini PC running Linux – Power Consumption", 29 maggio 2026. https://www.linuxlinks.com/minisforum-m2-intel-panther-lake-mini-pc-running-linux-power-consumption/3/
- Wikipedia, "Panther Lake (microprocessor)" (usata come punto di partenza, verificata con altre fonti). https://en.wikipedia.org/wiki/Panther_Lake_(microprocessor)
- HardwareZone, "Intel Core Ultra series 3 unpacked: Can Panther Lake on Intel 18A secure Intel's future?", 2026. https://www.hardwarezone.com.sg/pc/laptops/core-ultra-series-3-panther-lake-intel-18a-xe3-gpu-details
- Club386, "Intel Core Ultra Series 3 Panther Lake review", 2026. https://www.club386.com/intel-core-ultra-series-3-panther-lake-review/
- TechPowerUp, "AMD Announces Ryzen AI 400 Series 'Gorgon Point' Mobile Processors", gennaio 2026. https://www.techpowerup.com/344730/amd-announces-ryzen-ai-400-series-gorgon-point-mobile-processors
- Tom's Hardware, "AMD's Ryzen AI 400 series includes the first Copilot+ desktop CPU", gennaio 2026. https://www.tomshardware.com/pc-components/cpus/amds-ryzen-ai-400-series-includes-the-first-copilot-desktop-cpu-team-red-refreshes-zen-5-apus-and-strix-halo
- TweakTown, "AMD's Ryzen AI Halo AI mini PC launches in the US with 128GB memory and a $3,999 price tag", 2026. https://www.tweaktown.com/news/112183/amds-ryzen-ai-halo-ai-mini-pc-launches-in-the-us-with-128gb-memory-and-a-dollars3999-price-tag/index.html
- The Register, "Nvidia GB10 Spark", 13 ottobre 2025. https://theregister.com/2025/10/13/nvidia_gb10_spark
- Engadget, "NVIDIA starts selling its $3,999 DGX Spark AI developer PC", ottobre 2025. https://engadget.com/ai/nvidia-starts-selling-its-3999-dgx-spark-ai-developer-pc-120034479.html
- Guru3D, "NVIDIA launches 64GB DGX Spark desktop AI system", 2 ottobre 2026. https://www.guru3d.com/story/idia-launches-64gb-dgx-spark-desktop-ai-system-for/
- PCWorld, "Qualcomm cancels Snapdragon Dev Kit mini PC, offers refunds", ottobre 2024. https://www.pcworld.com/article/2495827/qualcomm-cancels-snapdragon-dev-kit-mini-pc-offers-refunds.html
- J. Geerling, "Qualcomm cancels Snapdragon Dev Kit, refunds all orders", 2024. https://www.jeffgeerling.com/blog/2024/qualcomm-cancels-snapdragon-dev-kit-refunds-all-orders/
- The Register, "Raspberry Pi hikes prices again, barely a month after the last round", 3 novembre 2026. https://www.theregister.com/personal-tech/2026/11/03/raspberry-pi-hikes-prices-again-barely-a-month-after-the-last-round/5307004
- Tom's Hardware (via Yahoo Tech), "Raspberry Pi 5 price hike means the 16GB model now costs three times what it did at launch", 2026. https://tech.yahoo.com/computing/articles/raspberry-pi-5-price-hike-230000118.html
- Notebookcheck, "DDR5 RAM stays near $440 as TrendForce sees 2028 drop", 2026. https://www.notebookcheck.net/DDR5-RAM-stays-near-440-as-TrendForce-sees-2028-drop.1470130.0.html
- Tom's Hardware, "AMD's future 'Medusa Halo' APUs could use LPDDR6 RAM", 2026 (indiscrezioni). https://www.tomshardware.com/pc-components/cpus/amds-future-medusa-halo-apus-could-use-lpddr6-ram-new-leak-suggests-ryzen-ai-max-500-series-could-have-80-percent-more-memory-bandwidth
