---
title: "FitGirl Repacks"
description: "Il più noto 'repacker' di videogiochi pirata: scena warez, crack e repack, compressione senza perdita, DRM e Denuvo, malware, diritto d'autore in Italia e nell'UE, economia della pirateria e preservazione."
materia: informatica
tags: [pirateria, videogiochi, compressione-dati, drm, denuvo, diritto-d-autore, sicurezza-informatica, preservazione-digitale]
livello: intermedio
creata: 2026-12-11
aggiornata: 2026-12-11
prerequisiti: []
---

> [!abstract] In sintesi
> **FitGirl Repacks** è il nome con cui opera, almeno dalla metà degli anni 2010, il più noto
> *repacker* di videogiochi per PC: una persona (o un piccolo gruppo) che non "cracka" i giochi, ma
> prende copie pirata già esistenti e le **ricomprime** in modo estremo e **senza perdita**, così che
> pesino molto meno da scaricare. La lezione usa FitGirl come caso di studio per capire quattro cose:
> come è organizzata la pirateria dei videogiochi (scena warez, cracker, repacker); come funziona davvero
> la compressione dei repack e perché l'installazione è così lenta; che cosa sono i DRM come Denuvo e
> perché vengono aggirati; e che cosa dicono il diritto (italiano ed europeo) e l'economia sulla
> pirateria, inclusi i rischi di malware e il dibattito sulla preservazione dei videogiochi.

> [!warning] Avvertenza legale
> In Italia (e in tutta l'Unione europea) **scaricare, condividere e diffondere copie non autorizzate**
> di videogiochi protetti dal diritto d'autore è **illecito**: per chi scarica per uso personale sono
> previste sanzioni amministrative, per chi diffonde anche sanzioni penali (vedi il capitolo 7).
> Questa lezione ha **scopo esclusivamente informativo e di studio**: descrive un fenomeno, le sue
> tecniche e il suo contesto giuridico ed economico, ma **non** contiene istruzioni per procurarsi o
> installare giochi pirata né collegamenti a siti di download.

## Perché è importante

Chiunque frequenti le comunità di videogiocatori su PC prima o poi incontra il nome "FitGirl". Per
alcuni è una figura quasi leggendaria, la "regina dei repack" che riduce un gioco da 100 GB a 40;
per l'industria è uno dei "mercati notori" della pirateria segnalati ogni anno al governo degli
Stati Uniti. Entrambe le immagini contengono qualcosa di vero, ed entrambe sono incomplete.

Studiare questo fenomeno con distacco serve a diverse cose. La prima è **tecnica**: i repack sono un
esempio concreto, quasi da manuale, di teoria della compressione dei dati applicata al limite, con
tutti i suoi compromessi tra spazio, tempo di calcolo e memoria. La seconda è **di sicurezza**: la
fama di un nome attira imitatori, e i siti falsi e gli installer infetti sono un rischio documentato
da anni dalle aziende di sicurezza informatica. La terza è **giuridica ed economica**: la pirateria
dei videogiochi è un banco di prova per domande generali (quanto danneggia davvero le vendite? quanto
funzionano le protezioni tecniche? chi rischia che cosa?) a cui le risposte serie sono più sfumate
degli slogan di entrambe le parti. La quarta è **culturale**: il dibattito sulla preservazione dei
videogiochi, che stanno scomparendo dal mercato a un ritmo impressionante, si intreccia in modo
ambiguo con quello sulla pirateria.

## Prerequisiti

Non esistono ancora nel database lezioni propedeutiche. Bastano alcune nozioni, richiamate qui:

- **Bit e byte**: un byte sono 8 bit; 1 GB sono circa un miliardo di byte. Le velocità di rete si
  misurano in bit al secondo (Mbit/s), quelle dei dischi in byte al secondo (MB/s): tra le due
  unità c'è un fattore 8.
- **File eseguibile e installer**: un eseguibile è un programma che il sistema operativo può avviare;
  un *installer* è un eseguibile che copia e prepara i file di un programma sul disco. Avviare un
  eseguibile significa dargli la possibilità di fare sul computer tutto ciò che l'utente può fare
  (e spesso di più, se lo si avvia come amministratore).
- **BitTorrent**: protocollo *peer-to-peer* in cui chi scarica un file ne invia
  contemporaneamente dei pezzi agli altri partecipanti. Questo dettaglio tecnico avrà conseguenze
  giuridiche (capitolo 7).
- **Diritto d'autore**: l'insieme di norme che riserva all'autore (o a chi ne ha acquistato i diritti)
  la facoltà esclusiva di riprodurre, distribuire e comunicare al pubblico un'opera.

## 1. La filiera della pirateria: scena, crack e repack

### 1.1 L'intuizione: una catena di montaggio

Quando un gioco pirata compare in rete, non è opera di una sola persona. Dietro c'è una vera e propria
**filiera**, con ruoli distinti e spesso in competizione tra loro. Si può pensare a una catena di
montaggio: qualcuno si procura la copia del gioco, qualcuno rimuove la protezione, qualcuno la
pubblica in circuiti chiusi, qualcuno la porta nei circuiti pubblici, qualcuno la rimpacchetta per
renderla più comoda. FitGirl sta in fondo alla catena: è un **anello di redistribuzione**, non di
produzione.

```mermaid
flowchart LR
    A["Editore<br/>gioco protetto da DRM"] --> B["Cracker<br/>aggira la protezione"]
    B --> C["Scena warez<br/>release su topsite chiusi"]
    B --> D["Gruppi P2P<br/>release pubbliche"]
    C --> E["Fuga verso<br/>torrent e file hosting"]
    D --> E
    E --> F["Repacker<br/>es. FitGirl: ricompressione"]
    F --> G["Utenti finali<br/>BitTorrent, mirror"]
```

### 1.2 La scena warez

La **scena warez** (*warez scene*, da *software* con il plurale gergale "-z") è una rete
clandestina e informale di gruppi che si procurano, preparano e pubblicano contenuti digitali protetti
(software, giochi, film, musica), spesso prima o in coincidenza con l'uscita ufficiale. Le sue radici
risalgono ai *bulletin board system* (BBS) degli anni Settanta e Ottanta, quando i gruppi di cracker
per Commodore 64 e Amiga firmavano le copie con piccole animazioni introduttive (*cracktro*), da cui
nacque anche la *demoscene* artistica. Uno dei gruppi più longevi, **Razor 1911**, fu fondato in
Norvegia nel 1985.

> [!note] Definizione
> **Scena warez** (*the Scene*): rete chiusa e gerarchica di **gruppi di release** (*release groups*)
> che pubblicano contenuti su server privati ad alta velocità, i **topsite**, accessibili solo su
> invito, secondo regole tecniche condivise. Non ha una sede né un capo; la reputazione si costruisce
> con la velocità e la qualità delle release.

La scena ha caratteristiche quasi burocratiche, che la distinguono nettamente da ciò che il grande
pubblico chiama "pirateria":

- **Regole scritte** (*scene rules*): per ogni categoria esistono standard su formato, compressione,
  denominazione dei file. Ogni release deve contenere un file **NFO** (un testo descrittivo, spesso con
  grafica ASCII) e un file **SFV** con le somme di controllo per verificarne l'integrità.
- **Nuke**: una release che viola le regole o è difettosa viene marcata come "nuked" dagli altri gruppi.
- **Etichette** come **PROPER** (release corretta che sostituisce una difettosa di un altro gruppo) e
  **REPACK** (ripubblicazione corretta dallo stesso gruppo).
- **Segretezza**: in teoria le release non dovrebbero uscire dai topsite. In pratica filtrano quasi
  sempre verso i siti torrent pubblici e i servizi di *file hosting*, ma la scena, per sua cultura,
  disprezza la distribuzione pubblica peer-to-peer.

Secondo le stime riportate nelle opere di riferimento, nel 2023 la scena contava oltre 400 gruppi
attivi e più di 2.000 release al giorno, in tutte le categorie. Sono numeri da prendere con cautela:
nessuno può contare con precisione un fenomeno clandestino.

La scena è stata più volte bersaglio di grandi operazioni di polizia. La più nota è l'**Operazione
Buccaneer** dell'11 dicembre 2001, coordinata dal Dipartimento di Giustizia e dalle Dogane degli Stati
Uniti, con perquisizioni simultanee in diversi Paesi (Stati Uniti, Regno Unito, Australia, Norvegia,
Svezia, Finlandia): il bersaglio principale era il gruppo DrinkOrDie, ma tra gli indagati c'era anche
Razor 1911. Nel 2007 il Dipartimento di Giustizia contava una trentina di condanne per reati gravi
negli Stati Uniti e una decina all'estero. Le fonti divergono sul numero esatto di mandati di
perquisizione (tra circa 58 e oltre 70).

### 1.3 Il crack

> [!note] Definizione
> **Crack**: modifica di un programma, o insieme di file sostitutivi, che **disattiva o aggira**
> una protezione tecnica contro la copia (DRM, controllo della licenza, verifica online). Chi lo
> realizza è un **cracker**; il lavoro richiede competenze avanzate di **ingegneria inversa**
> (*reverse engineering*), cioè l'analisi del codice macchina compilato senza disporre del codice
> sorgente.

Il crack è l'anello tecnicamente più difficile della filiera, ed è quello che decide **quando** un
gioco diventa pirata. Per giochi senza protezioni robuste può bastare poco; per giochi protetti da
sistemi come Denuvo (capitolo 5) possono servire settimane, mesi, o il crack può non arrivare mai.
Accanto ai gruppi della scena esistono cracker e gruppi **P2P** o **indipendenti**, che pubblicano
direttamente in pubblico e non seguono le regole della scena; alcuni, negli anni Venti, sono diventati
figure note con un proprio seguito (e proprie polemiche, come si vedrà nel capitolo 3).

### 1.4 Il repack

> [!note] Definizione
> **Repack** (nel senso P2P): ridistribuzione di un gioco pirata già craccato, **rimpacchettata**
> in un installer proprio, di solito con una **compressione molto più spinta** dell'originale e con la
> possibilità di non scaricare componenti opzionali (lingue, video ad alta risoluzione). Chi lo
> prepara è un **repacker**.

Attenzione all'ambiguità: nella scena "REPACK" indica una release corretta, mentre nel mondo P2P
indica una ricompressione fatta da terzi. Sono due cose del tutto diverse con lo stesso nome.

Il repacker **non aggiunge valore "pirata"** (il gioco è già craccato quando arriva a lui), ma
aggiunge valore **logistico**: riduce i dati da trasferire. Questo era cruciale in Paesi con
connessioni lente o costose, ed è uno dei motivi per cui i repack sono nati e prosperati nelle comunità
russofone e dell'Europa orientale. Storicamente i repacker potevano essere di due tipi: chi produceva
copie **"rippate"** (*ripped*), cioè private di parti del gioco (video, lingue, audio ricodificato a
qualità più bassa) per risparmiare spazio, e chi produceva copie **senza perdita** (*lossless*), in cui
dopo l'installazione ogni file è identico all'originale. FitGirl appartiene al secondo tipo, e la
differenza è il cuore tecnico di questa lezione.

## 2. Che cos'è FitGirl Repacks

### 2.1 Identità: ciò che si sa e ciò che non si sa

Della persona dietro FitGirl si sa pochissimo, e quasi tutto proviene da **dichiarazioni dell'interessata**,
non verificabili in modo indipendente. È bene tenerlo presente, perché in rete circolano molte
"certezze" che non hanno fondamento.

Ciò che è stato dichiarato pubblicamente:

- In un'intervista a *Kotaku* del marzo 2016 (di Patrick Klepek), FitGirl si è descritta come una
  **donna**, giovane adulta, che lavora con i computer, e si è detta "female and kinda proud of it"
  ("donna, e un po' fiera di esserlo"). In quel momento si presentava come l'unica repacker donna
  nota della scena P2P.
- Ha raccontato di essere **nata in Russia** e di aver iniziato pubblicando su tracker torrent russi;
  secondo la sezione FAQ del sito, vivrebbe in **Lettonia**. Le opere di riferimento riportano il Paese
  come "dichiarato".
- In un'intervista a *TorrentFreak* del 2020 ha usato il pronome femminile, ma ha anche detto che il
  genere è irrilevante.

La **mascotte** del sito è l'attrice francese Audrey Tautou nel ruolo della protagonista del film
*Il favoloso mondo di Amélie* (2001); gli installer riproducono una musica di sottofondo
caratteristica. I rapporti mensili delle release pubblicati sul sito si chiamano, non a caso, "Amelie
Report".

> [!warning] Da verificare
> Nessuna delle informazioni sull'identità (genere, età, nazionalità, residenza, numero di persone
> coinvolte) è stata confermata da fonti indipendenti. A ottobre 2024, secondo l'associazione
> dell'industria statunitense ESA, il gestore del sito **non era stato identificato**; a ottobre 2026
> l'ESA continuava a chiedere misure per identificarlo. Affermazioni più specifiche che si trovano su
> forum e social (professione precisa, opinioni politiche, nomi) vanno considerate voci.

### 2.2 Storia: dall'archivio personale al sito più noto

La ricostruzione delle origini ha alcune incongruenze tra le fonti, che vale la pena esporre.

Secondo l'intervista a TorrentFreak del 2020, intorno al **2012** FitGirl comprimeva giochi per un
archivio personale offline usando 7-Zip, convinta che nulla potesse fare meglio. Scoprendo in rete
repack molto più piccoli dei suoi, si mise a studiare la compressione; i suoi primi lavori risultarono
leggermente più piccoli di quelli disponibili e cominciò a pubblicarli sui tracker russi, dove furono
accolti bene. Il primo titolo pubblicato sarebbe stato *Geometry Wars 3: Dimensions*, ridotto senza
perdita da circa 250 MB a 69 MB. La FAQ del sito, secondo fonti giornalistiche successive, indica il
**2014** come inizio dell'attività di repack. In seguito FitGirl passò a pubblicare anche su siti torrent
internazionali (allora KickassTorrents) e aprì un proprio sito.

> [!warning] Da verificare
> Alcune fonti (tra cui Wikipedia) datano il primo repack pubblico al **6 luglio 2016**. La data è
> poco compatibile con altri fatti: *Geometry Wars 3* è uscito alla fine del 2014 e a marzo 2016
> Kotaku contava già **322** torrent pubblicati da FitGirl. È più plausibile che l'attività pubblica
> sia iniziata tra il 2014 e il 2015.

Alcune tappe successive, verificate su più fonti:

| Anno | Evento |
|---|---|
| 2016 | Intervista a Kotaku: 322 repack pubblicati; esempio citato, *Mad Max* da 32 GB a 4,1 GB. |
| 2020 | Intervista a TorrentFreak: circa 1.500 giochi ripacchettati; TorrentFreak la definisce il releaser più noto di Internet. Il sito entra nella top 10 dei siti torrent più visitati. |
| 2021 | Scontro pubblico con la cracker EMPRESS (cap. 3.3). Ad agosto-settembre il dominio principale rischia di essere perso per un blocco del registrar, poi risolto con il trasferimento a un altro registrar. |
| 2024 | A ottobre l'ESA segnala il sito all'USTR (22 milioni di visite a luglio 2024); il sito entra nella *Review of Notorious Markets* 2024 dell'USTR, pubblicata a gennaio 2025. |
| 2025-2026 | Presente anche nella lista 2025 (pubblicata a marzo 2026). A ottobre 2026 l'ESA riferisce 41,77 milioni di visite ad agosto 2026 e blocchi in Germania, Italia, Spagna e altri Paesi. |

### 2.3 Il modello: niente crack, niente vendite, donazioni

Il modo di operare dichiarato da FitGirl è coerente nel tempo:

- **Non cracka**: scarica release già craccate, soprattutto (a suo dire) da un tracker privato, e le
  ricomprime. Nelle interviste ha insistito che non prende materiale da fonti diverse dalla scena e
  dai gruppi noti, e che comprime tutto sul proprio computer.
- **Non vende nulla**: ha dichiarato di ritenere sbagliato guadagnare dalla condivisione di contenuti
  altrui; il sito si sostiene con **donazioni** volontarie.
- **Non ospita file**: il sito pubblica descrizioni e collegamenti (soprattutto *magnet link* per
  BitTorrent e mirror su servizi di terzi); la distribuzione avviene peer-to-peer. È per questo che
  l'ESA, nella sua segnalazione, ne sottolinea il mancato rispetto delle richieste di rimozione: non
  c'è un file da rimuovere sul sito stesso, e il gestore non risponde.
- **Motivazione dichiarata**: la passione per la compressione come sfida tecnica ("è come uno sport",
  disse nel 2016) e l'apprezzamento del pubblico. Ha anche dichiarato di comprare i giochi che le
  piacciono molto e di pensare che la pirateria danneggi soprattutto alcuni giochi indipendenti.

Nell'intervista del 2020 FitGirl ha rivolto anche un consiglio agli editori: assumere almeno un esperto
di compressione e distribuire gli aggiornamenti come patch differenziali invece di far riscaricare
decine di gigabyte. È un'osservazione tecnica sensata, che anticipa il capitolo 4: buona parte della
"magia" dei repack consiste nel rimediare a una gestione dei dati poco curata da parte di chi sviluppa.

## 3. Il contesto: reputazione, concorrenza e conflitti

### 3.1 Perché un "marchio" nella pirateria

Nella pirateria non ci sono contratti né garanzie: l'unica tutela per chi scarica è la **reputazione**
di chi pubblica. Un nome noto, che da anni pubblica file che "funzionano" e non contengono malware, ha
un valore enorme, ed è proprio per questo che viene imitato (capitolo 6). La reputazione di FitGirl
si fonda su tre elementi: la costanza (migliaia di release in oltre dieci anni), la verificabilità
(i repack dichiarano di essere *lossless* e, dopo l'installazione, i file sono confrontabili con
somme di controllo note) e il rifiuto dichiarato del profitto.

### 3.2 Altri repacker

FitGirl non è l'unico repacker. Nel tempo sono stati noti, ad esempio, xatab (russo, molto attivo negli
anni Dieci), DODI Repacks, ElAmigos e altri. La stessa segnalazione ESA di ottobre 2024 includeva per
la prima volta DODI Repacks accanto a FitGirl. I repacker si differenziano per filosofia (compressione
massima contro installazione rapida, copie integrali contro copie "rippate") e per reputazione.

### 3.3 Il caso EMPRESS (2021)

Nel febbraio 2021 la cracker nota come **EMPRESS**, allora una delle poche capaci di aggirare Denuvo,
pubblicò messaggi in cui attaccava altri cracker e i repacker, FitGirl in particolare, accusandoli di
sfruttare il suo lavoro; tra le altre cose limitò la velocità di condivisione delle proprie release per
rallentare i repacker. FitGirl la accusò pubblicamente di questo comportamento e annunciò il boicottaggio
delle sue release. Seguirono voci di un arresto di EMPRESS, che la stessa comunità accolse con generale
scetticismo e che non risultano confermate. L'episodio è istruttivo perché mostra la **tensione strutturale**
della filiera: il cracker fa il lavoro più difficile e rischioso, mentre il repacker raccoglie gran parte
della visibilità (e delle donazioni).

> [!tip] Curiosità
> Nel giugno 2020 TorrentFreak notò che il motore di ricerca di Google, nel suo riquadro informativo,
> classificava FitGirl come "artista musicale", probabilmente a causa della musica degli installer
> caricata su piattaforme di streaming. Un piccolo esempio di come i sistemi automatici possano
> fraintendere fenomeni di nicchia.

## 4. La tecnica: come si comprime un videogioco senza perdere nulla

Questo è il capitolo centrale. Lo scopo non è insegnare a fare un repack, ma capire **perché** è
possibile ridurre un gioco a una frazione delle sue dimensioni senza alterarne un solo bit, e **quanto
costa** farlo.

### 4.1 Compressione senza perdita: l'idea

Un file contiene **ridondanza** quando alcune sue parti sono prevedibili a partire da altre. Un testo
italiano, ad esempio, contiene "che" molto più spesso di "zqx": un buon codice può usare pochi bit per
le sequenze frequenti e molti per quelle rare. Una texture con un cielo uniforme ripete gli stessi
valori migliaia di volte. Comprimere significa **descrivere gli stessi dati in modo più breve,
sfruttando questa prevedibilità**.

> [!note] Definizione
> **Compressione senza perdita** (*lossless compression*): trasformazione reversibile dei dati tale
> che, dalla versione compressa, si ricostruisca **esattamente** l'originale, bit per bit. Si
> contrappone alla **compressione con perdita** (*lossy*), come JPEG o MP3, che scarta informazioni
> ritenute poco percepibili.

Esiste un limite teorico a quanto si può comprimere, stabilito da Claude Shannon nel 1948. Per una
sorgente che emette simboli $x$ con probabilità $p(x)$, l'**entropia** è

$$
H = -\sum_{x} p(x)\,\log_2 p(x)
$$

dove $p(x)$ è la probabilità del simbolo $x$ e il logaritmo in base 2 fa sì che $H$ si misuri in bit
per simbolo. A parole: l'entropia è la **quantità media di informazione "nuova"** contenuta in ogni
simbolo. Il teorema della codifica di sorgente di Shannon dice che nessun codice senza perdita può
usare, in media, meno di $H$ bit per simbolo. Più i dati sono prevedibili, più $H$ è bassa e più
si può comprimere.

> [!example] Esempio
> Una sorgente emette quattro simboli A, B, C, D con probabilità 1/2, 1/4, 1/8, 1/8. L'entropia è
> $H = \tfrac12\cdot1 + \tfrac14\cdot2 + \tfrac18\cdot3 + \tfrac18\cdot3 = 1{,}75$ bit per simbolo.
> Un codice ingenuo usa 2 bit per simbolo (4 simboli = $2^2$); un codice ottimo (A=0, B=10, C=110,
> D=111) ne usa in media 1,75, cioè il 12,5% in meno. Se invece i quattro simboli fossero
> equiprobabili, $H$ sarebbe 2 bit e non ci sarebbe nulla da guadagnare.

Due conseguenze importanti, spesso ignorate:

1. **Nessun compressore può ridurre tutti i file.** È un semplice argomento di conteggio (il
   "principio dei cassetti"): i file di $n$ bit sono $2^n$, quelli più corti sono $2^n - 1$, quindi
   non si possono mappare tutti i primi in modo reversibile sui secondi. Un compressore guadagna su
   alcuni dati solo perché perde (di pochissimo) su altri.
2. **Dati già compressi sembrano casuali.** L'output di un buon compressore ha entropia vicina al
   massimo: ricomprimerlo con un altro algoritmo non serve quasi a nulla. Questo punto è la chiave
   della precompressione (4.4).

### 4.2 Perché i giochi sono così grandi e così comprimibili

Un videogioco moderno occupa decine o centinaia di gigabyte, e la maggior parte non è codice ma
**risorse** (*asset*): texture, modelli 3D, audio, video, dati dei livelli. Molti di questi dati sono
**già compressi** in formati adatti al caricamento veloce (texture in formati compressi per la GPU,
audio in formati codificati, archivi del motore compressi con algoritmi rapidi). Gli sviluppatori
scelgono algoritmi **veloci da decomprimere** anziché efficaci, perché il gioco deve caricare i
livelli in pochi secondi: un esempio tipico è la famiglia Oodle di RAD Game Tools (il cui codec
Kraken è usato anche nell'hardware di I/O della PlayStation 5), acquisita da Epic Games nel gennaio
2021 e integrata in Unreal Engine.

Inoltre i giochi contengono spesso **duplicati**: lo stesso file audio o la stessa texture ripetuti
in archivi diversi per ridurre i tempi di accesso sui dischi meccanici, oppure decine di versioni
linguistiche dello stesso doppiaggio. Ci sono quindi due grandi "giacimenti" di spazio da recuperare:
i dati compressi in modo poco efficiente e la ridondanza a lunga distanza.

### 4.3 La catena di un repack

I repack moderni non usano un singolo algoritmo, ma una **catena** (*pipeline*) di trasformazioni, ognuna
specializzata in un tipo di ridondanza. In forma semplificata:

```mermaid
flowchart TD
    A["File originali del gioco<br/>(molti dati già compressi)"] --> B["1. Precompressione<br/>decomprime gli stream interni<br/>(es. Precomp, XTool)"]
    B --> C["2. Deduplicazione a lungo raggio<br/>trova blocchi ripetuti anche a GB di distanza<br/>(es. SREP)"]
    C --> D["3. Compressione forte<br/>LZMA/LZMA2 con dizionari grandi"]
    D --> E["Archivio del repack<br/>(molto più piccolo)"]
    E -.->|installazione: tutto al contrario| F["Decompressione LZMA → ricostruzione<br/>dei duplicati → ricompressione bit-esatta<br/>degli stream originali"]
    F -.-> G["File identici agli originali<br/>(verificabili con MD5/CRC)"]
```

Ogni anello merita una spiegazione.

### 4.4 Precompressione: "scompattare per comprimere meglio"

Abbiamo visto che i dati già compressi sembrano casuali. Ma se si sa **con quale algoritmo** sono
stati compressi, li si può **decomprimere**, ottenendo dati ridondanti che un compressore forte riduce
molto meglio dell'algoritmo veloce originale. Il problema è che il repack deve essere *lossless*: al
momento dell'installazione bisogna restituire **lo stesso identico stream compresso** presente nel
gioco, non uno equivalente.

> [!note] Definizione
> **Precompressione** (*precompression*): tecnica che individua all'interno di un file gli stream già
> compressi con algoritmi noti, li decomprime e memorizza, insieme ai dati decompressi, le
> informazioni necessarie a **ricomprimerli in modo bit-identico** all'originale. Il risultato è più
> grande dell'input, ma molto più comprimibile da un algoritmo forte.

Il caso classico è **Precomp**, programma libero (licenza Apache 2.0) di Christian Schneider: cerca
stream zlib/Deflate (presenti in ZIP, PNG, PDF e in molti archivi di gioco), li decomprime e prova a
ricomprimerli con varie combinazioni di parametri; se una combinazione riproduce lo stream originale
bit per bit, salva i dati decompressi più i parametri. Supporta anche altri formati (bzip2, GIF, JPG,
MP3). Nell'esempio della documentazione, un archivio ZIP di circa 67,6 MB scende a 67,4 MB con 7-Zip
(quasi nulla, perché i dati sono già compressi) ma a 47,1 MB con Precomp.

Nell'ambiente dei repacker è diffuso **XTool** di Razor12911 (nome che non c'entra con il gruppo
Razor 1911), un precompressore modulare pubblicato con licenza MIT e archiviato dall'autore
nell'ottobre 2023, pensato per i formati usati dai motori di gioco. La precompressione funziona solo se
si riesce a riprodurre **esattamente** il comportamento del compressore originale: per formati
proprietari o per versioni di encoder non disponibili questo può essere impossibile, e allora quei dati
restano compressi com'erano. È uno dei motivi per cui alcuni giochi si riducono moltissimo e altri
quasi niente.

### 4.5 Deduplicazione a lungo raggio

I compressori della famiglia **LZ77** (Lempel e Ziv, 1977) funzionano sostituendo una sequenza già
vista con un riferimento del tipo "copia $\ell$ byte da $d$ posizioni indietro". Possono però "vedere"
solo all'indietro entro una **finestra** o **dizionario** di dimensione limitata dalla memoria
disponibile. Se due copie dello stesso file audio stanno a 20 GB di distanza nell'archivio, un
dizionario da 1 GB non le noterà mai.

> [!note] Definizione
> **Deduplicazione a lungo raggio** (*long-range deduplication*): individuazione di blocchi di dati
> ripetuti a distanze arbitrarie, tipicamente calcolando un'**impronta** (*hash*) di ogni blocco e
> confrontando le impronte invece dei dati, così da non dover tenere tutto in memoria.

Lo strumento più usato è **SREP** (in origine SuperREP) di Bulat Ziganshin, autore anche dell'archiviatore
FreeArc: implementa un'idea di Andrew Tridgell (quella del programma rzip) e confronta i blocchi
tramite hash SHA-1 invece di tenerli in RAM, il che gli permette di trattare file molto più grandi
della memoria disponibile. Il risultato è un flusso in cui ogni blocco ripetuto compare una sola
volta, che poi passa al compressore vero e proprio.

### 4.6 LZMA: il compressore forte

L'ultimo anello è un compressore ad alto rapporto, quasi sempre **LZMA** (*Lempel–Ziv–Markov chain
Algorithm*) o la sua variante parallela LZMA2, sviluppato da Igor Pavlov dal 1998 e usato dal 2001 nel
formato 7z di 7-Zip. LZMA combina un LZ77 con **dizionari molto grandi** (fino a 4 GB) e un
**codificatore a intervalli** (*range coder*) con un modello probabilistico raffinato, che stima la
probabilità di ogni bit in base al contesto. È un esempio concreto di come ci si avvicini al limite di
Shannon: il modello stima $p(x)$, il range coder spende circa $-\log_2 p(x)$ bit per ogni simbolo.

LZMA è **asimmetrico**: comprimere è molto più lento che decomprimere, perché il compressore deve
cercare le corrispondenze migliori in un dizionario enorme, mentre il decompressore si limita a
eseguire le copie indicate. Per questo il lavoro pesante (ore o giorni di calcolo) lo fa una volta il
repacker. FitGirl ha raccontato che i giochi su motori standard come Unity o Unreal richiedono da
un'ora a circa un giorno di lavoro e che alcuni titoli complessi sono stati rifatti più volte per
migliorare compressione e velocità d'installazione. In passato i repacker usavano anche archiviatori
come FreeArc, che permettono di comporre filtri e compressori in catena.

### 4.7 Perché l'installazione è così lenta: il compromesso spazio-tempo

Chi installa un repack deve **ripercorrere la catena al contrario**: decomprimere LZMA, ricostruire i
blocchi duplicati e, soprattutto, **ricomprimere** gli stream originali esattamente come erano. Quest'ultimo
passaggio è il più costoso: significa rieseguire sul proprio computer la compressione che lo
sviluppatore aveva fatto una volta in fabbrica, per decine di gigabyte. Ne derivano installazioni che
possono durare decine di minuti o ore, con un uso intenso di CPU e RAM. Non c'è nulla di misterioso:
il repack ha **scambiato banda di rete con tempo di calcolo** dell'utente.

Si può formalizzare il compromesso. Siano $S_o$ la dimensione originale del gioco, $S_c$ quella del
repack, $v_r$ la velocità di download (in byte al secondo) e $v_i$ la velocità di installazione del
repack (byte di gioco prodotti al secondo). Il repack fa risparmiare tempo complessivo se

$$
\frac{S_o}{v_r} > \frac{S_c}{v_r} + \frac{S_o}{v_i}
\quad\Longleftrightarrow\quad
\frac{S_o - S_c}{v_r} > \frac{S_o}{v_i}
$$

A parole: il tempo risparmiato scaricando meno dati deve superare il tempo speso a "ricostruire" il
gioco. (Si trascura per semplicità la copia dei file nel caso non compresso.)

> [!example] Esempio svolto
> Un gioco di 100 GB viene ridotto a 50 GB; il computer dell'utente installa a 50 MB/s.
> Il tempo di installazione è $100\,000 / 50 = 2\,000$ s, circa 33 minuti.
>
> - Con una connessione a **100 Mbit/s** ($v_r = 12{,}5$ MB/s), scaricare 100 GB richiede circa
>   $100\,000/12{,}5 = 8\,000$ s (2 h 13 min), scaricarne 50 circa 1 h 7 min: si risparmia 1 h 7 min,
>   più dei 33 minuti di installazione. Il repack conviene in termini di tempo.
> - Con una fibra a **1 Gbit/s** ($v_r = 125$ MB/s) il risparmio di download è di soli
>   $50\,000/125 = 400$ s (meno di 7 minuti), molto meno dei 33 minuti di installazione: il
>   vantaggio di tempo sparisce.
>
> Ecco perché i repack sono nati in contesti di banda scarsa e perché il loro "valore" dipende
> dall'infrastruttura di rete di chi li usa.

### 4.8 Verifica dell'integrità e download selettivi

Poiché la promessa è che i file finali siano identici agli originali, i repack di questo tipo includono
somme di controllo (*checksum*, come MD5 o CRC) con cui l'installer può verificare il risultato. Una
somma di controllo è una "impronta" breve calcolata dal contenuto del file: se anche un solo bit
cambia, l'impronta cambia. Questo meccanismo serve contro gli errori di trasmissione e di
decompressione, **non** contro un installer malevolo: se a essere manipolato è l'installer stesso, il
controllo che esegue non garantisce nulla (capitolo 6).

L'altra tecnica di risparmio, del tutto banale ma efficace, è la **modularità**: lingue, doppiaggi e video
ad alta risoluzione vengono separati in pacchetti opzionali, così ciascuno scarica solo ciò che gli
serve. È esattamente ciò che fanno, per vie legali, le piattaforme digitali più curate.

## 5. DRM, Denuvo e la corsa tra protezione e crack

### 5.1 Che cos'è un DRM

> [!note] Definizione
> **DRM** (*Digital Rights Management*, gestione digitale dei diritti): insieme di misure tecniche che
> limitano l'uso di un'opera digitale a quanto autorizzato dal titolare, ad esempio legando il gioco a
> un account, richiedendo un'attivazione online o impedendo la copia. Nel diritto europeo si parla di
> **misure tecnologiche di protezione** (*technological protection measures*, TPM).

Il problema di fondo dei DRM su software che gira sul computer dell'utente è noto in sicurezza
informatica: **l'avversario possiede la macchina**. Il programma deve essere eseguibile, quindi tutto
ciò che serve per eseguirlo (codice, chiavi, logica di verifica) deve trovarsi, in qualche forma, sul
computer di chi lo vuole aggirare, che può osservarlo e modificarlo a piacimento. Un DRM puramente
locale non può quindi essere invulnerabile; può solo rendere l'aggiramento **costoso e lento**. Per
questo le protezioni più efficaci spostano parte della logica sui server (giochi sempre online,
contenuti generati lato server), con costi evidenti per l'utente legittimo.

### 5.2 Denuvo

**Denuvo Anti-Tamper** è il sistema di protezione più noto (e controverso) nei giochi per PC degli
ultimi dieci anni. È prodotto da Denuvo Software Solutions GmbH di Salisburgo, nata nel 2014 da un
*management buyout* di DigitalWorks, la divisione di Sony DADC che sviluppava il vecchio DRM SecuROM.
Il primo gioco protetto fu *FIFA 15* (settembre 2014); il gruppo cinese 3DM rivendicò il primo
aggiramento nel dicembre 2014. Nel gennaio 2018 l'azienda, con i suoi 45 dipendenti, fu acquisita
dalla società di sicurezza olandese Irdeto.

> [!note] Definizione
> **Anti-tamper** (anti-manomissione): protezione che non gestisce direttamente le licenze, ma
> **impedisce di modificare** il programma e il DRM che lo protegge, ad esempio offuscando il
> codice, intrecciando i controlli con la logica del gioco e rendendo difficile l'analisi con
> debugger. Denuvo protegge così il DRM della piattaforma (ad esempio quello di Steam); richiede
> un'attivazione online che genera un "gettone" (*token*) di autorizzazione legato alla configurazione
> hardware.

Le critiche principali riguardano le **prestazioni** (diverse analisi giornalistiche, tra cui casi
come *Tekken 7* e *Resident Evil Village*, hanno riscontrato rallentamenti; Denuvo ha sempre negato
un impatto significativo), i limiti di attivazione e la dipendenza da un server esterno. Molti editori
**rimuovono** Denuvo dopo alcuni mesi dall'uscita, quando il grosso delle vendite è avvenuto: segno che
lo considerano soprattutto una protezione della **finestra di lancio**.

### 5.3 Quanto funziona? Lo studio di Volckmann (2024)

Il tema era a lungo dominato da aneddoti. Il primo studio quantitativo sistematico è quello di
William M. Volckmann II, *The Revenue Effects of Denuvo Digital Rights Management on PC Video Games*,
pubblicato nel 2024 sulla rivista *Entertainment Computing*. L'autore ha analizzato **86 giochi** protetti
da Denuvo usciti su Steam tra il 2014 e il 2022, sfruttando come "esperimento naturale" il fatto che
il momento del crack è in larga parte casuale. Non disponendo di dati di vendita pubblici, ha usato
come indicatori le recensioni degli utenti e il numero di giocatori su Steam.

I risultati, in sintesi:

- se Denuvo viene craccato **subito dopo l'uscita** (prima settimana), la pirateria riduce in media
  i ricavi totali di circa il **20%** rispetto a uno scenario senza crack (alcuni resoconti riportano 19%);
- l'effetto **cala rapidamente** con il ritardo del crack;
- se la protezione **resiste almeno 12 settimane**, la perdita di ricavi è in media **quasi nulla**.

L'autore ne conclude che una protezione che regge circa tre mesi cattura la maggior parte del beneficio
e che mantenerla più a lungo ha poco senso, considerati gli effetti collaterali e l'impopolarità.
I limiti dichiarati e osservati sono importanti: campione piccolo, vendite stimate in modo indiretto,
impossibilità di osservare lo stesso gioco con e senza Denuvo, nessuna misura dei costi della licenza
Denuvo né della reazione negativa del pubblico. Resta comunque il dato più solido disponibile.

### 5.4 Il ruolo dei repacker nella corsa

Il repacker entra in gioco **dopo** il crack: se un gioco protetto da Denuvo non viene craccato, non
esiste un repack. Questo rende la figura del repacker, dal punto di vista economico, un **amplificatore**
più che una causa: aumenta la diffusione di copie che esistono già, rendendole più comode. Secondo lo
studio di Volckmann, conta soprattutto il **tempo**: la stessa copia pirata fa molto più danno se
disponibile la prima settimana che dopo tre mesi.

> [!warning] Storia recentissima
> Le informazioni seguenti riguardano il 2026 e il quadro può cambiare rapidamente; le dichiarazioni
> delle associazioni di categoria e delle aziende non sono valutazioni indipendenti. Secondo le opere
> di riferimento, nel 2026 si è diffusa una tecnica di aggiramento di Denuvo basata su **hypervisor**
> (uno strato software che opera al di sotto del sistema operativo), che ha permesso release pirata
> rapide; Irdeto ha dichiarato di lavorare a contromisure. Nel settembre 2026 Denuvo ha avviato
> un'azione legale in California contro un cracker anonimo noto come "voices38", e a ottobre 2026
> l'ESA ha chiesto all'USTR di inserirlo nella lista dei mercati notori.

## 6. Siti falsi e malware: un rischio documentato

### 6.1 Il problema dell'imitazione

La reputazione di un nome come FitGirl ha un effetto collaterale: attira **imitatori**. Da anni
esistono numerosi siti con nomi quasi identici a quello originale (cambiano l'estensione del dominio
o un trattino), che copiano grafica e contenuti. Già nel 2020 TorrentFreak riferiva di siti falsi
promossi in alto nei risultati di ricerca, e il sito originale li descriveva come trappole pensate per
infettare gli utenti con malware, mostrare pubblicità e incassare donazioni. Nell'agosto 2021, quando
il dominio principale rischiò di essere perso per un blocco presso il registrar, lo stesso avvertimento
fu ripetuto: in caso di chiusura, i siti impostori avrebbero approfittato della confusione.

Il meccanismo d'attacco più semplice, segnalato più volte dalle comunità, è anche il più insidioso: un
sito clone può distribuire **gli stessi archivi di dati** del repack originale ma con un **installer
sostituito**, che installa il gioco e in più un programma malevolo. L'utente vede il gioco funzionare
e non ha motivo di sospettare nulla.

### 6.2 Casi documentati dalle aziende di sicurezza

Non si tratta di ipotesi. Alcuni casi analizzati e pubblicati:

- **Crackonosh** (Avast, giugno 2021): un malware nascosto in installer di giochi craccati (tra cui
  *Grand Theft Auto V*, *NBA 2K19*, *The Sims 4*, *Far Cry 5*), in circolazione almeno dal giugno 2018,
  che usava il computer infetto per estrarre la criptovaluta Monero. Secondo Avast aveva infettato oltre
  **222.000** sistemi e fruttato più di **2 milioni di dollari**; per proteggersi disattivava gli
  aggiornamenti di Windows e disinstallava i software di sicurezza.
- **StaryDobry** (Kaspersky, febbraio 2025): campagna in cui installer infetti, presentati come
  **repack** di giochi leggeri (simulatori e sandbox come *BeamNG.drive* e *Garry's Mod*), furono caricati
  sui siti torrent intorno a settembre 2024 e attivati durante le festività tra dicembre 2024 e gennaio
  2025, installando il minatore di criptovaluta XMRig. Il malware controllava se era eseguito in un
  ambiente di analisi e in quel caso si interrompeva.
- **Statistiche di Kaspersky**: tra aprile 2024 e marzo 2025 l'azienda ha rilevato oltre 19 milioni
  di tentativi di scaricare file malevoli che si spacciavano per giochi popolari. Altri rapporti
  descrivono *infostealer* (programmi che rubano credenziali, cookie di sessione, portafogli di
  criptovalute) distribuiti come crack e mod.

### 6.3 Perché i giochi pirata sono un vettore ideale

Ci sono ragioni strutturali per cui la pirateria di software è un terreno fertile per il malware:

1. **Esecuzione con privilegi**: un installer si avvia di solito con diritti di amministratore, quindi
   può fare qualsiasi cosa sul sistema.
2. **L'abitudine ai falsi positivi**: i crack modificano eseguibili e usano tecniche simili a quelle
   del malware, quindi gli antivirus li segnalano spesso. Si crea così, nelle comunità, l'abitudine a
   ignorare gli avvisi o a disattivare le protezioni, che è esattamente ciò che un aggressore desidera.
   È un caso da manuale di **ingegneria sociale**.
3. **Fiducia nel marchio**: l'utente si fida di un nome, non di un file; ma il nome si copia in un minuto.
4. **Macchine potenti**: i PC da gioco hanno CPU e GPU potenti, ideali per il *cryptomining* abusivo,
   e i giocatori tollerano installazioni lunghe e un uso intenso della CPU (come visto in 4.7), il che
   rende meno evidente un'attività sospetta.

> [!warning] Una precisazione
> I casi documentati sopra riguardano copie infette diffuse da terzi, spesso sotto falso nome. Non ci
> sono, nelle fonti consultate, analisi indipendenti che dimostrino la presenza di malware nelle release
> distribuite dal sito originale di FitGirl. Questo però non rende "sicuro" alcun file pirata: per
> definizione non esiste un modo affidabile, per un utente comune, di verificare che cosa faccia un
> eseguibile anonimo.

## 7. Aspetti legali: Italia e Unione europea

> [!note] Avvertenza
> Questo capitolo descrive il quadro normativo a dicembre 2026 in termini generali, a scopo di studio.
> Non è una consulenza legale; per casi concreti occorre rivolgersi a un professionista.

### 7.1 Il videogioco come opera protetta

Un videogioco è protetto dal diritto d'autore sotto più profili: il suo **codice** è tutelato come
**programma per elaboratore** (legge 22 aprile 1941, n. 633, la "legge sul diritto d'autore", art. 2
n. 8 e artt. 64-bis e seguenti, in attuazione della direttiva europea sul software, oggi 2009/24/CE);
le sue componenti grafiche, sonore e narrative sono opere dell'ingegno a sé. La Corte di giustizia
dell'Unione europea, nella sentenza **Nintendo c. PC Box** (causa C-355/12, 23 gennaio 2014, nata da un
rinvio del Tribunale di Milano), ha qualificato i videogiochi come **materiale complesso**, che comprende
non solo un programma ma anche elementi grafici e sonori, e ha quindi applicato loro anche la
direttiva 2001/29/CE ("InfoSoc"), compresa la tutela delle misure tecnologiche di protezione. La stessa
sentenza ha però precisato che tale tutela deve rispettare il principio di proporzionalità e non può
vietare dispositivi o attività che abbiano uno scopo commerciale significativo diverso dall'aggiramento
a fini illeciti.

### 7.2 Chi scarica

Il primo punto da chiarire è che **la "copia privata" non copre i download da fonti illecite**. La
legge italiana ammette, a certe condizioni, la riproduzione privata per uso personale di fonogrammi e
videogrammi (art. 71-sexies), mentre per i programmi per elaboratore consente in sostanza solo la copia
di riserva di chi ha diritto a usarli (art. 64-ter); ma la Corte di giustizia, nella sentenza **ACI Adam**
(causa C-435/12, 10 aprile 2014), ha stabilito che l'eccezione per copia privata **non può** riguardare
copie realizzate a partire da fonti illecite. Scaricare un gioco pirata, quindi, non è "copia privata".

Per l'utente finale che agisce per **uso personale e senza scopo di lucro** la norma di riferimento è
l'**art. 174-ter** della legge 633/1941, che prevede una **sanzione amministrativa** (non penale):

- **154 euro**, con la **confisca** del materiale e la **pubblicazione** del provvedimento su un quotidiano
  nazionale, per chi utilizza, duplica o riproduce abusivamente opere protette, anche eludendo le misure
  tecnologiche, o acquista supporti e servizi non conformi;
- in caso di **recidiva** o di fatto **grave** per la quantità di violazioni o di copie, la sanzione
  sale **fino a 5.000 euro**, con confisca degli strumenti e pubblicazione su più quotidiani.

I commi sono stati modificati dalla legge 14 luglio 2023, n. 93 (la legge "antipirateria" che ha
introdotto anche il sistema di blocco rapido noto come Piracy Shield). A dicembre 2026 una proposta di
legge (AC 2414) proponeva di aumentare ulteriormente gli importi; le fonti consultate non indicano che
sia stata approvata. La norma si applica solo se il fatto non integra uno dei reati più gravi previsti
dagli articoli 171 e seguenti. A queste sanzioni si aggiunge la possibile **responsabilità civile**:
il titolare dei diritti può chiedere il risarcimento del danno.

> [!warning] Il dettaglio tecnico che cambia la qualificazione
> Con BitTorrent chi scarica **condivide** contemporaneamente i pezzi già ricevuti con gli altri
> partecipanti. Dal punto di vista giuridico questo può configurare non solo un download ma anche una
> **messa a disposizione del pubblico** dell'opera, che l'art. 171, comma 1, lettera a-bis punisce
> come reato (vedi 7.3) anche senza scopo di lucro. Quale norma si applichi in concreto dipende dai
> fatti e dalle valutazioni dei giudici: il punto da ricordare è che nel peer-to-peer la distinzione
> netta tra "chi scarica" e "chi diffonde" tende a sfumare.

### 7.3 Chi diffonde

Per chi **diffonde** le sanzioni sono penali e crescono con lo scopo economico:

| Condotta | Norma (L. 633/1941) | Pena |
|---|---|---|
| Mettere a disposizione del pubblico un'opera protetta su reti telematiche, **a qualsiasi scopo** | art. 171, c. 1, lett. a-bis | multa da 51 a 2.065 euro; ammessa l'**oblazione** (pagamento di metà del massimo prima del dibattimento, che estingue il reato) |
| Duplicare abusivamente programmi per elaboratore **per trarne profitto**, o distribuirli, venderli, detenerli a scopo commerciale; realizzare mezzi per rimuovere le protezioni del software | art. 171-bis, c. 1 | reclusione da 6 mesi a 3 anni e multa; pene più alte se il fatto è di rilevante gravità |
| Comunicare al pubblico un'opera protetta immettendola in reti telematiche **a fini di lucro** | art. 171-ter, c. 2, lett. a-bis | reclusione da 1 a 4 anni e multa (nel testo, da 5 a 30 milioni di lire: circa 2.582-15.494 euro) |
| Produrre, distribuire, vendere strumenti o prestare servizi con la prevalente finalità di **eludere misure tecnologiche**, per uso non personale e a fini di lucro | art. 171-ter, c. 1, lett. f-bis | reclusione da 6 mesi a 3 anni e multa |

Alcune osservazioni per orientarsi:

- La legge distingue tra **fine di profitto** (art. 171-bis, più ampio: può includere anche un
  risparmio o un vantaggio non strettamente economico) e **fine di lucro** (art. 171-ter, un guadagno
  economico in senso stretto). Le **donazioni** e la pubblicità sui siti di pirateria sono il terreno
  su cui questa distinzione diventa delicata.
- Alcuni importi sono ancora espressi in lire nel testo storico della legge; la conversione in euro si
  fa al tasso fisso di 1.936,27 lire per euro.
- Gli articoli 171-bis e 171-ter sono stati modificati più volte (da ultimo dalla legge 93/2023 e dal
  decreto-legge 131/2024 convertito dalla legge 166/2024): per l'applicazione concreta conta il testo
  vigente.

### 7.4 Il blocco dei siti

Il terzo strumento, dopo sanzioni amministrative e penali, è il **blocco dell'accesso** ai siti. In Italia
l'Autorità per le garanzie nelle comunicazioni (AGCOM) può ordinare ai fornitori di connettività di
impedire l'accesso a siti che violano il diritto d'autore, in base a un proprio regolamento in vigore
dal 2014, rafforzato nel 2023-2024 dalla piattaforma Piracy Shield, pensata soprattutto per lo sport in
diretta. Secondo l'ESA, a ottobre 2024 i domini di FitGirl risultavano bloccati in diversi Paesi tra cui
**Italia** e **Spagna**, e a ottobre 2026 anche in Germania; la stessa ESA ammette che i blocchi "non
hanno cambiato molto", perché nuovi domini e mirror sostituiscono quelli bloccati. È un limite noto del
blocco dei domini: agisce sull'accesso, non sulla fonte.

### 7.5 La dimensione europea e internazionale

Il quadro italiano è in larga parte attuazione di norme europee: la direttiva **2001/29/CE** (diritto
esclusivo di comunicazione e messa a disposizione del pubblico, art. 3; tutela delle misure
tecnologiche, art. 6), la direttiva **2009/24/CE** sui programmi per elaboratore e la direttiva
**2004/48/CE** sul rispetto dei diritti di proprietà intellettuale (strumenti civili, risarcimenti).

Sul piano internazionale, lo strumento di pressione più visibile è la *Review of Notorious Markets* del
Rappresentante per il commercio degli Stati Uniti (**USTR**), un elenco annuale di mercati e siti
considerati centrali per contraffazione e pirateria, compilato anche sulla base delle segnalazioni
dell'industria. Non ha effetti giuridici diretti, ma orienta le pressioni diplomatiche e commerciali.
FitGirl vi compare dall'edizione 2024 (pubblicata a gennaio 2025).

> [!example] Esempio: perché l'operatore è difficile da colpire
> Il sito di FitGirl non ospita file, il gestore non è identificato, il dominio usa servizi di
> protezione della privacy e infrastrutture di mitigazione DDoS (nel 2021 l'indirizzo IP risultava
> appartenere al fornitore russo DDoS-Guard), e i file viaggiano su reti peer-to-peer distribuite tra
> milioni di utenti. Ogni leva giuridica classica (rimozione, sequestro, blocco) colpisce un solo
> pezzo di un sistema progettato per non avere un centro.

## 8. L'economia della pirateria: che cosa dicono i dati

### 8.1 Il concetto chiave: il tasso di sostituzione

La domanda "quanto costa la pirateria?" sembra semplice, ma nasconde un'insidia. Non ogni copia pirata
è una **vendita persa**: molte persone che scaricano un gioco non lo avrebbero mai comprato al prezzo
pieno (per mancanza di soldi, di interesse o di accesso), e qualcuna, dopo averlo provato, finisce per
comprarlo.

> [!note] Definizione
> **Tasso di sostituzione** (*displacement rate*): numero di acquisti legali che vengono a mancare per
> ogni consumo illegale. Un tasso di 1 significa che ogni copia pirata è una vendita persa; un tasso di
> 0 che la pirateria non toglie vendite; un tasso negativo che la pirateria **aumenta** le vendite
> (effetto pubblicità o "prova prima di comprare").

Formalmente, una stima della perdita è

$$
L = N \cdot d \cdot P
$$

dove $N$ è il numero di consumi illegali, $d$ il tasso di sostituzione e $P$ il prezzo medio a cui
sarebbe avvenuto l'acquisto. Tutta la difficoltà sta in $d$, che non si osserva direttamente.

> [!example] Esempio: leggere criticamente una cifra
> Nella segnalazione all'USTR di ottobre 2026, l'ESA ha stimato in circa **1,08 miliardi di dollari**
> la perdita legata ai giochi ripacchettati da FitGirl tra marzo e agosto 2026, contando oltre 15,4
> milioni di utenti negli *swarm* BitTorrent e assumendo un prezzo di 69,99 dollari per ciascuno.
> Nella formula: $N \approx 15{,}5$ milioni, $P = 69{,}99$ dollari e, implicitamente, $d = 1$. Il
> prodotto dà infatti circa 1,08 miliardi. Ma $d = 1$ è proprio l'ipotesi che la letteratura empirica
> respinge: con un tasso realistico, anche solo di 0,2, la stessa stima scenderebbe a circa 220
> milioni. La cifra è un **limite superiore** costruito da una parte interessata, non una misura del
> danno.

### 8.2 Lo studio della Commissione europea (2017)

Lo studio più citato in Europa è *Estimating displacement rates of copyrighted content in the EU*,
realizzato dalla società di consulenza olandese Ecorys per la Commissione europea, terminato nel 2015
ma **pubblicato solo nel settembre 2017**, dopo una richiesta di accesso agli atti dell'eurodeputata
Julia Reda (la Commissione ha negato un legame tra la pubblicazione e la richiesta). Lo studio si basa
su un sondaggio su circa **30.000 persone** in sei Paesi (Germania, Francia, Polonia, Spagna, Svezia,
Regno Unito) e riguarda musica, audiovisivi, libri e videogiochi.

Le conclusioni principali:

- in generale lo studio **non trova prove statistiche robuste** che la pirateria online riduca le vendite;
- l'unica eccezione robusta riguarda i **film recenti di successo**, con un tasso di sostituzione stimato
  intorno al **40%**;
- per i **videogiochi** la stima è addirittura di segno **positivo**: circa **24 transazioni legali in più
  ogni 100 consumi illegali**, che gli autori collegano all'acquisto di contenuti aggiuntivi da parte di
  chi gioca;
- per libri, musica e giochi i prezzi correnti risultano grosso modo in linea con quanto i pirati
  dichiarano di essere disposti a pagare.

L'associazione europea dell'industria videoludica (ISFE, oggi Video Games Europe) ha contestato lo studio,
giudicando "controintuitivo" il risultato sui giochi e accusando la metodologia (un unico modello di
comportamento del consumatore applicato a settori con modelli di business molto diversi) di non
comprendere l'economia dei videogiochi. Va anche ricordato che i dati sono **dichiarativi** (le persone
riferiscono il proprio consumo, anche illegale, in un sondaggio) e riguardano un periodo, la metà degli
anni 2010, in cui il mercato era diverso da quello del 2026.

### 8.3 Il resto della letteratura

Il quadro accademico generale è meno favorevole alla pirateria di quanto lo studio Ecorys lasci
pensare. Le rassegne di Brett Danaher, Michael D. Smith e Rahul Telang (Carnegie Mellon) concludono che
la grande maggioranza degli studi pubblicati su riviste scientifiche trova un **danno statisticamente
significativo** alle vendite: nella versione del 2020, 29 studi su 33. Queste rassegne riguardano però
soprattutto **musica e film**; per i videogiochi la letteratura è più scarsa, e lo studio di Volckmann
(5.3) è uno dei pochi lavori quantitativi specifici. I due risultati non sono necessariamente in
contraddizione: Volckmann trova un danno concentrato nelle **prime settimane**, che un sondaggio generale
sul consumo medio può non cogliere.

Una sintesi onesta, quindi: la pirateria **non** trasforma ogni download in una vendita persa, e le
cifre dell'industria basate su $d = 1$ sono gonfiate; ma ci sono buone prove che, almeno nella finestra
di lancio, la disponibilità di copie pirata **riduce** i ricavi in modo misurabile.

### 8.4 Il dibattito etico

Gli argomenti a difesa della pirateria (o almeno dei repack) ricorrono sempre uguali, e conviene
esaminarli uno per uno:

- **"È un problema di servizio, non di prezzo."** Nel 2011 Gabe Newell, cofondatore di Valve, sostenne
  che la pirateria è "quasi sempre un problema di servizio e non di prezzo". L'idea è che offerte legali
  comode (come Steam) riducono la pirateria più dei DRM. È un'osservazione con un fondo empirico, ma
  non giustifica la copia illegale: spiega perché avviene.
- **"Prezzi regionali e accessibilità."** In molti Paesi il prezzo di un gioco nuovo è una quota
  rilevante del salario mensile. È un argomento di equità reale, a cui l'industria ha risposto in parte
  con prezzi regionali differenziati.
- **"Provare prima di comprare."** È coerente con l'effetto positivo stimato da Ecorys, ma la diffusione
  delle versioni dimostrative e dei rimborsi rende la giustificazione più debole di un tempo.
- **"Danneggia solo i grandi editori."** È smentito dalla stessa FitGirl, che nel 2016 ammetteva che a
  soffrire sono soprattutto alcuni giochi indipendenti, per i quali le vendite di lancio sono vitali.
- **"Contro i DRM invasivi."** Il fastidio per Denuvo e simili è diffuso anche tra chi compra; ma la
  risposta coerente, per chi la sostiene, è premiare chi vende senza DRM, non copiare chi lo usa.

Dal punto di vista del diritto, nessuno di questi argomenti rende lecito scaricare o diffondere copie non
autorizzate; dal punto di vista dell'analisi, alcuni spiegano bene **perché** la domanda di pirateria
esiste e come l'offerta legale può ridurla.

## 9. Preservazione dei videogiochi

### 9.1 Il problema: giochi che scompaiono

Nel luglio 2023 la Video Game History Foundation e la Software Preservation Network hanno pubblicato
uno studio (curato da Phil Salvador) su un campione casuale di 1.500 giochi usciti negli Stati Uniti
prima del 2010: l'**87%** non era più disponibile commercialmente in alcuna forma, e per i giochi
anteriori al 1985 la quota ancora in vendita scendeva al 3%. Per giocare legalmente a quei titoli
restano il mercato dell'usato da collezione o la visita a un archivio.

A questo si aggiunge il problema dei giochi che **smettono di funzionare** quando l'editore spegne i
server necessari al loro uso. L'iniziativa dei cittadini europei *Stop Destroying Videogames*
(nota come "Stop Killing Games"), che chiede di obbligare gli editori a lasciare i giochi venduti in
uno stato funzionante, ha raccolto **1.294.188 firme valide**, raggiungendo le soglie in 24 Stati
membri; è stata presentata alla Commissione il 26 gennaio 2026 e la Commissione ha adottato la sua
risposta formale il 16 giugno 2026. A dicembre 2026 il seguito legislativo resta da vedere.

### 9.2 I repack sono preservazione?

Nelle discussioni online la pirateria viene spesso difesa come "preservazione". Il caso di FitGirl aiuta
a vedere i limiti di questo argomento:

- FitGirl ripacchetta soprattutto **giochi recenti**, cioè proprio quelli che sono in vendita: la
  funzione prevalente è la distribuzione, non la conservazione.
- Un repack è una copia **modificata** (craccata, rimpacchettata, priva di parti opzionali se l'utente
  non le scarica), senza documentazione sulla provenienza. La preservazione archivistica cerca il
  contrario: copie **fedeli** all'originale, con metadati, conservate in istituzioni che possano
  garantirne l'accesso nel tempo.
- Nel diritto europeo esistono eccezioni specifiche per le istituzioni di tutela del patrimonio culturale
  (biblioteche, archivi, musei), che possono fare copie a fini di conservazione: la strada istituzionale
  esiste, anche se tutti concordano che sia lenta e incompleta.

Detto questo, è un dato storico che molti giochi oggi introvabili sono sopravvissuti **anche** grazie a
copie circolate in modo non autorizzato. La relazione tra pirateria e memoria culturale è ambigua, e
proprio per questo merita di essere discussa con precisione invece che con slogan.

## Fraintendimenti comuni

- **"FitGirl cracka i giochi."** No: per sua stessa dichiarazione e per tutte le fonti, FitGirl
  ricomprime release già craccate da altri. Senza crack non c'è repack.
- **"I repack sono più piccoli perché tolgono pezzi del gioco."** Non nel caso dei repack *lossless*:
  dopo l'installazione i file sono identici agli originali. Il risparmio viene dalla ricompressione
  e dalla deduplicazione, più la possibilità di non scaricare componenti opzionali. (Esistono però
  anche repack "rippati", di altri autori, che tolgono davvero parti del gioco.)
- **"Compressione migliore significa magia."** No: c'è un limite teorico (l'entropia) e nessun
  compressore può ridurre tutto. I giochi si comprimono molto perché sviluppatori ed editori usano
  formati veloci ma poco efficienti e duplicano i dati.
- **"L'installazione è lenta perché il repack è fatto male."** È il contrario: è lenta perché la
  compressione è spinta al massimo e l'installer deve ricostruire bit per bit gli stream originali.
  Il repack scambia banda di rete con tempo di calcolo.
- **"Il checksum garantisce che il file è sicuro."** No: una somma di controllo verifica che i dati non
  siano stati corrotti, non che l'installer non sia malevolo.
- **"Se scarico per uso personale non rischio nulla."** No: in Italia è prevista almeno una sanzione
  amministrativa, e con BitTorrent si condivide anche mentre si scarica, il che può integrare la
  messa a disposizione del pubblico punita penalmente.
- **"Lo studio UE ha dimostrato che la pirateria non fa danni."** Lo studio Ecorys non ha trovato
  prove robuste di sostituzione nella maggior parte dei settori, ma ha trovato un effetto sui film
  recenti; la maggior parte della letteratura scientifica trova un danno, e per i giochi lo studio su
  Denuvo indica perdite concentrate nelle prime settimane.
- **"Ogni download è una vendita persa."** Altrettanto falso: è l'ipotesi $d = 1$, smentita dai dati,
  su cui si basano le stime più alte dell'industria.
- **"Denuvo è stato battuto, quindi è inutile."** Secondo l'unico studio sistematico, se resiste circa
  tre mesi protegge gran parte dei ricavi di lancio; il suo obiettivo realistico è ritardare, non
  impedire.

## Riepilogo

1. La pirateria dei videogiochi è una **filiera**: cracker (aggirano le protezioni), scena warez e
   gruppi P2P (pubblicano), repacker (ricomprimono e ridistribuiscono). FitGirl è un **repacker**.
2. Dell'identità di FitGirl si conoscono solo dichiarazioni: donna, nata in Russia, residente in
   Lettonia secondo la FAQ, attiva pubblicamente almeno dal 2014-2015. Nulla è verificato in modo
   indipendente.
3. Il modello dichiarato è: niente crack, niente vendite, donazioni, nessun file ospitato sul sito,
   distribuzione via BitTorrent e mirror.
4. I repack *lossless* sfruttano una **catena** di precompressione (decomprimere gli stream interni per
   poterli ricomprimere bit per bit), deduplicazione a lungo raggio (SREP) e compressione forte (LZMA).
   Il limite teorico è l'entropia di Shannon.
5. L'installazione è lenta perché deve ripetere al contrario la catena e ricomprimere gli stream
   originali: il repack conviene solo se il tempo di download risparmiato supera quello di installazione.
6. I **DRM** locali non possono essere invulnerabili; **Denuvo** è un anti-tamper che punta a ritardare
   il crack. Secondo Volckmann (2024), un crack nella prima settimana costa in media circa il 20% dei
   ricavi, uno dopo 12 settimane quasi nulla.
7. I **siti falsi** e gli **installer infetti** sono un rischio concreto e documentato (Crackonosh,
   StaryDobry), favorito dall'abitudine a ignorare gli antivirus.
8. In Italia chi scarica per uso personale rischia una **sanzione amministrativa** (154 euro, fino a
   5.000 nei casi gravi, art. 174-ter); chi diffonde rischia **sanzioni penali** (artt. 171, 171-bis,
   171-ter); la copia privata non copre fonti illecite (CGUE, ACI Adam, 2014).
9. L'**economia** della pirateria ruota attorno al tasso di sostituzione: lo studio Ecorys per la
   Commissione (pubblicato nel 2017) non trova effetti robusti sui giochi, la letteratura generale
   trova perlopiù danni, e le stime dell'industria che assumono una vendita persa per ogni download
   sono gonfiate.
10. La **preservazione** è un problema reale (87% dei giochi pre-2010 introvabile), ma i repack di giochi
    recenti sono distribuzione, non preservazione.

## Glossario

- **Anti-tamper** (*anti-tamper*): protezione che impedisce di modificare un programma e il suo DRM.
- **BitTorrent**: protocollo peer-to-peer in cui chi scarica condivide anche i pezzi ricevuti.
- **Checksum / somma di controllo** (*checksum*): impronta breve di un file che cambia se cambia anche un
  solo bit; verifica l'integrità, non la sicurezza.
- **Compressione senza perdita** (*lossless compression*): compressione reversibile che restituisce
  esattamente i dati originali.
- **Crack**: modifica che disattiva o aggira una protezione contro la copia.
- **Deduplicazione a lungo raggio** (*long-range deduplication*): eliminazione di blocchi ripetuti a
  grande distanza, tramite impronte hash.
- **Denuvo**: sistema anti-tamper per giochi PC di Denuvo Software Solutions (gruppo Irdeto dal 2018).
- **DRM** (*Digital Rights Management*): misure tecniche che limitano l'uso di un'opera digitale.
- **Entropia** (*entropy*): quantità media di informazione per simbolo; limite inferiore della
  compressione senza perdita.
- **Ingegneria inversa** (*reverse engineering*): analisi di un programma compilato per capirne il
  funzionamento.
- **LZ77**: famiglia di algoritmi che sostituiscono sequenze ripetute con riferimenti all'indietro.
- **LZMA** (*Lempel–Ziv–Markov chain Algorithm*): compressore ad alto rapporto di Igor Pavlov, usato da 7-Zip.
- **Misure tecnologiche di protezione** (*technological protection measures*): nome giuridico europeo dei
  DRM e delle protezioni anti-copia.
- **NFO**: file di testo descrittivo che accompagna ogni release della scena.
- **Nuke**: marcatura di una release della scena come difettosa o non conforme alle regole.
- **Precompressione** (*precompression*): decompressione degli stream interni già compressi, con
  informazioni per ricomprimerli in modo bit-identico.
- **Repack**: nel mondo P2P, ridistribuzione ricompressa di un gioco già craccato; nella scena, release
  corretta dello stesso gruppo.
- **Scena warez** (*warez scene*): rete chiusa di gruppi che pubblicano contenuti protetti su server privati.
- **Tasso di sostituzione** (*displacement rate*): acquisti legali persi per ogni consumo illegale.
- **Topsite**: server privato ad alta velocità su cui la scena pubblica le release.

## Lezioni correlate

- [[mini-pc|Mini PC]]: l'hardware su cui girano i giochi; utile per capire CPU, memoria e dischi coinvolti
  nell'installazione dei repack.
- [[storia-degli-llm|Storia degli LLM]]: la teoria dell'informazione di Shannon, qui usata per la compressione, è anche
  alla base dei modelli linguistici.
- [[prng|PRNG]]: i generatori di numeri pseudocasuali; anche lì l'entropia misura l'imprevedibilità di una sorgente.
- [[compressione-dei-dati|Compressione dei dati]]: lezione non ancora scritta sulla teoria e gli algoritmi della compressione
  (Huffman, LZ77, codifica aritmetica).
- [[diritto-d-autore|Diritto d'autore]]: lezione non ancora scritta sul diritto d'autore in Italia e nell'UE.
- [[drm|DRM]]: lezione non ancora scritta sulla storia e la tecnica delle misure anti-copia.
- [[bittorrent|BitTorrent]]: lezione non ancora scritta sul funzionamento del protocollo peer-to-peer.

## Per approfondire

- Claude E. Shannon, *A Mathematical Theory of Communication* (1948): l'articolo fondativo della teoria
  dell'informazione, con il teorema della codifica di sorgente.
- David Salomon, Giovanni Motta, *Handbook of Data Compression*, Springer: manuale di riferimento su
  LZ77, LZMA e codifica aritmetica.
- Stephen Witt, *How Music Got Free* (2015): storia della scena
  warez musicale, utile per capire la cultura e l'organizzazione dei gruppi di release.
- William M. Volckmann II, *The Revenue Effects of Denuvo Digital Rights Management on PC Video Games*,
  *Entertainment Computing* (2024): lo studio quantitativo su Denuvo.
- Ecorys, *Estimating displacement rates of copyrighted content in the EU* (Commissione europea, 2017):
  lo studio completo, con la metodologia del sondaggio.
- Video Game History Foundation, *Survey of the Video Game Reissue Market in the United States* (2023):
  lo studio sull'87% dei giochi introvabili.

## Fonti

**Testi e articoli accademici**
- W. M. Volckmann II, "The Revenue Effects of Denuvo Digital Rights Management on PC Video Games",
  *Entertainment Computing*, vol. 52, 2024 (consultato tramite i resoconti di Tom's Hardware, TechSpot,
  heise e TweakTown).
- B. Danaher, M. D. Smith, R. Telang, "Piracy and Copyright Enforcement Mechanisms", NBER, 2013.
  https://www.nber.org/papers/w19150
- B. Danaher, M. D. Smith, R. Telang, *Copyright Enforcement in the Digital Age: Empirical Economic
  Evidence and Conclusions* (working paper per lo USPTO), Carnegie Mellon University, 2020.
  https://www.cmu.edu/entertainment-analytics/documents/uspto.pdf
- Ecorys (M. van der Ende et al.), *Estimating displacement rates of copyrighted content in the EU*,
  Commissione europea, DG GROW, 2015 (pubblicato 2017). https://cdn.netzpolitik.org/wp-upload/2017/09/displacement_study.pdf
- J. P. Quintais, commento a CGUE C-435/12 *ACI Adam*, *IIC*, 2015. https://dx.doi.org/10.1007/s40319-014-0295-7
- R. Caso, "Misure tecnologiche di protezione: cinquanta (e più) sfumature di grigio della Corte di
  giustizia europea", Trento Law and Technology Research Group, Research Paper n. 19, 2014.
  https://iris.unitn.it/handle/11572/68849

**Fonti normative e istituzionali**
- Legge 22 aprile 1941, n. 633, artt. 171, 171-bis, 171-ter, 174-ter (testo aggiornato su Brocardi.it).
  https://www.brocardi.it/legge-diritto-autore/
- Corte di giustizia dell'UE, sentenza 23 gennaio 2014, causa C-355/12, *Nintendo e a. c. PC Box*
  (comunicato stampa n. 9/14). https://curia.europa.eu/
- Corte di giustizia dell'UE, sentenza 10 aprile 2014, causa C-435/12, *ACI Adam e a.*
  https://curia.europa.eu/jcms/upload/docs/application/pdf/2014-04/cp140058fr.pdf
- Camera dei deputati, proposta di legge AC 2414 (XIX legislatura) e documentazione sulla legge 93/2023.
  https://documenti.camera.it/leg19/pdl/pdf/leg.19.pdl.camera.2414.19PDL0144380.pdf
- USTR, *2024 Review of Notorious Markets for Counterfeiting and Piracy*, gennaio 2025. https://ustr.gov/
- U.S. Department of Justice, comunicati su Operation Buccaneer (dicembre 2001; febbraio 2007).
  https://www.justice.gov/archive/opa/pr/2001/December/01_crm_643.htm
- Commissione europea, Iniziativa dei cittadini europei "Stop Destroying Videogames" (notizie del 26
  gennaio 2026 e del 16 giugno 2026). https://citizens-initiative.europa.eu/stop-destroying-videogames_en
- Commissione europea, notizia sulla pubblicazione dello studio sui tassi di sostituzione.
  https://ec.europa.eu/newsroom/growth/items/604502

**Documentazione tecnica**
- C. Schneider, *Precomp* (repository e documentazione). https://github.com/schnaader/precomp-cpp
- Razor12911, *XTool* (repository). https://github.com/Razor12911/xtool
- B. Ziganshin, *SREP* (ripubblicazione non ufficiale dell'ultimo codice). https://github.com/Intensity/srep
- "Lempel–Ziv–Markov chain algorithm", Wikipedia (inglese). https://en.wikipedia.org/wiki/Lempel%E2%80%93Ziv%E2%80%93Markov_chain_algorithm
- "Rzip", Wikipedia (inglese), per la genealogia di SREP. https://en.wikipedia.org/wiki/Rzip
- Epic Games, "Gaming Software Pioneer RAD Game Tools Now Part of Epic Games", gennaio 2021.
  https://www.epicgames.com/site/en-US/news/epic-acquires-rad-game-tools

**Sicurezza informatica**
- Avast / Gen Digital, "Cryptominer Malware Hidden Inside Online Games Infected Over 222,000 Systems
  Worldwide", 25 giugno 2021. https://newsroom.gendigital.com/2021-06-25-Cryptominer-Malware-Hidden-Inside-Online-Games-Infected-Over-222,000-Systems-Worldwide
- Kaspersky, Securelist, "StaryDobry campaign spreads XMRig miner via torrents", febbraio 2025.
  https://securelist.com/starydobry-campaign-spreads-xmrig-miner-via-torrents/115509/
- BleepingComputer, "Cracked Garry's Mod, BeamNG.drive games infect gamers with miners", 2025.
  https://www.bleepingcomputer.com/news/security/cracked-garrys-mod-beamngdrive-games-infect-gamers-with-miners/
- Kaspersky, comunicati e blog sui giochi falsi e sui malware nei giochi pirata (2019-2025).
  https://www.kaspersky.com/blog/miner-xmrig-delivered-via-torrents/53061/

**Giornalismo e opere di riferimento**
- P. Klepek, "The People Who Upload", *Kotaku*, 25 marzo 2016. https://kotaku.com/the-people-who-upload-1767142345
- TorrentFreak, "Meet FitGirl, the Repack Queen of Pirated Games", 2020. https://torrentfreak.com/meet-fitgirl-the-repack-queen-of-pirated-games-200604/
- TorrentFreak, "Google Promotes Pirate Videogame Repacker FitGirl to Musical Artist Status", giugno 2020.
  https://torrentfreak.com/google-promotes-pirate-videogame-repacker-fitgirl-to-musical-artist-status-200609/
- TorrentFreak, "Denuvo Cracker EMPRESS 'Arrested', Blames Repacker FitGirl & Reddit For Witch-Hunt",
  febbraio 2021. https://torrentfreak.com/denuvo-cracker-empress-arrested-blames-repacker-fitgirl-reddit-for-witch-hunt-210224/
- TorrentFreak, "FitGirl Pirate Repacker Warns Domain Name Could Be Lost, Perhaps Forever", agosto 2021.
  https://torrentfreak.com/?p=208512
- TorrentFreak, "Game Companies List 'FitGirl-Repacks' as a Key Piracy Threat", 20 ottobre 2024.
  https://torrentfreak.com/game-companies-list-fitgirl-repacks-as-a-notorious-piracy-threat-241020/
- TorrentFreak, "Game Industry Asks U.S. to Flag Denuvo Cracker 'voices38' as Notorious Piracy Threat",
  12 ottobre 2026. https://torrentfreak.com/game-industry-asks-u-s-to-flag-denuvo-cracker-voices38-as-notorious-piracy-threat/
- EDRi, "Did the EU Commission hide a study?", 2017. https://edri.org/our-work/did-the-eu-commission-hide-a-study/
- *Der Standard*, "Zurückgehaltene EU-Studie: Raubkopien steigern Games-Verkäufe", 2017.
  https://derstandard.at/2000064422074/Zurueckgehaltene-EU-Studie-Raubkopien-steigern-Games-Verkaeufe
- Video Games Europe (ISFE), "European copyright infringements study lacks understanding of industry
  sales and economics". https://www.videogameseurope.eu/news/european-copyright-infringements-study-lacks-understanding-of-industry-sales-and-economics/
- Video Game History Foundation, "87% Missing: the Disappearance of Classic Video Games", luglio 2023.
  https://gamehistory.org/87percent/
- Tom's Hardware, "Irdeto Security Firm Acquires Denuvo DRM Maker", gennaio 2018.
  https://www.tomshardware.com/news/irdeto-acquires-denuvo-drm-maker,36387.html
- "FitGirl Repacks", "Denuvo", "Warez scene", Wikipedia (inglese), usate come punto di
  partenza. https://en.wikipedia.org/wiki/FitGirl_Repacks · https://en.wikipedia.org/wiki/Denuvo ·
  https://en.wikipedia.org/wiki/Warez_scene
