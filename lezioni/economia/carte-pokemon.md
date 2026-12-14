---
title: "Carte Pokémon"
description: "Il valore monetario delle carte del Pokémon Trading Card Game dal 1996 a dicembre 2026: storia del gioco, rarità e prime edizioni, bolle e boom, vendite record, grading e popolazioni, mercato secondario, indici e strumenti di prezzo, scraping e API, bot e scalping, prodotti sigillati, falsi e frodi, carte giapponesi e inglesi, fattori economici e dibattito sulla bolla."
materia: economia
tags: [collezionismo, carte-collezionabili, pokemon, beni-da-collezione, bolle-speculative, grading, mercato-secondario, scraping, bot, scalping, contraffazione, investimenti-alternativi]
livello: intermedio
creata: 2026-12-11
aggiornata: 2026-12-11
prerequisiti: ["[[ebay]]", "[[vinted]]"]
---

> [!abstract] In sintesi
> Le carte del **Pokémon Trading Card Game**, nate in Giappone nel 1996 come gioco per bambini,
> sono diventate in trent'anni uno dei mercati da collezione più grandi e volatili del mondo. Una
> carta stampata in poche decine di copie, la Pikachu Illustrator, è stata venduta all'asta il 16
> febbraio 2026 per 16,49 milioni di dollari; nello stesso anno la casa produttrice ha stampato circa
> 10 miliardi di carte. Capire perché due pezzi di cartoncino quasi identici possano valere 5 euro o
> un milione richiede di mettere insieme rarità e varianti di stampa, la certificazione dello stato
> (*grading*), la psicologia della nostalgia e della speculazione, il funzionamento dei mercati
> secondari, gli strumenti che misurano i prezzi (spesso alimentati dallo *scraping*), i bot che
> svuotano gli scaffali al momento del rifornimento e le frodi che prosperano dove girano molti soldi.
> La lezione ricostruisce questo mercato dalle origini a dicembre 2026 e si chiude sul dibattito
> aperto: bolla o nuovo asset da collezione?

> [!warning] Non è una consulenza finanziaria
> Questa lezione ha scopo informativo e di studio. Non contiene consigli di investimento: i prezzi
> citati sono esempi storici, datati, e i mercati da collezione sono illiquidi, opachi e soggetti a
> forti cali.

## Perché è importante

Chi è stato bambino tra la fine degli anni Novanta e i primi Duemila ricorda le buste di carte
Pokémon, gli scambi in cortile e il Charizard olografico che qualcuno custodiva come un tesoro.
Trent'anni dopo quel ricordo è diventato un prezzo: nelle aste del 2026 un Charizard della prima
tiratura inglese in condizioni perfette ha superato il milione di dollari, e ogni nuova espansione
viene presa d'assalto da collezionisti adulti, rivenditori e programmi automatici.

Studiare questo mercato serve a molte cose oltre la curiosità.

- È un **laboratorio di economia dei beni da collezione**: oggetti senza flussi di cassa (non danno
  dividendi né interessi) il cui prezzo dipende solo da quanto altri saranno disposti a pagarli. È il
  caso ideale per capire scarsità, domanda guidata dalla nostalgia e dinamiche di bolla.
- Mostra come si costruisce la **fiducia in un mercato opaco**: chi compra una carta da 10.000 euro
  online non può toccarla. Il *grading* delle società di certificazione è una risposta al problema
  dell'informazione asimmetrica, con i suoi costi e le sue distorsioni.
- È un caso di studio di **economia digitale**: prezzi raccolti automaticamente dai siti
  (*scraping*), API ufficiali chiuse agli sviluppatori, bot che comprano in pochi secondi, leggi che
  inseguono la tecnologia.
- Tocca **questioni sociali**: un prodotto pensato per i bambini che diventa inaccessibile a loro, il
  confine tra gioco e azzardo, i furti nei negozi, le truffe con carte false.

## Prerequisiti

Non servono conoscenze tecniche. Alcuni concetti vengono ripresi da altre lezioni:

- dalla lezione su [[ebay|eBay]], il funzionamento delle **aste online** e dei sistemi di reputazione,
  e il ruolo di eBay nel collezionismo (TCGplayer, Goldin);
- dalla lezione su [[vinted|Vinted]], i concetti di **mercato a due versanti**, **costi di
  transazione** e **asimmetria informativa**, e le regole fiscali europee sulle vendite online (DAC7);
- dalla lezione sull'[[sp-500|S&P 500]], l'idea di **indice di prezzo**, di rendimento composto e di
  bolla speculativa (i confronti tra carte e Borsa sono frequenti nel dibattito);
- dalla lezione sugli [[agenti-ia|agenti IA]], il tema degli agenti software che navigano e comprano
  online.

Ogni concetto economico necessario viene comunque richiamato in breve quando serve.

## 1. Il gioco e le sue origini

### 1.1 Dal Game Boy al cartoncino

I Pokémon nascono come videogiochi: *Pokémon Rosso* e *Verde* escono in Giappone per Game Boy il 27
febbraio 1996. Pochi mesi dopo, il **20 ottobre 1996**, la casa editrice giapponese **Media Factory**
pubblica il gioco di carte, sviluppato da **Creatures Inc.** (tra i progettisti Tsunekazu Ishihara,
Kouichi Ooyama e Takumi Akabane). Il primo set giapponese comprende i 150 Pokémon originali ed è
l'unico senza un simbolo di espansione.

Il **gioco di carte collezionabili** (*trading card game*, abbreviato **TCG**) ha una caratteristica
economica decisiva: le carte non si comprano una per una, ma in **buste sigillate** (*booster packs*)
con un contenuto in parte casuale. Alcune carte sono comuni, altre rare. Per completare la collezione
o trovare la carta desiderata bisogna comprare molte buste, oppure **scambiare** e **comprare singole
carte** da altri giocatori. Da questa casualità nasce, fin dal primo giorno, il **mercato secondario**.

> [!note] Definizione
> **Gioco di carte collezionabili** (*trading card game*, TCG): gioco in cui ogni giocatore costruisce
> il proprio mazzo con carte acquistate in confezioni a contenuto casuale, scambiate o comprate
> singolarmente. La distribuzione casuale delle carte rare crea scarsità, collezionismo e un mercato
> secondario. Il capostipite è *Magic: The Gathering* (1993).

### 1.2 Wizards of the Coast e l'arrivo in Occidente

In Occidente il gioco viene licenziato a **Wizards of the Coast** (WotC), la società americana che
pubblicava già *Magic*. Il **Base Set** inglese esce negli Stati Uniti il **9 gennaio 1999**,
preceduto da un piccolo pacchetto dimostrativo nel 1998. Nel settembre 1999 Wizards viene comprata
da **Hasbro**. Le carte arrivano anche in Europa e in Italia, in edizioni tradotte (le prime italiane
sono del 2000). L'era WotC dura circa cinque anni e comprende i set più cari a dicembre 2026: Base Set,
Jungle, Fossil, Team Rocket, Gym Heroes, Gym Challenge, i set Neo.

### 1.3 The Pokémon Company e l'era moderna

Nel 2001 Nintendo crea **Pokémon USA** per riprendersi i diritti di licenza. Nel **giugno 2003** la
pubblicazione passa da Wizards a The Pokémon Company, con effetto dall'estate 2003 (Wizards fece poi
causa a Nintendo; la vertenza si chiuse con un accordo extragiudiziale). In Giappone, The Pokémon
Company (che assume questo nome nell'ottobre 2000) subentra a Media Factory come editore già dal
2000, mentre Media Factory continua a curare la distribuzione per anni. Nel 2009 Pokémon USA e
Pokémon UK si fondono in **The Pokémon Company International** (TPCi), che gestisce il gioco fuori
dall'Asia.

Da allora il gioco non si è mai fermato: nuove espansioni ogni pochi mesi, un circuito competitivo con
i Campionati mondiali (dal 2004 organizzati sotto Pokémon USA), una versione per smartphone
(*Pokémon TCG Pocket*, uscita il 30 ottobre 2024). Il dato che conta per l'economia del collezionismo
è la **scala della produzione**:

- a fine marzo 2026 The Pokémon Company dichiarava di aver prodotto **oltre 85 miliardi di carte**
  dal 1996;
- nell'esercizio aprile 2024-marzo 2025 ne aveva stampate circa **10,2 miliardi**, e una cifra
  simile (circa 10 miliardi) nell'esercizio successivo: più del 10% di tutte le carte mai prodotte in
  un solo anno;
- nel maggio 2021 il totale storico era di circa 34 miliardi: in cinque anni la produzione cumulata è
  più che raddoppiata.

Questi numeri sono la prima chiave per capire i prezzi: le carte moderne **non sono scarse in
assoluto**. Ciò che è scarso sono alcune carte specifiche, alcune tirature e, soprattutto, le copie
in condizioni perfette.

```mermaid
timeline
    title Tappe del gioco di carte Pokémon
    1996 : 20 ottobre, Media Factory pubblica il gioco in Giappone
    1999 : 9 gennaio, Base Set inglese di Wizards of the Coast
         : Pokémania, divieti nelle scuole e causa per gioco d'azzardo
    2003 : La pubblicazione passa da Wizards a The Pokémon Company
    2009 : Nasce The Pokémon Company International
    2016 : Pokémon GO e ventesimo anniversario, ritorno di interesse
    2020-2021 : Boom della pandemia, Logan Paul, Pikachu Illustrator a 5,275 milioni
    2022-2023 : Correzione dei prezzi
    2025 : Prismatic Evolutions, scaffali vuoti, record di grading
    2026 : Illustrator a 16,49 milioni, trentennale, Charizard oltre il milione
```

### 1.4 Come si vendono le carte

Le carte arrivano al pubblico in vari formati: buste singole, **box** da molte buste (*booster box*),
confezioni regalo, **Elite Trainer Box** (ETB, una scatola con buste e accessori). Le buste inglesi
contengono di norma 10 carte e un box inglese 36 buste; le buste giapponesi delle serie principali ne
contengono 5 e un box giapponese 30 buste. Ogni set ha più **livelli di rarità**, indicati da un
simbolo sulla carta (cerchio per le comuni, rombo per le non comuni, stella per le rare) e, nelle
serie moderne, da sigle e trattamenti speciali: carte olografiche (*holo*), a tutta illustrazione
(*full art*), *Illustration Rare* e *Special Illustration Rare* (SIR), le più ricercate dei set
recenti.

Le probabilità di trovare una certa rarità in una busta si chiamano **pull rate**. The Pokémon Company
non le pubblica ufficialmente: i collezionisti le stimano aprendo centinaia di buste e mettendo
insieme i dati.

## 2. Che cosa rende una carta preziosa

Il prezzo di una carta dipende da quattro famiglie di fattori: **quante copie esistono** (rarità e
tiratura), **in che stato sono** (conservazione e grading), **quanto la carta è desiderata**
(personaggio, artista, nostalgia, importanza storica) e **chi è disposto a pagarla in quel momento**
(liquidità, speculazione). Questo capitolo tratta i primi tre.

### 2.1 Rarità stampata e rarità reale

La **rarità stampata** è quella indicata dal simbolo sulla carta. La **rarità reale** è il numero di
copie che esistono davvero sul mercato in un certo stato. Le due cose divergono molto: una carta
"rara" di un set stampato in enormi quantità può essere più comune di una "non comune" di un set
vecchio, e quasi tutte le carte degli anni Novanta sono andate perdute, rovinate da tasche, elastici
e partite.

> [!note] Definizione
> **Rarità reale** (o scarsità effettiva): numero di copie di una carta che sopravvivono e sono
> disponibili sul mercato in un dato stato di conservazione. È la scarsità che conta per il prezzo,
> e dipende da tiratura, tasso di sopravvivenza, condizioni e numero di copie già certificate.

### 2.2 Le prime tirature: 1st Edition, shadowless, unlimited

Le carte più costose dell'era WotC sono quelle delle **prime tirature** del Base Set inglese, che si
distinguono per piccoli dettagli di stampa:

- **1st Edition** (*prima edizione*): le carte delle prime tirature portano un **timbro "Edition 1"**
  a sinistra, sotto l'illustrazione. Il timbro fu usato nei set WotC fino ai primi anni Duemila (le
  fonti indicano Neo Destiny, 2002, come ultimo set inglese con prima edizione); con il passaggio a
  The Pokémon Company le prime edizioni inglesi cessarono.
- **Shadowless** (*senza ombra*): tiratura di transizione, senza timbro, in cui il riquadro
  dell'illustrazione **non ha l'ombra** rossa o grigia a destra; la riga del copyright include
  "99" (© 1995, 96, 98, 99 Nintendo). Fu stampata in quantità ridotte.
- **Unlimited** (*illimitata*): le tirature successive, le più comuni, con l'ombra attorno
  all'illustrazione, testi più marcati e copyright senza "99".
- **4th Print**: tiratura stampata nel Regno Unito nel 2000, quasi identica all'Unlimited ma con il
  copyright "1999-2000 Wizards"; più rara e più cara dell'Unlimited.

Wizards non ha mai pubblicato i numeri delle tirature: tutte le stime che circolano sono ricostruzioni
dei collezionisti, e sono in disaccordo tra loro. Le popolazioni dei certificatori danno però
un'idea delle proporzioni: secondo dati riportati nel 2026, PSA aveva certificato oltre 100.000
Charizard Unlimited e circa 14.500 Charizard Shadowless; i Charizard 1st Edition certificati erano
circa 5.000.

In Giappone la prima tiratura del 1996 non aveva il timbro della prima edizione: si riconosce invece
perché alcune carte **mancano del simbolo di rarità** in basso a destra (le cosiddette carte *No
Rarity*). Un Charizard *No Rarity* in CGC 10 è stato venduto da Heritage Auctions per 57.500 dollari
nel settembre 2023, contro 2.520 dollari per un Charizard giapponese normale nello stesso voto due
mesi dopo: un rapporto di oltre 20 a 1 per una differenza di un simbolo.

### 2.3 Promo, premi e trofei

All'estremo della scarsità ci sono carte **mai vendute nei negozi**:

- La **Pikachu Illustrator** fu data come premio ai vincitori di concorsi di illustrazione organizzati
  dalla rivista per ragazzi *CoroCoro Comic* tra il 1997 e il 1998. È disegnata da Atsuko Nishida,
  autrice del design originale di Pikachu, ed è l'unica carta con la scritta "Illustrator" al posto di
  "Trainer". Le fonti più citate parlano di **39 copie** distribuite; il numero esatto in circolazione
  è discusso. Una sola copia ha ricevuto il voto PSA 10.
- Le **carte trofeo** consegnate ai vincitori dei tornei ufficiali, giapponesi e mondiali.
- Le **carte telefoniche** giapponesi a tema Pokémon degli anni Novanta, nate come gadget.
- Le carte dei concorsi di disegno moderni, come le **Pikachu Art Academy** del 2015.

Queste carte hanno una tiratura minuscola e documentata, una storia da raccontare e un acquirente
ideale (il grande collezionista) con disponibilità quasi illimitate: sono il segmento dove nascono i
record.

### 2.4 La domanda: personaggi, artisti, nostalgia

A parità di rarità, alcuni Pokémon valgono molto più di altri. **Charizard** è il re del mercato
vintage: era la carta più potente e spettacolare del Base Set e il desiderio di un'intera
generazione. **Pikachu** è il simbolo del marchio. Tra le carte moderne dominano **Umbreon** e gli
altri Eevee (le "Eeveeluzioni"), **Gengar**, **Mew** e **Mewtwo**. Conta anche l'**artista**: le
carte moderne a illustrazione intera vengono collezionate come piccole opere d'arte.

Su tutto pesa la **nostalgia**: chi aveva dieci anni nel 1999 ne ha circa 37 nel 2026, è entrato
nell'età di maggiore capacità di spesa e ricompra i simboli della propria infanzia. Il capitolo 12 riprende
questo punto.

## 3. Bolle e boom: una storia economica

> [!warning] Storia recentissima
> Le sezioni 3.6 e 3.7 riguardano fatti degli ultimi due anni, fino a dicembre 2026. I prezzi in
> questo mercato cambiano molto in pochi mesi, e molte cifre circolano attraverso piattaforme e
> venditori che hanno un interesse commerciale. Le dichiarazioni delle aziende e dei venditori non
> sono valutazioni indipendenti.

### 3.1 1999-2000: la Pokémania

Nel 1999 negli Stati Uniti le carte Pokémon diventano un fenomeno di costume. Centinaia di scuole le
vietano perché distraggono gli alunni e provocano litigi e furti. Nel settembre 1999 uno studio
legale presenta a San Diego una **causa collettiva** contro Nintendo of America, Wizards of the
Coast e 4Kids Entertainment sostenendo che il gioco sia una forma illegale di **gioco d'azzardo**: si
paga per comprare buste in cui le carte rare, più preziose, sono inserite a caso. Il giornalista
David Plotz, su *Slate* nel novembre 1999, descrive le buste comprate dai bambini "come biglietti
della lotteria". Nintendo rispondeva che cause simili contro i produttori di figurine sportive non
avevano avuto successo.

> [!warning] Da verificare
> Le fonti consultate documentano la presentazione della causa del settembre 1999, ma non il suo
> esito. Cause analoghe contro i produttori di figurine sportive degli anni Novanta, basate sulla
> stessa teoria dell'azzardo, non avevano portato a condanne.

Quella polemica anticipa un tema che resta aperto nel 2026 (capitolo 13): la struttura a sorpresa
delle buste somiglia a una lotteria, e il valore monetario delle carte rare rende l'analogia più
stretta.

Come tutte le mode, la Pokémania si sgonfia nei primi anni Duemila: i bambini crescono, le carte
finiscono negli scatoloni. Proprio quella fase di disinteresse è all'origine della scarsità futura:
milioni di carte vengono rovinate, perse o buttate.

### 3.2 La quiete (2003-2015)

Per oltre un decennio il gioco continua a vendere a un pubblico di giocatori e collezionisti, ma le
carte vecchie hanno valori modesti e il mercato è di nicchia. Le prime edizioni del Base Set sono
apprezzate dagli appassionati, non dagli investitori.

### 3.3 2016: Pokémon GO e il ventesimo anniversario

Nel 2016 due eventi riportano i Pokémon al centro: il gioco per smartphone **Pokémon GO**
(luglio 2016) e il **ventesimo anniversario** della serie. Nel Regno Unito The Pokémon Company
International dichiarò per il 2016 una crescita delle vendite del marchio del 285% contro un mercato
del giocattolo cresciuto del 6%, con le vendite di carte raddoppiate; in Germania, nella settimana di
Natale 2016, le vendite del gioco di carte crebbero del 190,6% sull'anno precedente. Le fonti non
permettono di separare l'effetto di Pokémon GO da quello dell'anniversario, ma il 2016 è
ricordato come l'inizio del ritorno dei collezionisti adulti.

### 3.4 2020-2021: la pandemia e Logan Paul

Il vero salto avviene con la **pandemia**. Chiusi in casa, con risparmi accumulati, sussidi e tempo
libero, molti adulti riscoprono le collezioni d'infanzia. A questo si somma l'effetto degli
**influencer**. Nell'ottobre 2020 lo youtuber **Logan Paul** apre in diretta un **box sigillato di
prima edizione del Base Set** comprato per circa 200.000 dollari: la diretta raccoglie circa 300.000
spettatori e la registrazione milioni di visualizzazioni. Secondo StockX, nelle settimane successive
gli scambi di carte Pokémon sulla piattaforma crebbero del 300%.

Il 2021 è l'anno della frenesia:

- a **febbraio 2021** la promozione del 25° anniversario con le carte nei menu per bambini di
  **McDonald's** negli Stati Uniti viene presa d'assalto da adulti e rivenditori, che comprano i menu
  in blocco per rivendere le carte su eBay; McDonald's invita i ristoranti a limitare gli acquisti;
- a **maggio 2021**, dopo un'aggressione nel parcheggio di un negozio Target a Brookfield
  (Wisconsin) ai danni di un cliente che aveva appena comprato carte, **Target sospende la vendita in
  negozio** di carte Pokémon e sportive (dal 14 maggio 2021, solo online);
- sempre nel 2021 in Giappone i grandi Pokémon Center smettono di vendere in negozio le carte nuove e
  passano a sistemi a **lotteria** per gli acquisti online;
- il **22 luglio 2021** Logan Paul compra a Dubai la Pikachu Illustrator **PSA 10** per **5.275.000
  dollari** (4 milioni in contanti più una Pikachu Illustrator PSA 9 comprata apposta per 1.275.000
  dollari): Guinness la riconosce come la carta Pokémon più cara venduta in una trattativa privata.

### 3.5 2022-2023: la correzione

Dopo il picco del 2021 i prezzi scendono. Gli indici costruiti dagli appassionati (sezione 6.3) mostrano
per le carte vintage una correzione profonda tra il 2021 e l'inizio del 2023: secondo un indice
vintage con base 100 a gennaio 2020, il valore sarebbe salito a circa 350 nel febbraio 2021 per poi
scendere intorno a 140 all'inizio del 2023. Sono stime di fonti non ufficiali, ma concordano sul
fatto che chi aveva comprato al picco perse una parte importante del valore.

Il simbolo di quella fase è un episodio del gennaio 2022: Logan Paul aveva annunciato a dicembre 2021
di aver comprato per **3,5 milioni di dollari** una cassa di sei box sigillati di prima edizione,
autenticata da una società di carte sportive (Baseball Card Exchange). Aperta davanti alle
telecamere, la cassa conteneva buste di **G.I. Joe**: un falso. La società annunciò che avrebbe smesso
di autenticare prodotti Pokémon.

### 3.6 2024-2025: il nuovo boom delle carte moderne

Dal 2024 la domanda riparte, questa volta trainata anche dalle **carte moderne** e dai **prodotti
sigillati**. Il caso emblematico è **Prismatic Evolutions**, set inglese dedicato a Eevee uscito il
**17 gennaio 2025**: le Elite Trainer Box, vendute al dettaglio intorno ai 50 dollari, spariscono dagli
scaffali e dai siti in pochi minuti, rubate dai bot e dai rivenditori. Il 15 gennaio 2025 TPCi
dichiara di stare stampando di più "il più rapidamente possibile" e promette rifornimenti; a marzo
2025, dopo un lancio online disastroso di un altro set, ripete l'impegno a massimizzare la produzione.
La carta simbolo del set, l'Umbreon ex Special Illustration Rare, arriva a valere sul mercato
secondario intorno ai 1.500 dollari nei momenti di picco (stime dei siti di prezzi, variabili).

Il 2025 è anche l'anno record del **grading** (capitolo 4): secondo i dati GemRate le principali società
hanno certificato 26,8 milioni di carte, con le carte da gioco (soprattutto Pokémon) quasi raddoppiate
rispetto al 2024.

### 3.7 2026: il trentennale e i record

Il 2026, anno del trentesimo anniversario della serie (27 febbraio) e del gioco di carte (ottobre),
porta i prezzi più alti della storia:

- **16 febbraio 2026**: la Pikachu Illustrator PSA 10 di Logan Paul viene venduta da **Goldin**, dopo
  un'asta online di oltre quaranta giorni, per **16.492.000 dollari** compresa la commissione del
  compratore (offerta vincente 13,3 milioni). Guinness la certifica come la carta collezionabile più
  cara mai venduta all'asta, di qualunque tipo.
- **metà febbraio 2026**: un Charizard 1st Edition PSA 10 estratto nella diretta di Logan Paul del 2020
  viene venduto da Goldin per **954.800 dollari**.
- **8 ottobre 2026**: un altro Charizard 1st Edition PSA 10 chiude all'asta su ALT a **1.385.274
  dollari** (risultato annunciato dal collezionista Jeremy Padawer, con il pagamento ancora da
  confermare al momento dell'annuncio); il **23 ottobre** su Fanatics Collect un Charizard 1st
  Edition Shadowless PSA 10 chiude a **1.380.000 dollari**, e una **carta telefonica** giapponese del
  1997 di CoroCoro in PSA 10 viene venduta per **2.255.000 dollari**.
- **16 settembre 2026** esce in tutto il mondo il set celebrativo **30th Celebration**, con oltre 150
  carte e 30 diversi Pikachu. Chi aveva comprato in anticipo per speculare resta deluso (sezione 9.3).

Nel frattempo il fenomeno è diventato sociale: video di apertura di buste con milioni di
visualizzazioni, furti nei negozi (sezione 8.5), misure anti-bagarini in Giappone legate alla carta
d'identità nazionale (sezione 8.3). In Italia, secondo il rapporto *Insights 2025* della piattaforma
d'aste Catawiki, i lotti Pokémon venduti nel 2025 sono cresciuti di oltre il 55% rispetto al 2024 e il
valore delle vendite di circa il 60%; in Corea del Sud la piattaforma di usato Bunjang ha dichiarato
una crescita del 211% delle transazioni di carte Pokémon nel primo semestre 2026.

### 3.8 Le vendite record in sintesi

| Data | Carta | Voto | Prezzo (dollari) | Sede |
|---|---|---|---|---|
| 22 luglio 2021 | Pikachu Illustrator (1998) | PSA 10 | 5.275.000 | trattativa privata, Dubai |
| dicembre 2025 | Charizard 1st Edition, Base Set (1999) | PSA 10 | 550.000 | Heritage |
| 16 febbraio 2026 | Pikachu Illustrator (1998) | PSA 10 | 16.492.000 | Goldin |
| febbraio 2026 | Charizard 1st Edition, Base Set (1999) | PSA 10 | 954.800 | Goldin |
| 8 ottobre 2026 | Charizard 1st Edition, Base Set (1999) | PSA 10 | 1.385.274 (pagamento da confermare all'annuncio) | ALT |
| 23 ottobre 2026 | Carta telefonica CoroCoro (1997) | PSA 10 | 2.255.000 | Fanatics |
| 23 ottobre 2026 | Charizard 1st Edition Shadowless (1999) | PSA 10 | 1.380.000 | Fanatics |

I prezzi d'asta comprendono di solito la **commissione del compratore** (*buyer's premium*), una
percentuale aggiunta all'offerta vincente che va alla casa d'aste. Nel caso della Illustrator del 2026
l'offerta vincente era di 13,3 milioni e il prezzo totale di 16,492 milioni: la commissione era del
24%. È un dettaglio che cambia molto i calcoli di rendimento.

> [!example] Esempio: quanto ha reso la Pikachu Illustrator?
> Il **tasso di crescita annuo composto** (*compound annual growth rate*, CAGR) di un bene comprato a
> $P_0$ e venduto a $P_T$ dopo $T$ anni è
>
> $$r = \left(\frac{P_T}{P_0}\right)^{1/T} - 1$$
>
> dove $r$ è il rendimento medio annuo che, applicato ogni anno, porta da $P_0$ a $P_T$.
>
> Tra il 22 luglio 2021 e il 16 febbraio 2026 passano circa $T = 4{,}57$ anni.
> - Usando il prezzo totale pagato dal compratore (16,492 milioni):
>   $P_T/P_0 = 16{,}492/5{,}275 \approx 3{,}13$, quindi $r \approx 3{,}13^{1/4{,}57} - 1 \approx 28\%$
>   annuo.
> - Usando l'offerta vincente (13,3 milioni), che è più vicina a ciò che spetta al venditore prima
>   delle sue commissioni: $13{,}3/5{,}275 \approx 2{,}52$, quindi $r \approx 22\%$ annuo.
>
> A parole: un rendimento eccezionale, ma su un singolo oggetto unico al mondo, scelto *a posteriori*
> tra migliaia di carte che nello stesso periodo hanno perso valore. È l'errore classico del
> **sopravvissuto** (*survivorship bias*): guardare solo i vincitori.

Anche la volatilità è impressionante: lo stesso tipo di carta (Charizard 1st Edition PSA 10) è
passato da 550.000 dollari a dicembre 2025 a oltre 1,38 milioni a ottobre 2026, e nel solo 2026 le
copie PSA 10 sono state vendute a prezzi che variavano di più di quattro volte.

## 4. Il grading: certificare lo stato di una carta

### 4.1 Perché esiste

Il valore di una carta dipende enormemente dal suo **stato di conservazione**: un angolo ammaccato, un
graffio sull'ologramma, un'illustrazione un po' spostata rispetto ai bordi possono dimezzarne il
prezzo. Ma chi compra online non può esaminare la carta, e chi vende ha interesse a descriverla
meglio di quanto sia. È un caso da manuale di **asimmetria informativa** (concetto spiegato nella
lezione su [[vinted|Vinted]]): se il compratore non sa distinguere le carte perfette da quelle
mediocri, è disposto a pagare solo un prezzo medio, e i venditori di carte perfette escono dal mercato.

La soluzione è la **certificazione da parte di terzi**: una società indipendente esamina la carta,
ne verifica l'autenticità, le assegna un **voto** su una scala numerica e la sigilla in una custodia
di plastica rigida con un'etichetta e un numero di certificato. La custodia si chiama in gergo
**slab** ("lastra").

> [!note] Definizione
> **Grading** (*grading*, gradazione o certificazione): servizio con cui una società specializzata
> autentica una carta, ne valuta lo stato su una scala standard (di solito da 1 a 10) e la sigilla in
> una custodia antimanomissione con etichetta e numero di certificato verificabile online.

### 4.2 Le scale di voto

Le società principali sono **PSA** (*Professional Sports Authenticator*, la più grande), **CGC**
(*Certified Guaranty Company*), **BGS** (*Beckett Grading Services*), **SGC** e **TAG**. Le scale si
somigliano ma non coincidono.

- **PSA** usa una scala da 1 a 10. Il 10, **Gem Mint**, è una carta praticamente perfetta: angoli
  netti, lucentezza originale, nessuna macchia, al massimo una minima imperfezione di stampa, e una
  **centratura** sul fronte entro circa 55/45-60/40 (cioè i bordi opposti non possono differire più di
  così) e sul retro entro 75/25. Il 9, **Mint**, ammette un solo piccolo difetto. Tra 2 e 9 esistono
  mezzi voti; **non esiste un PSA 9,5**: dal 9 si passa direttamente al 10. Un'etichetta
  "Authentic" certifica solo l'autenticità senza voto, e i **qualificatori** come *OC* (*off-center*,
  fuori centro) segnalano difetti specifici.
- **BGS** assegna quattro **sotto-voti** (centratura, angoli, bordi, superficie) con mezzi punti; il
  "Pristine 10" ammette un sotto-voto a 9,5, mentre il **Black Label** richiede quattro 10 ed è
  rarissimo.
- **CGC** usa come gradino più alto il **Pristine 10**, sopra il Gem Mint 10.

### 4.3 La popolazione

Ogni società pubblica un **rapporto di popolazione** (*population report*, in gergo *pop*): quante
copie di ciascuna carta ha certificato, voto per voto. È il dato che trasforma la rarità reale in un
numero.

> [!example] Esempio: il Charizard 1st Edition
> A dicembre 2025 PSA aveva certificato 4.993 Charizard 1st Edition del Base Set; solo **124** avevano
> ottenuto il 10 (circa il 2,5%). È questo rapporto, non la rarità stampata, a spiegare perché un PSA 10
> valga centinaia di migliaia di dollari e un PSA 7 una frazione di quella cifra. Della Pikachu
> Illustrator esiste un solo PSA 10: popolazione 1.

La popolazione però **non è fissa**. Se una carta vale molto, la gente invia altre copie a certificare,
e chi ha un 9 può farla rivalutare sperando nel 10. Per le carte moderne, che escono dalle buste già
in ottimo stato, la popolazione dei 10 cresce in fretta: secondo SI, nel 2025 PSA ha emesso quasi 6
milioni di PSA 10 su carte Pokémon, con un tasso di 10 (*gem rate*) intorno al 50%. In formula:

$$N_{10} = N_{\text{cert}} \cdot g$$

dove $N_{10}$ è il numero di copie con voto 10, $N_{\text{cert}}$ il numero di copie certificate e $g$
il *gem rate*, la frazione di copie che ottiene il 10. Per il Charizard 1st Edition $g \approx 0{,}025$ e
$N_{\text{cert}}$ cresce lentamente perché le copie sono poche; per una carta moderna $g$ può essere
0,5 e $N_{\text{cert}}$ cresce di migliaia al mese. Il 10 di una carta moderna è quindi un segnale di
scarsità molto più debole.

### 4.4 L'effetto sul prezzo

Il voto agisce sul prezzo in modo fortemente **non lineare**: il passaggio da 9 a 10 può moltiplicare
il valore, mentre quello da 6 a 7 cambia poco. Conta anche **chi** ha dato il voto: secondo un'analisi
di mercato dell'ottobre 2026, un Charizard 1st Edition in **CGC 10** è stato venduto da Heritage per
81.250 dollari nell'aprile 2026, mentre un PSA 10 della stessa carta era stato venduto a febbraio per
954.800 dollari. La carta è la stessa; cambia l'etichetta, cioè la reputazione del certificatore, la
storia del pezzo e la profondità del mercato di quel tipo di custodia.

Per un privato la decisione di far certificare una carta è un calcolo di **valore atteso**.

$$\mathbb{E}[\Pi] = \sum_{g} q_g \, P_g \; - \; P_{\text{raw}} \; - \; c$$

dove $q_g$ è la probabilità che la carta ottenga il voto $g$, $P_g$ il prezzo di mercato della carta
con quel voto, $P_{\text{raw}}$ il prezzo della carta non certificata (a cui si rinuncia) e $c$ il costo
totale del grading (tariffa, spedizioni, assicurazione, tempo).

> [!example] Esempio svolto (numeri ipotetici)
> Una carta moderna vale 40 € non certificata. Si stima: probabilità di PSA 10 = 40%, di PSA 9 = 45%,
> di 8 o meno = 15%. Prezzi: PSA 10 = 150 €, PSA 9 = 55 €, PSA 8 = 35 €. Costo del grading con
> spedizioni: 30 €.
>
> $$\mathbb{E}[\Pi] = 0{,}40 \cdot 150 + 0{,}45 \cdot 55 + 0{,}15 \cdot 35 - 40 - 30 = 90 - 70 = +20 \text{ €}$$
>
> Conviene, in media. Ma se migliaia di persone fanno lo stesso calcolo e inviano la stessa carta, la
> popolazione dei 10 esplode e il prezzo del PSA 10 scende, per esempio a 90 €:
>
> $$0{,}40 \cdot 90 + 0{,}45 \cdot 55 + 0{,}15 \cdot 35 - 70 = 66 - 70 = -4 \text{ €}$$
>
> Il guadagno sparisce. È un meccanismo di **equilibrio**: i profitti facili del grading tendono ad
> annullarsi man mano che tutti li sfruttano.

### 4.5 L'industria del grading

Il grading è diventato un'industria di massa, e molto concentrata.

- Secondo i dati GemRate, nel **2025** le principali società hanno certificato **26,8 milioni** di
  carte; PSA da sola **19,26 milioni** (circa il 72%), CGC **4,92 milioni** (circa il 18%). Le carte
  sportive sono calate, quelle da gioco e non sportive sono quasi raddoppiate (+95%).
- PSA fa parte del gruppo **Collectors**, che possiede anche SGC (acquisita all'inizio del 2024) e, dal
  15 dicembre 2025, **Beckett**. Secondo GemRate, nella settimana dell'annuncio PSA valeva oltre il 75%
  dei pezzi certificati, CGC poco più del 18%, Beckett quasi il 3%: con l'acquisizione, Collectors
  controlla di fatto la grande maggioranza del mercato.
- Il boom ha prodotto un ingorgo: a giugno 2026 PSA ha sospeso i livelli di servizio più economici
  (*Value*) per un arretrato di oltre 10 milioni di carte; le tariffe per carta vanno, a seconda del
  livello e del valore dichiarato, da qualche decina a centinaia di dollari, e sono aumentate nel
  2026.
- In alcuni mesi del 2025 le carte Pokémon hanno rappresentato "ben oltre il 60%" delle carte
  ricevute da PSA. Nel dicembre 2025 la carta più inviata è stata un **Pikachu della promozione
  McDonald's giapponese del 2025**, certificato circa 58.000 volte in un mese.

La concentrazione solleva una domanda economica: il valore di molte carte dipende dall'etichetta di
un'unica società, che ne stabilisce le regole, le tariffe e i tempi. È una forma di **rischio di
intermediario**.

## 5. Dove si comprano e si vendono le carte

### 5.1 I marketplace

- **eBay** è la piazza principale per le carte di valore medio-alto, sia ad asta sia a prezzo fisso
  (la lezione su [[ebay|eBay]] ne descrive la strategia nel collezionismo). Nel 2022 ha comprato
  **TCGplayer**, il grande marketplace statunitense delle carte da gioco singole (annuncio
  nell'agosto 2022, valore fino a circa 295 milioni di dollari, chiusura il 31 ottobre 2022), e nel
  maggio 2024 la casa d'aste **Goldin** (che Collectors aveva comprato nel 2021), cedendo a PSA il
  proprio caveau di custodia delle carte.
- **Cardmarket** è il riferimento europeo. Nato a Berlino nel 2007 come mercato di carte di *Magic*,
  ha unificato nel 2017 i mercati dei principali giochi. Nel 2021 contava quasi 500.000 utenti in 30
  paesi e circa 100 milioni di offerte, e tratteneva una **commissione del 5%** sul prezzo finale di
  ogni vendita (nessuna pubblicità). Il suo fondatore osservava allora che il 90% delle carte singole
  si vende per pochi centesimi: il mercato delle carte è fatto di una massa di oggetti quasi privi di
  valore e di una piccola coda di pezzi preziosi.
- In **Giappone** dominano Mercari, Yahoo! Auctions e piattaforme specializzate come Snkrdunk; in Italia
  si usano anche Subito, Vinted e Catawiki.

### 5.2 Le case d'asta

Per i pezzi da decine di migliaia di dollari in su contano le case d'asta specializzate: **Goldin**
(eBay), **Heritage Auctions**, **Fanatics Collect**, **ALT**, e in Europa Catawiki. Su Catawiki le
aggiudicazioni Pokémon più alte includevano, secondo la piattaforma, un Pikachu trofeo del
Campionato mondiale certificato Beckett venduto nel 2024 per 45.499 euro.

### 5.3 Una distribuzione molto asimmetrica

Uno studio pubblicato su *PLOS ONE* nel marzo 2026 (Heck e colleghi) ha messo in vendita su eBay in
Germania, per un anno (maggio 2024-maggio 2025), 300 carte vintage di proprietà privata: ne sono state
vendute 220 (73,3%), per un incasso totale di 923,60 euro e un **prezzo mediano di 1,95 euro**. Le carte
olografiche erano l'11% delle vendite ma il 45% dell'incasso; un singolo Charizard olografico,
venduto a 145 euro, valeva da solo circa il 16% del totale. È l'immagine fedele del mercato reale,
molto lontana dai titoli sui milioni: **la carta tipica vale pochi euro**.

### 5.4 Costi di transazione e fisco

Vendere costa: commissioni della piattaforma (dal 5% di Cardmarket nel 2021 a percentuali più alte
su eBay a seconda della categoria e del paese), spedizioni assicurate, eventuale grading, e la
differenza tra prezzo d'acquisto e prezzo di vendita immediata (il **differenziale denaro-lettera**,
*bid-ask spread*). Per le carte di valore medio questi costi possono mangiare il 15-30% del prezzo.

In Italia vale lo stesso quadro fiscale descritto nella lezione su [[vinted|Vinted]]: la vendita
occasionale di oggetti personali rientra in genere nei redditi diversi e, se davvero sporadica e
senza intento speculativo, non genera obblighi rilevanti; comprare carte per rivenderle con profitto
in modo abituale è invece un'**attività commerciale**, con partita IVA, imposte e contributi. Le
piattaforme segnalano al fisco i venditori sopra le soglie della direttiva **DAC7** (30 vendite o
2.000 euro l'anno), che però non sono soglie di tassazione. Per i casi concreti serve un
professionista.

## 6. Misurare i prezzi: strumenti e indici

### 6.1 Il problema della misura

Misurare il prezzo di una carta è più difficile di quanto sembri. Ogni carta esiste in decine di
varianti (lingua, tiratura, stato, voto, certificatore), molte si vendono raramente, e gli **annunci**
non sono **vendite**: un prezzo chiesto su eBay dice solo quanto spera il venditore. Il prezzo di
riferimento deve quindi basarsi sulle **vendite concluse** (*sold listings*), ripulite dagli errori
(carta sbagliata, lotti, aste truccate, vendite non pagate).

### 6.2 Gli strumenti

- **PriceCharting** raccoglie le vendite concluse, soprattutto da eBay e TCGplayer, e ne ricava un
  prezzo per ogni carta e per ogni voto; dal novembre 2025 usa per le vendite "con offerta" il prezzo
  effettivamente accettato. Offre una **API dei prezzi** (*Prices API*) per gli sviluppatori.
- **TCGplayer** pubblica un **market price** basato sulle proprie transazioni.
- **Cardmarket** mostra per ogni carta un **prezzo di tendenza** (*Trend Price*) e la **media delle
  vendite degli ultimi 30 giorni** (*AVG30*), entrambi calcolati sulle vendite della piattaforma.
- **Collectr** e app simili permettono di registrare la propria collezione e vederne il valore
  aggiornato come un portafoglio titoli, con dati per decine di giochi di carte.
- **Card Ladder** (del gruppo Collectors) aggrega le vendite delle principali case d'asta e
  marketplace e pubblica statistiche di mercato.
- I **rapporti di popolazione** di PSA, CGC e Beckett completano il quadro lato offerta.

### 6.3 Gli indici

Per parlare di "andamento del mercato" servono **indici** che riassumano i prezzi di molte carte in un
numero solo, come l'[[sp-500|S&P 500]] fa per le azioni. Un indice ponderato ha la forma

$$I_t = 100 \cdot \frac{\sum_{i} w_i \, P_{i,t}}{\sum_{i} w_i \, P_{i,0}}$$

dove $P_{i,t}$ è il prezzo della carta $i$ al tempo $t$, $P_{i,0}$ il prezzo alla data base e $w_i$ il
peso della carta (per esempio 1 per tutte, oppure il numero di copie esistenti). L'indice vale 100 alla
data base; a 150 i prezzi sono saliti in media del 50%.

Il mercato delle carte rende questa costruzione delicata:

- molte carte non si vendono per settimane, quindi $P_{i,t}$ è spesso una stima;
- gli indici del tipo "le 100 carte più preziose" soffrono di **distorsione da selezione**: le carte
  entrano nell'indice *perché* sono salite;
- l'alternativa accademica è l'**indice a vendite ripetute** (*repeat-sales index*), che misura la
  variazione di prezzo degli stessi oggetti venduti due volte, come si fa per le case e l'arte.

Gli appassionati hanno creato diversi indici (CardTrack 100, con base 100 nel settembre 2021, sulle 100
carte più preziose non certificate; S&Poké 500, sulle 500 carte inglesi più preziose su dati
TCGplayer; altri sul vintage e sul moderno). Nessuno è uno standard, nessuno si può comprare, e nessuno
considera commissioni e costi di vendita. Secondo alcuni di questi indici, nel 2026 le carte vintage
(1999-2010) sarebbero state nettamente più forti delle moderne, alcune delle quali sono scese del
20-45% dai picchi del 2025.

### 6.4 Che cosa dice la ricerca

La ricerca accademica sul tema è ancora scarsa e in gran parte non pubblicata su riviste:

- una tesi del College of Wooster (Hilbert, 2024) ha costruito portafogli di carte con dati raccolti da
  PriceCharting tra gennaio 2021 e dicembre 2023, con regressioni a vendite ripetute: il portafoglio di
  **tutte le carte Pokémon** considerate ha reso **-4,72% l'anno**, quello delle carte sportive -0,39%,
  entrambi peggio dell'S&P 500. Il periodo coincide però con la correzione dopo il picco del 2021;
- lo studio su *PLOS ONE* del 2026 citato sopra descrive un mercato fortemente asimmetrico, in cui
  rarità e finitura olografica spiegano gran parte del valore.

La conclusione prudente è che **non esistono prove solide che le carte, in media, siano un buon
investimento**; esistono singole carte che hanno reso moltissimo, in periodi scelti.

## 7. Scraping dei prezzi e API

### 7.1 Che cos'è lo scraping

Quasi tutti gli strumenti del capitolo 6 si basano su dati raccolti automaticamente. Lo **scraping**
(*web scraping*) è l'estrazione automatica di dati da pagine web da parte di un programma: invece di
leggere un annuncio con gli occhi, un software scarica la pagina e ne estrae le informazioni utili
(nome della carta, prezzo, data, stato).

> [!note] Definizione
> **Web scraping** (*web scraping*): raccolta automatica di dati da siti web tramite programmi che
> scaricano le pagine e ne estraggono informazioni strutturate. Si distingue dall'uso di un'**API**
> (*application programming interface*), un canale ufficiale con cui un sito fornisce dati in un
> formato pensato per i programmi, con regole d'uso e limiti dichiarati.

Il procedimento tipico ha quattro passi:

1. **Richiesta**: il programma chiede la pagina al server, come farebbe un browser (una richiesta HTTP);
   per i siti che costruiscono la pagina con JavaScript si usa un **browser senza interfaccia**
   (*headless browser*) che la esegue.
2. **Analisi** (*parsing*): il programma individua nel codice HTML gli elementi che contengono i dati,
   per esempio il prezzo di ogni vendita conclusa.
3. **Normalizzazione**: i dati vengono ripuliti e ricondotti a un catalogo comune (stessa carta,
   stessa lingua, stesso voto), la parte più difficile, perché i titoli degli annunci sono scritti a
   mano e pieni di errori.
4. **Archiviazione e calcolo**: si salvano le serie storiche e si calcolano medie, mediane, indici.

```mermaid
flowchart LR
    A["Siti di vendita<br/>(eBay, TCGplayer,<br/>Cardmarket, aste)"] -->|"API ufficiali<br/>o scraping"| B["Raccolta<br/>vendite concluse"]
    B --> C["Normalizzazione<br/>(carta, lingua,<br/>tiratura, voto)"]
    C --> D["Pulizia<br/>(lotti, errori,<br/>vendite non pagate)"]
    D --> E["Prezzi di riferimento<br/>e indici"]
    E --> F["Siti di prezzi, app<br/>di portafoglio, avvisi"]
    E --> G["Bot di acquisto<br/>e arbitraggio"]
```

Chi fa scraping in modo responsabile limita la frequenza delle richieste per non sovraccaricare il
server, rispetta il file **robots.txt** (in cui un sito dichiara quali parti non vuole visitate dai
programmi), si identifica e salva in cache ciò che ha già scaricato. I siti si difendono con limiti di
richieste per indirizzo, CAPTCHA, servizi anti-bot e blocchi degli indirizzi sospetti.

### 7.2 Le API ufficiali e la loro chiusura

Lo scraping prospera anche perché le **API ufficiali** sono poche e sempre più chiuse:

- **TCGplayer** dichiara, nella documentazione per sviluppatori consultata a dicembre 2026, di **non
  concedere più nuovi accessi** alla propria API; chi l'ha già deve rispettarne i termini d'uso.
- **Cardmarket**, a dicembre 2026, dichiara di **non accettare richieste** di accesso alla propria API,
  storicamente riservata ai venditori professionali, e vieta di condividere le credenziali con
  software di terzi.
- **eBay** offre API pubbliche per gli annunci attivi, mentre lo storico delle vendite concluse (fino a
  90 giorni) è fornito dalla *Marketplace Insights API*, ad **accesso limitato** a sviluppatori
  approvati. Per questo molti strumenti ricavano i prezzi venduti con lo scraping.
- Esistono API di terze parti e progetti aperti (per esempio pokemontcg.io, che fornisce il catalogo
  delle carte con prezzi medi di TCGplayer e Cardmarket aggiornati periodicamente), e servizi a
  pagamento come l'API dei prezzi di PriceCharting.

### 7.3 È legale?

La risposta dipende dal paese, dai dati e dal modo in cui si raccolgono. I punti fermi sono questi.

**Stati Uniti.** La legge federale contro l'accesso abusivo ai computer (*Computer Fraud and Abuse
Act*, CFAA) è stata interpretata in senso restrittivo dalla Corte suprema (*Van Buren*, 2021). Nel caso
**hiQ Labs contro LinkedIn**, la Corte d'appello del Nono circuito ha confermato il 18 aprile 2022 che
lo scraping di dati **pubblicamente accessibili** non costituisce accesso "senza autorizzazione" ai
sensi del CFAA. Questo non rende lo scraping lecito in ogni caso: restano le violazioni contrattuali
dei termini d'uso, il diritto d'autore e altre norme statali. La causa si è chiusa con un accordo
riservato nel dicembre 2022.

**Unione europea e Italia.** La direttiva 96/9/CE protegge le **banche dati** con il diritto d'autore e
con un **diritto *sui generis*** per chi ha fatto un investimento rilevante nel costituirle (in
Italia recepito nella legge sul diritto d'autore). Con la sentenza **Ryanair contro PR Aviation**
(causa C-30/14, gennaio 2015) la Corte di giustizia UE ha stabilito che, se una banca dati non è
protetta né dal diritto d'autore né dal diritto *sui generis*, il gestore del sito è libero di
vietarne l'estrazione automatica con le **condizioni contrattuali**, nei limiti del diritto
nazionale. In pratica, i termini d'uso di un sito contano. La direttiva 2019/790 sul diritto d'autore
nel mercato unico ha poi introdotto eccezioni per l'**estrazione di testo e dati** (*text and data
mining*), che però per gli usi non di ricerca si possono escludere con una riserva espressa in forma
leggibile dalle macchine. Se i dati raccolti comprendono **dati personali** (nomi utente dei venditori,
indirizzi), si applica anche il GDPR.

**Termini di servizio.** I contratti delle piattaforme vietano esplicitamente gli strumenti
automatici. Il contratto di eBay vieta da anni robot, *spider*, *scraper* e strumenti di estrazione
dati; nell'autunno 2025 eBay ha aggiunto al proprio robots.txt una politica che vieta agenti di
acquisto automatici, bot guidati da modelli linguistici e qualunque flusso che tenti di effettuare
ordini senza revisione umana, poi recepita nel contratto con l'aggiornamento del gennaio 2026 (in vigore
per gli utenti esistenti dal 20 febbraio 2026). Il robots.txt di per sé è un'indicazione, non una legge;
il contratto, invece, può fondare un'azione legale. Il tema si collega a quello degli agenti software
discusso nella lezione sugli [[agenti-ia|agenti IA]].

> [!tip] In pratica
> Per un progetto personale (per esempio seguire il valore della propria collezione) la strada più
> sicura è usare API ufficiali o di terze parti con licenze chiare, o i dati che le piattaforme stesse
> permettono di esportare. Raccogliere in massa i dati di un sito contro i suoi termini d'uso, e
> soprattutto ripubblicarli o rivenderli, espone a rischi legali concreti.

## 8. Bot, scalping e restock

### 8.1 L'economia dello scalping

Lo **scalping** è l'acquisto di un prodotto scarso al prezzo di listino per rivenderlo subito a un
prezzo più alto: il bagarinaggio applicato alle merci. Esiste perché i produttori fissano un **prezzo
di listino** più basso di quello che il mercato pagherebbe. Quando la domanda al prezzo di listino
supera le scorte, si crea una **rendita** per chi riesce a comprare per primo.

$$\Pi = \left(P_s - P_r - f\right) \cdot Q$$

dove $\Pi$ è il profitto dello scalper, $P_s$ il prezzo sul mercato secondario, $P_r$ il prezzo di
listino, $f$ i costi unitari (commissioni, spedizione, eventuali costi dei bot) e $Q$ il numero di pezzi
che riesce a comprare.

> [!example] Esempio (prezzi indicativi)
> Una Elite Trainer Box di Prismatic Evolutions costava al dettaglio circa 50 dollari; ad aprile 2026 si
> scambiava sul mercato secondario intorno ai 135-143 dollari. Con commissioni del 13% sul prezzo di
> vendita e 10 dollari di spedizione: $f \approx 0{,}13 \cdot 140 + 10 \approx 28$ dollari, quindi
> $\Pi \approx (140 - 50 - 28) \cdot Q \approx 62 \cdot Q$ dollari. Con 100 box, oltre 6.000 dollari. È
> questo margine a finanziare un'intera industria di software, server e account.

Perché il produttore non alza il prezzo? Le ragioni sono in parte commerciali (il gioco deve restare
accessibile ai bambini e ai giocatori, la cui fedeltà vale più della rendita di un singolo set), in
parte di immagine (un prezzo percepito come ingiusto danneggia il marchio), in parte strategiche: le
buste esaurite fanno notizia e alimentano il desiderio. Il risultato è che una parte del valore che il
produttore lascia sul tavolo finisce agli scalper.

### 8.2 Come funzionano i bot

I bot di acquisto nascono negli anni Dieci con le *sneaker* e le console, e si sono estesi alle carte.
Le loro componenti, descritte dalle analisi del settore della sicurezza informatica, sono:

- **monitor**: programmi che controllano di continuo le pagine prodotto e i canali social per
  segnalare all'istante un rifornimento (*restock*); spesso usano proprio lo scraping;
- **bot di checkout**: software che aggiungono il prodotto al carrello e completano l'acquisto in
  frazioni di secondo, con dati di spedizione e pagamento già compilati;
- **molti account**: per aggirare i limiti "massimo 2 per cliente", gli operatori usano decine o centinaia
  di account, carte e indirizzi diversi;
- **proxy**: indirizzi di rete (spesso residenziali) che fanno sembrare le richieste provenienti da
  persone diverse;
- **servizi di risoluzione dei CAPTCHA**, automatici o affidati a lavoratori umani a basso costo;
- intorno, un **ecosistema**: gruppi a pagamento su Discord che diffondono avvisi e istruzioni, servizi
  di rispedizione, rivenditori di bot con licenza.

La conseguenza è che il cliente umano, anche puntuale, compete con programmi che arrivano prima. Nei
lanci più attesi le scorte online si esauriscono in pochi minuti e i siti cedono sotto il carico: il
10 giugno 2026 il Pokémon Center online è andato in tilt nei primi minuti dei preordini del set
*Mega Evolution: Pitch Black*.

### 8.3 Le contromisure

Le difese sono di due tipi: **commerciali** (regole di vendita) e **tecniche** (riconoscere i bot).

- **Limiti per cliente**: facili da aggirare con molti account.
- **Code virtuali** (*virtual waiting rooms*): il Pokémon Center ne usa una dal 2025 per i prodotti più
  richiesti; secondo le analisi di sicurezza sono poco efficaci, perché i bot moltiplicano gli
  ingressi in coda.
- **Lotterie**: in Giappone il Pokémon Center online vende i prodotti più attesi tramite estrazione dal
  2021. Da sole sono vulnerabili agli account falsi.
- **Verifica dell'identità**: dall'**agosto 2026** in Giappone l'accesso alle lotterie e ad alcuni
  acquisti sul Pokémon Center online richiede la verifica con la **My Number Card**, la carta d'identità
  nazionale, tramite l'app governativa. È la misura più radicale, perché lega ogni acquisto a una
  persona reale.
- **Annullamento degli ordini sospetti**: il 7 settembre 2026 molti ordini del set 30th Celebration sul
  Pokémon Center sono stati cancellati nella notte; i collezionisti hanno ipotizzato una pulizia degli
  ordini dei bot, ma sono stati colpiti anche acquirenti che dicevano di aver aspettato ore in coda.
  L'azienda, a quanto riportato, non ha spiegato.
- **Regole sui mercati secondari**: dal 13 ottobre 2026 le piattaforme giapponesi Yahoo! Auctions e
  Yahoo! Flea Market, in collaborazione con The Pokémon Company, vietano la vendita di casse intere di
  box, di scatole e buste vuote (usate per le frodi) e limitano gli annunci in grandi quantità dello
  stesso prodotto subito dopo l'uscita; Mercari aveva introdotto restrizioni temporanee a settembre.
- **Vendita solo in negozio**, la difesa più efficace contro i bot, che però sposta il problema nelle
  code fisiche e nei conflitti (il caso Target del 2021).

### 8.4 Le leggi

Negli Stati Uniti il **BOTS Act** del 2016 vieta di aggirare con software le misure di controllo
della vendita di **biglietti** per eventi, non di merci. Il disegno di legge **Stopping Grinch Bots
Act**, ripresentato al Senato il 17 dicembre 2025 (S. 3516) dopo versioni precedenti mai approvate,
vorrebbe estendere lo stesso principio ai siti di commercio elettronico; a dicembre 2026 non risulta
approvato. Anche in Italia le norme contro il bagarinaggio online riguardano i biglietti degli
spettacoli: comprare merci con un bot per rivenderle non è, di per sé, un reato, anche se può violare i
termini d'uso dei siti e, nei casi di frode (carte di pagamento rubate, identità false), altre norme.

### 8.5 Il lato oscuro: furti e violenza

Quando oggetti piccoli, anonimi e facili da rivendere valgono migliaia di euro, arrivano i furti.
Nel 2026 le cronache statunitensi e canadesi riportano una serie di episodi: a gennaio 2026 una
rapina a mano armata in un negozio di carte di New York, con oltre 110.000 dollari di merce sottratta;
il 20 aprile 2026 una spaccata a Chicago con circa 100.000 dollari di danni; in Florida un uomo
accusato di 75 furti di carte Pokémon in vari negozi Target tra luglio 2025 e febbraio 2026; in
California un furto da 15.000 dollari compiuto in meno di 40 secondi. Le carte non certificate non
hanno numeri di serie e sono quasi impossibili da rintracciare; secondo le cronache, alcuni negozi
faticano ad assicurarsi.

## 9. I prodotti sigillati come investimento

### 9.1 La logica

Molti collezionisti-investitori non comprano carte singole ma **prodotti sigillati**: box, ETB,
confezioni speciali. La tesi è semplice: un set viene stampato per un periodo limitato, poi esce di
produzione (*out of print*); da quel momento l'offerta di box sigillati può solo **diminuire**, perché
ogni box aperto sparisce per sempre, mentre la domanda dei collezionisti può crescere.

Un box sigillato vale però per due motivi diversi: per le carte che contiene e per il fatto stesso di
essere sigillato. Il primo si misura con il **valore atteso** dell'apertura.

$$EV_{\text{box}} = N \cdot \sum_{k} p_k \, v_k$$

dove $N$ è il numero di buste nel box, $p_k$ la probabilità che una busta contenga una carta della
categoria $k$ e $v_k$ il valore medio di mercato di quella categoria (le carte comuni valgono quasi
zero, e i box spesso hanno garanzie che rendono le buste non indipendenti tra loro, quindi la formula è
un'approssimazione).

> [!example] Esempio: Evolving Skies
> Il box inglese di *Evolving Skies* (36 buste) uscì il 27 agosto 2021 a un prezzo consigliato di circa
> 144 dollari. Ad agosto 2026 i siti di prezzi lo indicavano tra 1.800 e 2.700 dollari, con la maggior
> parte delle vendite tra 2.200 e 2.450. Le stime del valore atteso delle carte contenute variavano
> invece tra circa 280 e 370 dollari. Il box valeva cioè da sei a otto volte il suo contenuto atteso:
> quasi tutto il prezzo era **premio per il sigillo**, cioè scarsità del prodotto chiuso e possibilità
> per chi lo compra di "giocare alla lotteria" della prima apertura.

### 9.2 I rischi

- **Ristampe**: se il produttore ristampa, il valore crolla. Nel 2025 le promesse di ristampa di
  Prismatic Evolutions hanno fatto scendere i prezzi del sigillato e messo in difficoltà chi aveva
  comprato a prezzi da bagarino.
- **Pull rate e prezzi delle singole**: il valore di un set dipende dalle carte che contiene; se le
  carte di punta escono più spesso del previsto, il loro prezzo cade.
- **Conservazione**: umidità, luce e schiacciamento danneggiano le confezioni; servono spazio e cura.
- **Frodi**: box risigillati o falsi (capitolo 10).
- **Liquidità**: vendere grandi quantità senza abbassare il prezzo è difficile.

### 9.3 Il caso del 30th Celebration (settembre 2026)

Il set celebrativo del trentennale, uscito il 16 settembre 2026, è un esempio di speculazione andata
male. Nei mesi precedenti i prodotti giapponesi del trentennale erano stati venduti tramite lotteria e
i prezzi delle prevendite erano saliti molto. Dopo l'uscita, le prime stime dei collezionisti (un
campione di 420 buste) indicavano una carta *Special Illustration Rare* ogni 19 buste circa, una
frequenza quattro o cinque volte superiore a quella di molti set recenti. Risultato: la carta *Mew*
della nuova rarità "Futuristic", scambiata in prevendita tra 850 e 1.400 dollari, pochi giorni dopo
faticava a vendersi sopra i 100. Alcuni speculatori hanno protestato perché le probabilità non erano
state rese note; altri hanno osservato che il set rendeva il gioco più accessibile ai collezionisti
comuni. I prodotti sigillati restavano comunque sopra il prezzo di listino.

## 10. Falsi, risigillature e frodi

### 10.1 Le contraffazioni

Più una carta vale, più conviene falsificarla. Nel maggio 2026 PSA ha pubblicato il suo primo
**rapporto sulle frodi**, relativo al 2025:

- PSA ha intercettato oltre **200 milioni di dollari** di carte e oggetti contraffatti o alterati, in
  tutte le categorie, con le carte Pokémon in testa;
- le carte da gioco erano il 56,3% delle carte contraffatte incontrate, e gli invii di carte Pokémon
  false sono cresciuti di oltre il **125%** in un anno;
- sei delle dieci carte più contraffatte erano carte Pokémon; i personaggi più falsificati, Charizard,
  Pikachu e Gengar; tutte le dieci carte più **alterate** (ritagliate, ritoccate) erano carte Pokémon;
- i falsari puntano sempre più anche su carte di prezzo medio, più facili da far passare.

PSA dichiara di usare sistemi di apprendimento automatico addestrati su una libreria di carte
autentiche, alterate e false, oltre all'esame dei periti; alcuni falsi, secondo l'azienda, si
riconoscono solo al tatto o all'odore.

### 10.2 Le custodie false

Il grading ha spostato la frode di un livello: invece di falsificare la carta, si falsifica la
**custodia**. Nel 2026 i collezionisti hanno segnalato la vendita su siti come
[[aliexpress|AliExpress]] di etichette e custodie personalizzabili che imitano quelle dei
certificatori. La difesa elementare è verificare il **numero di certificato** sul sito del
certificatore e confrontare foto e dati; per i pezzi costosi, comprare da venditori con reputazione e
con protezione dell'acquirente (la "garanzia di autenticità" di eBay è descritta nella lezione su
[[ebay|eBay]]).

### 10.3 Risigillatura e pesatura delle buste

Una frode antica è la **pesatura delle buste** (*pack weighing*): le carte olografiche pesano un po' più
delle comuni, quindi nei vecchi set chi pesava le buste con una bilancia di precisione poteva tenere
quelle "pesanti", con le carte rare, e vendere le leggere come se fossero intatte. Più grave è la
**risigillatura** (*resealing*): la busta viene aperta, privata delle carte rare, richiusa con colla o
calore e rivenduta come nuova; lo stesso si fa con la pellicola dei box. Segni tipici sono saldature
irregolari, zone appiattite o lucide, colla (le buste originali non la usano). Il produttore ha
cambiato più volte il design delle confezioni per rendere più difficili queste frodi.

### 10.4 Alterazioni e frodi nel grading

Una carta può essere **alterata** per ottenere un voto più alto: bordi rifilati (*trimming*) per
rendere gli angoli più netti, superfici ripulite o ritoccate, retri sostituiti nelle carte vintage. Il
caso più noto riguarda soprattutto le carte sportive: dal 2019 un'inchiesta federale statunitense ha
indagato su carte alterate e poi certificate, e nell'agosto 2021 eBay ha sospeso PWCC, uno dei maggiori
venditori di carte, accusando persone legate all'azienda di **offerte fittizie** (*shill bidding*,
rilanci falsi per gonfiare i prezzi delle aste). Nel mondo Pokémon le cronache riportano procedimenti
penali per chi vendeva carte false o carte con voti falsificati.

La lezione è che il grading riduce l'asimmetria informativa ma non la elimina: sposta la fiducia dal
venditore al certificatore, che a sua volta può sbagliare o essere ingannato. Il caso della cassa di
Logan Paul (sezione 3.5) mostra che anche un'autenticazione "professionale" può fallire quando il
perito non conosce il prodotto.

## 11. Carte giapponesi e carte inglesi

Le carte Pokémon esistono in molte lingue (16 nel 2025, secondo The Pokémon Company), ma il mercato
del collezionismo ruota intorno a due: **giapponese** e **inglese**.

- **Storia**: il Giappone ha le carte più antiche (1996), le promo e i premi più rari (Illustrator,
  trofei, carte telefoniche) e alcuni set mai usciti in Occidente.
- **Formato**: le buste giapponesi delle serie principali hanno 5 carte e i box 30 buste; le inglesi 10
  carte e 36 buste. I prezzi di listino in Giappone sono più bassi.
- **Qualità di stampa**: molti collezionisti e venditori sostengono che le carte giapponesi abbiano
  stampa e taglio più precisi e ottengano più spesso il 10, ma i dati disponibili vengono soprattutto
  da negozi con interessi commerciali e vanno presi con cautela.
- **Liquidità**: le carte inglesi hanno un mercato più ampio in Occidente e sono giocabili nei tornei
  internazionali; le giapponesi hanno un forte mercato interno e una crescente domanda estera.
- **Valore**: non esiste una regola generale. Le carte giapponesi antiche e le promo sono spesso le più
  care in assoluto; tra le carte moderne il confronto cambia da set a set.

Esistono anche mercati per le altre lingue: le prime edizioni **italiane** del Base Set (2000)
hanno un loro pubblico di collezionisti. Le carte cinesi e coreane seguono dinamiche proprie, legate
alla crescita del collezionismo in Asia.

> [!warning] Da verificare
> Secondo dati di vendita aggregati da Card Ladder e riportati da *Sports Illustrated* (gennaio 2026),
> un Charizard **italiano** 1st Edition del Base Set (2000) in PSA 10 sarebbe stato tra le cinque carte
> Pokémon più pagate del 2025, a circa 449.000 dollari. Il dato non è stato confermato da una seconda
> fonte indipendente.

## 12. I fattori economici del valore

### 12.1 Scarsità

La scarsità è la condizione necessaria del valore da collezione, ma va distinta in tre forme:

- **scarsità di produzione**: poche copie stampate (Illustrator, trofei, prime tirature);
- **scarsità di sopravvivenza**: molte copie stampate, poche sopravvissute in buono stato (le carte
  degli anni Novanta, usate dai bambini);
- **scarsità di stato**: copie perfette rare rispetto al totale (i 10 del Charizard 1st Edition).

Per le carte moderne nessuna delle tre è garantita: la produzione è enorme, le carte finiscono subito
nelle custodie protettive e il grading di massa moltiplica i 10. Se c'è scarsità, è spesso
**temporanea** (scaffali vuoti al lancio) o **artificiale** (carte rarissime per scelta del produttore
all'interno di un set molto stampato).

### 12.2 Nostalgia

Il motore della domanda vintage è la **nostalgia**: gli adulti che erano bambini nel 1999 comprano
nel 2026 le carte che desideravano allora, con un potere d'acquisto incomparabile. È un fenomeno noto in
tutto il collezionismo (giocattoli, fumetti, auto d'epoca): ogni generazione, raggiunta la maturità
economica, fa salire i prezzi degli oggetti della propria infanzia. Sul mercato italiano Catawiki
descrive proprio così il proprio pubblico: collezionisti adulti "della prima ora", con maggiore
capacità di spesa, che spesso condividono la passione con i figli.

La nostalgia ha però un **orizzonte**: quando la generazione dei collezionisti invecchia e vende, la
domanda per gli oggetti della sua infanzia può calare, se le generazioni successive non li adottano.
Il caso Pokémon è particolare perché il marchio è ancora vivo e attira continuamente nuovi bambini, a
differenza di molte mode passate.

### 12.3 Speculazione e bolle

Una carta non produce redditi. Per capire che cosa ne determini il prezzo si può adattare il modo in
cui gli economisti valutano le attività finanziarie:

$$P_t = u_t + \frac{\mathbb{E}_t\left[P_{t+1}\right]}{1+\rho}$$

dove $P_t$ è il prezzo oggi, $u_t$ il **valore d'uso** di possedere la carta per un periodo (il piacere
del collezionista, l'equivalente di un "dividendo di consumo"), $\mathbb{E}_t[P_{t+1}]$ il prezzo
atteso per il periodo successivo e $\rho$ il rendimento richiesto. A parole: una carta vale quanto il
piacere di tenerla più quanto si pensa di poterla rivendere, scontato.

Quando gran parte del prezzo dipende dal secondo termine, cioè dall'aspettativa di rivendere a
qualcuno a un prezzo più alto, e non dal primo, il mercato ha una componente **speculativa**. Se le
aspettative si alimentano da sole (i prezzi salgono, i media ne parlano, arrivano nuovi compratori, i
prezzi salgono ancora) si forma una **bolla** (*bubble*): una fase in cui il prezzo si stacca dal valore
che gli darebbero i soli collezionisti interessati all'oggetto in sé. È la dinamica della "teoria
del più folle" (*greater fool theory*): si compra non perché l'oggetto valga quel prezzo, ma perché si
conta di trovare qualcuno disposto a pagarlo di più.

Nel mercato delle carte gli amplificatori sono evidenti: video di aperture e di "investimento in
carte" sui social, celebrità, aste record che fanno notizia, app che mostrano il valore della
collezione come un portafoglio di Borsa. Un commento uscito su *Slate* ad agosto 2026 inseriva il
fenomeno in una più ampia "economia da casinò" (meme stock, scommesse sportive, mercati di
previsione).

### 12.4 Liquidità e costi

Rispetto alle azioni, le carte sono **illiquide**: ogni pezzo è diverso, le vendite sono rare, i costi
di transazione alti (sezione 5.4). Un indice che sale del 20% non significa che il collezionista
possa incassare un 20% in più: deve trovare un compratore, pagare commissioni e spedizioni, e spesso
accettare un prezzo più basso per vendere in fretta. In una fase di calo la liquidità sparisce proprio
quando servirebbe.

### 12.5 Rischio di intermediario e di produttore

Due attori possono cambiare il valore di milioni di carte con una decisione: **The Pokémon Company**,
che decide tirature, ristampe, probabilità e nuovi prodotti, e il **certificatore dominante**, che
decide gli standard di voto e quindi la scarsità dei 10. Nessun collezionista ha controllo su queste
scelte.

## 13. Rischi e dibattiti: è una bolla?

Il dibattito è aperto e le posizioni sono nette.

**Gli argomenti di chi vede una bolla** (almeno nelle carte moderne e nel sigillato):

- la produzione di circa 10 miliardi di carte l'anno e il grading di massa (con un *gem rate* intorno
  al 50%) rendono strutturalmente abbondanti le carte moderne in perfetto stato;
- molti compratori sono speculatori attirati dai contenuti sull'"investimento in carte"; l'esperienza
  delle mode da collezione passate (figurine sportive degli anni Novanta, peluche da collezione) mostra
  che quando gli speculatori escono i prezzi possono crollare;
- alcuni consulenti finanziari hanno avvertito che, se l'interesse dei collezionisti svanisce, i prezzi
  possono perdere il 60-80%;
- la correzione del 2022-2023 e i cali delle carte moderne nel 2026 (fino al 20-45% dai picchi del
  2025, secondo alcuni indici) mostrano quanto i prezzi siano fragili;
- la ricerca disponibile non trova rendimenti medi positivi nel periodo 2021-2023.

**Gli argomenti di chi vede un mercato maturo** (almeno nel vintage di fascia alta):

- le carte vintage in perfetto stato sono davvero scarse e la loro offerta non può aumentare;
- Pokémon è un marchio vivo da trent'anni, che continua a creare nuovi fan, diversamente dalle mode
  passeggere;
- il mercato si è istituzionalizzato: case d'asta specializzate, certificatori, dati di vendita
  pubblici, collezionisti molto ricchi; il vintage è stato più solido del moderno anche durante le
  correzioni;
- i volumi crescono: secondo dati di Card Ladder riportati da un sito del settore, nell'ottobre 2026
  le vendite monitorate di carte collezionabili (non solo Pokémon) avrebbero superato per la prima
  volta il miliardo di dollari in un mese (dato da una sola fonte secondaria, da verificare).

Una lettura equilibrata distingue **segmenti** diversi: il vintage di altissima qualità si comporta come
un mercato dell'arte di nicchia, con prezzi alti e volatili ma sostenuti da una scarsità reale; il
moderno e il sigillato recente sono molto più esposti a ristampe, produzione e speculazione; la
grande massa delle carte vale pochi euro e non è mai stata un investimento.

Restano infine questioni non economiche: un gioco pensato per i bambini è diventato in molti casi
**inaccessibile ai bambini**, che trovano scaffali vuoti o prezzi da collezionista; la meccanica delle
buste a sorpresa, già contestata nel 1999 come gioco d'azzardo, riceve più attenzione ora che le carte
hanno un valore monetario esplicito e quotato; e la crescita del valore ha portato con sé furti, truffe
e violenza.

## Fraintendimenti comuni

**"Le vecchie carte Pokémon valgono una fortuna."** Quasi mai. La grande maggioranza delle carte, anche
degli anni Novanta, vale pochi euro; lo studio su *PLOS ONE* del 2026 ha trovato un prezzo mediano di
1,95 euro. Valgono molto solo carte specifiche (Charizard e pochi altri), di tirature specifiche
(1st Edition, Shadowless), in condizioni eccellenti, meglio se certificate.

**"Se una carta è prima edizione, vale tanto."** Solo se è anche desiderata e ben conservata: una 1st
Edition di un Pokémon poco amato e in cattivo stato può valere poco. La rarità da sola non basta,
serve la domanda.

**"Il prezzo che vedo su eBay è il valore della mia carta."** Un annuncio dice solo quanto chiede il
venditore. Il valore è il prezzo delle **vendite concluse** di carte uguali, nello stesso stato e con
lo stesso voto, al netto dei costi di vendita.

**"Le carte Pokémon hanno reso più della Borsa."** Alcune sì, in periodi scelti; il mercato nel suo
insieme non ha un rendimento misurabile in modo affidabile, e i pochi studi disponibili sul periodo
2021-2023 trovano rendimenti negativi. I confronti con l'S&P 500 ignorano commissioni, illiquidità e
distorsione da sopravvivenza.

**"Un PSA 10 è un PSA 10."** Il voto è uguale, ma il valore no: dipende dalla popolazione (un 10 tra 124
o un 10 tra decine di migliaia), dal certificatore (PSA, CGC e BGS hanno prezzi diversi per lo stesso
voto) e dal momento.

**"Comprare box sigillati è un investimento sicuro, tanto il set esce di produzione."** Le ristampe, le
probabilità più generose del previsto, le frodi e i costi di conservazione possono annullare il
guadagno; il caso del 30th Celebration (2026) e delle ristampe di Prismatic Evolutions (2025) lo
mostrano.

**"Lo scraping dei dati pubblici è sempre legale" (o, al contrario, "sempre illegale").** Non esiste una
risposta unica: negli Stati Uniti lo scraping di pagine pubbliche non viola di per sé la legge
federale sull'accesso abusivo, ma può violare i contratti; nell'UE i termini d'uso possono vietarlo
quando la banca dati non è protetta, e si applicano diritto *sui generis* e GDPR.

**"I bot di acquisto sono illegali."** Negli Stati Uniti e in Italia le leggi specifiche contro i bot
riguardano i biglietti degli eventi. Per le merci l'uso dei bot viola i termini dei negozi, non
(salvo frodi) una legge apposita; le proposte per estendere i divieti, come lo *Stopping Grinch Bots
Act*, a dicembre 2026 non erano legge.

**"Il grading garantisce che la carta sia autentica."** Lo rende molto probabile, ma esistono custodie
false, carte alterate sfuggite ai controlli ed errori. Il numero di certificato va sempre verificato.

## Riepilogo

1. Il Pokémon TCG nasce in Giappone il 20 ottobre 1996 (Media Factory) e arriva in inglese il 9 gennaio
   1999 con Wizards of the Coast; dal 2003 lo pubblica The Pokémon Company. A marzo 2026 erano state
   prodotte oltre 85 miliardi di carte, circa 10 miliardi l'anno negli ultimi esercizi.
2. Il valore dipende da rarità reale (tiratura, sopravvivenza, stato), varianti di stampa (1st Edition,
   Shadowless, Unlimited, *No Rarity* giapponese), desiderabilità (Charizard, Pikachu, Umbreon,
   artisti) e nostalgia.
3. Il mercato ha attraversato cicli: Pokémania del 1999, quiete, ripresa del 2016, boom della pandemia e
   di Logan Paul (2020-2021), correzione (2022-2023), nuovo boom (2024-2026) con record storici: Pikachu
   Illustrator a 16,49 milioni (febbraio 2026), Charizard 1st Edition PSA 10 oltre 1,38 milioni
   (ottobre 2026).
4. Il grading (PSA, CGC, BGS) risolve in parte l'asimmetria informativa; il voto agisce in modo non
   lineare sul prezzo, la popolazione dei 10 misura la scarsità, e il grading di massa delle carte
   moderne la diluisce. Il settore è molto concentrato nel gruppo Collectors.
5. Si compra e si vende su eBay, TCGplayer, Cardmarket, piattaforme giapponesi e case d'asta; la
   distribuzione dei prezzi è estremamente asimmetrica e i costi di transazione alti.
6. I prezzi si misurano sulle vendite concluse; indici e strumenti (PriceCharting, Cardmarket, Collectr,
   Card Ladder) sono utili ma imperfetti; la ricerca non mostra rendimenti medi positivi affidabili.
7. Molti dati vengono raccolti con lo scraping, anche perché le API ufficiali sono chiuse o limitate;
   la liceità dipende da paese, dati e contratti (hiQ contro LinkedIn, Ryanair contro PR Aviation).
8. Il prezzo di listino sotto l'equilibrio crea una rendita che alimenta scalping e bot; le difese
   vanno dalle code virtuali alla verifica dell'identità giapponese (agosto 2026); le leggi anti-bot
   riguardano i biglietti, non le merci.
9. Il sigillato vale soprattutto come premio di scarsità del prodotto chiuso; ristampe e probabilità
   generose possono farlo crollare.
10. Falsi, custodie contraffatte, risigillature e alterazioni crescono con i prezzi: nel 2025 PSA ha
    intercettato oltre 200 milioni di dollari di oggetti falsi o alterati, con i Pokémon in testa.
11. Il dibattito sulla bolla distingue segmenti: vintage di alta qualità relativamente solido, moderno e
    sigillato molto speculativi, massa delle carte senza valore d'investimento.

## Glossario

- **Asimmetria informativa** (*information asymmetry*): situazione in cui una parte di una transazione
  sa più dell'altra sulla qualità del bene.
- **Bolla speculativa** (*speculative bubble*): fase in cui il prezzo di un bene si stacca dal valore
  d'uso e dipende dall'aspettativa di rivenderlo più caro.
- **Booster pack / busta**: confezione sigillata di carte a contenuto in parte casuale.
- **Booster box / box**: scatola che contiene un numero fisso di buste (36 in inglese, 30 in giapponese
  nelle serie principali).
- **BOTS Act**: legge statunitense del 2016 contro l'uso di software per aggirare i controlli nella
  vendita di biglietti.
- **Bot di acquisto** (*scalper bot*): programma che compra automaticamente prodotti a disponibilità
  limitata per rivenderli.
- **Buyer's premium** (commissione del compratore): percentuale aggiunta dalla casa d'aste all'offerta
  vincente.
- **CAGR** (*compound annual growth rate*): tasso di crescita annuo composto.
- **Elite Trainer Box** (ETB): confezione con buste e accessori per giocare.
- **1st Edition** (prima edizione): carte delle prime tirature WotC, riconoscibili da un timbro.
- **Gem Mint**: il voto 10 di PSA, carta praticamente perfetta.
- **Gem rate**: frazione delle copie certificate di una carta che ottiene il voto 10.
- **Grading** (certificazione): valutazione dello stato e dell'autenticità di una carta da parte di
  una società terza, con voto e custodia sigillata.
- **Market price / Trend Price / AVG30**: prezzi di riferimento calcolati dai marketplace sulle vendite
  concluse.
- **Out of print**: prodotto non più stampato.
- **Population report** (rapporto di popolazione, *pop*): numero di copie certificate per ogni voto.
- **Pull rate**: probabilità di trovare una certa rarità in una busta.
- **Repeat-sales index** (indice a vendite ripetute): indice di prezzo basato sulle variazioni di
  prezzo degli stessi oggetti venduti più volte.
- **Resealing** (risigillatura): richiusura fraudolenta di buste o box già aperti.
- **Restock** (rifornimento): ritorno in vendita di un prodotto esaurito.
- **Robots.txt**: file con cui un sito indica ai programmi automatici quali pagine non visitare.
- **Scalping** (bagarinaggio): acquisto di beni scarsi al prezzo di listino per rivenderli più cari.
- **Scraping** (*web scraping*): estrazione automatica di dati dalle pagine web.
- **Shadowless**: tiratura del Base Set inglese senza ombra attorno all'illustrazione.
- **Shill bidding** (offerte fittizie): rilanci falsi in un'asta per gonfiarne il prezzo.
- **Slab**: custodia rigida sigillata di una carta certificata.
- **Special Illustration Rare** (SIR): livello di rarità delle serie moderne con illustrazione speciale
  a tutta carta.
- **Survivorship bias** (distorsione da sopravvivenza): errore di considerare solo i casi riusciti.
- **TCG** (*trading card game*): gioco di carte collezionabili.
- **Trimming** (rifilatura): taglio fraudolento dei bordi per migliorare il voto.
- **Unlimited**: tirature successive e più comuni del Base Set inglese.

## Lezioni correlate

- [[ebay|eBay]]: la piazza principale del collezionismo di carte, proprietaria di TCGplayer e Goldin;
  aste online, feedback e garanzia di autenticità.
- [[vinted|Vinted]]: mercati a due versanti, asimmetria informativa e fisco delle vendite online
  (DAC7), concetti usati qui.
- [[sp-500|S&P 500]]: indici di prezzo, rendimenti composti e bolle, per confrontare le carte con
  l'investimento in Borsa.
- [[agenti-ia|Agenti IA]]: gli agenti software che navigano e comprano, e le regole delle piattaforme
  che li vietano.
- [[aliexpress|AliExpress]]: canale da cui arrivano anche custodie e etichette contraffatte.
- [[temu|Temu]]: altro caso di prodotti a basso costo e contraffazione nel commercio online.
- [[pusheen|Pusheen]]: un altro marchio "carino" costruito sul licensing e sul collezionismo.
- [[surugaya|Surugaya]]: la catena giapponese dell'usato da cui passano molte carte giapponesi, e i proxy per comprarle dall'Italia.
- [[economia-dei-beni-da-collezione|Economia dei beni da collezione]] (lezione non ancora scritta):
  arte, orologi, auto d'epoca, figurine sportive e la teoria dei loro prezzi.

## Per approfondire

- Heck J. e colleghi, "Sales characteristics of Pokémon trading cards: A prospective one-year field
  study", *PLOS ONE*, 2026: uno dei pochi studi peer-reviewed sul mercato reale delle carte, con metodi
  statistici chiari.
- T. Hilbert, *Playground to Portfolio*, College of Wooster, 2024: esempio di costruzione di portafogli
  e regressioni a vendite ripetute su dati di carte.
- PSA, *Fraud Report* (maggio 2026): dati sulla contraffazione e sulle tecniche di controllo.
- F5 Labs, "Reseller Bots: Defining the Problem" (2022): come funzionano i bot di acquisto e quanto sono
  efficaci le diverse difese.
- Sentenza della Corte di giustizia UE, *Ryanair Ltd contro PR Aviation BV*, causa C-30/14 (2015), e la
  decisione del Nono circuito *hiQ Labs v. LinkedIn* (2022): i due riferimenti per capire la liceità
  dello scraping.
- Robert J. Shiller, *Euforia irrazionale* (*Irrational Exuberance*): il classico sulle bolle
  speculative, utile per leggere i cicli del collezionismo.

## Fonti

**Testi e articoli accademici**
- Heck J., Schormann S., Krichevsky B., Groh A., Pape T., Schröder S., Glahn A., Schumacher C.,
  Schulze Westhoff M., "Sales characteristics of Pokémon trading cards: A prospective one-year field
  study", *PLOS ONE*, 12 marzo 2026. https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0334289
- Hilbert T., *Playground to Portfolio: Uncovering the Potential for Investment-Grade Returns in
  Collectible Sports and Pokémon Cards*, Senior Independent Study Thesis, The College of Wooster, 2024.
  https://openworks.wooster.edu/independentstudy/10979/

**Fonti giuridiche e istituzionali**
- U.S. Court of Appeals for the Ninth Circuit, *hiQ Labs, Inc. v. LinkedIn Corporation*, No. 17-16783,
  18 aprile 2022 (testo su Justia), e commenti di Goodwin, White & Case e Morgan Lewis (2022).
  https://law.justia.com/cases/federal/appellate-courts/ca9/17-16783/17-16783-2022-04-18.html
- Pinsent Masons (Out-Law), "Website operators can prohibit screen scraping of unprotected data via
  terms and conditions, says EU court in Ryanair case", 15 gennaio 2015.
  https://www.pinsentmasons.com/out-law/news/website-operators-can-prohibit-screen-scraping-of-unprotected-data-via-terms-and-conditions-says-eu-court-in-ryanair-case
- Congresso degli Stati Uniti, S. 3516, *Stopping Grinch Bots Act of 2025*, 17 dicembre 2025.
  https://www.congress.gov/119/bills/s3516/BILLS-119s3516is.htm
- eBay Developers Program, *Marketplace Insights API, Overview*.
  https://developer.ebay.com/api-docs/buy/marketplace-insights/overview.html
- TCGplayer, *Getting Started with TCGplayer API* (consultata a dicembre 2026).
  https://docs.tcgplayer.com/docs/getting-started
- Cardmarket, *Cardmarket API* (Help Center, consultata a dicembre 2026) e *API 2.0: Price Guide*.
  https://help.cardmarket.com/en/cardmarket-api ; https://api.cardmarket.com/ws/documentation/API_2.0:PriceGuide
- The Pokémon Company, *Pokémon in Figures* (dati a fine marzo 2026) e *History*.
  https://corporate.pokemon.co.jp/en/aboutus/figures

**Opere di riferimento**
- Wikipedia (inglese), "Pokémon Trading Card Game" (consultata a dicembre 2026), come punto di partenza
  per la cronologia e i dati di produzione. https://en.wikipedia.org/wiki/Pok%C3%A9mon_Trading_Card_Game
- Guinness World Records, "Logan Paul owns $5.275 million Pokémon card after record-breaking trade",
  aprile 2022, e scheda "Most expensive Pokemon trading card sold at a private sale".
  https://www.guinnessworldrecords.com/news/2022/4/logan-paul-owns-5-275-million-pokemon-card-after-record-breaking-trade-697189
- Guinness World Records, "Logan Paul's rare Pokemon card becomes most expensive ever sold in
  record-setting auction", febbraio 2026.
  https://www.guinnessworldrecords.com/news/2026/2/logan-pauls-rare-pokemon-card-becomes-most-expensive-ever-sold-in-record-setting-auction

**Rapporti e analisi di settore**
- F5 Labs (T. Muwandi, S. Vinberg), "Reseller Bots: Defining the Problem", 16 dicembre 2022.
  https://www.f5.com/labs/articles/reseller-bots-defining-the-problem
- ICv2, "'Pokemon TCG' Card Counterfeiting Surged in 2025" (sul rapporto frodi PSA), 8 maggio 2026.
  https://www.icv2.com/articles/news/view/62339/pokemon-tcg-card-counterfeiting-surged-2025
- Yahoo Finance, "Fake Pokémon cards are flooding the market" (sul rapporto frodi PSA), 7 maggio 2026.
  https://finance.yahoo.com/markets/crypto/articles/fake-pok-mon-cards-flooding-120252009.html
- Sports Illustrated (Collectibles), "Over 26 million cards graded in 2025: how the market exploded"
  (dati GemRate), 2026. https://www.si.com/collectibles/over-26-million-cards-graded-in-2025-how-the-market-exploded
- Sports Illustrated, "Pokémon Powers 2025: PSA's Biggest Grading Year in Company History", 4 gennaio
  2026. https://www.si.com/collectibles/pokemon-powers-2025-psa-s-biggest-grading-year-in-company-history
- OMR, "Cardmarket: Europe's largest trading card platform is riding the Pokémon wave", 16 marzo 2021.
  https://omr.com/en/daily/cardmarket-trading-card-platform

**Stampa e altre fonti**
- ESPN, "PSA's parent company buys card grading rival Beckett", 15 dicembre 2025.
  https://www.espn.com/espn/story/_/id/47319181/psa-parent-company-buys-card-grading-rival-beckett
- eBay Inc., "eBay, Collectors Enter into Commercial Agreement, Sign Deals for Acquisition of Goldin by
  eBay and Acquisition of the eBay Vault by PSA", aprile 2024, e comunicato di chiusura del 16 maggio 2024.
  https://www.ebayinc.com/stories/news/ebay-collectors-enter-into-commercial-agreement-sign-deals-for-acquisition-of-goldin-by-ebay-and-acquisition-of-the-ebay-vault-by-psa/
- TechCrunch, "eBay is acquiring trading card marketplace TCGplayer for up to $295M", 22 agosto 2022, e
  TCGplayer, "eBay Acquires TCGplayer", 31 ottobre 2022.
  https://techcrunch.com/2022/08/22/ebay-acquiring-trading-card-marketplace-tcgplayer-295m
- Sports Illustrated, "Pokémon trio pulled by Logan Paul sells for all-time high", 21 febbraio 2026.
  https://www.si.com/collectibles/pokemon-trio-pulled-by-logan-paul-sells-for-all-time-high
- Sports Illustrated, "Pokémon Charizard 1st Edition Sells for New All-Time High", 17 dicembre 2025.
  https://www.si.com/collectibles/pokemon-charizard-1st-edition-sells-for-new-all-time-high
- Sports Illustrated, "Hobby education: the many faces of the Base Set Charizard card", 4 maggio 2026.
  https://www.si.com/collectibles/hobby-education-the-many-faces-of-the-base-set-charizard-card-01kqs4155dq9
- Sports Illustrated, "Rare Pokémon phone card sells for $2.25 million, tops TCG sales", ottobre 2026.
  https://www.si.com/collectibles/rare-pokemon-phone-card-sells-for-2-25-million-tops-tcg-sales
- Sports Illustrated, "Top five Pokémon card sales of 2025", 1° gennaio 2026.
  https://www.si.com/collectibles/top-five-pokemon-card-sales-of-2025
- Vice (B. Koepp), "Charizard Pokémon Card Sells for Record-Breaking $1.385 Million", 9 ottobre 2026.
  https://www.vice.com/en/article/charizard-pokemon-card-record-breaking-sale/
- Nostalgix, "Three slabs, one card: how PSA, BGS and CGC grades price the First Edition Base Set",
  26 ottobre 2026. https://nostalgix.io/blog/three-slabs-one-card-how-psa-bgs-and-cgc-grades-price-the-first-edition-base-set
- StockX, "Pokémon: The Logan Paul Effect", 2020. https://stockx.com/news/en-us/pokemon-the-logan-paul-effect/
- Hypebeast e Vice, articoli sulla cassa falsa di Logan Paul, gennaio 2022.
  https://hypebeast.com/2022/1/logan-paul-3-5-million-usd-pokemon-cards-potentially-fake
- Star Tribune / Bangor Daily News (AP), "Target halts sales of trading cards in stores after customers
  fight in Wisconsin", 14 maggio 2021; Vice, "Target bans Pokémon cards and Walmart doesn't have any",
  maggio 2021. https://www.bangordailynews.com/2021/05/14/national-business/target-halts-sales-of-trading-cards-in-stores-after-customers-fight-in-wisconsin/
- Engadget, "Online resellers are making bank from Pokémon Happy Meals", febbraio 2021; NME, "Scalpers
  are ruining McDonald's 25th Pokémon anniversary", febbraio 2021.
  https://www.engadget.com/pokemon-happy-meals-ebay-online-resellers-154355358.html
- The Seattle Times, "Nintendo, Wizards face suit over Pokemon card game", 22 settembre 1999.
  https://archive.seattletimes.com/archive/19990922/2984736/nintendo-wizards-face-suit-over-pokemon-card-game
- Slate (D. Plotz), "Pokémon", 12 novembre 1999. https://slate.com/news-and-politics/1999/11/pokemon.html
- Deseret News, "Pokemon is a pestilence, many schools decide", 24 settembre 1999.
  https://www.deseret.com/1999/9/24/19467381/pokemon-is-a-pestilence-many-schools-decide-br-hot-trading-card-game-can-lead-to-distraction-151-or/
- Licensing Source, "Sales of Pokémon toys and TCG soar in 2016", e CGMagazine, "The Pokémon Company
  International announces record-breaking UK sales" (2017).
  https://licensingsource.net/sales-of-pokemon-toys-and-tcg-soar-in-2016
- Kotaku (E. Gach), "10 billion Pokémon cards were printed last year and it still wasn't enough",
  27 maggio 2026. https://kotaku.com/10-billion-pokemon-cards-were-printed-last-year-and-it-still-wasnt-enough-2000699977
- Kotaku, "Pokémon TCG 30th Celebration orders cancelled", 8 settembre 2026.
  https://kotaku.com/pokemon-tcg-30th-celebration-orders-cancelled-bots-scalpers-center-company-2000732116
- Kotaku, "Pokémon TCG Prismatic Evolutions, Surging Sparks sold out", gennaio 2025; GamesRadar, "The
  Pokémon Company addresses Prismatic Evolutions and TCG shortages", 2025; Nintendo Life, "Pokémon
  Company breaks silence on online shopping experience", marzo 2025.
  https://kotaku.com/pokemon-tcg-prismatic-evolutions-surging-sparks-sold-1851738920
- IBTimes UK, "Pokémon scalpers furious, say 30th anniversary set's generous pull rates have crushed
  their profits", 22 settembre 2026. https://www.ibtimes.co.uk/pokemon-30th-anniversary-set-high-pull-rates-card-prices-1821259
- Dexerto (J. Pring), "Pokémon cracks down on TCG scalpers with new resale bans", 13 ottobre 2026.
  https://www.dexerto.com/pokemon/pokemon-cracks-down-on-tcg-scalpers-with-new-resale-bans-3418473/
- Wargamer, "The Pokémon TCG's new anti-scalper measures may well break Japan's government national ID
  app", 13 luglio 2026. https://www.wargamer.com/pokemon-trading-card-game/japan-government-id-app
- Proof, "Why you can't get Pokémon Center drops", 2026.
  https://www.proof.com/blog/why-you-cant-get-pokemon-center-drops
- Modern Retail, "eBay adds new AI agent policy to its website", 8 dicembre 2025.
  https://www.modernretail.co/technology/ebay-adds-new-ai-agent-policy-to-its-website/
- ABC7 Chicago (M. Leib), "Pokémon heists, including one in Chicago, point to high demand", 22 aprile
  2026, e servizi di ABC News / Good Morning America sui furti in California (giugno 2026).
  https://abc7chicago.com/post/pokemon-heists-including-elite-sports-cards-chicago-point-high-demand-collectible/18943438/
- Slate / Yahoo Finance (S. Cao), "Adults everywhere are suddenly trying to get their hands on a
  30-year-old children's game", 31 agosto 2026.
  https://finance.yahoo.com/markets/stocks/articles/pok-mon-cards-become-gen-164641736.html
- LaPresse, "Pokémon Day 2026, 30 anni di Pokémon e boom del collezionismo in Italia" (dati Catawiki
  Insights 2025), 27 febbraio 2026.
  https://www.lapresse.it/cultura/2026/02/27/pokemon-day-2026-30-anni-di-pokemon-e-boom-del-collezionismo-in-italia/
- greenMe, "Hai ancora le carte Pokémon degli anni '90? Potrebbero valere migliaia di euro, ma
  attenzione alle tasse", 2026. https://www.greenme.it/?p=1373275
- CGC Cards, "Card of the Month: (1996) Japanese Base Set Charizard" (vendite Heritage 2023 del
  Charizard *No Rarity*). https://www.cgccards.com/news/article/14812/card-of-the-month-apanese-charizard/
- Axios, "eBay boots trading card marketplace PWCC over shill bidding", 20 agosto 2021.
  https://www.axios.com/2021/08/20/ebay-suspends-pwcc-shill-bidding-trading-cards
- Siti di prezzi e collezionisti (PriceCharting, TCGIndex, Card Shop Finder, Pokémon Price Tracker,
  Elite Fourum), consultati a dicembre 2026 solo per stime di prezzo del sigillato, pull rate e varianti,
  e sempre trattati come indicativi.
