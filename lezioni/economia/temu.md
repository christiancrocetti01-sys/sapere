---
title: "Temu"
description: "Modello di business, crescita e controversie del marketplace di PDD Holdings (gruppo Pinduoduo)."
materia: economia
tags: [e-commerce, marketplace, piattaforme-digitali, cina, pdd-holdings, digital-services-act, commercio-internazionale, tutela-dei-consumatori]
livello: intermedio
creata: 2026-12-10
aggiornata: 2026-12-10
prerequisiti: []
---

> [!abstract] In sintesi
> Temu è un marketplace online lanciato negli Stati Uniti nel settembre 2022 da PDD Holdings, il gruppo
> che controlla anche la piattaforma cinese Pinduoduo. Vende quasi di tutto a prezzi molto bassi grazie a
> un modello in cui la piattaforma, più che i venditori, controlla prezzi, logistica e promozione, e mette
> i consumatori occidentali in contatto diretto con le fabbriche cinesi. In tre anni è diventato uno dei
> siti di shopping più visitati al mondo. Nello stesso tempo è finito al centro di indagini e procedimenti
> sulla sicurezza dei prodotti, sulle tecniche di vendita manipolative, sui dati personali e sul lavoro
> forzato. Tra il 2025 e il 2026 la fine dell'esenzione doganale per i piccoli pacchi negli Stati Uniti e
> il nuovo dazio europeo hanno messo in crisi il meccanismo su cui si reggeva. Capire Temu aiuta a capire
> come funzionano oggi le piattaforme di e-commerce globali e come gli Stati cercano di regolarle.

## Perché è importante

Fino ai primi anni 2020 il commercio elettronico di massa in Occidente era dominato da Amazon e, per i
prodotti economici spediti dalla Cina, da AliExpress e Wish. Temu ha cambiato le cose in pochi mesi:
spendendo miliardi in pubblicità, ha portato a centinaia di milioni di persone un catalogo enorme di
oggetti a pochi euro, spediti direttamente dalla Cina con il trasporto pagato dalla piattaforma.

Il caso è interessante da più punti di vista.

- **Economico.** Mostra un modello di piattaforma diverso dal marketplace classico: la piattaforma fissa
  i prezzi e gestisce la catena logistica, mentre i fornitori si limitano a produrre.
- **Commerciale e giuridico.** I prezzi bassissimi sono resi possibili in buona parte da regole doganali
  e fiscali pensate per un'altra epoca, come l'esenzione per i pacchi di basso valore. Temu è diventato
  quindi il simbolo del dibattito sulla loro riforma.
- **Regolatorio.** Temu è uno dei primi grandi banchi di prova del *Digital Services Act* europeo: è stato
  multato, è stato oggetto di conclusioni preliminari ed è sotto indagine per *dark pattern*, dati e
  sussidi esteri.
- **Geopolitico.** Le accuse sulla raccolta di dati e sul lavoro forzato nelle catene di fornitura
  rientrano nella più ampia competizione tecnologica e commerciale tra Stati Uniti, Unione europea e Cina.

## Prerequisiti

Non servono conoscenze specialistiche. È utile sapere che cos'è un **marketplace** (*online
marketplace*), cioè una piattaforma su cui venditori terzi offrono prodotti ai consumatori, e avere
un'idea di cosa siano dazi e IVA all'importazione. Il quadro normativo generale sull'e-commerce
extra-UE (IVA e regime IOSS, soglia doganale di 150 euro, riforma doganale europea, *Digital Services Act*,
regolamento sulla sicurezza generale dei prodotti) è spiegato in dettaglio nella lezione [[aliexpress|AliExpress]].
Qui lo si richiama solo per quanto serve a capire Temu.

## 1. Che cos'è Temu e chi lo possiede

### 1.1 Un marketplace "dalla fabbrica al consumatore"

Temu si presenta come una piattaforma online che mette in contatto consumatori, commercianti, produttori
e marchi di tutto il mondo. In concreto è un sito e soprattutto un'app su cui si comprano abbigliamento,
casalinghi, gadget elettronici, giocattoli, accessori per auto, attrezzi e molto altro, quasi sempre di
marchi sconosciuti e a prezzi molto più bassi di quelli dei negozi tradizionali.

Formalmente Temu **non vende in proprio**: è un intermediario tra venditori terzi, per lo più produttori
e commercianti cinesi, e acquirenti finali. Lo ribadisce anche l'autorità antitrust tedesca, che lo
descrive come gestore di piattaforme di vendita che non opera come venditore. Come si vedrà nel capitolo
4, però, nel suo modello originario la piattaforma ha un controllo sul prezzo, sulla logistica e sulla
promozione molto superiore a quello di un marketplace tradizionale. Proprio questo ibrido tra
intermediario e rivenditore è la chiave per capirlo.

Il nome, secondo le spiegazioni circolate a partire dal materiale promozionale dell'azienda, viene dallo
slogan inglese *Team up, price down* ("unisciti agli altri, il prezzo scende"). È un richiamo all'idea di
acquisto di gruppo nata con Pinduoduo. In cinese il nome non ha un significato particolare.

### 1.2 La catena societaria

Temu appartiene a **PDD Holdings Inc.**, una società registrata nelle Isole Cayman e quotata al Nasdaq.
Il gruppo controlla due piattaforme:

- **Pinduoduo** (拼多多), uno dei maggiori marketplace del mercato cinese, che opera solo in Cina;
- **Temu**, che opera solo fuori dalla Cina.

Fino al 2023 la società si chiamava Pinduoduo Inc. e aveva la sede principale a Shanghai. Nel febbraio
2023 ha assunto il nome PDD Holdings e nei documenti depositati presso l'autorità di borsa statunitense
(SEC) ha indicato come sede principale degli uffici esecutivi un indirizzo di Dublino, in Irlanda (St
Stephen's Green). La stampa ha parlato di "trasferimento della sede in Irlanda", ma Pinduoduo ha
precisato ai media cinesi che il quartier generale operativo del business cinese resta a Shanghai e che
Dublino è la sede legale delle attività internazionali. Le due affermazioni sono compatibili: la sede
dichiarata della holding è Dublino, mentre gran parte delle operazioni, dei dipendenti e dei fornitori
resta in Cina.

Le società operative che gestiscono Temu sono principalmente due:

- **Whaleco Inc.**, costituita negli Stati Uniti (Delaware, con uffici a Boston, Massachusetts), che
  gestisce Temu sul mercato americano;
- **Whaleco Technology Limited**, con sede a Dublino, che gestisce Temu in Europa ed è il destinatario
  formale dei provvedimenti delle autorità europee.

```mermaid
flowchart TD
    A["PDD Holdings Inc.<br/>(Isole Cayman; sede dichiarata: Dublino)"] --> B["Pinduoduo<br/>(mercato cinese, Shanghai)"]
    A --> C["Temu<br/>(mercati esteri)"]
    C --> D["Whaleco Inc.<br/>(USA, Boston)"]
    C --> E["Whaleco Technology Ltd<br/>(UE, Dublino)"]
    C --> F["Altre controllate locali<br/>(es. Turchia, Giappone...)"]
```

### 1.3 Le persone

Il fondatore di Pinduoduo è **Colin Huang** (Huang Zheng), ex ingegnere di Google, che fondò la società
nel 2015 dopo altre esperienze imprenditoriali. Al momento della quotazione, nel 2018, deteneva circa il
47% del capitale, e per qualche anno è stato tra le persone più ricche della Cina. Ha lasciato la carica
di amministratore delegato nel luglio 2020 e quella di presidente nel marzo 2021, dicendo di volersi
dedicare alla ricerca nelle scienze alimentari e della vita. In quell'occasione ha affidato al consiglio
di amministrazione l'esercizio dei propri diritti di voto. Oggi il gruppo è guidato da **Chen Lei**,
copresidente e coamministratore delegato, e da **Zhao Jiazhen**, coamministratore delegato dal 2023.

## 2. Le radici: Pinduoduo e il commercio sociale

### 2.1 Il problema che Pinduoduo voleva risolvere

A metà degli anni 2010 il commercio elettronico cinese era dominato da Alibaba (Taobao, Tmall) e da
JD.com. Questi colossi servivano soprattutto i consumatori urbani delle grandi città. Restava scoperta
un'enorme fascia di popolazione delle città minori e delle campagne, con redditi più bassi e molta
sensibilità al prezzo, che in Cina si chiama "mercato che affonda" (*sinking market*, 下沉市场).

Pinduoduo, fondato nel 2015, puntò proprio su questo pubblico con due idee.

### 2.2 L'acquisto di gruppo e il commercio sociale

La prima idea è l'**acquisto di gruppo** (*group buying*): un prodotto ha un prezzo normale e un prezzo
più basso se un certo numero di persone lo compra insieme entro un tempo limitato. Per raggiungere il
numero, l'utente condivide il link con amici e parenti, soprattutto su **WeChat**, l'app di messaggistica
onnipresente in Cina. Il nome stesso, Pinduoduo, si traduce più o meno come "mettersi insieme per
(avere) di più".

> [!note] Definizione
> **Commercio sociale** (*social commerce*): forma di commercio elettronico in cui la scoperta e
> l'acquisto dei prodotti avvengono attraverso relazioni e interazioni sociali (condivisione con amici,
> gruppi di acquisto, giochi, raccomandazioni), anziché solo attraverso la ricerca su un catalogo.

> [!example] Esempio
> Un cesto di mandarini costa 30 yuan se acquistato da soli e 19,9 yuan "in gruppo". Una persona apre un
> gruppo e manda il link in una chat di famiglia: se entro 24 ore altre due persone aderiscono, tutti
> pagano il prezzo ridotto. Il venditore ottiene tre ordini con un unico "annuncio" e la piattaforma
> acquisisce due nuovi utenti senza pagare pubblicità. Il costo di acquisizione dei clienti viene in
> pratica trasformato in uno sconto (i numeri sono illustrativi).

Questo meccanismo ha un vantaggio economico preciso: abbassa il **costo di acquisizione dei clienti**
(*customer acquisition cost*), perché sono gli stessi utenti a fare pubblicità. Aggrega inoltre la
domanda, cosa che permette di negoziare prezzi più bassi con i produttori.

### 2.3 Dall'agricoltura al "consumatore verso produttore"

La seconda idea è partire dai prodotti agricoli: frutta e verdura vendute direttamente dai produttori
rurali ai consumatori, saltando i passaggi della distribuzione. Da qui il modello si è esteso ai beni di
consumo, diventando quello che in letteratura si chiama **C2M** (*consumer-to-manufacturer*, "dal
consumatore al produttore"). I dati sulla domanda aggregata dalla piattaforma vengono passati ai
produttori, che fabbricano ciò che si sa già di poter vendere, in grandi volumi e con margini ridotti,
senza grossisti né marchi intermedi.

> [!note] Definizione
> **C2M** (*consumer-to-manufacturer*): modello in cui la piattaforma raccoglie e aggrega la domanda dei
> consumatori e la trasmette direttamente ai produttori, che producono su misura di quella domanda
> eliminando intermediari (grossisti, distributori, marchi). In cambio dei volumi garantiti, i produttori
> accettano margini molto bassi.

### 2.4 La crescita di Pinduoduo

La formula ha funzionato in modo spettacolare. Pinduoduo si è quotato al Nasdaq nel luglio 2018,
raccogliendo circa 1,6 miliardi di dollari. Nel 2020 ha superato Alibaba per numero di acquirenti
attivi annui (788 milioni) e negli anni successivi ha dichiarato oltre 900 milioni di utenti. Il suo
successo in Cina, insieme al rallentamento del mercato interno, è la premessa di Temu: l'obiettivo era
esportare in Occidente la stessa ricetta di prezzi bassissimi, catena di fornitura cinese, gioco e
condivisione sociale.

## 3. Nascita ed espansione di Temu

### 3.1 Il lancio negli Stati Uniti (2022)

Temu è stato lanciato negli Stati Uniti nel **settembre 2022**, con una sede a Boston. Secondo l'analisi
di John Deighton della Harvard Business School, nel dicembre 2022 era già l'app più scaricata sugli store
di Apple e Google negli USA, con 19 milioni di installazioni a gennaio 2023.

### 3.2 Il Super Bowl

Il salto di notorietà arrivò il 12 febbraio 2023, con lo spot trasmesso durante il **Super Bowl LVII**,
la finale del football americano e l'evento televisivo più seguito dell'anno negli Stati Uniti. Lo spot,
intitolato *Shop like a billionaire* ("Fai acquisti come un miliardario"), andò in onda due volte; il
costo è stato stimato intorno ai 14 milioni di dollari. L'idea era che, con prezzi così bassi, chiunque
potesse comprare senza guardare il cartellino. Nel febbraio 2024 Temu tornò al Super Bowl LVIII con più
spazi pubblicitari, accompagnati da oltre 15 milioni di dollari in buoni e omaggi, nonostante alcuni
parlamentari avessero chiesto all'emittente di non trasmetterli.

### 3.3 L'espansione nel mondo e in Europa

L'espansione è stata rapidissima:

- **marzo 2023**: Australia e Nuova Zelanda;
- **aprile 2023**: Francia, Germania, **Italia**, Paesi Bassi, Spagna e Regno Unito;
- **gennaio 2024**: Sudafrica, indicato come il 49° paese;
- **2025**: oltre 90 mercati.

In Europa la crescita degli utenti è stata misurata grazie agli obblighi del *Digital Services Act*, che
impone alle piattaforme di pubblicare ogni sei mesi il numero medio di utenti mensili attivi nell'UE.
Temu ha dichiarato oltre 45 milioni di utenti mensili (circa 75 milioni nel semestre chiuso a marzo 2024).
Per questo il 31 maggio 2024 la Commissione europea lo ha designato **piattaforma online di dimensioni
molto grandi** (VLOP, *very large online platform*). Nel primo semestre 2025 gli utenti mensili medi
nell'UE erano 115,7 milioni, di cui 19,3 milioni in Germania, secondo i dati citati dall'antitrust
tedesco. Per l'Italia, i dati dell'azienda riportati dalla stampa specializzata indicano circa 12,9
milioni di utenti mensili nello stesso periodo.

> [!warning] Da verificare
> Il dato italiano (circa 12,9 milioni di utenti mensili nel primo semestre 2025) proviene da una sola
> fonte secondaria che riprende il rapporto di trasparenza di Temu. Anche le stime più recenti per l'UE
> (circa 124 milioni nel primo semestre 2026, contro circa 130 milioni nel secondo semestre 2025) sono
> riportate da fonti secondarie: andrebbero controllate sui rapporti di trasparenza ufficiali.

Nel 2024 le analisi di traffico (Similarweb) collocavano Temu al secondo posto tra i siti di shopping più
visitati al mondo, dopo Amazon, e a fine 2024 il numero di utenti mensili della sua app superava
quello dell'app di Amazon a livello globale.

```mermaid
timeline
    title Temu: le tappe principali
    2015 : Colin Huang fonda Pinduoduo
    2018 : Pinduoduo si quota al Nasdaq
    2022 : Settembre, lancio di Temu negli USA
    2023 : Spot al Super Bowl LVII
         : PDD Holdings, sede dichiarata a Dublino
         : Aprile, arrivo in Europa e in Italia
    2024 : Modello semi-managed e venditori locali
         : Maggio, designazione VLOP nell'UE
         : Ottobre, procedimento formale DSA
    2025 : Maggio, fine del de minimis USA per la Cina
         : Ottobre, indagine del Bundeskartellamt
         : Dicembre, ispezione UE sui sussidi esteri
    2026 : Maggio, multa DSA di 200 milioni di euro
         : Luglio, dazio UE di 3 euro sui piccoli pacchi
         : Novembre, impegni CPC e nuove conclusioni DSA
```

## 4. Il modello di business

### 4.1 Come guadagna PDD Holdings

PDD Holdings non pubblica i conti separati di Temu. Il bilancio consolidato distingue due grandi voci di
ricavo:

- **servizi di marketing online** (*online marketing services and others*): in sostanza la pubblicità
  che i venditori pagano per dare visibilità ai propri prodotti, voce tipica di Pinduoduo;
- **servizi di transazione** (*transaction services*): commissioni e margini sulle vendite. Secondo gli
  analisti è qui che confluisce la maggior parte dei ricavi di Temu, perché nel modello *fully managed*
  la piattaforma trattiene la differenza tra il prezzo pagato dal consumatore e quanto riconosce al
  fornitore.

### 4.2 Il modello "fully managed" (gestione completa)

Nel modello con cui Temu è nato, detto in cinese 全托管 e in inglese **fully managed** o *consignment*
("in conto vendita"), la divisione dei compiti è netta:

1. il **fornitore** (spesso una fabbrica o un grossista cinese) propone un prodotto e un **prezzo di
   fornitura**; dopo l'approvazione, invia la merce ai magazzini di Temu in Cina;
2. **Temu** decide il prezzo al pubblico, cura le schede e le fotografie, promuove il prodotto, gestisce
   la spedizione internazionale, l'assistenza clienti e i resi.

In altre parole, il fornitore rinuncia all'autonomia sul prezzo e alla relazione con il cliente in
cambio di volumi e di oneri operativi minimi. È qui che il modello di Temu si discosta di più dal
marketplace classico, in cui ogni venditore fissa i propri prezzi e gestisce le spedizioni.

Il controllo dei prezzi si esercita anche attraverso una sorta di **asta al ribasso** (*reverse
auction*) tra fornitori: tra più fabbriche che offrono prodotti simili, la piattaforma favorisce chi
accetta il prezzo più basso. Secondo testimonianze di venditori riportate dalla stampa, Temu chiedeva
prezzi inferiori a quelli praticati sugli altri marketplace e ripetuti tagli, talvolta fino a vendere in
perdita. Nel luglio 2024 centinaia di fornitori hanno protestato negli uffici di una società logistica
collegata a Temu a Guangzhou contro un sistema di penali giudicato opaco: penali per problemi
post-vendita, crescenti al peggiorare di un punteggio di qualità, e pagamenti trattenuti. Temu ha
parlato di poche decine di venditori coinvolti e di controversie su "questioni post-vendita".

### 4.3 Il modello "semi-managed" e i venditori locali

Dal 2024 Temu ha affiancato al modello originario altre formule:

- il **semi-managed** (半托管): il venditore tiene la merce in magazzini nel paese di destinazione, si
  occupa della spedizione e propone il prezzo, mentre Temu fornisce la vetrina, il traffico e
  l'assistenza. La libertà di prezzo resta però limitata da tetti e verifiche della piattaforma;
- i **programmi per venditori locali** (*local seller program*): negli USA dal marzo 2024, poi in molti
  altri paesi tra cui Regno Unito, Francia, Italia, Giappone, Messico e Australia, aperti anche a
  imprese non cinesi con magazzino nel paese.

Il passaggio a queste formule ha più motivazioni: accorciare i tempi di consegna, ridurre la dipendenza
dal trasporto aereo pacco per pacco e, soprattutto, prepararsi alla fine delle esenzioni doganali (vedi
capitolo 9). Per i fornitori ha significato anche farsi carico di costi (magazzino, ultimo miglio) prima
sostenuti dalla piattaforma: fu uno dei motivi delle proteste del 2024.

```mermaid
flowchart LR
    subgraph FM["Fully managed (2022)"]
      F1["Fabbrica / fornitore in Cina"] -->|"merce + prezzo di fornitura"| F2["Magazzino Temu in Cina"]
      F2 -->|"spedizione aerea pacco per pacco"| F3["Consumatore in UE/USA"]
      F4["Temu: prezzo al pubblico,<br/>marketing, assistenza, resi"] -.-> F2
    end
    subgraph SM["Semi-managed / locale (dal 2024)"]
      S1["Venditore"] -->|"stock spedito in blocco"| S2["Magazzino nel paese<br/>di destinazione"]
      S2 -->|"consegna nazionale"| S3["Consumatore"]
      S4["Temu: vetrina, traffico,<br/>tetti ai prezzi"] -.-> S1
    end
```

### 4.4 Il controllo dei prezzi sotto la lente dell'antitrust

Il controllo dei prezzi da parte della piattaforma ha attirato l'attenzione delle autorità della
concorrenza. L'8 ottobre 2025 il **Bundeskartellamt**, l'autorità antitrust tedesca, ha avviato un
procedimento contro Whaleco Technology Limited. Il sospetto è che Temu intervenga in modo illecito sulla
determinazione dei prezzi dei venditori sul marketplace tedesco, arrivando forse a fissare esso stesso i
prezzi finali. Il presidente dell'autorità, Andreas Mundt, ha osservato che requisiti di questo tipo
possono restringere la concorrenza e far salire i prezzi negli altri canali di vendita, perché un
venditore obbligato a offrire su Temu il prezzo più basso ha meno incentivo a ridurlo altrove. Il
procedimento è nato anche da una denuncia della federazione tedesca del commercio (HDE) ed è in corso;
le contestazioni non sono accertate.

## 5. La macchina della crescita: pubblicità, giochi, coupon

### 5.1 Una spesa pubblicitaria senza precedenti

Temu è cresciuto comprando attenzione. Secondo il *Wall Street Journal*, nel 2023 PDD ha speso quasi 2
miliardi di dollari in pubblicità su Meta (Facebook, Instagram), diventandone il primo inserzionista; le
stime degli analisti sono più basse (circa 1-1,2 miliardi), e Temu ha contestato la cifra senza
comunicare la propria. Era comunque tra i primi inserzionisti anche di Google. La spesa complessiva di
PDD in vendite e marketing è salita a 111,3 miliardi di yuan nel 2024 e a 125,3 miliardi nel 2025, circa
il 29% dei ricavi.

### 5.2 Le perdite iniziali

Una spesa così alta, insieme ai prezzi bassissimi e al trasporto pagato, ha fatto pensare che Temu
perdesse denaro su ogni ordine. Le stime circolate per il 2023 vanno da circa 6 dollari per ordine
(Goldman Sachs) a 20-30 dollari (altre analisi giornalistiche e di banche d'affari). Si tratta di stime
di terzi, metodologicamente fragili: l'azienda non pubblica i dati. È certo invece che il gruppo nel suo
complesso è molto redditizio grazie a Pinduoduo, e che questa redditività ha finanziato l'espansione
all'estero.

### 5.3 Gamification, coupon e referral

La seconda leva, ereditata da Pinduoduo, è la **ludicizzazione** (*gamification*): l'app contiene
mini-giochi (pesci o piante virtuali da far crescere, ruote della fortuna da girare), conti alla rovescia,
crediti e premi che si sbloccano completando azioni come aprire l'app ogni giorno, guardare prodotti o
invitare amici. I programmi di **referral** premiano chi porta nuovi utenti con buoni o prodotti gratuiti,
replicando in versione occidentale la logica dell'acquisto di gruppo.

Questi meccanismi aumentano il tempo passato nell'app e la frequenza degli acquisti, ma sono anche quelli
che le autorità europee considerano potenzialmente manipolativi. La Commissione ha incluso tra i filoni
d'indagine del 2024 i "programmi di ricompensa simili a giochi" e i rischi di una progettazione che crea
dipendenza. Con gli impegni presi nel 2026 (capitolo 8), Temu ha eliminato nell'UE i giochi che gli
utenti erano obbligati a fare per accedere al marketplace, come la ruota della fortuna.

> [!note] Definizione
> **Dark pattern** (*dark pattern* o *deceptive design*): scelta di progettazione di un'interfaccia che
> spinge l'utente a decisioni che altrimenti non prenderebbe, per esempio acquistare di più, cedere più
> dati o rinunciare a cancellarsi. Esempi tipici: falsa scarsità ("quasi esaurito"), timer fittizi,
> sconti calcolati su prezzi di riferimento gonfiati, percorsi di cancellazione tortuosi.

## 6. Perché costa così poco

La domanda che tutti si pongono ha una risposta composta da più fattori, nessuno dei quali da solo basta
a spiegare i prezzi.

1. **Eliminazione degli intermediari.** Il prodotto va dalla fabbrica al consumatore senza importatore,
   grossista, distributore e negozio, ognuno dei quali applicherebbe il proprio ricarico.
2. **Pressione sui fornitori.** Il controllo dei prezzi e le aste al ribasso spingono i margini dei
   produttori al minimo. In una fase di sovracapacità dell'industria cinese, molte fabbriche accettano
   margini bassissimi pur di vendere.
3. **Costi di produzione cinesi e prodotti senza marchio.** Nessun costo di marchio, design o
   pubblicità a carico del produttore, e spesso qualità e controlli di conformità minimi (capitolo 8).
4. **Esenzioni doganali per i piccoli pacchi.** Negli Stati Uniti fino al 2025 i pacchi di valore fino a
   800 dollari entravano senza dazi, con la cosiddetta regola **de minimis**. Nell'UE fino a luglio 2026
   le spedizioni fino a 150 euro erano esenti da dazi (l'IVA, invece, è dovuta dal 2021). Spedire milioni
   di pacchi singoli anziché container permetteva di non pagare dazi che un importatore tradizionale
   avrebbe pagato. Un'indagine del Congresso statunitense stimava nel 2023 che Temu e Shein insieme
   valessero oltre il 30% delle spedizioni *de minimis* entrate negli USA nell'anno precedente.
5. **Logistica aerea consolidata.** I pacchi vengono raggruppati e spediti per via aerea in grandi
   volumi, con tariffe negoziate. È un sistema veloce ma pensato per pacchi singoli, che sfrutta proprio
   l'esenzione.
6. **Sussidi della piattaforma.** Nella fase di lancio PDD ha accettato perdite (spedizione gratuita,
   coupon, pubblicità) finanziate dagli utili di Pinduoduo, per conquistare quote di mercato.

> [!example] Esempio (illustrativo)
> Una lampada da tavolo prodotta a Shenzhen costa in fabbrica 4 euro. Nel canale tradizionale un
> importatore la porta in Europa in container, paga il dazio, la rivende a un grossista e poi a un
> negozio: al consumatore può arrivare a 20-25 euro. Su Temu la stessa lampada viaggia in un pacco
> singolo, senza dazio (prima del luglio 2026), senza intermediari, con il trasporto in parte coperto
> dalla piattaforma: può essere venduta a 7-8 euro. La differenza nasce da un insieme di risparmi reali
> (intermediari, ricarichi) e di costi spostati altrove: dazi non pagati, controlli di sicurezza non
> fatti, margini compressi dei fornitori, perdite assorbite dalla piattaforma. I numeri sono ipotetici e
> servono solo a mostrare il meccanismo.

Resta aperta la questione dei **sussidi pubblici**. Nel dicembre 2025 la Commissione europea ha
ispezionato gli uffici di Temu a Dublino nell'ambito del regolamento sulle sovvenzioni estere, per
verificare se l'azienda abbia ricevuto sussidi da un governo extra-UE capaci di falsare la concorrenza
(capitolo 8). Al dicembre 2026 non c'è alcun accertamento in tal senso.

## 7. Temu a confronto: AliExpress, Shein, Amazon

| | **Temu** | **AliExpress** | **Shein** | **Amazon** |
|---|---|---|---|---|
| Gruppo | PDD Holdings | Alibaba | Shein (sede a Singapore) | Amazon (USA) |
| Nascita | 2022 | 2010 | 2008 | 1994 (marketplace dal 2000) |
| Natura | Marketplace con forte controllo della piattaforma | Marketplace aperto | Marchio di moda verticale, poi anche marketplace (dal 2023) | Rivenditore diretto e marketplace |
| Chi fissa il prezzo | Temu (fully managed) o venditore entro tetti | Il venditore | Shein per i propri prodotti | Amazon o il venditore |
| Catalogo | Tutto, senza marchio | Tutto | Soprattutto moda | Tutto, inclusi grandi marchi |
| Logistica | Pacchi diretti dalla Cina, poi magazzini locali | Pacchi diretti, magazzini locali crescenti | Pacchi diretti, magazzini locali | Rete di magazzini locali e consegna rapida |
| Leva di crescita | Pubblicità massiccia, gioco, referral | Prezzo e assortimento | Novità continue, social media | Velocità, affidabilità, abbonamento Prime |

Alcune differenze meritano un commento.

- **Con AliExpress** Temu condivide il catalogo e l'origine cinese delle merci. La differenza principale
  sta nel controllo: su AliExpress i venditori sono imprese autonome che fissano i prezzi e spediscono,
  mentre su Temu, nel modello originario, la piattaforma decide quasi tutto. Per approfondire
  AliExpress e il quadro normativo comune si veda [[aliexpress|AliExpress]].
- **Con Shein** la confusione è frequente, ma i modelli sono diversi. Shein è nato come marchio di moda
  che progetta capi propri e li fa produrre in piccoli lotti di prova, riordinando quelli che vendono
  (*test and reorder*), con una rete di fornitori relativamente ristretta e molto integrata. Temu è un
  marketplace generalista con un numero di fornitori molto più ampio e meno integrato. Le due aziende
  hanno avuto anche numerose cause reciproche per concorrenza sleale e violazione del diritto d'autore.
- **Con Amazon** la differenza riguarda il posizionamento: Amazon punta su velocità e affidabilità, con
  magazzini locali. La pressione di Temu e Shein lo ha però spinto a lanciare nel novembre 2024 **Amazon
  Haul**, una sezione dell'app con prodotti sotto i 20 dollari spediti dalla Cina in una o due settimane:
  una risposta diretta al modello Temu.

## 8. Controversie e procedimenti

In questo capitolo bisogna distinguere con cura tre livelli: **accuse** (di associazioni, ricercatori,
politici, venditori allo scoperto), **procedimenti in corso** (indagini e cause non concluse) e **fatti
accertati** (decisioni definitive o accordi). Temu ha sempre respinto le accuse principali.

### 8.1 Sicurezza dei prodotti

È il fronte più documentato. Diverse prove d'acquisto indipendenti hanno trovato quote molto alte di
prodotti non conformi alle norme europee.

- **Toy Industries of Europe** (associazione dei produttori europei di giocattoli, quindi parte
  interessata) ha acquistato 19 giocattoli su Temu a fine 2023: nessuno era conforme alle norme UE e 18
  presentavano un rischio reale per la sicurezza.
- **Altroconsumo** ha condotto due indagini, nel 2023 su 28 prodotti e nel 2024 su 25, trovando problemi
  di qualità e sicurezza (giocattoli, cosmetici) e molti prodotti non conformi alla normativa italiana ed
  europea.
- Nel febbraio 2025 il **BEUC**, l'organizzazione europea dei consumatori, ha raccolto i risultati dei
  test delle associazioni nazionali, concludendo che Temu è una "porta d'ingresso" di prodotti pericolosi
  in Europa: tra i casi più gravi, giocattoli con ftalati (sostanze che alterano il sistema ormonale)
  fino a 240 volte oltre il limite. Il BEUC precisa che i test erano mirati a categorie a rischio e quindi
  non statisticamente rappresentativi dell'intero catalogo.
- Nell'ottobre 2025 **Stiftung Warentest** (Germania), con le associazioni belga e danese, ha testato 162
  prodotti comprati su Temu e Shein (collane, caricatori USB, giocattoli per bambini sotto i tre anni):
  110 non rispettavano i requisiti UE e circa un quarto era potenzialmente pericoloso. Tra i caricatori,
  52 su 54 non superavano i requisiti elettrici e di durata. Tra i prodotti Temu c'erano caricatori che si
  surriscaldavano e panni per giocattoli con formaldeide circa cinque volte oltre il limite.
- Il britannico **Which?** ha trovato stufette elettriche pericolose e caricatori privi delle marcature
  obbligatorie. Ha anche riconosciuto che Temu tende a rimuovere rapidamente i prodotti segnalati.

La risposta tipica di Temu è stata rimuovere i prodotti e sanzionare i venditori. Il problema
strutturale è che i controlli preventivi su milioni di prodotti di venditori terzi sono costosi e il
modello si regge su margini minimi. Su questo punto la Commissione europea ha infatti costruito la sua
azione (capitolo 8.6).

### 8.2 Pratiche commerciali e dark pattern

Nel maggio 2024 il BEUC ha presentato alla Commissione una denuncia ai sensi del *Digital Services Act*
(campagna *Taming Temu*), e 17 associazioni nazionali, tra cui Altroconsumo, l'hanno presentata alle
proprie autorità. Le contestazioni riguardavano dark pattern che spingono a spendere più del previsto o
rendono difficile chiudere l'account, la scarsa tracciabilità dei venditori e le informazioni
insufficienti sui sistemi di raccomandazione.

Parallelamente, nel novembre 2024 la Commissione e la **rete CPC** (*Consumer Protection Cooperation*,
la rete delle autorità nazionali di tutela dei consumatori, di cui per l'Italia fa parte l'AGCM) hanno
avviato un'azione coordinata contro Temu, guidata da Belgio, Germania e Irlanda. Si è chiusa il **26
novembre 2026** con impegni vincolanti, la più ampia azione della rete CPC per numero di questioni
esaminate. Temu si è impegnato tra l'altro a:

- distinguere gli sconti veri dai semplici confronti con prezzi di riferimento, mostrando tasse e costi
  prima del pagamento;
- introdurre controlli contro le recensioni false e uno strumento per segnalarle;
- eliminare i giochi obbligatori, come la ruota della fortuna, per accedere al marketplace;
- togliere i messaggi di pressione come "quasi esaurito" da pagina principale e schede prodotto;
- usare un pulsante chiaro "ordina e paga", rimborsare entro 14 giorni, offrire assistenza telefonica
  e chatbot in tutte le lingue UE/SEE;
- chiarire le informazioni sul proprio programma di donazioni ambientali;
- adottare meccanismi "anti-elusione" per evitare che pratiche simili ricompaiano in altre forme.

Se gli impegni non saranno rispettati, le autorità nazionali potranno sanzionare Temu. Per l'Italia, le
ricerche svolte non hanno trovato provvedimenti sanzionatori dell'**AGCM** specificamente rivolti a Temu
al dicembre 2026: l'azione sulle pratiche commerciali si è svolta a livello europeo, attraverso la rete
CPC. Il coordinatore italiano per i servizi digitali ai sensi del DSA è invece l'**AGCOM**, a cui
Altroconsumo si è rivolta nel 2024.

### 8.3 Dati personali e sicurezza dell'app

Sul piano dei dati occorre separare con particolare attenzione fatti e accuse.

- **Il caso Pinduoduo (2023).** Nel marzo 2023 Google ha sospeso dal Play Store l'app cinese
  **Pinduoduo**, non Temu, dopo aver trovato malware in versioni distribuite fuori dallo store ufficiale
  che sfruttavano una vulnerabilità di Android. Pinduoduo ha negato. Temu è rimasto disponibile.
- **Il rapporto Grizzly (2023).** Nel settembre 2023 Grizzly Research, una società che aveva una
  posizione ribassista (*short*) sul titolo PDD e quindi traeva vantaggio da un suo calo, ha definito
  l'app di Temu uno spyware. Diversi esperti hanno criticato il rapporto perché descriveva cosa l'app
  *potrebbe* fare più che cosa faceva davvero.
- **Le cause degli Stati americani.** Molte cause si basano in parte su quel rapporto. L'**Arkansas** ha
  fatto causa nel giugno 2024, accusando l'app di essere "malware" e di raccogliere dati oltre quanto
  dichiarato; secondo fonti secondarie, nel luglio 2026 un giudice ha respinto la richiesta di
  archiviazione di Temu e la causa prosegue. Sono seguiti il **Nebraska** (giugno 2025), il **Kentucky**
  (luglio 2025), l'**Arizona** (dicembre 2025) e il **Texas** (febbraio 2026). Nell'ottobre 2026 il Texas
  ha chiuso la propria causa con un accordo: Temu paga 3 milioni di dollari, conserva i dati dei texani su
  server negli USA di proprietà di un'azienda americana con accesso limitato dalla Cina, si sottopone a
  verifiche annuali e a test sulle sostanze nocive nei prodotti, senza ammettere responsabilità. Temu
  definisce le accuse "totalmente infondate" e basate su "disinformazione" di un venditore allo scoperto.
- **Corea del Sud (2025).** Nel maggio 2025 il garante coreano per la privacy (PIPC) ha sanzionato
  Whaleco Technology per circa 1,37 miliardi di won (circa un milione di dollari), soprattutto per aver
  trasferito dati di utenti in Cina, Giappone e Singapore senza informarli adeguatamente: una delle poche
  decisioni sanzionatorie definitive sul tema dei dati.

> [!warning] Da verificare
> Lo stato processuale delle cause degli Stati americani (in particolare la decisione del luglio 2026
> nella causa dell'Arkansas) è riportato da fonti secondarie e non è stato controllato sui registri dei
> tribunali.

### 8.4 Lavoro forzato e cotone dello Xinjiang

Nel giugno 2023 la **Commissione speciale della Camera dei rappresentanti USA sul Partito comunista
cinese** ha pubblicato un rapporto preliminare bipartisan dal titolo *Fast Fashion and the Uyghur
Genocide*. Secondo il rapporto, Temu aveva dichiarato di non svolgere audit e di non avere un sistema di
conformità per assicurarsi che i prodotti non fossero fabbricati con il lavoro forzato degli uiguri,
vietato dalla legge statunitense (*Uyghur Forced Labor Prevention Act*). Il rapporto concludeva che il
rischio di contaminazione da lavoro forzato nelle sue catene di fornitura era "estremamente alto".
Sottolineava inoltre che, poiché tutti i prodotti di Temu costavano meno di 800 dollari, le spedizioni
viaggiavano in regime *de minimis*, con meno dati doganali e quindi controlli più difficili. Temu dichiara
una politica di "tolleranza zero" verso il lavoro forzato. Si tratta di una valutazione di rischio
politica, non di un accertamento giudiziario di casi specifici.

### 8.5 Trasparenza dei venditori negli Stati Uniti

Nel settembre 2025 la **FTC** (*Federal Trade Commission*) e il Dipartimento di Giustizia hanno chiuso con
un accordo la prima azione in assoluto basata sull'*INFORM Consumers Act*, la legge che obbliga i
marketplace a verificare e rendere visibili identità e contatti dei venditori e a offrire canali per
segnalare attività sospette. Temu ha pagato una sanzione civile di 2 milioni di dollari e si è impegnato
a presentare rapporti di conformità per dieci anni.

### 8.6 Temu e il diritto europeo: il *Digital Services Act*

Il *Digital Services Act* (DSA) impone alle piattaforme designate come VLOP obblighi rafforzati:
valutare ogni anno i "rischi sistemici" del servizio (per esempio la diffusione di prodotti illegali),
adottare misure per attenuarli, rendere trasparenti i sistemi di raccomandazione, garantire l'accesso ai
dati ai ricercatori. Le sanzioni possono arrivare al 6% del fatturato mondiale annuo. Il funzionamento
generale del DSA è spiegato in [[aliexpress|AliExpress]]; qui interessa la sequenza dei passaggi su Temu.

1. **31 maggio 2024**: designazione come VLOP.
2. **31 ottobre 2024**: la Commissione apre un **procedimento formale** su quattro filoni:
   (a) i sistemi per limitare la vendita di prodotti non conformi, compreso il ritorno di venditori già
   sospesi; (b) i rischi della progettazione che crea dipendenza, inclusi i programmi di ricompensa
   simili a giochi; (c) la trasparenza dei sistemi di raccomandazione e l'offerta di un'opzione non
   basata sulla profilazione; (d) l'accesso dei ricercatori ai dati.
3. **28 luglio 2025**: **conclusioni preliminari** sul primo filone: Temu non avrebbe valutato
   correttamente i rischi di diffusione di prodotti illegali. Prove d'acquisto anonime (*mystery
   shopping*) indicavano che i consumatori avevano molte probabilità di trovare prodotti non conformi,
   come giocattoli per bambini e piccola elettronica.
4. **28 maggio 2026**: **decisione di non conformità e multa di 200 milioni di euro**, la più alta
   inflitta fino ad allora in base al DSA (la precedente era quella di 120 milioni a X nel dicembre 2025;
   nel luglio 2026 sarà superata dai 550 milioni inflitti ad AliExpress, vedi [[aliexpress|AliExpress]]).
   La Commissione ha concluso che la valutazione dei rischi presentata da Temu per il 2024 era generica,
   basata su informazioni sul settore e non su dati del proprio servizio. Sottovalutava gravemente la
   probabilità che i consumatori UE incontrassero prodotti illegali e non esaminava come il design del
   servizio (sistemi di raccomandazione, programmi di affiliazione con influencer) potesse amplificarne la
   diffusione. Dalle prove d'acquisto risultava che una "percentuale molto alta" dei caricatori testati non
   superava i test di sicurezza di base e che una "percentuale alta" dei giocattoli per neonati presentava
   rischi medio-alti. Temu ha definito la multa "sproporzionata", sostenendo che riguarda la valutazione
   del 2024 e non i sistemi attuali, e può ricorrere alla Corte di giustizia dell'UE.
5. **26 ottobre 2026**: secondo le fonti consultate, la Commissione ha accettato il **piano d'azione**
   presentato da Temu per rimediare alla violazione, che prevede tra l'altro una valutazione dei rischi
   intermedia entro il 30 novembre 2026.
6. **17 novembre 2026**: nuove **conclusioni preliminari**, questa volta sull'obbligo di *attenuare*
   (non più solo di valutare) il rischio di prodotti illegali. La Commissione contesta controlli di
   conformità inefficaci (rapporti di prova richiesti per una quota minima di prodotti e spesso non
   verificati, categorie ad alto rischio non prioritarie), una moderazione debole (centrata sulle
   informazioni delle inserzioni più che sulla sicurezza, moderatori umani non aumentati in proporzione
   alle inserzioni) e sanzioni poco dissuasive (applicate al singolo negozio e non al commerciante, che
   può continuare a vendere tramite altri negozi). Temu può rispondere per iscritto; un'eventuale
   decisione definitiva potrebbe comportare un'altra multa fino al 6% del fatturato mondiale.

Gli altri filoni (design che crea dipendenza, sistemi di raccomandazione, accesso ai dati) restano aperti
al dicembre 2026.

> [!tip] Valutare e attenuare: perché sono due violazioni diverse
> Il DSA distingue l'obbligo di **valutare** i rischi sistemici (articolo 34) da quello di **attenuarli**
> (articolo 35). La multa del maggio 2026 punisce una valutazione fatta male: Temu non aveva misurato
> onestamente quanto fosse probabile trovare prodotti pericolosi sulla sua piattaforma. Le conclusioni
> del novembre 2026 contestano invece l'inefficacia delle misure concrete. È come distinguere tra un
> medico che non fa la diagnosi e uno che, fatta la diagnosi, non prescrive la cura adeguata.

### 8.7 Sussidi esteri

Il **regolamento UE sulle sovvenzioni estere** (*Foreign Subsidies Regulation*, 2022) permette alla
Commissione di indagare su imprese che ricevono contributi finanziari da governi extra-UE capaci di
falsare il mercato interno. Tra il 2 e il 5 dicembre 2025 funzionari della Commissione hanno condotto
un'**ispezione a sorpresa** negli uffici di Temu a Dublino. Il 30 luglio 2026 la Commissione ha inviato a
PDD Holdings e a Whaleco Technology una comunicazione degli addebiti (*statement of grounds*) per
**ostruzione** dell'ispezione: secondo la Commissione, Temu non avrebbe fornito informazioni
sull'organizzazione delle attività UE, sui sistemi informatici e su specifici documenti contabili. Una
violazione di questo tipo può costare fino all'1% del fatturato mondiale. Temu afferma di aver collaborato
pienamente. La questione di merito, cioè se Temu abbia davvero ricevuto sussidi distorsivi, è separata e
resta aperta.

## 9. Lo shock del 2025-2026: la fine delle esenzioni sui piccoli pacchi

### 9.1 Stati Uniti: la fine del *de minimis*

Il modello originario di Temu si reggeva sull'esenzione statunitense *de minimis* (sezione 321 della
legge doganale), che permetteva di importare senza dazi le spedizioni di valore fino a 800 dollari per
persona al giorno. Le tappe della sua fine sono state:

- **2 aprile 2025**: un ordine esecutivo del presidente Trump dispone la fine dell'esenzione per le merci
  provenienti da Cina e Hong Kong, con effetto dal **2 maggio 2025**, in un contesto di dazi molto alti
  sulle importazioni cinesi;
- **29 agosto 2025**: l'esenzione viene sospesa per tutti i paesi (ordine esecutivo del 30 luglio 2025);
- **20 febbraio 2026**: la Corte suprema stabilisce che la legge sui poteri economici di emergenza
  (IEEPA) non autorizza il presidente a imporre dazi. La sospensione del *de minimis* resta però in
  vigore, confermata da nuovi atti, e dal giugno 2026 si fonda su un'autorità propria della dogana;
- **1° luglio 2027**: entrerà in vigore l'abrogazione per legge dell'esenzione, prevista dal *One Big
  Beautiful Bill Act* del luglio 2025.

La reazione di Temu è stata immediata. Già prima del 2 maggio 2025 aveva quasi azzerato la pubblicità
negli USA; dopo quella data ha smesso di vendere ai clienti americani merci spedite direttamente dalla
Cina, mostrando solo prodotti già stoccati in magazzini locali e reclutando venditori statunitensi. Le
conseguenze sono state pesanti: secondo Sensor Tower, a maggio 2025 gli utenti giornalieri negli USA
sono calati del 58%; secondo i dati di Bloomberg Second Measure sulle carte di pagamento, tra maggio e
giugno 2025 le vendite settimanali sono scese di oltre il 25% rispetto all'anno prima. Parte del budget
pubblicitario è stata spostata verso l'Europa. Nel 2026 il traffico statunitense è tornato a crescere: le
analisi di traffico per il 2026 indicano un aumento di circa il 16% rispetto al 2025. Il modello però è
cambiato, più vicino a quello di un marketplace con magazzini locali.

### 9.2 Unione europea: il dazio di 3 euro

In Europa la svolta è arrivata un anno dopo. Dal **1° luglio 2026** l'UE applica, in attesa della riforma
complessiva dell'Unione doganale, un dazio fisso temporaneo di **3 euro** per ciascuna categoria di
articoli contenuta nei pacchi di valore inferiore a 150 euro spediti da paesi extra-UE, fino al luglio
2028. I dettagli di questa misura e degli altri oneri sui piccoli pacchi sono trattati in [[aliexpress|AliExpress]].

Su un ordine medio di pochi euro, 3 euro sono un aumento proporzionalmente enorme. Le prime stime sono
eloquenti: secondo la mappa dei marketplace 2026 di Yocabe, basata sul traffico web, le visite a Temu
nel 2026 sono calate rispetto al 2025 del 71% in Italia, del 76% in Francia e del 78% in Germania. Temu è
uscito dai primi cinque marketplace italiani per visite, superato anche da Vinted. Nello stesso periodo
AliExpress ha perso molto meno (circa il 37% in Italia), probabilmente perché aveva già spostato parte
dell'offerta su magazzini europei. Altri mercati come
Canada, Brasile, Messico e Australia mostrano cali rilevanti, mentre crescono Stati Uniti e Corea del
Sud. La risposta strategica è la stessa vista negli USA: spostare le scorte in magazzini europei, da cui
le merci partono come spedizioni nazionali non soggette al dazio sui piccoli pacchi.

> [!warning] Attenzione ai numeri sul traffico
> I cali del 71-78% riguardano le **visite al sito web** misurate da una società di servizi per
> marketplace, non le vendite né gli utenti dell'app. Indicano una tendenza netta, ma non vanno letti come
> un calo equivalente del fatturato.

## 10. I numeri

Poiché PDD non separa i conti di Temu, i dati disponibili sono quelli del gruppo.

| Voce (miliardi di yuan) | 2024 | 2025 | Variazione |
|---|---|---|---|
| Ricavi totali | 393,8 | 431,8 | +10% |
| di cui servizi di marketing online | 197,9 | 217,8 | +10% |
| di cui servizi di transazione | 195,9 | 214,1 | +9% |
| Spese di vendita e marketing | 111,3 | 125,3 | +13% |
| Utile operativo | 108,4 | 94,6 | −13% |
| Utile netto attribuibile agli azionisti | 112,4 | 99,4 | −12% |

Nel 2025 i ricavi di PDD erano pari a circa 62 miliardi di dollari. L'utile, pur in calo, resta molto
elevato. La fortissima crescita del gruppo negli anni 2023-2024 (ricavi passati da 247,6 miliardi di
yuan nel 2023 a 393,8 nel 2024, +59%) è stata trainata in buona parte da Temu.

Nel **terzo trimestre 2026** (comunicato del 19 novembre 2026) i ricavi totali sono rimasti fermi a 108,3
miliardi di yuan: i servizi di marketing online sono cresciuti del 12%, mentre i **servizi di transazione,
dove confluisce gran parte di Temu, sono calati del 12%** e le spese di marketing sono scese da 30,3 a
25,3 miliardi. Il copresidente Chen Lei ha parlato di un business globale che "si adatta a un contesto
commerciale e regolatorio in evoluzione". È il segnale contabile della fase di ridimensionamento
descritta nel capitolo 9.

## 11. Questioni aperte

- **Sostenibilità del modello.** Senza le esenzioni doganali, Temu deve competere con magazzini locali,
  costi più alti e tempi di consegna simili a quelli dei concorrenti. Resta da vedere se il vantaggio di
  prezzo sopravviverà.
- **Responsabilità dei marketplace.** Il caso Temu alimenta il dibattito su quanto una piattaforma debba
  rispondere dei prodotti venduti da terzi, soprattutto quando, come nel modello *fully managed*,
  controlla prezzo e logistica. Il Regno Unito discute di rendere i marketplace legalmente responsabili
  dei prodotti pericolosi, e il regolamento UE sulla sicurezza generale dei prodotti ha già rafforzato
  gli obblighi.
- **Esito dei procedimenti europei.** Restano aperti tre filoni DSA, il procedimento sulle conclusioni del
  novembre 2026, l'indagine sui sussidi esteri e quella antitrust tedesca.
- **Dati e geopolitica.** Le cause statunitensi sull'app e l'accordo con il Texas, che impone di tenere i
  dati negli USA, indicano una tendenza alla "localizzazione" dei dati simile a quella vista con TikTok.

## Fraintendimenti comuni

- **"Temu è un negozio che vende i propri prodotti."** No: formalmente è un marketplace di venditori terzi.
  Nel modello *fully managed* però la piattaforma controlla prezzo, logistica e promozione molto più di un
  marketplace tradizionale. Proprio questa ambiguità è al centro dei procedimenti antitrust e sulla
  responsabilità per i prodotti.
- **"Temu è un'azienda irlandese" oppure "Temu è un'azienda cinese con sede a Pechino".** La holding è
  registrata alle Cayman e dichiara sede a Dublino; la società europea è irlandese, quella americana ha
  sede a Boston; le operazioni, i fornitori e le origini del gruppo sono cinesi (Shanghai). Nessuna
  etichetta semplice è del tutto corretta.
- **"È provato che l'app di Temu è uno spyware."** Non c'è un accertamento giudiziario in questo senso.
  Il malware trovato da Google nel 2023 riguardava versioni non ufficiali dell'app Pinduoduo. Le accuse
  su Temu provengono da un venditore allo scoperto e da cause statali in corso; l'unico accordo, con il
  Texas, è stato chiuso senza ammissione di responsabilità. È invece accertata, per esempio, la sanzione
  coreana sui trasferimenti di dati all'estero senza adeguata informativa.
- **"La multa UE da 200 milioni è stata data perché Temu vende prodotti pericolosi."** Più precisamente,
  è stata inflitta perché Temu non ha valutato correttamente il rischio di prodotti illegali (obbligo di
  valutazione del DSA). La contestazione sull'inefficacia delle misure concrete è oggetto delle
  conclusioni preliminari del novembre 2026, non ancora definitive.
- **"I prezzi bassi si spiegano solo con il lavoro forzato o con i sussidi di Pechino."** I prezzi
  dipendono da molti fattori documentati (assenza di intermediari, margini compressi, esenzioni doganali,
  sussidi della piattaforma, controlli di conformità minimi). Il rischio di lavoro forzato è stato
  segnalato dal Congresso USA e i sussidi esteri sono oggetto di indagine UE, ma nessuno dei due è stato
  accertato come causa dei prezzi.
- **"Temu e Shein sono la stessa cosa."** Shein è nato come marchio di moda che progetta e fa produrre
  capi propri; Temu è un marketplace generalista. Sono concorrenti diretti, anche in tribunale.
- **"Temu è in perdita."** Le stime di perdite per ordine riguardano soprattutto la fase di lancio e non
  sono verificabili, perché PDD non pubblica i conti di Temu. Il gruppo PDD è invece molto redditizio
  (circa 99 miliardi di yuan di utile netto nel 2025).

## Riepilogo

1. Temu è il marketplace internazionale di PDD Holdings, il gruppo di Pinduoduo fondato da Colin Huang;
   la holding è registrata alle Cayman, dichiara sede a Dublino e opera tramite Whaleco (Boston e Dublino).
2. Eredita da Pinduoduo il commercio sociale, l'acquisto di gruppo e il modello C2M, che collega
   direttamente la domanda dei consumatori alle fabbriche.
3. Lanciato negli USA nel settembre 2022, è esploso con lo spot al Super Bowl del 2023 ed è arrivato in
   Europa e in Italia nell'aprile 2023; nel 2024 è stato designato VLOP ai sensi del DSA.
4. Nel modello *fully managed* la piattaforma fissa i prezzi e gestisce logistica e marketing; dal 2024
   si sono aggiunti il modello *semi-managed* e i venditori locali.
5. La crescita è stata comprata con una spesa pubblicitaria enorme, con gamification e referral, e con
   perdite iniziali coperte dagli utili di Pinduoduo.
6. I prezzi bassi derivano da assenza di intermediari, pressione sui fornitori, prodotti senza marchio,
   esenzioni doganali sui piccoli pacchi, logistica aerea consolidata e sussidi della piattaforma.
7. Le controversie principali riguardano la sicurezza dei prodotti (molti test con alte quote di non
   conformità), i dark pattern, i dati personali (cause negli USA, sanzione in Corea), il rischio di
   lavoro forzato (Congresso USA, 2023) e la trasparenza dei venditori (FTC, 2025).
8. Nell'UE: multa DSA di 200 milioni (maggio 2026), piano d'azione accettato (ottobre 2026), nuove
   conclusioni preliminari (novembre 2026), impegni con la rete CPC (novembre 2026), indagini antitrust in
   Germania e sui sussidi esteri.
9. La fine del *de minimis* negli USA (2025) e il dazio UE di 3 euro (luglio 2026) hanno colpito il
   modello originario, spingendo Temu verso magazzini locali; i dati di PDD del 2026 mostrano il calo dei
   ricavi da transazione.

## Glossario

- **Acquisto di gruppo** (*group buying*): meccanismo in cui il prezzo si riduce se più persone comprano
  lo stesso prodotto insieme entro un tempo limitato.
- **Asta al ribasso** (*reverse auction*): meccanismo in cui più fornitori competono offrendo il prezzo più
  basso per lo stesso prodotto.
- **C2M** (*consumer-to-manufacturer*): modello in cui la piattaforma aggrega la domanda e la trasmette
  direttamente ai produttori, eliminando gli intermediari.
- **Commercio sociale** (*social commerce*): commercio elettronico basato su condivisione, relazioni e
  interazioni sociali.
- **Costo di acquisizione dei clienti** (*customer acquisition cost*): spesa media sostenuta per
  conquistare un nuovo cliente.
- **Dark pattern** (*dark pattern*, *deceptive design*): scelta di interfaccia che spinge l'utente a
  decisioni contrarie al proprio interesse.
- **De minimis**: esenzione doganale per le spedizioni di valore inferiore a una soglia (800 dollari negli
  USA fino al 2025; 150 euro per i dazi nell'UE fino a luglio 2026).
- **Digital Services Act** (DSA): regolamento UE (2022) sugli obblighi dei servizi digitali, con regole
  rafforzate per le piattaforme molto grandi.
- **Fully managed** (gestione completa, *consignment*): modello in cui il fornitore consegna la merce alla
  piattaforma, che fissa il prezzo e gestisce vendita, logistica e assistenza.
- **Gamification** (ludicizzazione): uso di meccaniche di gioco (premi, livelli, ruote della fortuna) per
  aumentare il coinvolgimento degli utenti.
- **Marketplace** (*online marketplace*): piattaforma su cui venditori terzi offrono prodotti ai
  consumatori.
- **Mercato che affonda** (*sinking market*): in Cina, i consumatori delle città minori e delle aree rurali,
  con redditi più bassi.
- **Rete CPC** (*Consumer Protection Cooperation Network*): rete delle autorità nazionali UE di tutela dei
  consumatori, coordinata dalla Commissione.
- **Referral**: programma che premia chi porta nuovi utenti sulla piattaforma.
- **Regolamento sulle sovvenzioni estere** (*Foreign Subsidies Regulation*): regolamento UE che consente
  di indagare sui sussidi di governi extra-UE che falsano il mercato interno.
- **Semi-managed** (gestione parziale): modello in cui il venditore tiene la merce nel paese di
  destinazione e gestisce la spedizione, mentre la piattaforma fornisce vetrina e traffico.
- **VLOP** (*very large online platform*): piattaforma con oltre 45 milioni di utenti mensili nell'UE,
  soggetta agli obblighi rafforzati del DSA.

## Lezioni correlate

- [[amazon|Amazon]]: il marketplace dominante in Occidente, che ha risposto a Temu con Amazon Haul.
- [[ebay|eBay]]: il marketplace delle aste e dell'usato, modello opposto a quello del nuovo a basso prezzo.
- [[aliexpress|AliExpress]]: il marketplace concorrente del gruppo Alibaba; contiene il quadro normativo generale
  sull'e-commerce extra-UE (IVA e IOSS, soglia di 150 euro, riforma doganale, DSA, GPSR) qui solo
  richiamato.
- [[vinted|Vinted]]: il marketplace europeo dell'usato tra privati, un modello opposto a quello del nuovo a basso prezzo.
- [[vivo|Vivo]]: un'altra impresa cinese che si espande all'estero, nella produzione di smartphone.

## Per approfondire

- John A. Deighton, *How SHEIN and Temu Conquered Fast Fashion—and Forged a New Business Model*, Harvard
  Business School Working Knowledge, 2023: breve analisi accademica dei modelli di Shein e Temu.
- BEUC, *Taming Temu* (2024) e *Under the Microscope: Tests of Temu Products by Consumer Groups* (2025):
  la denuncia delle associazioni dei consumatori e la raccolta dei test di sicurezza.
- Commissione europea, pagine sul procedimento DSA contro Temu (portale *Shaping Europe's digital
  future*): per seguire l'evoluzione dei procedimenti.
- House Select Committee on the CCP, *Fast Fashion and the Uyghur Genocide: Interim Findings*, 2023: il
  rapporto del Congresso su lavoro forzato e *de minimis*.
- PDD Holdings, relazioni annuali (modulo 20-F) e comunicati trimestrali alla SEC: i dati finanziari
  primari del gruppo.

## Fonti

**Documenti ufficiali (autorità, istituzioni, società)**
- Commissione europea, "Commission designates Temu as Very Large Online Platform under the Digital
  Services Act", 31 maggio 2024. https://digital-strategy.ec.europa.eu/da/news/commission-designates-temu-very-large-online-platform-under-digital-services-act
- Commissione europea, "Commission opens formal proceedings against Temu under the Digital Services
  Act", 31 ottobre 2024. https://digital-strategy.ec.europa.eu/en/news/commission-opens-formal-proceedings-against-temu-under-digital-services-act
- Commissione europea, "Commission preliminarily finds Temu in breach of the Digital Services Act in
  relation to illegal products on its platform", 28 luglio 2025. https://digital-strategy.ec.europa.eu/en/news/commission-preliminarily-finds-temu-breach-digital-services-act-relation-illegal-products-its
- Commissione europea, "Commission fines Temu €200 million for breaching the Digital Services Act"
  (IP/26/1178), 28 maggio 2026. https://digital-strategy.ec.europa.eu/en/news/commission-fines-temu-eu200-million-breaching-digital-services-act
- Commissione europea, "Commission preliminarily finds Temu in breach of the Digital Services Act for
  failure to tackle the sale of illegal products" (IP/26/2463), 17 novembre 2026. https://digital-strategy.ec.europa.eu/en/news/commission-preliminarily-finds-temu-breach-digital-services-act-failure-tackle-sale-illegal
- Commissione europea, "Temu commits to complying with EU consumer protection rules following action by
  national authorities" (IP/26/2594), 26 novembre 2026. https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_2594/IP_26_2594_EN.pdf
- Competition and Consumer Protection Commission (Irlanda), "CCPC and EU consumer authorities secure
  consumer protection commitments from Temu", 26 novembre 2026. https://www.ccpc.ie/news-and-media/news/article/2026/11/26/ccpc-and-eu-consumer-authorities-secure-consumer-protection-commitments-from-temu
- Bundeskartellamt, "Proceedings initiated against Temu on suspicion of influencing marketplace sellers'
  pricing", 8 ottobre 2025. https://www.bundeskartellamt.de/SharedDocs/Meldung/EN/Pressemitteilungen/2025/10_08_2025_Temu.html
- U.S. House Select Committee on the CCP, "Select Committee Releases Interim Findings on Shein, Temu
  Forced Labor" e rapporto *Fast Fashion and the Uyghur Genocide: Interim Findings*, 22 giugno 2023. https://chinaselectcommittee.house.gov/media/press-releases/select-committee-releases-interim-findings-shein-temu-forced-labor
- Federal Trade Commission, "Online Marketplace Temu to Pay $2 Million Penalty for Alleged INFORM Act
  Violations", settembre 2025. https://ftc.gov/news-events/news/press-releases/2025/09/online-marketplace-temu-pay-2-million-penalty-alleged-inform-act-violations
- U.S. Department of Justice, "Temu Agrees to $2M Civil Penalty and Injunction for Alleged Violations of
  INFORM Consumers Act", 2025. https://www.justice.gov/opa/pr/temu-agrees-2m-civil-penalty-and-injunction-alleged-violations-inform-consumers-act
- Nebraska Attorney General, "Attorney General Hilgers Files Lawsuit Against Temu for Siphoning
  Nebraskans' Phone Data", giugno 2025. https://ago.nebraska.gov/node/2410
- The White House, "Fact Sheet: President Donald J. Trump Is Protecting the United States' National
  Security and Economy by Suspending the De Minimis Exemption for Commercial Shipments Globally", luglio
  2025. https://www.whitehouse.gov/fact-sheets/2025/07/fact-sheet-president-donald-j-trump-is-protecting-the-united-states-national-security-and-economy-by-suspending-the-de-minimis-exemption-for-commercial-shipments-globally/
- Federal Register, "Indefinite Suspension of the De Minimis Exemption for Merchandise Arriving Through
  All Modes Other Than the International Postal Network", 24 giugno 2026. https://www.federalregister.gov/documents/2026/06/24/2026-12670/indefinite-suspension-of-the-de-minimis-exemption-for-merchandise-arriving-through-all-modes-other
- PDD Holdings, *Annual Report (Form 20-F) for the fiscal year ended December 31, 2025*, SEC, 2026. https://www.sec.gov/Archives/edgar/data/1737806/000110465926050727/pdd-20251231x20f.htm
- PDD Holdings, "PDD Holdings Announces Fourth Quarter 2025 and Fiscal Year 2025 Unaudited Financial
  Results", 25 marzo 2026 (riprodotto da Stock Titan). https://www.stocktitan.net/news/PDD/pdd-holdings-announces-fourth-quarter-2025-and-fiscal-year-2025-yypno24d08v2.html
- PDD Holdings, "PDD Holdings Reports Third Quarter 2026 Unaudited Financial Results" (Form 6-K), 19
  novembre 2026. https://www.sec.gov/Archives/edgar/data/0001737806/000110465926130116/tm2630261d1_ex99-1.htm

**Testi e articoli accademici**
- John A. Deighton, "How SHEIN and Temu Conquered Fast Fashion—and Forged a New Business Model", Harvard
  Business School Working Knowledge, 25 aprile 2023. https://www.library.hbs.edu/working-knowledge/how-shein-and-temu-conquered-fast-fashion-and-forged-a-new-business-model
- "A Business Analysis of Temu: The Rock-Bottom Pricing Strategy and Its Associated Risks", Dean&Francis,
  2025. https://www.researchgate.net/publication/398886366_A_Business_Analysis_of_Temu_The_Rock-Bottom_Pricing_Strategy_and_Its_Associated_Risks
- CSIS, "Looking Beyond TikTok – The Risks of Temu", Strategic Technologies Blog. https://www.csis.org/blogs/strategic-technologies-blog/looking-beyond-tiktok-risks-temu

**Associazioni dei consumatori e di settore**
- BEUC, "Taming Temu" (denuncia ai sensi del DSA), maggio 2024. https://www.beuc.eu/enforcement/taming-temu
- BEUC, "Surging online marketplace Temu flouting new EU law meant to keep consumers safe", maggio 2024. https://www.beuc.eu/press-releases/surging-online-marketplace-temu-flouting-new-eu-law-meant-keep-consumers-safe
- BEUC, *Under the Microscope: Tests of Temu Products by Consumer Groups*, 3 febbraio 2025. https://www.beuc.eu/reports/tests-temu-products-by-consumer-groups
- Altroconsumo, "Prodotti non conformi e pratiche scorrette: dall'Ue arriva la sanzione da 200 milioni di
  euro a Temu", 29 maggio 2026. https://www.altroconsumo.it/hi-tech/internet-telefono/news/segnalazione-temu
- Stiftung Warentest, "Temu und Shein: Gefährliche Schnäppchen", 30 ottobre 2025 (aggiornato 28 maggio
  2026). https://www.test.de/temu-und-shein
- Which?, "What is Temu and is it safe to buy from?", aggiornato luglio 2026. https://www.which.co.uk/news/article/what-is-temu-and-is-it-safe-to-buy-from-a7BUb4k5fBFH
- Toy Industries of Europe, "TEMU non-compliant toys" (elenco dei risultati), febbraio 2024. https://toyindustries.eu/wp-content/uploads/2024/02/TEMU-non-compliant-toys-public.pdf

**Stampa e analisi**
- Tech Policy Press, "EU Tests Limits of Platform 'Risk Assessments' with €200 Million Temu Fine", 28
  maggio 2026. https://www.techpolicy.press/eu-tests-limits-of-platform-risk-assessments-with-200-million-temu-fine/
- Euro Oriental, "Temu and the DSA: Commission preliminary findings", novembre 2026. https://www.euro-oriental.pl/en/post/temu-dsa-commission-preliminary-findings-2026
- Digital Policy Alert, "European Commission investigation into Temu's compliance with Digital Service
  Act's requirements". https://digitalpolicyalert.org/change/10160-european-commission-investigation-into-temus-compliance-with-digital-service-acts-requirement-on-establishment-of-notice-and-action-mechanism
- EU Perspectives, "Temu blocked EU subsidy inspectors. Brussels may fine it", luglio 2026. https://euperspectives.eu/2026/07/temu-blocked-eu-subsidy-inspectors-brussels-may-fine-it/
- Silicon Republic, "EU officials raid Temu's European HQ in Dublin over foreign subsidies", dicembre
  2025. https://www.siliconrepublic.com/business/temu-dublin-raid-foreign-subsidy-subsidies-china-retailer
- TechCrunch, "Chinese marketplace Temu faces EU rules as a very large online platform", 31 maggio 2024. https://techcrunch.com/2024/05/31/chinese-marketplace-temu-faces-eu-rules-very-large-online-platform
- TechCrunch, "Temu and Pinduoduo owner moves HQ to Dublin", 3 maggio 2023. https://techcrunch.com/2023/05/03/temu-pinduoduo-dublin-hq
- South China Morning Post, "Pinduoduo and Temu owner PDD moves some operations to Ireland amid scrutiny of
  Chinese apps overseas", 2023. https://amp.scmp.com/tech/article/3219418/pinduoduo-and-temu-owner-pdd-moves-some-operations-ireland-amid-scrutiny-chinese-apps-overseas
- South China Morning Post, "Discount shopping giant Temu's supply chain faces scrutiny as mainland sellers
  protest", luglio 2024. https://www.scmp.com/tech/big-tech/article/3272692/discount-shopping-giant-temus-supply-chain-faces-scrutiny-mainland-sellers-protest
- Bloomberg Law, "Hundreds of China Merchants Join Protest Against Temu Fines", luglio 2024. https://news.bloomberglaw.com/mergers-and-acquisitions/hundreds-of-merchants-join-china-protest-against-temu-over-fines
- CNBC, "Pinduoduo founder Colin Huang steps down as chairman", 17 marzo 2021. https://www.cnbc.com/2021/03/17/pinduoduo-founder-colin-huang-steps-down-as-chairman.html
- Caixin Global, "Founder departs as Pinduoduo takes China's e-commerce crown from Alibaba", 18 marzo
  2021. https://www.caixinglobal.com/2021-03-18/founder-departs-as-pinduoduo-takes-chinas-e-commerce-crown-from-alibaba-101676771.html
- Fortune, "A Former Google Employee Just Became One of China's Richest People", 27 luglio 2018. https://fortune.com/2018/07/27/pdd-ipo-colin-huang-net-worth/
- TechCrunch, "The incredible rise of Pinduoduo, China's newest force in e-commerce", 26 luglio 2018. https://techcrunch.com/2018/07/26/the-incredible-rise-of-pinduoduo
- Krebs on Security, "Google Suspends Chinese E-Commerce App Pinduoduo Over Malware", 22 marzo 2023. https://krebsonsecurity.com/2023/03/google-suspends-chinese-e-commerce-app-pinduoduo-over-malware/
- The Register, "Google suspends Pinduoduo", 21 marzo 2023. https://www.theregister.com/2023/03/21/google_suspends_pinduoduo/
- Bloomberg Law, "Kentucky Sues Temu for Collecting 'Alarming' Amount of User Data", luglio 2025. https://news.bloomberglaw.com/litigation/kentucky-sues-temu-for-collecting-alarming-amount-of-user-data
- WWD / Sourcing Journal, "Arkansas Attorney General Files Lawsuit Against Temu Over Data Privacy", giugno
  2024. https://wwd.com/sourcing-journal/industry-news/arkansas-temu-app-ecommerce-consumer-data-privacy-lawsuit-china-1238836286/
- Fortune, "Arizona becomes latest state to sue Temu", 3 dicembre 2025. https://www.fortune.com/2025/12/03/arizona-sues-temu-pdd-holdings-stealing-customer-data-china
- U.S. News / Reuters, "Chinese Online Retailer Temu Agrees to Data Privacy Curbs to Settle Texas
  Lawsuit", 16 ottobre 2026. https://money.usnews.com/investing/news/articles/2026-10-16/chinese-online-retailer-temu-agrees-to-data-privacy-restrictions-to-settle-texas-lawsuit-documents-say
- The State AG Report, "AG Ken Paxton Reaches Settlement with Temu", ottobre 2026. https://www.stateagreport.com/news/ag-ken-paxton-reaches-settlement-with-temu/
- The Korea Times, "China's Temu fined for transfer of South Korean users' personal info", 15 maggio 2025. https://www.koreatimes.co.kr/business/companies/20250515/chinas-temu-fined-for-transfer-of-south-korean-users-personal-info
- CPO Magazine, "Temu privacy law violations over South Korean data transfer rules land a $982,000 fine",
  2025. https://www.cpomagazine.com/data-protection/temu-privacy-law-violations-over-south-korean-data-transfer-rules-land-a-982000-fine/
- Investing.com / WSJ, "PDD Holdings' Temu was Meta's top advertiser by spending in 2023 - report", 2024. https://www.investing.com/news/stock-market-news/pdd-holdings-temu-was-metas-top-advertiser-by-spending-in-2023--report-432SI-3328586
- Tech.co, "Why Is Temu So Cheap? It's Losing Billions, That's Why". https://tech.co/news/why-is-temu-so-cheap
- NBC New York, "What is Temu? What we know about the retailer that spent an estimated $21 million on Super
  Bowl ads", febbraio 2024. https://www.nbcnewyork.com/super-bowl-2024/what-is-temu-what-we-know-about-the-retailer-that-spent-an-estimated-21-million-on-super-bowl-ads/5130271/
- Fortune, "China's Temu app 'shop like a billionaire' most downloaded after Super Bowl debut", 20 febbraio
  2023. https://fortune.com/2023/02/20/china-temu-app-shop-billionaire-most-downloaded-us-super-bowl-debut-amazon-walmart/
- Business of Fashion / Reuters, "Retailer Temu's Daily US Users Halve Following End of 'De Minimis'
  Loophole", giugno 2025. https://www.businessoffashion.com/news/retail/temu-daily-us-users-plummet-de-minimis-loophole/
- CBS News, "Temu halts China shipments to U.S. as de minimis tariff exemption ends", maggio 2025. https://www.cbsnews.com/amp/news/temu-halts-shipments-to-us-from-china-de-minimis-tariffs
- Moneyweb / Bloomberg, "Temu US sales plunge 25% as Amazon rival shifts focus elsewhere", giugno 2025. https://www.moneyweb.co.za/news-fast-news/temu-us-sales-plunge-25-as-amazon-rival-shifts-focus-elsewhere/
- White & Case, "United States terminates IEEPA-based tariffs following Supreme Court decision", 2026. https://www.whitecase.com/insight-alert/united-states-terminates-ieepa-based-tariffs-following-supreme-court-decision
- NBC Miami / CNBC, "Amazon debuts discount store with everything under $20 to take on Temu and Shein",
  novembre 2024. https://www.nbcmiami.com/news/business/money-report/amazon-debuts-discount-store-with-everything-under-20-to-take-on-temu-and-shein/3470815/
- Trasportale, "E-commerce, frenata di Temu e Shein in Europa", 1° dicembre 2026. https://trasportale.it/e-commerce-frenata-di-temu-e-shein-in-europa
- Media Key, "L'anno nero del fast e-commerce in Europa: Temu e Shein calano in tutti i Paesi UE", 2026. https://mediakey.it/news/lanno-nero-del-fast-e-commerce-in-europa-temu-e-shein-calano-in-tutti-i-paesi-ue-mentre-accelera-il-second-hand-in-italia-esplode-la-moda-del-buy-now-pay-later-45-sul-2025/
- Helpconsumatori, "Dazi sui piccoli pacchi, via libera del Consiglio: 3 euro dal 1° luglio 2026", 2026. https://www.helpconsumatori.it/secondo-piano/dazi-sui-piccoli-pacchi-via-libera-del-consiglio-3-euro-dal-1-luglio-2026/
- E-commerce News Europe, "12.5% more European users for Temu", 2025. https://ecommercenews.eu/12-5-more-european-users-for-temu/

**Opere di riferimento (usate solo per orientarsi)**
- Wikipedia, voci "Temu" e "Pinduoduo" (inglese), consultate a dicembre 2026. https://en.wikipedia.org/wiki/Temu ; https://en.wikipedia.org/wiki/Pinduoduo
