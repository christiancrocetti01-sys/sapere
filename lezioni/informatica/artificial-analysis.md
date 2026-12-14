---
title: "Artificial Analysis"
description: "Il sito indipendente che misura e classifica i modelli di IA: storia, Intelligence Index e sue versioni, misure di velocità e prezzo, AA-Omniscience, modello di business, critiche e confronto con LMArena ed Epoch AI, fino a dicembre 2026."
materia: informatica
tags: [intelligenza-artificiale, benchmark, llm, valutazione, classifiche]
livello: intermedio
creata: 2026-12-14
aggiornata: 2026-12-14
prerequisiti: ["[[storia-degli-llm|Storia degli LLM]]"]
---

> [!abstract] In sintesi
> **Artificial Analysis** (artificialanalysis.ai) è un'azienda che misura in modo indipendente i modelli
> di intelligenza artificiale: quanto sono "intelligenti", quanto costano, quanto sono veloci, e anche
> quanto sono veloci i fornitori cloud e i chip che li fanno girare. È nata nel 2023 come progetto
> collaterale di due consulenti, Micah Hill-Smith e George Cameron, ed è diventata una delle classifiche
> (*leaderboard*) più citate del settore. Il suo prodotto più noto è l'**Artificial Analysis Intelligence
> Index**, un punteggio composito che riassume molti test in un solo numero. Capire come è costruito,
> perché cambia di continuo e quali limiti ha è il modo migliore per leggere con giudizio qualunque
> classifica di IA.

## Perché è importante

Ogni settimana esce un nuovo modello linguistico, e ogni laboratorio lo presenta con una tabella in cui
risulta il migliore. Il problema è che quelle tabelle le compila chi vende il modello: scelgono loro i
test, il modo di porre le domande (*prompt*), il numero di tentativi, e quali risultati mostrare. Due
laboratori possono dichiarare punteggi sullo stesso test che non sono confrontabili tra loro.

Chi deve scegliere un modello (uno sviluppatore, un'azienda, anche un semplice utente curioso) ha
bisogno di un **arbitro terzo** che faccia girare tutti i modelli nelle stesse condizioni e pubblichi i
risultati. Artificial Analysis è nata esattamente per questo, e a dicembre 2026 è una delle fonti più
usate per rispondere alla domanda "qual è il modello migliore?". La sua classifica viene citata da
giornali economici, analisti e dagli stessi laboratori nei comunicati di lancio.

Studiarla serve a tre cose:

- **leggere le classifiche**: sapere che cosa misura davvero un "65" nell'Intelligence Index, e che cosa
  non misura;
- **capire la valutazione dei modelli** (*evaluation*, spesso abbreviata *eval*), una disciplina con
  problemi propri: test che si esauriscono, dati di test finiti nei dati di addestramento, giudici
  automatici imperfetti;
- **ragionare su costi e prestazioni**: il modello più "intelligente" non è quasi mai quello giusto per
  ogni uso, e Artificial Analysis è costruita proprio per mostrare questi compromessi.

## Prerequisiti

Aiuta sapere che cos'è un grande modello linguistico (LLM) e come si è arrivati ai modelli di
ragionamento e agli agenti: vedi [[storia-degli-llm|Storia degli LLM]] e [[agenti-ia|Agenti IA]].
Servono poi poche nozioni, spiegate nel testo quando compaiono: che cos'è un **token** (il pezzo di
testo, circa tre quarti di parola in inglese, con cui i modelli leggono, scrivono e vengono fatturati),
una media ponderata, e l'idea di probabilità.

## 1. Il problema: misurare l'intelligenza delle macchine

### 1.1 Che cos'è un benchmark

Per confrontare due studenti si dà loro lo stesso compito. Per confrontare due modelli si fa lo stesso:
un **benchmark** (*benchmark*) è un insieme fisso di domande o compiti, con un modo prestabilito di
correggerli, che produce un punteggio. MMLU (domande a scelta multipla su 57 materie), GPQA Diamond
(domande scientifiche di livello dottorale), AIME (problemi delle olimpiadi di matematica americane),
SWE-bench (correggere bug veri in progetti software) sono esempi famosi.

> [!note] Definizione
> **Benchmark** (*benchmark*): insieme standardizzato di compiti, con criteri di correzione fissati, usato
> per misurare e confrontare le prestazioni di sistemi diversi nelle stesse condizioni.

Un benchmark però non è neutro: il risultato dipende da come lo si somministra. Lo stesso modello può
ottenere punteggi diversi se gli si danno esempi risolti nel prompt, se gli si chiede di ragionare passo
per passo, se si prende il migliore di cinque tentativi invece del primo. Micah Hill-Smith, cofondatore di
Artificial Analysis, ricorda come esempio il lancio di Gemini 1.0 Ultra (dicembre 2023): Google riportò
il risultato su MMLU ottenuto con una tecnica di prompting propria, diversa da quella usata per i
concorrenti. Per questo l'azienda ha deciso fin dall'inizio di **non usare i numeri dichiarati dai
laboratori** e di rifare tutti i test da sé.

### 1.2 Tre famiglie di classifiche

Prima e accanto ad Artificial Analysis esistono altri modi di classificare i modelli. Conviene
distinguerli, perché rispondono a domande diverse.

| Approccio | Esempio | Come funziona | Cosa misura bene | Debolezza tipica |
|---|---|---|---|---|
| Batteria di test accademici | HELM di Stanford (fine 2022) | molti scenari e metriche, eseguiti dai ricercatori | ampiezza, trasparenza | lento ad aggiornarsi |
| Voti umani a coppie | LMArena (2023, dal 2025 Arena) | utenti confrontano due risposte anonime e votano | preferenze reali degli utenti | gusto, stile, manipolabile |
| Indice composito di test eseguiti in proprio | Artificial Analysis, Epoch AI | stessi test per tutti, risultati aggregati | confronto rapido, anche di costi e velocità | dipende dai test scelti e dai pesi |

Artificial Analysis appartiene alla terza famiglia, con una particolarità: oltre all'"intelligenza"
misura in modo sistematico **prezzo e velocità**, e non solo dei modelli ma dei singoli fornitori che li
servono.

## 2. Storia dell'azienda

### 2.1 Un progetto nato per necessità (2023)

Nel 2023 Micah Hill-Smith stava costruendo un assistente di ricerca giuridica basato sull'IA. Si accorse
che ogni scelta di progetto era un problema di misurazione: quale modello usare per questo passaggio?
Quale fornitore è più veloce? Quanto costa? Le risposte affidabili mancavano. Con George Cameron cominciò
a costruire tabelle di confronto. Cameron ha raccontato al podcast *Latent Space* (gennaio 2026) che lo
fecero perché ne avevano bisogno loro stessi e pensarono che potesse servire anche ad altri: comprarono
un dominio, pubblicarono il sito su Vercel e lo annunciarono con un tweet.

I due fondatori vengono dalla consulenza strategica, non dalla ricerca accademica:

- **Micah Hill-Smith** (amministratore delegato, CEO) è neozelandese; secondo la pagina dell'azienda ha
  provato GPT-2 durante gli studi di informatica e ha lavorato come consulente in McKinsey.
- **George Cameron** (responsabile del prodotto, CPO) ha lavorato nella consulenza strategica su data
  center e aziende tecnologiche.

Altri dettagli biografici (gli studi all'Università di Auckland, l'incontro come stagisti in Google)
compaiono solo in un'analisi di terzi che ha dovuto correggere più volte i propri errori sui fondatori:
vanno presi con cautela.

All'inizio il progetto era, nelle parole del conduttore di *Latent Space*, un progetto collaterale "in
uno scantinato di Sydney", e i fondatori pagavano di tasca propria le centinaia di dollari necessari per
far girare i test.

### 2.2 Il lancio e la crescita (2024-2025)

Il sito è stato lanciato pubblicamente a **gennaio 2024**. A farlo conoscere contribuirono la newsletter
*AI News* di swyx (Shawn Wang), che lo segnalò a metà gennaio, e l'interesse per Mixtral 8x7B, il modello
aperto di Mistral uscito poco prima: molti fornitori lo servivano a prezzi e velocità diversissimi, e
Artificial Analysis era uno dei pochi posti in cui confrontarli.

L'azienda è entrata nel programma **AI Grant** di Nat Friedman e Daniel Gross (quarto gruppo) e si è
trasferita a San Francisco. Tappe successive documentate:

- **dicembre 2024**: pubblica su Hugging Face **Big Bench Audio**, un test per i modelli vocali, poi
  citato da OpenAI nel lancio di gpt-realtime (agosto 2025);
- **aprile 2025**: TechCrunch usa i suoi dati per mostrare quanto sia diventato costoso valutare i modelli
  di ragionamento (vedi §4.4);
- **novembre 2025**: pubblica su arXiv l'articolo su **AA-Omniscience**, un test sull'affidabilità delle
  conoscenze (vedi §5);
- **dicembre 2025**: rilascia come software libero **Stirrup**, l'"imbracatura" (*harness*) con cui fa
  lavorare i modelli come agenti nei test.

### 2.3 L'azienda a dicembre 2026

> [!warning] Storia recentissima
> I dati di questo paragrafo e dei capitoli sulle versioni dell'indice e sulle classifiche si riferiscono
> a dicembre 2026 e cambiano di mese in mese. Molte informazioni vengono dall'azienda stessa e non sono
> valutazioni indipendenti.

A gennaio 2026 l'azienda contava "poco più di 20 persone". La pagina ufficiale indica la sede principale
a San Francisco, un ufficio a Melbourne e personale da remoto, e dichiara di aver valutato oltre 500
modelli, più di 100 fornitori di inferenza e più di 1.000 *endpoint* (punti di accesso a un modello
presso un fornitore), per oltre mille miliardi di token di valutazione. Si presenta come "the independent
optimization company for AI": misura i modelli e gli agenti, i cloud che li servono e i chip su cui girano
(GPU NVIDIA e AMD, TPU di Google, Trainium di AWS, Cerebras, SambaNova).

Sul finanziamento le fonti sono scarse. Secondo *Latent Space* è una delle poche aziende di AI Grant ad
aver ottenuto da Friedman e Gross un intero round *seed*; la pagina dell'azienda elenca come sostenitori
anche Andrew Ng, Adam D'Angelo (Quora), Clem Delangue (Hugging Face), Guillermo Rauch (Vercel), Shawn
Wang e Charlie Songhurst. Importo e valutazione non sono pubblici: le banche dati come PitchBook riportano
solo un investimento da acceleratore di 250.000 dollari nel 2024, mentre altre non registrano alcun round.

```mermaid
timeline
    title Artificial Analysis, tappe principali
    2023 : progetto collaterale a Sydney
    2024 : lancio pubblico (gennaio)
         : AI Grant e trasferimento a San Francisco
         : Big Bench Audio (dicembre)
    2025 : Intelligence Index v2 e v3
         : AA-Omniscience (novembre)
         : Stirrup (dicembre)
    2026 : Intelligence Index v4 (gennaio)
         : indici vocali e Speech Agent Arena
         : Intelligence Index v5 (ottobre-novembre)
```

## 3. Che cosa si trova sul sito

Il sito è gratuito e organizzato per tipo di modello e per tipo di misura.

- **Classifica dei modelli linguistici** (*LLM Leaderboard*): per ogni modello l'Intelligence Index, il
  costo per compito, il tempo per compito, la latenza e la finestra di contesto (quanti token il modello
  può leggere in una volta).
- **Pagine dei fornitori** (*providers*): lo stesso modello aperto servito da aziende diverse
  (per esempio un modello DeepSeek su Together, Fireworks, Groq...) con prezzi e velocità a confronto.
- **Valutazioni singole** (*evaluations*): i risultati di ogni test che compone l'indice, più altri test
  esterni all'indice.
- **Arene** per immagini, video e voce: classifiche basate sui voti degli utenti (vedi §6).
- **Indici tematici**: apertura dei modelli (*Openness Index*), multilinguismo, sanità, voce.
- **Hardware**: prestazioni dei chip per l'inferenza.
- **Tendenze** (*AI Trends*): grafici sull'evoluzione dell'intelligenza, dei prezzi e del divario tra
  modelli aperti e chiusi.

Accanto al sito ci sono prodotti a pagamento (vedi §8): rapporti per abbonati, valutazioni private,
accesso ai dati via API.

## 4. Misurare velocità e prezzo

La parte meno nota ma forse più originale di Artificial Analysis è la misura delle prestazioni
"commerciali". È qui che il progetto è nato.

### 4.1 Le metriche di velocità

Quando si chiede qualcosa a un modello via API, la risposta arriva un pezzo alla volta (*streaming*).
Contano quindi due cose distinte: quanto si aspetta prima di vedere qualcosa, e a che ritmo arriva il
resto.

> [!note] Definizioni
> - **Tempo al primo token** (*Time to First Token*, TTFT): secondi tra l'invio della richiesta e il
>   primo token ricevuto. Per i modelli di ragionamento è il primo token del ragionamento.
> - **Tempo al primo token di risposta** (*Time to First Answer Token*, TTFAT): secondi fino al primo
>   token della risposta vera e propria, ragionamento compreso. È ciò che l'utente percepisce come attesa.
> - **Velocità di output** (*output speed*): token generati (compresi quelli di ragionamento) divisi per
>   la durata dell'intera richiesta, TTFT incluso. Si misura in token al secondo.
> - **Tempo totale** (*end-to-end time*): dalla richiesta all'ultimo token.

In formula, per una singola richiesta:

$$
v = \frac{N_{\text{out}}}{t_{\text{fine}} - t_{\text{inizio}}}
$$

dove $N_{\text{out}}$ è il numero di token prodotti (ragionamento compreso), $t_{\text{inizio}}$ l'istante
dell'invio e $t_{\text{fine}}$ quello dell'ultimo token. A parole: quanti token al secondo si ricevono in
media, contando anche l'attesa iniziale.

> [!example] Esempio
> Un modello di ragionamento impiega 2 secondi a emettere il primo token di ragionamento (TTFT = 2 s),
> ragiona per 1.500 token e poi scrive una risposta di 500 token; l'ultimo token arriva dopo 22 secondi.
> La velocità di output è $2000 / 22 \approx 91$ token/s. Se il primo token di risposta arriva al
> diciassettesimo secondo, il TTFAT è 17 s: l'utente ha guardato uno schermo "in attesa" per 17 secondi
> anche se il TTFT era solo 2. Per questo, con i modelli di ragionamento, il TTFAT è la misura più onesta.

### 4.2 Come vengono fatte le misure

Secondo la metodologia (versione 3.0.0 del 3 novembre 2026):

- ogni *endpoint* viene misurato **ogni 6 ore** (i modelli dismessi ogni 18), con quattro carichi di
  lavoro: prompt di circa 1.000, 10.000 e 100.000 token, e sessioni **agentiche a più turni** con chiamate
  a strumenti tratte dai propri test;
- tutte le misure avvengono **sotto carico concorrente**, cioè con più richieste insieme, come nell'uso
  reale;
- per ogni carico si prende la **mediana** dei campioni di una sessione, poi si fa la media delle sessioni
  degli **ultimi 5 giorni**; il valore di copertina è la media dei carichi, ciascuno con lo stesso peso;
- le macchine di prova girano su Google Cloud Run nella regione us-central1 (Stati Uniti centrali):
  chi usa i modelli dall'Europa può vedere latenze diverse;
- le richieste fallite per colpa del fornitore (errori 429 di sovraccarico, tempi scaduti) contano come
  velocità zero e alimentano un **tasso di errore** dell'endpoint.

### 4.3 Il "cliente misterioso"

Un fornitore furbo potrebbe riconoscere il traffico di Artificial Analysis e servirlo con macchine
dedicate e scariche, o con il modello in versione più precisa, per apparire migliore. Le regole lo
vietano espressamente: niente capacità dedicata, niente quantizzazione diversa (la *quantizzazione*
riduce la precisione numerica dei pesi per risparmiare memoria, a volte a scapito della qualità), niente
lotti di dimensione diversa. Per controllarlo l'azienda usa una politica da **cliente misterioso**
(*mystery shopper*): registra account non riconducibili al proprio dominio e confronta i risultati con
quelli degli account ufficiali. Hill-Smith ha detto di essere trasparente con i laboratori su questa
politica e che nessuno se ne è mai lamentato.

### 4.4 Il prezzo, e perché il prezzo per token inganna

I prezzi delle API sono espressi per milione di token, distinti tra token in ingresso (*input*), in
uscita (*output*) e in ingresso già presenti in cache (*cache hit*, molto più economici). Per riassumerli
in un numero Artificial Analysis usa un **prezzo misto** (*blended price*) con un rapporto 7:2:1 tra token
in cache, in ingresso e in uscita, che imita l'uso agentico in cui gran parte del contesto viene riletto a
ogni turno:

$$
P_{\text{misto}} = 0{,}7\,p_{\text{cache}} + 0{,}2\,p_{\text{in}} + 0{,}1\,p_{\text{out}}
$$

dove $p_{\text{cache}}$, $p_{\text{in}}$ e $p_{\text{out}}$ sono i prezzi per milione di token delle tre
categorie. Si usano i prezzi di listino; gli sconti contano solo se permanenti o lunghi almeno tre mesi.

Ma il prezzo per token è solo metà della storia. I modelli di ragionamento "pensano" producendo migliaia
di token invisibili all'utente ma fatturati. Un modello con un listino più caro può costare meno per
compito se ragiona in modo più conciso o risolve il problema in meno turni. Per questo, dal 2026, la
classifica principale mostra il **costo per compito** (*cost per task*) e il **tempo per compito**,
calcolati sui test dell'indice con gli stessi pesi dell'indice.

> [!example] Quanto costa valutare un modello
> Nell'aprile 2025 TechCrunch, con i dati di Artificial Analysis, mostrò l'effetto dei modelli di
> ragionamento sui costi di valutazione. Far girare sette test (MMLU-Pro, GPQA Diamond, Humanity's Last
> Exam, LiveCodeBench, SciCode, AIME 2024, MATH-500) su o1 di OpenAI costava 2.767 dollari e produceva
> oltre 44 milioni di token, circa otto volte GPT-4o; Claude 3.7 Sonnet costava 1.485 dollari, GPT-4o
> appena 109. In tutto l'azienda aveva speso circa 5.200 dollari per una dozzina di modelli di
> ragionamento, contro 2.400 per oltre 80 modelli tradizionali. E queste cifre valgono per una sola
> ripetizione: Cameron ha ammesso che la spesa vera è molto più alta, perché ogni test viene ripetuto più
> volte.

### 4.5 La curva del costo dell'intelligenza

Uno dei grafici più citati del sito mostra il crollo del prezzo a parità di capacità. Secondo Hill-Smith
(gennaio 2026), ottenere l'intelligenza di GPT-4 costa oltre cento volte meno che al suo lancio (marzo
2023), e circa mille volte meno con i modelli più economici. Eppure la spesa complessiva cresce, perché
i modelli di frontiera usano molti più token e gli agenti lavorano per ore: Hill-Smith parla di una curva
"a sorriso", in cui il costo dell'unità di intelligenza scende mentre quello delle applicazioni più
ambiziose sale.

## 5. L'Artificial Analysis Intelligence Index

### 5.1 L'idea: un numero solo

Un utente che deve scegliere non vuole leggere dieci tabelle. L'**Intelligence Index** riassume molti test
in un punteggio da 0 a 100. All'inizio si chiamava *Quality Index*; il nome è cambiato quando è diventato
il pezzo centrale del sito.

> [!note] Definizione
> **Artificial Analysis Intelligence Index**: media ponderata dei risultati di un modello su un insieme di
> test scelti e somministrati da Artificial Analysis, raggruppati in categorie. È un indice **composito**
> (*composite index*): il valore dipende sia dalle prestazioni del modello sia dalla scelta dei test e dei
> pesi.

Formalmente:

$$
I = \sum_{k=1}^{n} w_k \, s_k \qquad \text{con} \quad \sum_{k=1}^{n} w_k = 1
$$

dove $s_k$ è il punteggio del modello sul test $k$ (riportato su una scala da 0 a 100), $w_k$ il peso del
test e $n$ il numero di test. A parole: ogni test contribuisce al voto finale in proporzione al suo peso.

> [!example] Esempio semplificato
> Immaginiamo un indice con quattro test pesati 40%, 30%, 20% e 10%, e un modello che ottiene 70, 50, 30
> e 90. L'indice vale $0{,}4\cdot70 + 0{,}3\cdot50 + 0{,}2\cdot30 + 0{,}1\cdot90 = 28 + 15 + 6 + 9 = 58$.
> Se cambiano i pesi (per esempio 25% ciascuno) lo stesso modello vale $(70+50+30+90)/4 = 60$. Stesso
> modello, stessi risultati, indice diverso: è il motivo per cui un punteggio dell'indice ha senso solo
> insieme al numero di versione.

### 5.2 Le regole del gioco: come vengono somministrati i test

Per essere confrontabili, i test seguono regole comuni:

- **temperatura** 0 per i modelli tradizionali e 0,6 per quelli di ragionamento, salvo indicazione
  diversa del laboratorio (la *temperatura* regola quanto il modello sceglie a caso tra le parole
  possibili: a 0 sceglie sempre la più probabile);
- **token massimi** in uscita: 16.384 per i modelli tradizionali, il massimo dichiarato dal produttore per
  quelli di ragionamento;
- fino a 30 nuovi tentativi automatici in caso di errori dell'API; i risultati con errori persistenti non
  vengono pubblicati;
- punteggio **pass@1**: si conta se il primo tentativo è corretto, e quando un test viene ripetuto più
  volte si fa la media delle ripetizioni. Così si misura l'esperienza tipica, non il colpo fortunato;
- per i compiti agentici i modelli lavorano dentro **Stirrup** (o mini-swe-agent per i test da
  terminale), in ambienti isolati (*sandbox*) forniti da E2B.

Dove la risposta non si può controllare con una regola automatica, la correzione la fa un **giudice LLM**
(*LLM judge*): un altro modello confronta la risposta con quella attesa, verifica una lista di criteri
(*rubrica*) o sceglie la migliore tra due. Nel 2026 i giudici erano modelli come GPT-5.6 Luna o pannelli
di tre modelli di laboratori diversi, per ridurre il rischio che un giudice favorisca i modelli "di
famiglia".

L'azienda dichiara un intervallo di confidenza al 95% inferiore a ±1 punto per l'indice, stimato ripetendo
più di dieci volte i test su alcuni modelli: vuol dire che due modelli separati da un punto sono, in
pratica, alla pari.

### 5.3 Perché l'indice cambia continuamente

L'indice è passato per molte versioni, e non per capriccio. Il motivo principale è la **saturazione**
(*saturation*): quando i migliori modelli prendono quasi il massimo, un test non distingue più nessuno. Il
secondo è la **contaminazione** (*contamination*): se le domande di un test pubblico finiscono nei dati
di addestramento, il modello le ricorda invece di risolverle. Il terzo è la **legge di Goodhart**: quando
una misura diventa un obiettivo, smette di essere una buona misura. Hill-Smith lo riconosce: quando tutti
guardano a un test, i punteggi su quel test possono salire senza che salga l'intelligenza in generale.

Le contromisure sono due: sostituire i test vecchi con test più difficili e più vicini al lavoro reale, e
aumentare la quota di **test privati** (*held-out*), le cui domande non sono pubbliche e quindi non si
possono imparare a memoria.

```mermaid
flowchart LR
    A["v1 (gen 2024 - feb 2025)<br/>test accademici classici"] --> B["v2 (feb - ago 2025)<br/>IFBench, AIME 2025, AA-LCR"]
    B --> C["v3 (set - dic 2025)<br/>primi test agentici:<br/>Terminal-Bench Hard, tau2-Bench"]
    C --> D["v4 (gen - set 2026)<br/>GDPval-AA, Omniscience, CritPt;<br/>via MMLU-Pro, AIME, LiveCodeBench"]
    D --> E["v5 (ott 2026 - )<br/>quattro aree al 25%,<br/>quasi tutto agentico o privato"]
```

Le tappe principali, secondo lo storico pubblicato nella metodologia:

- **v1 (gennaio 2024 - febbraio 2025)**: test accademici "classici" di conoscenza, matematica e
  programmazione. La pagina non riporta i dettagli di queste prime versioni.
- **v2 (febbraio - agosto 2025)**: in agosto entrano **IFBench** (capacità di seguire istruzioni con
  vincoli precisi) e **AIME 2025** al posto di MATH-500 e AIME 2024, ormai saturi; poi **AA-LCR**, un test
  di ragionamento su documenti lunghi (circa 100.000 token ciascuno) creato dall'azienda.
- **v3 (settembre - dicembre 2025)**: arrivano i primi test agentici, **Terminal-Bench Hard** (compiti
  da svolgere in un terminale Linux) e **τ²-Bench Telecom** (un agente di assistenza clienti che deve
  guidare un utente simulato), insieme a MMLU-Pro e LiveCodeBench.
- **v4.0 (gennaio 2026)**: la svolta più grande. Escono MMLU-Pro, AIME 2025 e LiveCodeBench; entrano
  **GDPval-AA** (compiti professionali reali, vedi §5.4), **AA-Omniscience** e **CritPt** (problemi
  inediti di fisica di livello di ricerca, scritti da oltre 50 ricercatori di più di 30 istituzioni). I
  dieci test sono divisi in quattro categorie da 25%: agenti, programmazione, ragionamento scientifico,
  cultura generale. Secondo VentureBeat, con la ricalibrazione i modelli migliori scesero da 73 a 50
  punti o meno: era voluto, per "ridare spazio" alla scala. In testa alla v4.0 c'era GPT-5.2 di OpenAI,
  seguito da Claude Opus 4.5 e Gemini 3 Pro.
- **v4.1 - v4.3 (giugno - ottobre 2026)**: aggiornamenti a ritmo serrato. Escono IFBench e GPQA Diamond,
  arrivano **AA-Briefcase** (progetti aziendali di più settimane da completare producendo fogli di
  calcolo, presentazioni e memo), **GDP.pdf** di Surge AI (domande su documenti PDF), **AutomationBench**
  di Zapier (flussi di lavoro tra applicazioni aziendali) e **Terminal-Bench 4.0**. Con la v4.3 (7
  settembre 2026) i test privati arrivano al 45% del peso, contro il 40% della v4.2 e il 20% della v4.1.
- **v5.0 (ottobre - novembre 2026)**: escono GDPval-AA, SciCode, AA-LCR e Humanity's Last Exam; entrano
  **HLE-Diamond** (una selezione di 1.000 domande di Humanity's Last Exam), **Terminal-Bench-Science**
  e **FrontierCode-AA 2.0** di Cognition (modifiche a veri progetti open source, valutate in base al fatto
  che un manutentore le accetterebbe). Le categorie diventano Lavoro intellettuale (*Knowledge Work*),
  Programmazione, Scienza e Generale, ancora al 25% ciascuna. Le revisioni v5.0.1 e v5.0.2 (novembre
  2026) correggono la valutazione di CritPt e passano a Terminal-Bench 4.1, con verificatori più robusti
  contro il *reward hacking* (il modello che "imbroglia" facendo passare i test senza risolvere davvero il
  compito).

> [!warning] Da verificare
> A settembre 2026 alcune testate minori hanno scritto che la revisione dell'indice sarebbe stata una
> risposta allo scetticismo sui punteggi di GPT-6 Astra. L'annuncio ufficiale della v4.3 parla invece di
> più test privati "per prevenire manipolazioni" e di minore saturazione, senza citare critiche. Non è
> stato possibile verificare il nesso su una fonte primaria.

### 5.4 La composizione a dicembre 2026 (v5.0.2)

| Area (25% ciascuna) | Test | Peso | Privato | Cosa misura |
|---|---|---|---|---|
| Lavoro intellettuale | AA-Briefcase v1.1 | 15% | sì | progetti aziendali lunghi (fino a 500 turni), voto Elo |
| | AutomationBench-AA | 5% | sì | 657 flussi di lavoro tra app aziendali; violare una regola azzera il compito |
| | GDP.pdf | 5% | no | 100 compiti su 4.592 pagine PDF; conta solo se tutti i criteri sono soddisfatti |
| Programmazione | FrontierCode-AA 2.0 | 15% | sì | 132 modifiche a repository reali, "le accetterebbe un manutentore?" |
| | Terminal-Bench 4.1 | 10% | no | 66 compiti in un terminale, superati solo se passano tutti i test |
| Scienza | Terminal-Bench-Science 0.1 | 15% | no | 70 compiti scientifici al terminale (biologia, fisica, matematica...) |
| | CritPt v2 (sottoinsieme difficile) | 10% | sì | 40 problemi di fisica di ricerca |
| Generale | AA-Omniscience v1.1 | 15% | sì | conoscenze su 42 argomenti e tendenza a inventare |
| | HLE-Diamond | 10% | no | 1.000 domande difficilissime, 272 con immagini |

Si vede la direzione presa: nel 2024 l'indice era fatto di quiz a scelta multipla; a fine 2026 è fatto
soprattutto di **compiti agentici lunghi** che producono documenti, codice o azioni, spesso con domande
non pubbliche. CritPt v2, per esempio, scarta i 30 problemi su 70 che sette modelli di frontiera
risolvevano sempre: restano solo quelli che distinguono ancora.

### 5.5 Punteggi Elo dentro l'indice

Alcuni compiti (un memo, una presentazione) non hanno una risposta giusta unica. In questi casi un
giudice confronta le consegne di due modelli e sceglie la migliore, e dai confronti si ricava un
**punteggio Elo**, lo stesso principio delle classifiche degli scacchi. Nel modello di **Bradley-Terry**,
la probabilità che il modello $A$ batta il modello $B$ è:

$$
P(A \succ B) = \frac{1}{1 + 10^{(R_B - R_A)/400}}
$$

dove $R_A$ e $R_B$ sono i punteggi dei due modelli. A parole: se i punteggi sono uguali la probabilità è
del 50%; 400 punti di vantaggio significano vincere circa 10 volte su 11. Artificial Analysis stima i
punteggi da tutti i confronti insieme (con una variante chiamata Crowd-BT, che tiene conto
dell'affidabilità dei giudici), contando i pareggi come mezze vittorie.

Per inserire un Elo in un indice da 0 a 100 serve una normalizzazione. Per AA-Briefcase la regola è:

$$
s = \operatorname{clamp}\!\left(\frac{R - 500}{2000}\right)
$$

dove $R$ è l'Elo del modello e $\operatorname{clamp}$ limita il risultato tra 0 e 1 (poi espresso in
centesimi); il punteggio di riferimento è fissato dando 1000 a GPT-5.5 (medium). Un modello con Elo 1000
vale quindi $500/2000 = 0{,}25$, cioè 25 punti; uno con Elo 1500 vale 50. L'Elo viene "congelato" quando il
modello entra in classifica, così che l'arrivo di nuovi modelli non sposti i punteggi già pubblicati.

### 5.6 Chi era in testa a dicembre 2026

Alla data di questa lezione la classifica (v5.0.2) vedeva in testa Claude Fable 5.2 di Anthropic (65
punti, in modalità *max*), seguito da GPT-6.3 Astra di OpenAI (64) e Gemini 4 Neon di Google (62). Il
dato più istruttivo però è nella colonna accanto: per un compito medio dell'indice Claude Fable 5.2
costava circa 26,5 dollari e GPT-6.3 Astra circa 6,1, cioè quattro volte meno per un punto di differenza,
che sta dentro il margine di incertezza. GPT-6.2 Sol, a 57 punti, costava circa un dollaro a compito.
Quale sia "il migliore" dipende quindi da che cosa si deve fare e con quale budget, che è esattamente il
messaggio che il sito vuole trasmettere.

A settembre 2026, all'uscita della v4.3, Claude Fable 5.1 e GPT-6 Astra erano appaiati a 53 punti, e tra
i modelli a pesi aperti guidavano GLM-5.3 e Kimi K3, una decina di punti sotto i migliori modelli chiusi.

## 6. AA-Omniscience: premiare chi dice "non lo so"

### 6.1 Il problema delle allucinazioni

Un modello linguistico che non conosce una risposta spesso la inventa con sicurezza: è quella che si
chiama **allucinazione** (*hallucination*). I test tradizionali la incoraggiano senza volerlo: una
risposta sbagliata vale zero come un "non lo so", quindi tirare a indovinare conviene sempre. Hill-Smith
ha ammesso che anche l'indice di Artificial Analysis, prima del 2026, non trattava l'allucinazione come un
fatto negativo.

### 6.2 Come funziona il test

**AA-Omniscience**, presentato in un articolo su arXiv del 17 novembre 2025 (autori Declan Jackson,
William Keating, George Cameron e Micah Hill-Smith), è composto nella prima versione da 6.000 domande
fattuali su 42 argomenti in sei domini: economia e affari, salute, diritto, ingegneria del software,
scienze umane e sociali, scienze e matematica. Solo il 10% delle domande è pubblico, per evitare la
contaminazione. Ogni risposta viene classificata come corretta, sbagliata, parziale o non tentata.

L'**Omniscience Index** va da −100 a +100: le risposte corrette aggiungono, quelle sbagliate tolgono, le
astensioni non contano. Una formulazione coerente con la definizione dell'articolo è:

$$
\Omega = 100 \cdot \frac{C - S}{N}
$$

dove $C$ sono le risposte corrette, $S$ quelle sbagliate e $N$ il totale delle domande. A parole: zero
significa tante risposte giuste quante sbagliate; un valore negativo significa che il modello inventa più
di quanto sappia.

> [!example] Esempio
> Due modelli rispondono a 100 domande. Il modello A risponde a tutte: 55 giuste e 45 sbagliate, quindi
> $\Omega = 100 \cdot (55-45)/100 = 10$. Il modello B ne sa meno ma si astiene quando non è sicuro: 45
> giuste, 10 sbagliate, 45 "non lo so", quindi $\Omega = 100 \cdot (45-10)/100 = 35$. In un quiz
> tradizionale A batterebbe B (55 contro 45); con l'Omniscience Index vince B, che è più affidabile.

### 6.3 Che cosa ha mostrato

L'articolo del 2025 trovava debolezze diffuse di fattualità e calibrazione: Claude 4.1 Opus era il
migliore con appena 4,8 punti e solo tre modelli superavano lo zero. Al lancio della v4 (gennaio 2026)
Gemini 3 Pro aveva la maggiore accuratezza (54%) ma un tasso di allucinazione intorno all'88% (la quota di
risposte sbagliate tra quelle non corrette, cioè quanto spesso inventa invece di astenersi), mentre i
modelli Claude erano tra i più prudenti. Cameron ne ha tratto una conclusione interessante: non c'è una
forte correlazione tra intelligenza e allucinazione, che dipende soprattutto dall'addestramento successivo
(*post-training*); Hill-Smith ha osservato invece che l'accuratezza segue molto da vicino il numero di
parametri, cioè la dimensione del modello.

Nella v5 dell'indice la versione 1.1 del test (3.000 domande, ripulite da quelle sature o difettose e da
quelle rese pubbliche) pesa il 15%, diviso tra accuratezza (10%) e tasso di non allucinazione (5%).

## 7. Gli altri indici e le arene

### 7.1 Openness Index

L'**Openness Index** misura quanto un modello è aperto e documentato, non quanto è bravo. Assegna da 0
a 3 punti a sei componenti, per un massimo grezzo di 18 poi riportato su scala 0-100: accesso ai pesi,
licenza dei pesi, accesso ai dati di addestramento e loro licenza (pre e post-addestramento), divulgazione
della metodologia e rilascio del codice di addestramento. Un modello con pesi scaricabili ma dati segreti,
come molti modelli "aperti", prende un punteggio intermedio; i massimi vanno a progetti interamente aperti
come quelli di AI2. Il conduttore di *Latent Space* ha obiettato che un indice a punti misura la
divulgazione e non l'impatto di un modello aperto; Hill-Smith ha risposto che è proprio quello che vuole
misurare.

### 7.2 Le arene di immagini, video e voce

Per i modelli che generano immagini, video o voce una risposta "giusta" non esiste. Qui Artificial
Analysis usa il metodo di LMArena: l'utente scrive un prompt o ne riceve uno, vede due risultati anonimi
e sceglie il migliore; solo dopo il voto scopre quali modelli erano. Dai voti si calcola un Elo con la
formula di §5.5. Nel 2026 l'azienda ha aggiunto un indice *speech-to-speech* (giugno, versione 2.0 ad
agosto) e una **Speech Agent Arena** (24 agosto) per gli agenti vocali.

### 7.3 Hardware

L'azienda misura anche quanti token al secondo producono i diversi acceleratori (GPU NVIDIA e AMD, TPU,
Trainium, i chip a scala di wafer di Cerebras, le RDU di SambaNova) con modelli e carichi standard. È un
pezzo di mercato in cui i dati indipendenti sono rarissimi, perché i produttori pubblicano soprattutto
numeri propri.

## 8. Modello di business e indipendenza

### 8.1 Chi paga

Se nessuno paga per stare sul sito, chi paga? Secondo i fondatori (gennaio 2026) le entrate vengono da due
gruppi di clienti:

1. **aziende che adottano l'IA**, abbonate a rapporti e analisi (per esempio un rapporto su quando
   conviene usare un'API, affittare GPU o far girare un modello su server propri); swyx ha definito i
   rapporti sulle tendenze "il pane quotidiano" dell'azienda;
2. **aziende che costruiscono IA** (laboratori, fornitori cloud, produttori di chip), che pagano
   **valutazioni private** su misura.

A questi si aggiungono consulenza, accesso ai dati via API e prodotti come Optima (valutazioni costruite
sui compiti e sulle tracce degli agenti di un cliente). Il fatturato non è pubblico.

### 8.2 Le regole di indipendenza

Le dichiarazioni dei fondatori sono nette: "no one pays to be on the website", ha detto Hill-Smith; i
risultati non si possono comprare, ha aggiunto Cameron, perché un'attività di valutazione che non è
indipendente non ha senso. Le garanzie concrete sono quelle già viste: test rifatti da sé, metodologia
pubblica e versionata, account anonimi per controllare i fornitori, quota crescente di test privati.

Restano però zone grigie, che vale la pena conoscere:

- i laboratori a volte forniscono un **endpoint privato** o l'accesso prima del lancio (Google lo ha fatto
  con Gemini 3 Pro): è ciò che permette ad Artificial Analysis di pubblicare i risultati il giorno stesso
  dell'uscita, ma l'endpoint privato può non coincidere con quello pubblico;
- alcuni dei clienti paganti (laboratori e fornitori) sono anche soggetti valutati sul sito;
- TechCrunch ha notato già nel 2025 che i laboratori spesso offrono accesso gratuito o scontato a chi li
  valuta, e che secondo alcuni esperti questo può influenzare i giudizi anche senza alcuna manipolazione;
- l'azienda progetta e somministra da sé una parte crescente dei test che compongono l'indice.

Nessuna fonte consultata documenta casi di risultati alterati. Il punto è strutturale: è la stessa
tensione che riguarda le agenzie di rating, pagate in parte da chi valutano.

## 9. Critiche e limiti

### 9.1 Un numero che nasconde molto

Un indice composito fa perdere informazione. Due modelli con lo stesso punteggio possono essere uno
fortissimo in programmazione e debole in scienze, l'altro il contrario. L'azienda stessa avverte che
l'indice è soprattutto **testuale e in inglese** (visione, voce e altre lingue sono misurate a parte) e
che può non adattarsi a ogni caso d'uso. Chi deve scegliere un modello per un compito preciso dovrebbe
guardare i test singoli più vicini a quel compito, non il totale.

### 9.2 Scelta dei pesi e dei test

I pesi sono decisioni editoriali: perché il 25% alla scienza e non il 10%? Un'analisi critica della v4.0
pubblicata su GitHub nell'aprile 2026 osservava che oltre un terzo del peso veniva da test creati
dall'azienda stessa, che Humanity's Last Exam (allora al 12,5%) era stato contestato da un audit di
FutureHouse secondo cui circa il 29% delle risposte di riferimento in biologia e chimica era in contrasto
con la letteratura, e che GPQA Diamond era vicino alla saturazione. Il professore Ethan Mollick ha
criticato l'abitudine di fare la media di test correlati e semi-saturi. Sullo stesso argomento Epoch AI
propone un approccio diverso, l'**Epoch Capabilities Index**, che combina un centinaio di test con un
modello statistico invece che con pesi fissi.

### 9.3 Giudici automatici

Molti test usano un modello come correttore. Un giudice LLM può sbagliare, essere incoerente o preferire
lo stile di certi modelli. La stessa analisi del 2026 riportava che per GDPval i correttori umani erano
d'accordo tra loro solo nel 71% dei casi e il correttore automatico con gli umani nel 66%. Artificial
Analysis ha risposto usando pannelli di giudici di laboratori diversi e, dove possibile, controlli
automatici sullo stato finale (come in AutomationBench).

### 9.4 Confronti nel tempo

Ogni cambio di versione cambia la scala: un 50 della v4 non vale un 50 della v5, e i punteggi della v1
non sono confrontabili con quelli attuali. Chi usa l'indice per dire "l'IA è migliorata di X punti in un
anno" deve stare molto attento a confrontare versioni uguali. L'azienda riallinea i modelli vecchi quando
cambia versione, ma solo quelli che fa rigirare.

### 9.5 Il modello nel test e il modello nella chat

I punteggi misurano i modelli via API, con impostazioni di ragionamento spesso massime e dentro
l'imbracatura Stirrup. Cameron ha riferito che, nelle loro prove, ogni modello faceva meglio nel loro
ambiente agentico che nella corrispondente chat sul web: il ChatGPT o il Claude che usa una persona
normale non è necessariamente il modello "max" in cima alla classifica.

### 9.6 Il confronto con LMArena

Le classifiche a voto umano hanno problemi diversi. L'articolo *The Leaderboard Illusion* (aprile 2025,
ricercatori di Cohere Labs, Princeton, Stanford e altri) ha documentato che su Chatbot Arena alcuni grandi
laboratori potevano provare in privato molte varianti e pubblicare solo la migliore (27 varianti private
per Meta prima di Llama 4), e che Google e OpenAI ricevevano ciascuno circa il 20% dei dati dell'arena. Lo
stesso mese Meta aveva presentato su LMArena una versione "sperimentale" di Llama 4 Maverick ottimizzata
per piacere agli utenti, diversa da quella rilasciata. LMArena ha contestato parte delle conclusioni e
cambiato le proprie regole. Questi episodi spiegano perché un sito che fa girare da sé i test, su modelli
pubblici e con domande private, abbia guadagnato credibilità; ma anche i suoi limiti sono reali, e i due
approcci si completano più che sostituirsi.

## Fraintendimenti comuni

- **"Il primo in classifica è il modello migliore."** È il modello con la media ponderata più alta su
  quei test, in modalità di ragionamento massima. Differenze di uno o due punti sono dentro l'incertezza,
  e il costo e il tempo per compito possono essere di quattro o cinque volte diversi.
- **"Il punteggio è una percentuale di intelligenza umana."** No: è una media di test con scale e pesi
  scelti dall'azienda. Non c'è un "100 = umano esperto".
- **"Se un modello sale di 10 punti è migliorato di 10 punti."** Solo se le versioni dell'indice sono le
  stesse. Con la v4 i migliori modelli sono scesi da 73 a circa 50 senza essere peggiorati.
- **"I laboratori pagano per stare in classifica."** Le fonti consultate non lo indicano e i fondatori lo
  escludono; esistono però rapporti commerciali con laboratori e fornitori, dichiarati, che vanno tenuti
  presenti.
- **"Artificial Analysis è un'organizzazione accademica o no profit."** È un'azienda privata, finanziata
  da investitori della Silicon Valley, con clienti paganti.
- **"Il prezzo per milione di token dice quanto costa un modello."** Per i modelli di ragionamento conta
  quanti token usano e quanti turni servono: per questo il sito mostra il costo per compito.
- **"Un modello che risponde sempre è più utile di uno che si astiene."** AA-Omniscience mostra il
  contrario per le domande fattuali: un "non lo so" vale più di un'invenzione sicura.

## Riepilogo

- Artificial Analysis è un'azienda nata nel 2023 da Micah Hill-Smith e George Cameron, con sito pubblico
  da gennaio 2024, sede a San Francisco e un ufficio a Melbourne; nel 2026 conta circa venti persone.
- Fa girare da sé tutti i test, con regole comuni (temperatura, token massimi, pass@1, ripetizioni), invece
  di fidarsi dei numeri dei laboratori.
- Misura anche velocità e prezzo di modelli, fornitori e chip: TTFT, TTFAT, velocità di output, prezzo
  misto, e dal 2026 costo e tempo per compito.
- L'Intelligence Index è una media ponderata di test; cambia spesso per combattere saturazione,
  contaminazione e manipolazione, e i punteggi vanno letti sempre con il numero di versione.
- A dicembre 2026 (v5.0.2) l'indice è diviso in quattro aree al 25% (lavoro intellettuale,
  programmazione, scienza, generale) ed è fatto soprattutto di compiti agentici e test privati; in testa
  Claude Fable 5.2 e GPT-6.3 Astra, separati da un punto ma con costi molto diversi.
- AA-Omniscience penalizza le risposte inventate e premia l'astensione.
- Il sito è gratuito; l'azienda guadagna con abbonamenti, rapporti e valutazioni private. Dichiara che i
  risultati non si comprano, ma alcuni clienti sono anche soggetti valutati.
- I limiti principali: un solo numero nasconde i punti forti e deboli, i pesi sono scelte editoriali, i
  giudici automatici sbagliano, le versioni non sono confrontabili tra loro.

## Glossario

- **Benchmark** (*benchmark*): insieme standardizzato di compiti con criteri di correzione fissati.
- **Indice composito** (*composite index*): punteggio ottenuto combinando più misure con pesi stabiliti.
- **Endpoint** (*endpoint*): punto di accesso a un modello presso un determinato fornitore.
- **Fornitore di inferenza** (*inference provider*): azienda che fa girare un modello e lo vende via API.
- **Token** (*token*): unità di testo con cui i modelli leggono, scrivono e vengono fatturati.
- **TTFT** (*Time to First Token*): tempo fino al primo token ricevuto.
- **TTFAT** (*Time to First Answer Token*): tempo fino al primo token della risposta, ragionamento incluso.
- **Velocità di output** (*output speed*): token al secondo ricevuti sull'intera richiesta.
- **Prezzo misto** (*blended price*): media ponderata dei prezzi per token in cache, in ingresso e in
  uscita (7:2:1).
- **Costo per compito** (*cost per task*): spesa media per svolgere un compito dei test dell'indice.
- **Pass@1** (*pass@1*): quota di compiti risolti al primo tentativo, mediata sulle ripetizioni.
- **Temperatura** (*temperature*): parametro che regola la casualità delle scelte del modello.
- **Saturazione** (*saturation*): condizione di un test su cui i migliori modelli ottengono quasi il
  massimo, che quindi non li distingue più.
- **Contaminazione** (*contamination*): presenza delle domande di un test nei dati di addestramento.
- **Test privato** (*held-out set*): test le cui domande non sono pubblicate.
- **Giudice LLM** (*LLM judge*): modello usato per correggere le risposte di altri modelli.
- **Elo / Bradley-Terry**: sistema di punteggio ricavato da confronti a coppie.
- **Allucinazione** (*hallucination*): risposta inventata presentata come vera.
- **Harness** (*harness*): l'ambiente software che fa lavorare un modello come agente (strumenti, turni,
  gestione del contesto); quello di Artificial Analysis si chiama Stirrup.
- **Reward hacking** (*reward hacking*): comportamento di un modello che soddisfa il criterio di
  valutazione senza svolgere davvero il compito.
- **Cliente misterioso** (*mystery shopper*): verifica fatta con account anonimi per scoprire trattamenti
  di favore.

## Lezioni correlate

- [[storia-degli-llm|Storia degli LLM]]: i modelli che Artificial Analysis misura e come ci si è arrivati.
- [[agenti-ia|Agenti IA]]: i benchmark agentici (SWE-bench, Terminal-Bench, τ-bench) e i loro problemi,
  sempre più centrali nell'indice.
- [[claude-code|Claude Code]]: un agente di programmazione, il tipo di uso che i test come FrontierCode e
  Terminal-Bench cercano di misurare.
- [[mini-pc|Mini PC]]: l'IA in locale, dove i dati di velocità e i modelli aperti della classifica
  diventano decisioni pratiche.

## Per approfondire

- La pagina di metodologia di Artificial Analysis (*Intelligence Benchmarking Methodology*): la fonte
  primaria, con lo storico completo delle versioni.
- L'episodio di *Latent Space* con i due fondatori (gennaio 2026): la storia dell'azienda e le sue scelte
  raccontate da loro.
- Jackson, Keating, Cameron, Hill-Smith, *AA-Omniscience* (arXiv, 2025): un esempio leggibile di come si
  costruisce un test contro le allucinazioni.
- Singh et al., *The Leaderboard Illusion* (arXiv, 2025): per capire i problemi delle classifiche a voto
  umano.
- L'Epoch AI Benchmarking Hub: un'alternativa no profit, con un metodo statistico diverso per l'indice
  generale.

## Fonti

**Testi e articoli accademici**
- Declan Jackson, William Keating, George Cameron, Micah Hill-Smith, "AA-Omniscience: Evaluating
  Cross-Domain Knowledge Reliability in Large Language Models", arXiv:2511.13029, 2025.
  https://arxiv.org/abs/2511.13029
- Shivalika Singh et al., "The Leaderboard Illusion", arXiv:2504.20879, 2025.
  https://arxiv.org/abs/2504.20879

**Fonti primarie (Artificial Analysis)**
- Artificial Analysis, "About". https://artificialanalysis.ai/about
- Artificial Analysis, "Intelligence Benchmarking Methodology" (v5.0.2 e storico delle versioni), 2026.
  https://artificialanalysis.ai/methodology/intelligence-benchmarking
- Artificial Analysis, "Methodology" (definizioni di prezzo, velocità, costo e tempo per compito), 2026.
  https://artificialanalysis.ai/methodology
- Artificial Analysis, "Performance Benchmarking Methodology", versione 3.0.0, novembre 2026.
  https://artificialanalysis.ai/methodology/performance-benchmarking
- Artificial Analysis, "Openness Index Methodology", 2026.
  https://artificialanalysis.ai/methodology/openness-index
- Artificial Analysis, "Announcing the Artificial Analysis Intelligence Index v4.3", 7 settembre 2026.
  https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v4-3
- Artificial Analysis, pagina dell'Intelligence Index e classifica dei modelli, consultate il 14 dicembre
  2026. https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index ;
  https://artificialanalysis.ai/leaderboards/models

**Interviste e giornalismo**
- swyx (Shawn Wang), intervista a Micah Hill-Smith e George Cameron, *Latent Space*, 8 gennaio 2026.
  https://www.latent.space/p/artificialanalysis
- Kyle Wiggers, "The rise of AI 'reasoning' models is making benchmarking more expensive", *TechCrunch*,
  10 aprile 2025. https://techcrunch.com/2025/04/10/the-rise-of-ai-reasoning-models-is-making-benchmarking-more-expensive/
- "Artificial Analysis overhauls its AI Intelligence Index, replacing popular benchmarks with 'real-world'
  tests", *VentureBeat*, 6 gennaio 2026.
  https://venturebeat.com/technology/artificial-analysis-overhauls-its-ai-intelligence-index-replacing-popular
- TechCrunch, "Meta's vanilla Maverick AI model ranks below rivals on a popular chat benchmark", 11 aprile
  2025. https://techcrunch.com/2025/04/11/metas-vanilla-maverick-ai-model-ranks-below-rivals-on-a-popular-chat-benchmark/

**Altre fonti**
- Fullduplex, "Artificial Analysis: how two founders from Australia and New Zealand became the AI
  industry's independent scoreboard", 2026 (con correzioni). https://www.fullduplex.ai/blog/v14-artificial-analysis
- AI Engineer, scheda "Artificial Analysis". https://ai.engineer/orgs/artificial-analysis
- Latent Space Wiki, "Artificial Analysis" e "Artificial Analysis evaluation service" (testi generati
  automaticamente, usati solo come riscontro). https://latent.space/wiki/artificial-analysis-28355378/
- HoneyHive, "Artificial Analysis Intelligence Index explained", novembre 2026.
  https://www.honeyhive.ai/learn/artificial-analysis-intelligence-index
- hammer, "Review: Artificial Analysis Intelligence Index v4.0 Evaluations", GitHub, aprile 2026.
  https://github.com/hammer/labs/issues/27
- Epoch AI, "AI benchmarks & capabilities" (Benchmarking Hub), consultato il 14 dicembre 2026.
  https://epoch.ai/benchmarks
- Arena (ex LMArena), "How it works" e "About". https://arena.ai/how-it-works
- PitchBook, profilo "Artificial Analysis", 2026. https://pitchbook.com/profiles/company/680302-90
