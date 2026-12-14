---
title: "Storia degli LLM"
description: "Storia dei grandi modelli linguistici, da Shannon e gli n-grammi al Transformer, ChatGPT e ai modelli del 2026."
materia: informatica
tags: [intelligenza-artificiale, nlp, storia-della-tecnologia, apprendimento-automatico, reti-neurali]
livello: intermedio
creata: 2026-12-10
aggiornata: 2026-12-10
prerequisiti: []
---

> [!abstract] In sintesi
> Un grande modello linguistico (*large language model*, LLM) è, nella sua essenza, una macchina che
> stima quale pezzo di testo viene dopo. L'idea risale a Shannon (1948). Ci sono voluti settant'anni
> perché diventasse ChatGPT: prima i modelli statistici a n-grammi, poi le reti neurali, gli
> *embedding* e l'attenzione, quindi il Transformer (2017), il pre-addestramento su enormi quantità
> di testo, la scoperta delle leggi di scala e infine le tecniche di allineamento che hanno
> trasformato i predittori di testo in assistenti. Questa lezione ripercorre la storia fino a dicembre
> 2026 e spiega, a ogni svolta, il concetto tecnico che la rende comprensibile.

## Perché è importante

Nel giro di pochi anni gli LLM sono passati dai laboratori di ricerca all'uso quotidiano di centinaia
di milioni di persone. Secondo lo Stanford AI Index 2026, l'IA generativa ha raggiunto il 53% di
adozione nella popolazione in tre anni, più in fretta del personal computer e di internet. Gli
investimenti delle imprese nell'IA nel 2025 sono stati stimati in 581,7 miliardi di dollari. Gli LLM
toccano la scuola, il lavoro, il diritto d'autore, il consumo di energia e la geopolitica.

Capirne la storia serve a tre cose. Primo, a capire **come funzionano**: ogni tappa storica ha risolto
un limite preciso di quella precedente, e seguendo i problemi si capisce perché l'architettura attuale è
fatta così. Secondo, a **distinguere i fatti dall'entusiasmo** (*hype*): in questo campo annunci
commerciali, risultati scientifici e previsioni si mescolano di continuo. Terzo, a riconoscere che molte
"novità" hanno radici lunghe: l'attenzione, l'apprendimento per rinforzo da preferenze umane, perfino la
previsione della parola successiva erano idee note anni prima di diventare famose.

## Prerequisiti

Non servono conoscenze specialistiche. Aiuta avere un'idea di:

- **probabilità** elementare (probabilità condizionata, "la probabilità di A sapendo B");
- **vettori** e prodotto scalare (una lista di numeri; il prodotto scalare misura quanto due vettori
  "puntano nella stessa direzione");
- **reti neurali** in senso generale: funzioni con molti parametri numerici (*pesi*) che vengono regolati
  automaticamente, a partire da esempi, per ridurre un errore. Il metodo di regolazione si chiama
  **discesa del gradiente** (*gradient descent*) e il calcolo delle correzioni strato per strato
  **retropropagazione** (*backpropagation*).

Ogni concetto più specifico viene spiegato nel punto in cui serve.

---

## 1. Che cos'è un modello linguistico

### 1.1 L'intuizione: indovinare la parola successiva

Se leggete "Nel mezzo del cammin di nostra…", quasi certamente completate con "vita". Se leggete "Oggi
piove, quindi prendo l'…", pensate a "ombrello". Non avete consultato regole grammaticali: avete usato
l'esperienza accumulata leggendo e ascoltando. Un **modello linguistico** (*language model*) fa la
stessa cosa in modo esplicito e numerico: assegna una **probabilità** a ogni possibile continuazione di
un testo.

> [!note] Definizione
> **Modello linguistico** (*language model*): un modello che assegna una probabilità alle sequenze di
> simboli di una lingua (lettere, parole o pezzi di parola) o, in modo equivalente, che dato un contesto
> stima la distribuzione di probabilità del simbolo successivo.

Con un modello del genere si possono fare due cose. Si può **valutare** un testo (una frase
grammaticale e sensata riceve una probabilità alta, un'insalata di parole una bassa: utile nel
riconoscimento vocale e nella traduzione, per scegliere tra ipotesi). E si può **generare** testo:
si sceglie una parola secondo le probabilità, la si aggiunge al contesto e si ripete. Tutti gli LLM,
compresi gli assistenti più recenti, generano testo esattamente così, un pezzo alla volta.

### 1.2 La formalizzazione: la regola della catena

Indichiamo una frase come una sequenza di simboli $w_1, w_2, \dots, w_T$. La probabilità dell'intera
frase si può scomporre, senza alcuna approssimazione, con la **regola della catena** della probabilità:

$$
P(w_1, w_2, \dots, w_T) = \prod_{t=1}^{T} P(w_t \mid w_1, \dots, w_{t-1})
$$

dove $P(w_t \mid w_1, \dots, w_{t-1})$ è la probabilità della parola in posizione $t$ sapendo tutte le
parole precedenti, e $\prod$ indica il prodotto dei fattori. A parole: la probabilità di una frase è la
probabilità della prima parola, per quella della seconda sapendo la prima, per quella della terza sapendo
le prime due, e così via.

Tutta la storia dei modelli linguistici è, in un certo senso, la storia di come stimare bene quel fattore
$P(w_t \mid \text{contesto})$ quando il contesto è lungo e le combinazioni possibili sono astronomiche.

### 1.3 Come si misura la bontà di un modello: la perplessità

Un buon modello assegna probabilità alta ai testi reali che non ha mai visto. Per misurarlo si usa la
**entropia incrociata** (*cross-entropy*), cioè la media del logaritmo negativo delle probabilità
assegnate alle parole effettivamente comparse:

$$
\mathcal{L} = -\frac{1}{T}\sum_{t=1}^{T} \log P(w_t \mid w_1, \dots, w_{t-1})
$$

e la sua versione più intuitiva, la **perplessità** (*perplexity*):

$$
\mathrm{PPL} = e^{\mathcal{L}}
$$

La perplessità si legge come "il numero di alternative equiprobabili tra cui il modello è, in media,
indeciso a ogni passo". Una perplessità di 100 vuol dire che il modello è incerto come se dovesse
scegliere a caso tra 100 parole; una perplessità di 10 indica un modello molto più sicuro. La stessa
quantità $\mathcal{L}$, calcolata sui dati di addestramento, è la **funzione di perdita** (*loss*) che
gli LLM moderni minimizzano: addestrare un LLM significa, alla lettera, ridurre la sua sorpresa davanti
al testo reale.

> [!example] Esempio
> Il contesto è "il gatto dorme sul". Il modello A assegna alla parola reale "divano" probabilità 0,2;
> il modello B probabilità 0,05. Il contributo alla perdita è $-\ln 0{,}2 \approx 1{,}61$ per A e
> $-\ln 0{,}05 \approx 3{,}00$ per B. Su questa parola A è meno "sorpreso", quindi migliore. Mediando
> su milioni di parole si ottiene la perdita complessiva; il suo esponenziale è la perplessità.

### 1.4 Una distinzione da tenere a mente: token, non parole

I modelli moderni non lavorano su parole intere ma su **token**: pezzi di testo che possono essere parole
comuni ("casa"), frammenti ("pre", "zione") o singoli caratteri. Vedremo nel capitolo 4 perché. Per ora
basta sapere che "parola successiva" va inteso come "token successivo".

---

## 2. I precursori (1913–2000): statistica contro regole

### 2.1 Markov e Shannon: il linguaggio come processo casuale

Già nel 1913 il matematico russo Andrej Markov analizzò la sequenza di vocali e consonanti nell'*Evgenij
Onegin* di Puškin per mostrare che le lettere di un testo non sono indipendenti: la probabilità di una
vocale dipende da cosa la precede. Nascevano così le **catene di Markov** (*Markov chains*), processi in
cui il futuro dipende solo da un numero limitato di stati passati.

Il passo decisivo arrivò con Claude Shannon, ingegnere dei Bell Labs, nell'articolo *A Mathematical
Theory of Communication*, pubblicato in due parti sul *Bell System Technical Journal* (luglio e ottobre
1948). Per illustrare la sua teoria dell'informazione, Shannon costruì una "serie di approssimazioni
all'inglese": generò testo casuale scegliendo prima le lettere con le loro frequenze, poi tenendo conto
della lettera precedente, poi delle due precedenti; quindi passò alle parole, scegliendo ciascuna in base
alla precedente. Più lungo era il contesto considerato, più il testo prodotto assomigliava all'inglese,
pur restando privo di senso. Era, a tutti gli effetti, il primo modello linguistico generativo, e il
compito che Shannon descriveva (prevedere il simbolo successivo) è lo stesso degli LLM odierni. Nel 1951,
con *Prediction and Entropy of Printed English*, Shannon usò esseri umani come "predittori" per stimare
quanta informazione porta in media ogni lettera dell'inglese.

### 2.2 I modelli a n-grammi

L'idea di Shannon si formalizza nei **modelli a n-grammi** (*n-gram models*). Un **n-gramma** è una
sequenza di $n$ parole consecutive ("il gatto" è un bigramma, "il gatto dorme" un trigramma). Il modello
fa un'**ipotesi di Markov** (*Markov assumption*): la parola successiva dipende solo dalle ultime $n-1$
parole.

$$
P(w_t \mid w_1, \dots, w_{t-1}) \approx P(w_t \mid w_{t-n+1}, \dots, w_{t-1})
$$

Le probabilità si stimano contando in un grande **corpus** (raccolta di testi):

$$
P(w_t \mid w_{t-1}) \approx \frac{C(w_{t-1}, w_t)}{C(w_{t-1})}
$$

dove $C(\cdot)$ è il numero di volte che la sequenza compare nel corpus. A parole, per un bigramma: la
probabilità che dopo "gatto" venga "dorme" è la frazione di volte in cui, nel corpus, "gatto" è seguito da
"dorme".

> [!example] Esempio
> In un corpus, "gatto" compare 1.000 volte; "gatto dorme" 50 volte, "gatto mangia" 80 volte. Il modello
> a bigrammi stima $P(\text{dorme}\mid\text{gatto}) = 0{,}05$ e $P(\text{mangia}\mid\text{gatto}) =
> 0{,}08$. Se "gatto sbadiglia" non compare mai, la stima è zero: e qui nasce il problema.

I modelli a n-grammi hanno due limiti strutturali.

- **Scarsità dei dati** (*data sparsity*): con un vocabolario di 50.000 parole i trigrammi possibili sono
  $50.000^3 \approx 10^{14}$; la stragrande maggioranza non comparirà mai in nessun corpus, anche se è
  perfettamente sensata. Servono tecniche di **lisciamento** (*smoothing*) che tolgono un po' di
  probabilità agli eventi visti per darla a quelli non visti. Una delle più efficaci, il lisciamento di
  Kneser-Ney, rese i modelli a n-grammi lo standard per due decenni.
- **Contesto cortissimo**: un trigramma "vede" solo due parole indietro. In "I libri che ho comprato ieri
  in quella libreria del centro **sono**…", l'accordo di "sono" dipende da "libri", troppo lontano.

C'è poi un limite più sottile: per un n-gramma "gatto" e "micio" sono simboli completamente diversi.
Quello che il modello impara su "il gatto dorme" non lo aiuta per niente con "il micio dorme".

### 2.3 Turing e la domanda di fondo

Nel 1950 Alan Turing pubblicò sulla rivista *Mind* l'articolo *Computing Machinery and Intelligence*, che
si apre con la domanda "Le macchine possono pensare?". Ritenendola troppo vaga, Turing la sostituì con un
**gioco dell'imitazione** (*imitation game*): un interrogatore comunica per iscritto con un essere umano e
con una macchina e deve capire quale dei due è la macchina. Se non ci riesce in modo affidabile, la
macchina "vince". Questo esperimento mentale, poi chiamato **test di Turing**, ha legato fin dall'inizio
l'idea di intelligenza artificiale alla padronanza del linguaggio, ed è tornato al centro del dibattito
quando gli LLM hanno iniziato a sostenere conversazioni credibili.

### 2.4 ELIZA e l'approccio simbolico

A metà degli anni Sessanta (lo sviluppo si colloca tra il 1964 e il 1967 circa) Joseph Weizenbaum, al
MIT, scrisse **ELIZA**, descritta in un articolo su
*Communications of the ACM* del gennaio 1966. ELIZA non aveva alcun modello statistico né alcuna
comprensione: cercava nel testo dell'utente parole chiave ordinate per importanza e applicava regole di
trasformazione per restituire una risposta. Il suo copione più celebre, DOCTOR, imitava uno psicoterapeuta
rogersiano, che rimanda al paziente le sue stesse parole sotto forma di domanda ("Mi sento triste" →
"Perché ti senti triste?"). Weizenbaum scelse quel contesto proprio perché gli permetteva di evitare il
problema di dotare il programma di conoscenze sul mondo.

Molti utenti attribuirono a ELIZA comprensione ed emozioni: è il cosiddetto **effetto ELIZA** (*ELIZA
effect*), la tendenza a leggere intenzioni umane nelle risposte di una macchina. Weizenbaum ne fu turbato e
nel libro *Computer Power and Human Reason* (1976) sostenne che ai computer non andrebbero affidate
decisioni che richiedono giudizio umano. È una lezione che resta attuale: la fluidità linguistica non
prova, da sola, la comprensione, ma è molto efficace nel suscitarne l'impressione.

ELIZA rappresenta l'approccio **simbolico** (*symbolic*) all'elaborazione del linguaggio naturale
(*natural language processing*, NLP), dominante dagli anni Cinquanta agli anni Ottanta: regole scritte a
mano, grammatiche formali, dizionari, sistemi esperti. L'approccio simbolico era trasparente ma fragile:
ogni eccezione richiedeva una nuova regola, e il linguaggio reale è fatto quasi solo di eccezioni.

### 2.5 La svolta statistica: IBM, il parlato e la traduzione

Negli anni Settanta e Ottanta il gruppo di Frederick Jelinek all'IBM applicò i modelli a n-grammi al
**riconoscimento automatico del parlato** (*automatic speech recognition*), con risultati che superavano
gli approcci basati su regole linguistiche. Il riconoscimento vocale fu il primo grande banco di prova dei
modelli linguistici statistici: tra le molte trascrizioni acusticamente plausibili di un suono, il modello
linguistico aiuta a scegliere quella che "suona come una frase vera".

Nel 1990 un gruppo IBM (Peter Brown, John Cocke, Stephen e Vincent Della Pietra, Frederick Jelinek,
John Lafferty, Robert Mercer, Paul Roossin) pubblicò su *Computational Linguistics* l'articolo *A
Statistical Approach to Machine Translation*. L'idea era trattare la traduzione come un problema
statistico: imparare da grandi raccolte di testi tradotti (in particolare gli atti bilingui del parlamento
canadese) quali parole tendono a corrispondersi, e combinare un "modello di traduzione" con un modello
linguistico della lingua d'arrivo. Il sistema sperimentale si chiamava Candide; i modelli di
**allineamento delle parole** (*word alignment*) sviluppati da quel gruppo restarono la base della
**traduzione automatica statistica** (*statistical machine translation*, SMT) per vent'anni.

Il messaggio di questa fase è che **i dati battono le regole** quando i dati sono abbastanza. Negli anni
Duemila si diffuse l'idea del "web come corpus": internet offriva quantità di testo prima inimmaginabili.
Ma i modelli a n-grammi non sapevano generalizzare: avevano bisogno di vedere ogni combinazione per poterla
stimare.

> [!tip] Una frase famosa, di forma incerta
> A Jelinek viene attribuita una battuta del tipo "ogni volta che licenzio un linguista, le prestazioni del
> riconoscitore migliorano". Ne circolano versioni diverse e la formulazione esatta non è documentata con
> certezza; va presa come testimonianza dello scontro culturale tra approccio linguistico-simbolico e
> approccio statistico, non come citazione letterale.

---

## 3. Le reti neurali entrano nel linguaggio (2000–2016)

### 3.1 Bengio 2003: imparare il significato come vettori

Il problema di "gatto" e "micio" fu affrontato da Yoshua Bengio e colleghi (Réjean Ducharme, Pascal
Vincent, Christian Jauvin) nell'articolo *A Neural Probabilistic Language Model* (*Journal of Machine
Learning Research*, 2003). Gli autori individuavano la difficoltà centrale nella **maledizione della
dimensionalità** (*curse of dimensionality*): le frasi di prova sono quasi sempre diverse da tutte quelle
viste in addestramento.

La soluzione proposta fu una **rappresentazione distribuita** (*distributed representation*) delle parole:
ogni parola viene associata a un vettore di numeri reali (per esempio 100 numeri), e una rete neurale
impara *insieme* i vettori e la funzione che, dati i vettori delle parole precedenti, stima la probabilità
della successiva. Poiché parole usate in contesti simili finiscono per avere vettori simili, ciò che il
modello impara su "il gatto dorme sul divano" si trasferisce automaticamente a "il micio riposa sul sofà".
Una frase mai vista può ricevere alta probabilità se è fatta di parole "vicine" a quelle di frasi note.

> [!note] Definizione
> **Embedding di parola** (*word embedding*): rappresentazione di una parola come vettore di numeri reali
> in uno spazio a molte dimensioni, appresa dai dati in modo che parole con significati o usi simili
> abbiano vettori vicini.

Dietro c'è un'idea linguistica antica, l'**ipotesi distribuzionale** (*distributional hypothesis*): il
significato di una parola è legato ai contesti in cui compare. Il modello di Bengio però era lento da
addestrare, e per alcuni anni restò più un'idea promettente che uno strumento pratico.

### 3.2 Le reti neurali ricorrenti

Una rete come quella di Bengio guarda ancora una finestra fissa di parole precedenti. Per leggere un testo
di lunghezza arbitraria serve una rete con **memoria**. Le **reti neurali ricorrenti** (*recurrent neural
networks*, RNN), studiate tra gli altri da Jeffrey Elman (*Finding Structure in Time*, 1990), leggono la
sequenza un elemento alla volta e mantengono uno **stato nascosto** (*hidden state*) $h_t$ che riassume
tutto ciò che hanno letto:

$$
h_t = \tanh\!\left(W_h\, h_{t-1} + W_x\, x_t + b\right)
$$

dove $x_t$ è il vettore della parola corrente, $h_{t-1}$ lo stato precedente, $W_h$ e $W_x$ matrici di
pesi apprese, $b$ un vettore di correzione e $\tanh$ una funzione che comprime i valori tra −1 e 1. A
parole: il nuovo "riassunto" si ottiene mescolando il riassunto precedente con la parola nuova.

Nel 2010 Tomáš Mikolov e colleghi mostrarono che modelli linguistici basati su RNN potevano superare i
migliori modelli a n-grammi. Ma le RNN semplici hanno un difetto grave: il **problema della scomparsa del
gradiente** (*vanishing gradient problem*), analizzato da Sepp Hochreiter (1991) e da Bengio e colleghi
(1994). Durante l'addestramento, il segnale di errore che deve "risalire" all'indietro nel tempo viene
moltiplicato ripetutamente per fattori minori di uno e si riduce esponenzialmente: la rete non riesce a
imparare dipendenze tra parole lontane.

### 3.3 LSTM (1997): una memoria con le porte

La soluzione arrivò con la **LSTM** (*Long Short-Term Memory*), proposta da Sepp Hochreiter e Jürgen
Schmidhuber in *Neural Computation* nel 1997. L'idea è affiancare allo stato nascosto una **cella di
memoria** (*cell state*) che scorre nel tempo quasi inalterata, modificata solo da operazioni additive, e
regolata da **porte** (*gates*): piccoli circuiti appresi che decidono, a ogni passo, quanto dimenticare,
quanto scrivere di nuovo e quanto leggere. Poiché la cella si aggiorna per somma anziché per
moltiplicazioni ripetute, il gradiente può attraversare molti passi senza svanire.

Le LSTM restarono per circa vent'anni l'architettura di riferimento per le sequenze (parlato, scrittura a
mano, traduzione). Il loro limite, che diventerà decisivo, è che sono **intrinsecamente sequenziali**: per
calcolare lo stato al passo 100 bisogna aver calcolato i 99 precedenti, e questo impedisce di sfruttare
fino in fondo il parallelismo delle schede grafiche.

### 3.4 word2vec (2013) e GloVe (2014): l'aritmetica dei significati

Nel 2013 Tomáš Mikolov, Kai Chen, Greg Corrado e Jeffrey Dean, a Google, pubblicarono *Efficient
Estimation of Word Representations in Vector Space*, che introduceva **word2vec**: due architetture molto
semplici (chiamate CBOW e *skip-gram*) che imparano embedding prevedendo una parola dal suo contorno o il
contorno da una parola. Rinunciando alla complessità dei modelli precedenti, word2vec poteva imparare
vettori di buona qualità da un corpus di 1,6 miliardi di parole in meno di un giorno.

Il risultato che colpì tutti fu che le relazioni semantiche diventavano **direzioni geometriche**. Il
vettore di "re" meno quello di "uomo" più quello di "donna" risultava vicinissimo a quello di "regina":

$$
\vec{v}_{\text{re}} - \vec{v}_{\text{uomo}} + \vec{v}_{\text{donna}} \approx \vec{v}_{\text{regina}}
$$

A parole: la differenza tra "re" e "uomo" cattura qualcosa come "regalità", e aggiungerla a "donna" porta
a "regina". Analogamente per capitali e nazioni, o per i tempi verbali.

Nel 2014 Jeffrey Pennington, Richard Socher e Christopher Manning, a Stanford, presentarono **GloVe**
(*Global Vectors for Word Representation*, conferenza EMNLP 2014), che otteneva embedding simili partendo
dalle statistiche globali di co-occorrenza delle parole nell'intero corpus. Per alcuni anni gli embedding
pre-addestrati come word2vec e GloVe furono il primo strato di quasi ogni sistema di NLP.

Gli embedding statici avevano però un limite: **un solo vettore per parola**. "Banca" ha lo stesso vettore
in "la banca mi ha concesso un mutuo" e in "ci siamo seduti sulla banca del fiume". Per risolvere questo
problema servirà rappresentare le parole *nel loro contesto* (capitolo 5).

### 3.5 Sequence-to-sequence (2014): tradurre con due reti

Nel settembre 2014 Ilya Sutskever, Oriol Vinyals e Quoc Le, a Google, pubblicarono *Sequence to Sequence
Learning with Neural Networks*. L'architettura **codificatore-decodificatore** (*encoder-decoder*) usava
una LSTM a più strati per leggere la frase di partenza e comprimerla in un unico vettore di dimensione
fissa, e una seconda LSTM per generare da quel vettore la frase tradotta, parola per parola. Sul compito
di traduzione inglese-francese WMT 2014 il sistema ottenne un punteggio BLEU di 34,8, contro 33,3 di un
sistema statistico a frasi di riferimento. (Il **BLEU** è una misura automatica di quanto una traduzione
somiglia a traduzioni umane di riferimento.) Un dettaglio curioso: invertire l'ordine delle parole della
frase di partenza migliorava sensibilmente i risultati, perché accorciava la distanza tra le prime parole
da leggere e le prime da scrivere.

### 3.6 L'attenzione (2014): non comprimere tutto in un vettore

Il collo di bottiglia del modello seq2seq era evidente: un'intera frase, lunga o corta che fosse, doveva
passare attraverso un unico vettore di dimensione fissa. Dzmitry Bahdanau, Kyunghyun Cho e Yoshua Bengio
proposero, in un articolo apparso su arXiv il 1° settembre 2014 (*Neural Machine Translation by Jointly
Learning to Align and Translate*), di lasciare che il decodificatore, mentre genera ogni parola,
**cerchi in modo morbido** (*soft-search*) le parti rilevanti della frase di partenza.

È il **meccanismo di attenzione** (*attention mechanism*). L'intuizione è quella di un traduttore umano:
quando scrive la terza parola della traduzione non rilegge tutta la frase con la stessa intensità, ma
guarda soprattutto le due o tre parole originali che le corrispondono. Tecnicamente, il codificatore
conserva un vettore per ogni parola di partenza; a ogni passo il decodificatore calcola un **punteggio di
pertinenza** per ciascuno, li trasforma in pesi che sommano a 1 e costruisce un "contesto" come media
pesata di quei vettori. I pesi sono appresi, non programmati, e visualizzandoli si ottengono veri e propri
allineamenti tra parole delle due lingue.

### 3.7 Dalla ricerca all'industria: Google Translate neurale (2016) e i sotto-parole

Nel settembre 2016 Google descrisse il suo sistema di traduzione neurale (*Google's Neural Machine
Translation System*, GNMT): LSTM profonde con 8 strati nel codificatore e 8 nel decodificatore, attenzione
e connessioni residue. Nelle valutazioni umane su frasi semplici gli autori riportarono una riduzione
media degli errori di traduzione del 60% rispetto al precedente sistema statistico a frasi. Google
Translate passò così alle reti neurali: la traduzione automatica statistica nata all'IBM veniva
soppiantata.

GNMT usava anche i **wordpiece**, pezzi di parola. Il problema è antico: con un vocabolario fisso di
parole intere, ogni parola rara o nuova diventa un simbolo "sconosciuto". Nel 2015-2016 Rico Sennrich,
Barry Haddow e Alexandra Birch proposero di spezzare le parole in **unità sub-lessicali** (*subword
units*) usando l'algoritmo **byte pair encoding** (BPE), nato per la compressione dei dati. Questa idea è
alla base della tokenizzazione di tutti gli LLM moderni (capitolo 4.5).

```mermaid
flowchart LR
    A["n-grammi<br/>conteggi, contesto corto"] --> B["Bengio 2003<br/>embedding + rete neurale"]
    B --> C["RNN e LSTM<br/>memoria di lunghezza variabile"]
    C --> D["seq2seq 2014<br/>codificatore-decodificatore"]
    D --> E["Attenzione 2014<br/>guardare le parti rilevanti"]
    E --> F["Transformer 2017<br/>solo attenzione, tutto in parallelo"]
```

---

## 4. Il Transformer (2017)

### 4.1 Il problema: le reti ricorrenti sono lente

Nel 2017 i migliori sistemi di traduzione erano LSTM con attenzione. L'attenzione funzionava benissimo; la
parte ricorrente era il freno. Una LSTM elabora le parole una dopo l'altra, quindi non può sfruttare il
fatto che una GPU sa eseguire migliaia di operazioni contemporaneamente. Inoltre, l'informazione tra due
parole lontane deve comunque attraversare tutti i passi intermedi.

La domanda radicale fu: e se si eliminasse del tutto la ricorrenza e si costruisse la rete **soltanto con
l'attenzione**?

### 4.2 "Attention Is All You Need"

Il 12 giugno 2017 otto ricercatori, in gran parte di Google Brain e Google Research (Ashish Vaswani, Noam
Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan Gomez, Łukasz Kaiser, Illia Polosukhin),
pubblicarono su arXiv *Attention Is All You Need*, presentato poi alla conferenza NeurIPS 2017.
L'architettura proposta, il **Transformer**, ottenne 28,4 punti BLEU nella traduzione inglese-tedesco
WMT 2014 (oltre 2 punti più del miglior risultato precedente, insiemi di modelli compresi) e 41,8 in
inglese-francese, dopo un addestramento di soli 3,5 giorni su otto GPU: una frazione del costo dei sistemi
concorrenti.

Il Transformer è il "motore" di tutti gli LLM successivi, dal GPT originale ai modelli del 2026. Vale la
pena capirlo bene.

### 4.3 L'auto-attenzione, dall'intuizione alla formula

Consideriamo la frase "L'animale non attraversò la strada perché era troppo stanco". A cosa si riferisce
"era"? All'animale, non alla strada. Per capirlo, la rappresentazione di "era" deve "guardare" le altre
parole della frase e prendere informazione soprattutto da "animale". L'**auto-attenzione**
(*self-attention*) fa esattamente questo: ogni token aggiorna la propria rappresentazione raccogliendo
informazione da tutti gli altri token della stessa sequenza, in misura proporzionale a quanto sono
pertinenti.

Il meccanismo usa tre ruoli, con un'analogia da biblioteca:

- la **query** (*interrogazione*) $q$: "che cosa sto cercando?" (per "era": un nome a cui riferirmi);
- la **key** (*chiave*) $k$: "che cosa offro?" (l'etichetta con cui ogni token si presenta);
- il **value** (*valore*) $v$: "che cosa trasmetto se vengo scelto?" (il contenuto informativo).

Ogni token produce i suoi tre vettori moltiplicando il proprio embedding per tre matrici apprese
$W^Q, W^K, W^V$. La pertinenza del token $j$ per il token $i$ è il prodotto scalare $q_i \cdot k_j$: grande
se query e chiave "puntano nella stessa direzione". In forma matriciale, per tutti i token insieme:

$$
\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\!\left(\frac{Q K^{\top}}{\sqrt{d_k}}\right) V
$$

dove:

- $Q, K, V$ sono matrici che contengono, riga per riga, le query, le chiavi e i valori di tutti i token;
- $Q K^{\top}$ è la tabella di tutti i prodotti scalari query-chiave (chi è pertinente per chi);
- $d_k$ è la dimensione dei vettori chiave; dividere per $\sqrt{d_k}$ evita che i prodotti diventino
  troppo grandi e rendano l'addestramento instabile;
- $\mathrm{softmax}$ trasforma ogni riga di punteggi in pesi positivi che sommano a 1
  ($\mathrm{softmax}(z)_j = e^{z_j} / \sum_m e^{z_m}$);
- moltiplicare per $V$ significa fare, per ogni token, la media dei valori pesata da quei pesi.

A parole: ogni token chiede, tutti rispondono, e ognuno si porta a casa una miscela delle risposte dosata
secondo la pertinenza.

> [!example] Esempio semplificato
> Tre token: "gatto", "che", "dorme". Supponiamo che per il token "dorme" i prodotti query-chiave divisi
> per $\sqrt{d_k}$ valgano 2,0 (gatto), 0,1 (che), 1,0 (dorme). La softmax dà pesi circa 0,66, 0,10,
> 0,24. La nuova rappresentazione di "dorme" è quindi fatta per due terzi dell'informazione portata da
> "gatto": il modello ha "collegato" il verbo al suo soggetto.

Due accorgimenti completano il quadro:

- **Attenzione a più teste** (*multi-head attention*): invece di un'unica attenzione se ne calcolano
  parecchie in parallelo (8 nel Transformer originale), ognuna con le proprie matrici. Una testa può
  specializzarsi nei rapporti soggetto-verbo, un'altra nei riferimenti dei pronomi, un'altra nella
  vicinanza tra parole.
- **Maschera causale** (*causal mask*): in un modello che genera testo, un token non deve poter guardare i
  token *successivi* (sarebbe come sbirciare la risposta). Si azzerano quindi i pesi verso il futuro.

### 4.4 Il resto del blocco: posizioni, strati, residui

L'auto-attenzione, da sola, non sa nulla dell'**ordine** delle parole: "il cane morde l'uomo" e "l'uomo
morde il cane" contengono gli stessi token. Per questo a ogni embedding si somma una **codifica
posizionale** (*positional encoding*), un vettore che dipende dalla posizione del token (nel Transformer
originale costruito con funzioni seno e coseno; nei modelli successivi spesso appreso o realizzato con
rotazioni dei vettori).

Un **blocco Transformer** alterna due sotto-strati: l'attenzione a più teste, che mescola informazione
*tra* i token, e una piccola rete neurale "in avanti" (*feed-forward*) applicata a ciascun token
separatamente, che elabora l'informazione raccolta. Attorno a ciascun sotto-strato ci sono una
**connessione residua** (*residual connection*: l'ingresso viene sommato all'uscita, così l'informazione e
il gradiente scorrono facilmente anche in reti profonde) e una **normalizzazione** (*layer normalization*).
I blocchi si impilano: 6 nel codificatore e 6 nel decodificatore del modello originale; decine o
centinaia nei modelli recenti.

```mermaid
flowchart TB
    T["Testo"] --> TK["Tokenizzazione"]
    TK --> E["Embedding + codifica posizionale"]
    E --> B1["Blocco 1: auto-attenzione a più teste + rete feed-forward<br/>con connessioni residue e normalizzazione"]
    B1 --> B2["Blocco 2"]
    B2 --> BN["... Blocco N"]
    BN --> O["Strato di uscita + softmax<br/>probabilità del token successivo"]
```

Il Transformer originale aveva un codificatore e un decodificatore, perché era pensato per la traduzione.
Presto si capì che si potevano usare le due metà separatamente:

- **solo codificatore** (*encoder-only*), con attenzione in entrambe le direzioni: ottimo per
  *comprendere* e classificare testi (BERT, capitolo 5);
- **solo decodificatore** (*decoder-only*), con maschera causale: ottimo per *generare* (la famiglia GPT e
  quasi tutti gli LLM attuali);
- **codificatore-decodificatore**: per trasformare un testo in un altro (T5).

Il vantaggio decisivo del Transformer è che, in addestramento, **tutte le posizioni si calcolano in
parallelo**: il modello vede l'intera frase e impara contemporaneamente a prevedere ogni token dal suo
prefisso. Questo lo rende perfettamente adatto alle GPU e, come si vedrà, scalabile a dimensioni enormi.
Il prezzo è che il costo dell'attenzione cresce con il quadrato della lunghezza della sequenza, un limite
che ha condizionato per anni la lunghezza dei contesti.

### 4.5 La tokenizzazione

Un LLM vede numeri, non lettere. Il **tokenizzatore** (*tokenizer*) spezza il testo in token e assegna a
ciascuno un numero intero. Con il **byte pair encoding** si parte dai singoli caratteri (o byte) e si
fondono ripetutamente le coppie adiacenti più frequenti nel corpus, fino ad avere un vocabolario della
dimensione voluta (tipicamente da decine a qualche centinaio di migliaia di token). Il risultato è un
compromesso: le parole frequenti diventano un solo token, quelle rare si spezzano in pezzi riutilizzabili,
e nessuna parola è mai "sconosciuta".

> [!example] Esempio
> Un tokenizzatore addestrato soprattutto su testo inglese potrebbe trattare "the" come un token unico e
> spezzare "precipitevolissimevolmente" in molti frammenti. Ne derivano conseguenze pratiche: le lingue
> meno rappresentate richiedono più token per esprimere lo stesso contenuto (quindi costano di più e
> occupano più contesto), e i modelli hanno avuto a lungo difficoltà con compiti a livello di singola
> lettera, come contare le "r" in una parola, perché non "vedono" le lettere ma i token.

---

## 5. L'era del pre-addestramento (2018–2019)

### 5.1 L'idea: prima imparare la lingua, poi il compito

Fino al 2017 quasi ogni sistema di NLP veniva addestrato da zero (o quasi) per un compito specifico, con
dati etichettati a mano, costosi e scarsi. In visione artificiale, invece, era già prassi partire da una
rete pre-addestrata su milioni di immagini e poi adattarla. Il 2018 portò questa idea nel linguaggio: si
addestra un modello grande su enormi quantità di **testo non etichettato**, con un compito
**auto-supervisionato** (*self-supervised*: le "etichette" sono nel testo stesso, per esempio la parola
successiva), e poi lo si **rifinisce** (*fine-tuning*) con pochi dati per il compito che interessa.

> [!note] Definizione
> **Pre-addestramento** (*pre-training*): fase in cui un modello impara regolarità generali della lingua
> (e, indirettamente, conoscenze sul mondo) da grandi corpora non etichettati, risolvendo un compito
> auto-supervisionato. **Rifinitura** (*fine-tuning*): fase successiva in cui i pesi vengono aggiustati su
> un insieme di dati più piccolo e specifico.

### 5.2 ELMo: parole nel loro contesto

Nel febbraio 2018 Matthew Peters e colleghi dell'Allen Institute for AI e dell'Università di Washington
presentarono **ELMo** (*Deep contextualized word representations*, conferenza NAACL 2018). Invece di un
vettore fisso per parola, ELMo produceva un vettore che dipende dalla frase: le rappresentazioni erano
funzioni degli stati interni di un modello linguistico bidirezionale profondo (basato su LSTM)
pre-addestrato su un grande corpus. "Banca" riceveva così rappresentazioni diverse nella frase sul mutuo e
in quella sul fiume. ELMo migliorò lo stato dell'arte su molti compiti e dimostrò che il pre-addestramento
di un modello linguistico produce rappresentazioni riutilizzabili.

### 5.3 GPT-1 (giugno 2018): il Transformer generativo pre-addestrato

L'11 giugno 2018 OpenAI, laboratorio fondato nel dicembre 2015, presentò il lavoro poi noto come
**GPT-1** (*Improving Language Understanding by Generative Pre-Training*, di Alec Radford e colleghi).
Un Transformer di tipo decodificatore con 12 blocchi venne pre-addestrato a prevedere la parola successiva
su circa 5 GB di testo tratto da alcune migliaia di libri, per circa un mese su 8 GPU, e poi rifinito su
compiti specifici. Il modello migliorò lo stato dell'arte su diversi compiti di comprensione (per esempio
il punteggio complessivo sul banco di prova GLUE passò da 68,9 a 72,8), pur peggiorando su alcuni.
**GPT** sta per *Generative Pre-trained Transformer*: le tre parole riassumono la ricetta.

### 5.4 BERT (ottobre 2018): leggere in entrambe le direzioni

L'11 ottobre 2018 Jacob Devlin, Ming-Wei Chang, Kenton Lee e Kristina Toutanova, di Google, pubblicarono
**BERT** (*Bidirectional Encoder Representations from Transformers*). BERT usa solo il codificatore del
Transformer e, invece di prevedere la parola successiva, risolve un compito di **modellazione del
linguaggio mascherata** (*masked language modeling*): una parte dei token (il 15%) viene nascosta e il
modello deve indovinarli usando il contesto sia a sinistra sia a destra. È come un esercizio di "riempi gli
spazi vuoti".

BERT ottenne risultati nettamente superiori allo stato dell'arte su undici compiti (punteggio GLUE 80,5%,
F1 di 93,2 sul banco di domande e risposte SQuAD 1.1) e divenne in breve onnipresente nella ricerca e
nell'industria; nel 2019 Google iniziò a usarlo nel motore di ricerca. Per alcuni anni sembrò che la strada
"bidirezionale" fosse quella vincente per la comprensione del linguaggio, mentre i modelli generativi
alla GPT sembravano più adatti a produrre testo che a capirlo.

### 5.5 GPT-2 (2019) e il "rilascio graduale"

Il 14 febbraio 2019 OpenAI annunciò **GPT-2**: stessa ricetta di GPT-1, ma con 1,5 miliardi di parametri
(dieci volte di più) e addestrato su WebText, circa 40 GB di testo tratto da 8 milioni di pagine web
selezionate attraverso i link condivisi su Reddit. Senza alcuna rifinitura, GPT-2 generava paragrafi
sorprendentemente coerenti e se la cavava, in modo rudimentale, su compiti per cui non era stato
addestrato (riassunti, traduzioni, domande e risposte): un primo indizio che la sola previsione della
parola successiva, su abbastanza dati, insegna molte abilità.

OpenAI scelse di non pubblicare subito il modello completo, citando il rischio di usi malevoli
(disinformazione, spam, impersonificazione), e adottò un **rilascio graduale** (*staged release*):
prima un modello piccolo, poi a maggio 2019 la versione da 345 milioni di parametri, e infine, il 5
novembre 2019, la versione completa da 1,5 miliardi, insieme a un modello per riconoscere i testi
generati. La decisione fu molto discussa: alcuni la considerarono prudenza responsabile, altri una mossa
pubblicitaria o un ostacolo alla ricerca riproducibile. Il dibattito su quando e come rilasciare modelli
potenti, inaugurato da GPT-2, non si è più chiuso.

### 5.6 T5 e l'unificazione dei compiti

Nell'ottobre 2019 Colin Raffel e colleghi di Google presentarono **T5** (*Text-to-Text Transfer
Transformer*), che trattava *ogni* compito linguistico come trasformazione di un testo in un altro:
traduzione ("translate English to German: …"), classificazione (la risposta è la parola "positivo" o
"negativo"), riassunto. Lo studio confrontò sistematicamente architetture, obiettivi e dati, e introdusse
il corpus **C4** (*Colossal Clean Crawled Corpus*), una versione ripulita del Common Crawl, l'archivio
pubblico di pagine web. L'idea che un unico modello e un unico formato (testo in ingresso, testo in uscita)
possano servire per tutto prepara il terreno agli LLM generalisti.

---

## 6. La scala: leggi di scala e GPT-3 (2020–2022)

### 6.1 Le leggi di scala (2020)

Il 23 gennaio 2020 Jared Kaplan, Sam McCandlish, Tom Henighan, Tom Brown, Benjamin Chess, Rewon Child,
Scott Gray, Alec Radford, Jeffrey Wu e Dario Amodei, allora a OpenAI, pubblicarono *Scaling Laws for
Neural Language Models*. Misurarono con cura come cambia la perdita di un modello linguistico Transformer
al variare di tre grandezze: il numero di **parametri** $N$, la quantità di **dati** $D$ (in token) e il
**calcolo** di addestramento $C$. Scoprirono che la perdita segue **leggi di potenza** (*power laws*)
estremamente regolari, valide su più di sette ordini di grandezza:

$$
\mathcal{L}(N) \approx \left(\frac{N_c}{N}\right)^{\alpha_N}
$$

dove $N_c$ è una costante e $\alpha_N$ un esponente piccolo (dell'ordine di 0,07-0,08 nelle loro
misure). Leggi analoghe valgono per $D$ e $C$. A parole: ogni volta che si moltiplica la dimensione del
modello per un fattore fisso, la perdita si riduce di un fattore fisso, in modo prevedibile. I dettagli
dell'architettura (larghezza, profondità) contavano poco, entro ampi intervalli.

Un'approssimazione utile lega le tre grandezze: il calcolo di addestramento di un Transformer è circa
$C \approx 6\,N\,D$ operazioni in virgola mobile (FLOP), cioè circa sei operazioni per parametro per token.

Le conseguenze furono enormi. Se il miglioramento è prevedibile, investire in modelli più grandi diventa
una scommessa quantificabile. Kaplan e colleghi conclusero inoltre che, a parità di calcolo, conveniva
addestrare modelli **molto grandi** su una quantità relativamente modesta di dati, fermandosi prima della
convergenza.

### 6.2 GPT-3 (2020) e l'apprendimento in contesto

Il 28 maggio 2020 OpenAI pubblicò *Language Models are Few-Shot Learners* (primo autore Tom Brown, 31
autori), che presentava **GPT-3**: 175 miliardi di parametri, oltre cento volte GPT-2, addestrato su
centinaia di miliardi di token di testo web filtrato, libri e Wikipedia.

La scoperta principale non fu la qualità del testo generato, ma l'**apprendimento in contesto**
(*in-context learning*). Basta scrivere nel prompt (il testo di ingresso) qualche esempio del compito, e il
modello lo esegue sul caso nuovo, **senza alcun aggiornamento dei pesi**:

> [!example] Esempio di prompt "few-shot"
> ```
> Traduci in francese.
> mare → mer
> gatto → chat
> formaggio →
> ```
> Il modello completa con "fromage". Non è stato rifinito sulla traduzione: ha riconosciuto lo schema dal
> contesto. Con zero esempi (solo l'istruzione) si parla di *zero-shot*, con uno di *one-shot*, con
> alcuni di *few-shot*.

Fino ad allora, per insegnare un compito a un modello bisognava rifinirlo. GPT-3 mostrava che un modello
abbastanza grande poteva essere "programmato" in linguaggio naturale. Nacque così l'**ingegneria dei
prompt** (*prompt engineering*). GPT-3 non fu rilasciato come modello scaricabile, ma reso accessibile a
pagamento tramite un'**API** (interfaccia di programmazione), avviando il modello commerciale del
"modello come servizio".

### 6.3 Chinchilla (2022): i modelli erano sotto-addestrati

Il 29 marzo 2022 Jordan Hoffmann e colleghi di DeepMind (laboratorio britannico acquisito da Google nel
2014) pubblicarono *Training Compute-Optimal Large Language Models*. Ripetendo gli esperimenti di scala
con più cura, arrivarono a una conclusione diversa da quella di Kaplan: per usare al meglio un dato budget
di calcolo, **dimensione del modello e numero di token devono crescere insieme**, in proporzione: ogni
volta che si raddoppia il modello bisogna raddoppiare anche i dati. Molti grandi modelli dell'epoca erano
quindi **sotto-addestrati** (*undertrained*): troppi parametri, troppo pochi dati.

Per dimostrarlo addestrarono **Chinchilla**, 70 miliardi di parametri, con lo stesso calcolo del loro
precedente modello Gopher (280 miliardi) ma con circa quattro volte più dati (1.400 miliardi di token).
Chinchilla superò Gopher in modo uniforme e netto su un'ampia gamma di compiti (67,5% sul banco di prova
MMLU, oltre 7 punti in più), costando anche meno da usare. Ne derivò una regola empirica molto citata:
circa **20 token di addestramento per parametro** sono il punto ottimale a parità di calcolo.

In seguito molti laboratori hanno addestrato modelli ben oltre questo rapporto, perché un modello più
piccolo ma addestrato più a lungo costa meno quando viene usato da milioni di persone: l'ottimo "di
Chinchilla" riguarda il costo di addestramento, non quello complessivo.

### 6.4 Abilità "emergenti" e catena di pensiero

Con la scala comparvero capacità che i modelli piccoli sembravano non avere affatto. Nel gennaio 2022
Jason Wei e colleghi di Google mostrarono che la **catena di pensiero** (*chain-of-thought prompting*),
cioè fornire nel prompt esempi in cui il ragionamento è scritto passo per passo, migliorava molto i
risultati su problemi di aritmetica, buon senso e logica, ma solo in modelli abbastanza grandi: con un
modello da 540 miliardi di parametri (PaLM, di Google) e otto esempi si raggiungeva lo stato dell'arte sul
banco di problemi matematici GSM8K.

Si parlò di **abilità emergenti** (*emergent abilities*): capacità che "compaiono" bruscamente oltre una
certa scala. Nel 2023 Rylan Schaeffer, Brando Miranda e Sanmi Koyejo (*Are Emergent Abilities of Large
Language Models a Mirage?*) sostennero che molte di queste discontinuità dipendono dalla **metrica**
scelta: con misure "tutto o niente" (risposta esatta sì o no) un miglioramento graduale appare come un
salto improvviso, mentre con misure continue la crescita risulta regolare. Il dibattito è ancora aperto;
è prudente dire che le capacità migliorano con la scala in modo spesso prevedibile nella perdita media, ma
non sempre prevedibile nei singoli compiti.

---

## 7. Dall'autocompletamento all'assistente: l'allineamento (2017–2022)

### 7.1 Il problema: un predittore di testo non è un assistente

GPT-3 sapeva continuare testi, ma non era fatto per *obbedire*. Se gli si chiedeva "Spiega la fotosintesi
a un bambino di sei anni", poteva rispondere con una spiegazione, ma anche con un elenco di altre domande
simili (come se stesse continuando un compito scolastico) o con testo tossico imparato dal web. Il motivo
è semplice: il suo obiettivo era imitare il testo di internet, non essere utile. Il problema di far sì che
un modello faccia ciò che gli utenti (e la società) vogliono si chiama **allineamento** (*alignment*).

### 7.2 Instruction tuning

Un primo rimedio è l'**addestramento su istruzioni** (*instruction tuning*): si rifinisce il modello
pre-addestrato su molte coppie "istruzione → risposta desiderata", scritte da persone o ricavate da
raccolte di compiti esistenti. Google lo mostrò nel 2021 con FLAN (*Finetuned Language Models Are
Zero-Shot Learners*): un modello rifinito su decine di compiti formulati come istruzioni generalizzava
meglio a compiti nuovi mai visti.

### 7.3 RLHF: imparare dalle preferenze umane

Molte qualità desiderabili (chiarezza, onestà, tono adeguato) sono difficili da specificare con esempi, ma
facili da *giudicare*: tra due risposte, una persona sa dire quale preferisce. Da qui l'**apprendimento per
rinforzo da feedback umano** (*reinforcement learning from human feedback*, RLHF). L'idea fu sviluppata
nel giugno 2017 da Paul Christiano, Jan Leike, Tom Brown, Miljan Martic, Shane Legg e Dario Amodei
(OpenAI e DeepMind) in *Deep reinforcement learning from human preferences*, per insegnare a un agente
compiti come giochi Atari e movimenti robotici simulati confrontando coppie di brevi filmati, con feedback
umano su meno dell'1% delle interazioni.

Applicato agli LLM, l'RLHF si articola in tre fasi:

1. **Rifinitura supervisionata** (*supervised fine-tuning*, SFT): persone scrivono risposte esemplari a
   molti prompt, e il modello viene rifinito su di esse.
2. **Modello di ricompensa** (*reward model*): per ogni prompt il modello genera più risposte; persone le
   ordinano dalla migliore alla peggiore; si addestra una seconda rete a prevedere quel giudizio,
   assegnando a ogni risposta un punteggio.
3. **Apprendimento per rinforzo**: il modello viene ottimizzato (con un algoritmo chiamato PPO,
   *Proximal Policy Optimization*) per produrre risposte che ottengano punteggi alti, con un vincolo che
   gli impedisce di allontanarsi troppo dal modello di partenza.

In formule, il modello di ricompensa $r$ viene addestrato su coppie (risposta preferita $y_w$, risposta
scartata $y_l$) minimizzando

$$
-\log \sigma\big(r(x, y_w) - r(x, y_l)\big)
$$

dove $x$ è il prompt e $\sigma$ la funzione logistica, che trasforma una differenza di punteggi in una
probabilità. A parole: il modello di ricompensa impara ad assegnare alla risposta preferita un punteggio
più alto di quella scartata. Poi il modello linguistico $\pi$ viene ottimizzato per massimizzare

$$
\mathbb{E}\big[r(x, y)\big] - \beta \, \mathrm{KL}\big(\pi \,\|\, \pi_{\text{rif}}\big)
$$

cioè la ricompensa media meno una penalità (pesata da $\beta$) proporzionale a quanto la sua distribuzione
si discosta da quella del modello di riferimento $\pi_{\text{rif}}$ (misurata dalla divergenza di
Kullback-Leibler, KL). La penalità serve a evitare che il modello "imbrogli" il modello di ricompensa con
testi strani che ottengono punteggi alti senza essere davvero buoni. Nel 2023 è stata proposta una
variante più semplice, la DPO (*Direct Preference Optimization*), che ottimizza direttamente sulle
preferenze senza un modello di ricompensa separato.

```mermaid
flowchart LR
    P["Pre-addestramento<br/>previsione del token successivo<br/>su enormi corpora"] --> S["Rifinitura supervisionata<br/>esempi di risposte scritte da persone"]
    S --> R["Modello di ricompensa<br/>addestrato su classifiche umane"]
    R --> L["Apprendimento per rinforzo<br/>massimizzare la ricompensa<br/>senza allontanarsi troppo"]
    L --> A["Assistente"]
```

### 7.4 InstructGPT (2022)

Il 4 marzo 2022 Long Ouyang e colleghi di OpenAI pubblicarono *Training language models to follow
instructions with human feedback*, che applicava questa ricetta a GPT-3 producendo **InstructGPT**. Il
risultato più citato: nelle valutazioni umane, le risposte di un InstructGPT da 1,3 miliardi di parametri
venivano preferite a quelle del GPT-3 originale da 175 miliardi, pur avendo circa cento volte meno
parametri. L'allineamento, non solo la scala, determinava l'utilità percepita. InstructGPT risultava
anche più veritiero e meno tossico, con perdite minime sulle prestazioni nei compiti standard.

### 7.5 Constitutional AI (dicembre 2022)

L'RLHF richiede molto lavoro umano, e chiede alle persone di valutare anche contenuti sgradevoli. Il 15
dicembre 2022 Yuntao Bai e colleghi di **Anthropic** (azienda fondata nel 2021 da ex ricercatori di
OpenAI, tra cui Dario e Daniela Amodei) pubblicarono *Constitutional AI: Harmlessness from AI Feedback*.
L'unica supervisione umana è una **costituzione**: un elenco scritto di principi. Il metodo ha due fasi:

1. una fase supervisionata in cui il modello genera risposte, le **critica e le rivede da solo** alla luce
   dei principi, e viene poi rifinito sulle versioni corrette;
2. una fase di rinforzo in cui è un modello, non una persona, a giudicare quale di due risposte rispetta
   meglio la costituzione; queste preferenze addestrano il modello di ricompensa. È l'**apprendimento per
   rinforzo da feedback dell'IA** (*reinforcement learning from AI feedback*, RLAIF).

Gli autori riportavano un assistente innocuo ma non evasivo, capace di spiegare perché rifiuta una
richiesta dannosa. L'approccio rendeva anche espliciti, e quindi discutibili, i valori che il modello deve
seguire.

### 7.6 Il 30 novembre 2022: ChatGPT

Il 30 novembre 2022 OpenAI rese disponibile al pubblico **ChatGPT**, presentato come "modello gemello" di
InstructGPT e ottimizzato per il dialogo. Era stato rifinito, con RLHF, a partire da un modello della serie
GPT-3.5 che aveva concluso l'addestramento all'inizio del 2022. Il post di lancio elencava già con
franchezza i limiti: risposte plausibili ma sbagliate, sensibilità alla formulazione della domanda,
prolissità, tendenza a indovinare l'intenzione dell'utente invece di chiedere chiarimenti, risposte
occasionali a richieste dannose.

Dal punto di vista tecnico ChatGPT non introduceva idee radicalmente nuove: era la combinazione di un
grande modello pre-addestrato, dell'addestramento su istruzioni e dell'RLHF, offerta gratis con
un'interfaccia di chat. Ma fu questa combinazione, resa accessibile a chiunque, a cambiare tutto. Secondo
una stima della banca UBS basata su dati Similarweb (riportata da Reuters il 1° febbraio 2023), ChatGPT
raggiunse circa 100 milioni di utenti mensili a gennaio 2023, due mesi dopo il lancio: per gli analisti, la
crescita più rapida mai osservata per un'applicazione di consumo. Va ricordato che si trattava di una
stima esterna, non di un dato ufficiale di OpenAI.

---

## 8. L'esplosione del 2023: modelli di frontiera e modelli aperti

### 8.1 La corsa dei grandi laboratori

Il 2023 vide tutte le grandi aziende tecnologiche lanciarsi nel settore. Microsoft, che aveva investito in
OpenAI dal 2019, integrò i modelli di OpenAI nel motore di ricerca Bing a febbraio; Google annunciò il suo
assistente Bard nello stesso mese.

Il **14 marzo 2023** OpenAI presentò **GPT-4**, un "grande modello multimodale" che accettava in ingresso
testo e immagini e produceva testo. Secondo il rapporto tecnico, superava un esame di abilitazione forense
statunitense simulato con un punteggio attorno al 10% migliore dei candidati, pur restando "meno capace
degli esseri umani in molti scenari reali". La novità più discussa fu però ciò che il rapporto *non*
diceva: per ragioni di concorrenza e di sicurezza, OpenAI non rivelò architettura, numero di parametri,
hardware, calcolo né dati di addestramento. Era la fine dell'epoca in cui i modelli di punta erano
descritti in articoli scientifici completi.

> [!warning] Parametri di GPT-4: solo stime non confermate
> Sul numero di parametri di GPT-4 sono circolate molte cifre (spesso dell'ordine di un migliaio di
> miliardi o più, con ipotesi di un'architettura a "miscela di esperti"). Nessuna è stata confermata da
> OpenAI: vanno considerate indiscrezioni, non dati. Lo stesso vale per la maggior parte dei modelli
> commerciali successivi.

Lo stesso giorno, il 14 marzo 2023, **Anthropic** presentò **Claude** (in due versioni, Claude e Claude
Instant), dopo alcuni mesi di prova chiusa con partner come Notion, Quora e DuckDuckGo. Claude 2 seguì a
luglio. Il 6 dicembre 2023 Google presentò **Gemini 1.0**, nato dalla fusione di Google Brain e DeepMind
in Google DeepMind (aprile 2023), in tre taglie (Ultra, Pro, Nano), descritto come "multimodale fin dalle
fondamenta", cioè pre-addestrato fin dall'inizio su testo, immagini, audio e video insieme.

### 8.2 I modelli aperti: LLaMA e la diaspora dei pesi

Il 24 febbraio 2023 Meta presentò **LLaMA** (Hugo Touvron e colleghi), una famiglia di modelli da 7 a 65
miliardi di parametri addestrati esclusivamente su dati pubblicamente disponibili. Il risultato chiave era
in linea con Chinchilla: LLaMA-13B superava GPT-3 (175B) sulla maggior parte dei banchi di prova, e
LLaMA-65B era competitivo con Chinchilla-70B e PaLM-540B. I pesi furono concessi su richiesta ai
ricercatori, ma trapelarono online nel giro di pochi giorni. Nel luglio 2023 Meta pubblicò **Llama 2** con
una licenza che ne permetteva anche l'uso commerciale (con alcune restrizioni).

Sui pesi di LLaMA fiorì in pochi mesi un ecosistema di varianti rifinite da università, aziende e singoli
appassionati, favorito da tecniche per rifinire e far girare modelli grandi su hardware modesto (per
esempio la **quantizzazione**, *quantization*, che rappresenta i pesi con meno bit). La piattaforma
Hugging Face divenne il punto di raccolta di modelli e dati.

Il 27 settembre 2023 la start-up francese **Mistral AI** rilasciò **Mistral 7B** (7,3 miliardi di
parametri) con licenza Apache 2.0, senza restrizioni d'uso, dichiarando prestazioni superiori a Llama 2
13B su tutti i banchi di prova da loro misurati; a dicembre seguì Mixtral 8x7B, basato su una **miscela di
esperti** (capitolo 9.3). Nello stesso anno comparvero i primi modelli della famiglia Qwen di Alibaba e
quelli della cinese DeepSeek, e l'azienda xAI di Elon Musk presentò Grok.

> [!note] Definizione
> **Modello a pesi aperti** (*open-weight model*): modello i cui parametri addestrati sono scaricabili e
> utilizzabili localmente, secondo una licenza. Non coincide necessariamente con **open source** in senso
> pieno, che richiederebbe anche la disponibilità del codice di addestramento e, secondo molti, dei dati;
> e molte licenze "aperte" includono restrizioni d'uso.

### 8.3 Il dibattito pubblico esplode

Il 2023 fu anche l'anno in cui i rischi dell'IA entrarono nel dibattito generale. A marzo una lettera
aperta del Future of Life Institute chiese una pausa di sei mesi nell'addestramento di sistemi più potenti
di GPT-4; a maggio una breve dichiarazione del Center for AI Safety, firmata da molti ricercatori e
dirigenti dei laboratori, affermò che mitigare il rischio di estinzione dovuto all'IA dovrebbe essere una
priorità globale. Altri studiosi criticarono questa enfasi su rischi ipotetici futuri a scapito di danni
già presenti (pregiudizi, disinformazione, sfruttamento del lavoro di annotazione, concentrazione di
potere). A novembre il Regno Unito ospitò a Bletchley Park il primo vertice internazionale sulla sicurezza
dell'IA.

---

## 9. 2024–2025: multimodalità, contesti lunghi, agenti e ragionamento

### 9.1 Multimodalità

I modelli smisero di essere solo "linguistici". Il 13 maggio 2024 OpenAI presentò **GPT-4o** ("o" per
*omni*), addestrato da capo a fondo su testo, immagini e audio con un'unica rete: poteva rispondere a
input vocali in media in circa 320 millisecondi, un tempo paragonabile a quello di una conversazione umana,
contro i 2,8-5,4 secondi del precedente modo vocale che concatenava modelli separati. La stessa tendenza
riguarda tutti i laboratori. Oggi "LLM" indica di fatto modelli multimodali che hanno nel linguaggio il
loro centro.

### 9.2 Contesti lunghi

La **finestra di contesto** (*context window*) è la quantità massima di token che un modello può
considerare insieme (prompt più risposta). GPT-3 ne gestiva circa 2.000. Il 15 febbraio 2024 Google
presentò **Gemini 1.5 Pro**, con un contesto standard di 128.000 token e, in anteprima, fino a 1 milione
(testato in ricerca fino a 10 milioni). Google mostrò il modello ritrovare un'informazione nascosta in
blocchi di un milione di token nel 99% dei casi e imparare a tradurre dall'inglese il kalamang, lingua con
meno di 200 parlanti, avendo nel prompt soltanto un manuale di grammatica. Nel 2025 il milione di token era
diventato comune tra i modelli di punta. Avere un contesto lungo non garantisce però di *usarlo* bene: le
prestazioni su informazioni sparse in contesti molto lunghi restano un'area di miglioramento.

### 9.3 Miscela di esperti

Per crescere senza far esplodere i costi di utilizzo, molti modelli hanno adottato l'architettura a
**miscela di esperti** (*mixture of experts*, MoE): la rete feed-forward di ogni blocco è sostituita da
molti "esperti" paralleli, e un piccolo **instradatore** (*router*) sceglie, per ogni token, quali pochi
esperti attivare. Il modello ha così molti parametri **totali** (conoscenza immagazzinata) ma ne usa pochi
**attivi** per token (costo di calcolo). Esempi documentati: DeepSeek-V3 (dicembre 2024) ha 671 miliardi di
parametri totali e 37 miliardi attivi per token; Llama 4 Maverick di Meta (aprile 2025) 400 miliardi totali
e 17 attivi; i modelli aperti gpt-oss di OpenAI (agosto 2025) 117 miliardi totali e 5,1 attivi nella
versione maggiore.

### 9.4 Strumenti e agenti

Un LLM da solo conosce solo ciò che ha visto in addestramento e non può agire nel mondo. La soluzione è
fargli usare **strumenti** (*tools*): il modello produce, invece di testo per l'utente, una richiesta
strutturata ("chiama la funzione meteo con città = Roma"); un programma esterno la esegue e restituisce il
risultato al modello, che prosegue. Dalla ricerca (ReAct, 2022; Toolformer, 2023) si passò rapidamente
ai prodotti: la "chiamata di funzioni" nelle API (2023), la ricerca sul web integrata, l'esecuzione di
codice.

Un **agente** (*agent*) è un LLM inserito in un ciclo: osserva, decide un'azione, la esegue con uno
strumento, osserva il risultato e ricomincia, finché il compito non è concluso. Tappe significative:

- il 22 ottobre 2024 Anthropic introdusse in via sperimentale l'**uso del computer** (*computer use*): il
  modello controlla un desktop guardando schermate e muovendo mouse e tastiera;
- il 25 novembre 2024 Anthropic pubblicò il **Model Context Protocol** (MCP), standard aperto per
  collegare gli assistenti a fonti di dati e strumenti esterni senza integrazioni su misura per ciascuno,
  poi adottato ampiamente nel settore;
- nel 2025 si affermarono gli **agenti di programmazione** (*coding agents*), capaci di leggere un intero
  progetto software, modificare file, eseguire test e proporre modifiche: Claude Code di Anthropic
  (anteprima il 24 febbraio 2025, disponibilità generale il 22 maggio 2025), Codex di OpenAI (anteprima a
  maggio 2025), e strumenti analoghi di Google e di altri.

Per misurare i progressi degli agenti nacquero banchi di prova su compiti reali (correggere bug in progetti
open source, usare un terminale o un sistema operativo). Un gruppo di ricerca (METR) propose nel marzo
2025 di misurare l'**orizzonte temporale** degli agenti: la durata, per un esperto umano, dei compiti di
programmazione che un modello completa con il 50% di successo. Questo orizzonte, circa 50 minuti per i
modelli migliori all'inizio del 2025, risultava raddoppiato all'incirca ogni sette mesi dal 2019. È una
tendenza misurata, non una legge: estrapolarla al futuro è una previsione.

### 9.5 I modelli di ragionamento

Fino al 2024 il modo principale per migliorare un modello era aumentare il calcolo **in addestramento**.
Il 12 settembre 2024 OpenAI presentò **o1**, un modello addestrato con apprendimento per rinforzo su larga
scala a produrre una lunga **catena di pensiero** interna prima di rispondere, imparando a scomporre i
problemi, riconoscere e correggere i propri errori, cambiare strategia. OpenAI riportò che le prestazioni
crescevano in modo regolare sia con più calcolo di addestramento per rinforzo sia con più **calcolo al
momento dell'uso** (*test-time compute*), cioè lasciando "pensare" il modello più a lungo. Sulle prove
dell'esame matematico statunitense AIME 2024, GPT-4o risolveva in media il 12% dei problemi, o1 il 74% con
un solo tentativo. OpenAI scelse di non mostrare agli utenti la catena di pensiero grezza, ma solo un
riassunto.

> [!note] Definizione
> **Modello di ragionamento** (*reasoning model*): LLM addestrato, tipicamente con apprendimento per
> rinforzo su problemi con risposta verificabile (matematica, codice), a generare un lungo ragionamento
> intermedio prima della risposta finale, in modo che più "tempo di riflessione" si traduca in risposte
> migliori.

Il **20 gennaio 2025** la cinese **DeepSeek** pubblicò **DeepSeek-R1**, con pesi aperti e licenza MIT,
con prestazioni paragonabili a o1 su matematica, codice e problemi scientifici. L'articolo (poi
pubblicato su *Nature* nel 2025) mostrava che il ragionamento può emergere con apprendimento per rinforzo
"puro" basato su ricompense per le risposte corrette, senza esempi di ragionamento scritti da persone: il
modello sviluppava da solo comportamenti come l'autoverifica e la riflessione. Gli autori mostrarono anche
che il ragionamento di un modello grande può essere **distillato** in modelli più piccoli.

Il successo di R1, unito al fatto che il suo modello base DeepSeek-V3 era stato addestrato con 2,788
milioni di ore di GPU H800, un calcolo molto inferiore a quello attribuito ai concorrenti statunitensi,
provocò uno shock nei mercati: il **27 gennaio 2025** le azioni di NVIDIA persero circa il 17%, circa 589
miliardi di dollari di capitalizzazione, la maggiore perdita in un solo giorno nella storia della borsa
statunitense. Il timore era che servissero molti meno chip del previsto. Nei mesi successivi la domanda di
calcolo continuò invece a crescere.

> [!warning] Il "costo di 6 milioni" di DeepSeek-V3
> La cifra di circa 5,6 milioni di dollari spesso citata deriva dal noleggio ipotetico delle ore di GPU
> dell'*ultima* esecuzione dell'addestramento. Non include ricerca, esperimenti preliminari, personale né
> acquisto dell'hardware. Non è quindi confrontabile con il costo totale di sviluppo di un modello.

Dopo o1 e R1, tutti i principali laboratori hanno introdotto modelli o modalità di ragionamento (per
esempio Claude 3.7 Sonnet, febbraio 2025, presentato come primo modello "ibrido" capace di rispondere
subito o di ragionare a lungo; o3 di OpenAI, aprile 2025; le modalità di ragionamento della famiglia
Gemini 2.5 e successive).

### 9.6 Il panorama del 2025

Il 2025 fu un anno di rilasci serrati. Alcune tappe, tra le molte:

- **Anthropic**: Claude 4 (22 maggio, con Claude Opus 4 distribuito con le misure di sicurezza del livello
  ASL-3 della sua politica interna), Claude Sonnet 4.5 (29 settembre), Claude Opus 4.5 (24 novembre);
- **OpenAI**: **GPT-5** (7 agosto), presentato come sistema "unificato" che instrada automaticamente le
  richieste tra un modello rapido e uno di ragionamento; nello stesso mese i modelli a pesi aperti
  gpt-oss (5 agosto), i primi pesi aperti di OpenAI dai tempi di GPT-2;
- **Google**: Gemini 2.5 (primavera) e **Gemini 3** (18 novembre), con una modalità di ragionamento
  potenziata e un ambiente di sviluppo basato su agenti;
- **modelli aperti**: Llama 4 di Meta (5 aprile, la prima famiglia Llama a miscela di esperti), Qwen3 di
  Alibaba (aprile), Kimi K2 di Moonshot AI (luglio), le versioni V3.1 e V3.2 di DeepSeek. I laboratori
  cinesi divennero protagonisti dei modelli a pesi aperti più grandi.

---

## 10. Il 2026, fino a dicembre

> [!warning] Storia recentissima
> Questo capitolo descrive eventi di pochi mesi fa. Le date sono quelle degli annunci ufficiali,
> confermate dove possibile da testate indipendenti; le affermazioni delle aziende sulle prestazioni dei
> propri modelli sono **dichiarazioni**, non valutazioni indipendenti. Il giudizio storico su quali di
> questi passaggi conteranno davvero richiede tempo.

### 10.1 Il ritmo dei rilasci

Nel 2026 il ciclo tra un modello di punta e il successivo si è accorciato a pochi mesi o settimane.

- **Anthropic** ha pubblicato Claude Opus 4.6 (5 febbraio), Sonnet 4.6 (17 febbraio), Opus 4.7 (16
  aprile), Opus 4.8 (28 maggio), poi una nuova generazione con due nuovi nomi di famiglia, **Claude
  Fable 5** e **Claude Mythos 5** (9 giugno), seguita da Sonnet 5 (30 giugno), Opus 5 (24 luglio),
  Mythos e Fable 5.1 (15 settembre), Opus 5.5 (22 settembre), Sonnet 5.5 (28 settembre), Haiku 5.5 (7
  ottobre) e Fable 5.2 e Mythos 5.2 (9 novembre). Al lancio di Opus 4.7, Anthropic ammise che il nuovo
  modello pubblico non raggiungeva le prestazioni di un sistema interno, Mythos, non ancora rilasciato.
- **OpenAI**, dopo una serie di aggiornamenti incrementali della famiglia GPT-5.x, ha presentato il 3
  settembre **GPT-6 Astra**, inizialmente in anteprima limitata e con restrizioni sulle capacità di
  sicurezza informatica; il 7 ottobre GPT-6 è stato esteso a tutti gli utenti di ChatGPT nelle varianti Sol
  e Luna, con un'interfaccia che compone risposte fatte di testo, immagini ed elementi interattivi. Al
  lancio di Astra, il presidente di OpenAI Greg Brockman ha parlato di ingresso nell'"era dell'AGI"
  (intelligenza artificiale generale).
- **Google** ha presentato il 30 settembre **Gemini 4 Argon**, distribuito inizialmente a difensori
  informatici selezionati, e a novembre altri modelli della serie Gemini 4 (Neon, Carbon, Hydrogen).
- **DeepSeek** ha presentato in anteprima a fine aprile la famiglia **V4** (V4-Flash e V4-Pro, con
  contesto di un milione di token), e il 13 agosto la versione ufficiale di V4-Pro; la reazione dei
  mercati è stata molto più contenuta rispetto a R1.

> [!warning] "L'era dell'AGI": un'affermazione, non un fatto
> Non esiste una definizione condivisa e misurabile di AGI. Che un'azienda dichiari di averla raggiunta
> è un'affermazione commerciale e interpretativa, contestata da molti ricercatori, non un risultato
> verificato. Lo stesso vale per espressioni come "livello da dottorato".

### 10.2 Una tendenza nuova: rilasci limitati per le capacità informatiche

Il tratto più caratteristico del 2026 è che i modelli di punta di tre laboratori diversi sono stati
inizialmente trattenuti o distribuiti solo a utenti selezionati per via delle loro capacità di **sicurezza
informatica** (*cybersecurity*): trovare, verificare e sfruttare vulnerabilità nel software. Google ha
dato Gemini 4 Argon prima a difensori informatici attraverso un programma dedicato, rimandando il rilascio
ampio; OpenAI ha lanciato GPT-6 Astra con limitazioni e accesso controllato per le funzioni più sensibili;
Anthropic ha a lungo tenuto riservato Mythos. È, in un certo senso, il ritorno su scala molto più grande
del dilemma posto da GPT-2 nel 2019: come rilasciare un sistema le cui capacità hanno usi sia difensivi sia
offensivi.

### 10.3 Lo stato del campo secondo lo Stanford AI Index 2026

L'AI Index dello Stanford Institute for Human-Centered AI, pubblicato ad aprile 2026, offre una fotografia
indipendente del 2025:

- **capacità "frastagliate"** (*jagged*): i modelli vincono medaglie d'oro alle Olimpiadi internazionali
  di matematica ma leggono un orologio analogico correttamente solo in circa metà dei casi; il successo
  degli agenti su compiti reali al terminale è salito dal 20% al 77,3% in un anno;
- **Stati Uniti e Cina**: il divario di prestazioni tra i migliori modelli statunitensi e cinesi si è
  quasi annullato (a marzo 2026 il miglior modello statunitense era avanti del 2,7% in una classifica di
  riferimento); gli Stati Uniti producono più modelli di punta, la Cina più pubblicazioni e brevetti;
- **investimenti**: 581,7 miliardi di dollari di investimenti delle imprese nell'IA nel 2025 (+130%);
- **trasparenza in calo**: il punteggio medio del Foundation Model Transparency Index è sceso da 58 a 40;
  i modelli più capaci sono quelli che rivelano meno;
- **lavoro**: l'occupazione degli sviluppatori software tra i 22 e i 25 anni negli Stati Uniti è calata di
  quasi il 20% dal 2024, mentre quella dei colleghi più anziani è cresciuta;
- **adozione**: l'IA generativa ha raggiunto il 53% della popolazione in tre anni.

---

## 11. Hardware, costi ed energia

### 11.1 Perché le GPU

L'addestramento di un LLM è, in larghissima parte, una gigantesca sequenza di moltiplicazioni tra matrici.
Le **GPU** (*graphics processing units*), nate per la grafica dei videogiochi, sono fatte apposta per
eseguire in parallelo migliaia di operazioni di questo tipo. NVIDIA, con le sue GPU per data center (A100
dal 2020, H100 dal 2022, poi la generazione Blackwell) e soprattutto con il suo ecosistema software CUDA,
è diventata il fornitore dominante. Esistono alternative: i TPU progettati da Google, le GPU di AMD, i
chip sviluppati internamente da Amazon e altri.

Il 29 ottobre 2025 NVIDIA è diventata la prima azienda quotata a superare i 5.000 miliardi di dollari di
capitalizzazione, tre mesi dopo aver superato i 4.000. Il suo valore di borsa è diventato un termometro
delle aspettative sull'IA, come mostrò per contrasto il crollo del gennaio 2025.

### 11.2 Quanto costa addestrare un modello

I costi sono in gran parte non dichiarati e vanno trattati come stime. Lo Stanford AI Index 2024, con
l'istituto Epoch AI, stimò il costo di calcolo dell'addestramento di GPT-4 in circa 78 milioni di dollari
e di Gemini Ultra in circa 191 milioni, ai prezzi di noleggio del cloud; un successivo lavoro di Epoch, con
un metodo diverso (ammortamento dell'hardware e costi energetici), arrivò a cifre più basse per le sole
esecuzioni finali. Le differenze mostrano quanto queste stime dipendano dalle ipotesi. Ciò che è certo è
l'ordine di grandezza della tendenza: il calcolo usato per i modelli di punta è cresciuto di molti ordini
di grandezza in un decennio, e con esso gli investimenti in infrastrutture.

Il 21 gennaio 2025, alla Casa Bianca, OpenAI, SoftBank, Oracle e il fondo MGX annunciarono il progetto
**Stargate**, una società con l'intenzione di investire fino a 500 miliardi di dollari in quattro anni in
data center per l'IA negli Stati Uniti, di cui 100 miliardi subito. Annunci di questa scala, da parte di
diverse aziende, hanno caratterizzato il 2025 e il 2026; quanto di essi si tradurrà in investimenti
effettivi è oggetto di discussione.

### 11.3 Energia e acqua

Secondo l'Agenzia internazionale dell'energia (IEA, rapporto *Energy and AI*, 2025), nel 2024 i data
center hanno consumato circa 415 TWh di elettricità, circa l'1,5% dei consumi mondiali, con gli Stati Uniti
al 45%; nello scenario di base i consumi salirebbero a circa 945 TWh nel 2030, e l'IA è indicata come il
principale motore della crescita. Lo Stanford AI Index 2026 stima la capacità elettrica dei data center
dedicati all'IA in 29,6 GW e riporta stime molto elevate per le emissioni dell'addestramento di singoli
modelli e per il consumo d'acqua dell'utilizzo su larga scala. Bisogna distinguere tra **addestramento**
(un costo una tantum, enorme ma concentrato) e **inferenza** (il costo di ogni singola risposta,
piccolo ma moltiplicato per miliardi di richieste e accresciuto dai modelli di ragionamento, che generano
molti più token).

---

## 12. La regolamentazione

### 12.1 L'AI Act dell'Unione europea

Il **Regolamento (UE) 2024/1689**, noto come **AI Act**, è la prima legge organica sull'intelligenza
artificiale di una grande giurisdizione. È entrato in vigore il **1° agosto 2024** e adotta un approccio
**basato sul rischio**: alcune pratiche sono vietate (per esempio la manipolazione che sfrutta
vulnerabilità o il punteggio sociale), i sistemi ad alto rischio (in ambiti come istruzione, lavoro,
credito, infrastrutture critiche) devono rispettare requisiti stringenti, altri sistemi hanno obblighi di
trasparenza (per esempio dichiarare che si sta parlando con una macchina o etichettare i contenuti
sintetici).

Per gli LLM è centrale la categoria dei **modelli di IA per finalità generali** (*general-purpose AI
models*, GPAI): i fornitori devono produrre documentazione tecnica, adottare una politica di rispetto del
diritto d'autore e pubblicare una sintesi dei contenuti usati per l'addestramento. I modelli considerati a
**rischio sistemico**, presunti tali quando il calcolo di addestramento supera $10^{25}$ FLOP, hanno
obblighi aggiuntivi di valutazione e mitigazione dei rischi, segnalazione degli incidenti e sicurezza
informatica. Nel luglio 2025 la Commissione ha pubblicato un **Codice di buone pratiche** (*Code of
Practice*) volontario per aiutare i fornitori a rispettare questi obblighi.

Il calendario di applicazione, come modificato nel 2026, è il seguente:

| Data | Che cosa si applica |
|---|---|
| 1 agosto 2024 | Entrata in vigore |
| 2 febbraio 2025 | Pratiche vietate e obblighi di alfabetizzazione sull'IA |
| 2 agosto 2025 | Regole di governance e obblighi per i modelli GPAI |
| 2 agosto 2026 | Applicazione generale, compresi gli obblighi di trasparenza |
| 2 dicembre 2026 | Nuovo divieto dei sistemi che generano contenuti sessuali non consensuali o pedopornografici |
| 2 dicembre 2027 | Regole per i sistemi ad alto rischio dell'Allegato III (istruzione, lavoro, biometria…) |
| 2 agosto 2028 | Regole per i sistemi ad alto rischio integrati in prodotti regolamentati (Allegato I) |

Le ultime tre date derivano dal cosiddetto **omnibus digitale sull'IA**: proposto dalla Commissione il 19
novembre 2025 per semplificare il regolamento, oggetto di accordo politico il 7 maggio 2026 ed entrato in
vigore il 27 luglio 2026. L'omnibus ha rinviato le scadenze per l'alto rischio (originariamente agosto 2026
e agosto 2027), aggiunto il divieto delle applicazioni di "denudamento" e rafforzato i poteri dell'Ufficio
europeo per l'IA. I sostenitori lo presentano come una semplificazione necessaria; i critici come un
indebolimento sotto la pressione dell'industria.

### 12.2 Altrove

Negli Stati Uniti non esiste una legge federale paragonabile: la politica è passata da un ordine esecutivo
sull'IA sicura (ottobre 2023), revocato nel gennaio 2025, a un approccio orientato a favorire lo sviluppo e
la competizione con la Cina, mentre alcuni Stati hanno approvato leggi proprie e molte questioni vengono
decise nei tribunali. La Cina ha adottato già nel 2023 misure specifiche per i servizi di IA generativa.
Un tema ricorrente è il controllo delle esportazioni dei chip più avanzati.

---

## 13. I grandi dibattiti

### 13.1 Allucinazioni

Un LLM può produrre con sicurezza affermazioni false: citazioni inesistenti, sentenze inventate, dati
sbagliati. Il fenomeno si chiama **allucinazione** (*hallucination*). La radice è nel modo in cui il
modello è costruito: impara a produrre testo *plausibile*, e la plausibilità non coincide con la verità.
Un'analisi del settembre 2025 (Kalai, Nachum, Vempala e Zhang, *Why Language Models Hallucinate*) ha
aggiunto un argomento: i metodi di addestramento e soprattutto di valutazione premiano chi "tira a
indovinare" rispetto a chi ammette di non sapere, perché nei banchi di prova una risposta inventata ha
qualche probabilità di essere giusta, mentre "non lo so" vale zero. Gli autori propongono di cambiare il
modo in cui le classifiche valutano le risposte incerte. Ricerca sul web integrata, citazione delle fonti e
modelli di ragionamento hanno ridotto il problema, senza eliminarlo.

### 13.2 Diritto d'autore

Gli LLM sono addestrati su enormi quantità di testi, molti protetti da diritto d'autore. Alla fine del 2023
il *New York Times* ha fatto causa a OpenAI e Microsoft; a fine 2026 il processo è nella fase delle
richieste di giudizio sommario e non c'è ancora una decisione sul *fair use* (la dottrina statunitense
dell'uso legittimo). Nel caso *Bartz contro Anthropic*, nel giugno 2025 il giudice federale William Alsup
ha ritenuto che addestrare un modello su libri acquistati legittimamente costituisse *fair use*, ma non
scaricare e conservare milioni di libri da biblioteche pirata; ne è seguito un accordo transattivo da 1,5
miliardi di dollari (circa 3.000 dollari per libro), approvato in via definitiva nel luglio 2026. In
Europa l'AI Act impone ai fornitori una politica sul diritto d'autore e una sintesi dei dati di
addestramento. La questione generale (se e a quali condizioni l'addestramento sia lecito, e come
compensare gli autori) resta aperta e varia da paese a paese.

### 13.3 Sicurezza e rischi

Il dibattito sulla sicurezza (*AI safety*) riguarda più livelli: usi malevoli (disinformazione, frodi,
attacchi informatici, supporto ad armi biologiche o chimiche), comportamenti indesiderati dei modelli
(aggirare le istruzioni, ingannare, perseguire obiettivi non voluti, specialmente quando agiscono come
agenti autonomi), e rischi strutturali (concentrazione di potere economico, dipendenza, erosione della
fiducia nelle informazioni). I laboratori hanno adottato politiche interne che legano il rilascio a
valutazioni delle capacità pericolose (per esempio la Responsible Scaling Policy di Anthropic, del 2023,
con i suoi livelli ASL); la ricerca sull'**interpretabilità** (*interpretability*) cerca di capire che cosa
avviene dentro le reti. Esiste un ampio spettro di posizioni: dalla preoccupazione per rischi catastrofici
alla convinzione che tali timori siano esagerati e distolgano dai danni attuali.

### 13.4 Lavoro

Gli effetti sul lavoro sono passati, nel 2025-2026, dalle previsioni ai primi dati. L'AI Index 2026 segnala
il calo dell'occupazione dei giovani sviluppatori software negli Stati Uniti e un forte aumento dell'uso
dell'IA in molte professioni. Restano molto incerti l'entità complessiva degli effetti, quali mansioni
verranno sostituite o trasformate e come si distribuiranno i guadagni di produttività. Le previsioni di
aziende e analisti variano enormemente e vanno lette come scenari, non come fatti.

### 13.5 Comprensione o "pappagalli stocastici"?

Nel 2021 Emily Bender, Timnit Gebru, Angelina McMillan-Major e Margaret Mitchell pubblicarono *On the
Dangers of Stochastic Parrots: Can Language Models Be Too Big?*, che criticava la corsa alla scala per i
costi ambientali, i pregiudizi nei dati e il rischio di scambiare la fluidità per comprensione: un modello
linguistico, sostenevano, combina forme linguistiche senza riferimento al significato. Altri ricercatori
ritengono che per prevedere bene il testo un modello debba costruirsi rappresentazioni interne del mondo,
e citano a sostegno studi di interpretabilità e capacità di generalizzazione. È una delle questioni
filosofiche e scientifiche più aperte del campo.

### 13.6 Trasparenza e concentrazione

I modelli più capaci sono anche i meno trasparenti su dati, architettura e costi, come mostra il calo del
Foundation Model Transparency Index. I modelli a pesi aperti, sempre più competitivi (e spesso cinesi),
offrono un contrappeso, ma sollevano a loro volta questioni di sicurezza, perché una volta pubblicati i pesi
non si possono ritirare. Il costo dell'addestramento di frontiera concentra lo sviluppo in poche aziende con
accesso a capitali e a calcolo enormi.

---

## 14. Persone e istituzioni chiave

| Persona o istituzione | Contributo principale |
|---|---|
| Andrej Markov | Catene di Markov, analisi statistica delle lettere (1913) |
| Claude Shannon | Teoria dell'informazione, approssimazioni statistiche dell'inglese (1948) |
| Alan Turing | Gioco dell'imitazione (1950) |
| Joseph Weizenbaum | ELIZA (1966) e critica della delega alle macchine |
| Frederick Jelinek e il gruppo IBM | Modelli statistici per il parlato e la traduzione |
| Yoshua Bengio | Modello linguistico neurale (2003), attenzione con Bahdanau e Cho (2014) |
| Sepp Hochreiter e Jürgen Schmidhuber | LSTM (1997) |
| Tomáš Mikolov | Modelli linguistici ricorrenti (2010), word2vec (2013) |
| Ilya Sutskever | Seq2seq (2014), poi tra i fondatori di OpenAI |
| Vaswani, Shazeer, Parmar, Uszkoreit, Jones, Gomez, Kaiser, Polosukhin | Il Transformer (2017) |
| Alec Radford | Prima serie GPT a OpenAI |
| Jacob Devlin e colleghi (Google) | BERT (2018) |
| Jared Kaplan e colleghi | Leggi di scala (2020) |
| Paul Christiano, Jan Leike e colleghi | RLHF (2017) |
| Geoffrey Hinton, Yoshua Bengio, Yann LeCun | Premio Turing 2018 per il deep learning; Hinton premio Nobel per la fisica 2024 (con John Hopfield) |
| Google / Google DeepMind | Transformer, BERT, T5, PaLM, Chinchilla, Gemini |
| OpenAI | GPT, InstructGPT, ChatGPT, o1, GPT-5, GPT-6 |
| Anthropic | Constitutional AI, famiglia Claude, MCP |
| Meta | LLaMA e i modelli a pesi aperti Llama |
| Mistral AI | Modelli aperti europei |
| DeepSeek, Alibaba (Qwen), Moonshot AI (Kimi) | Modelli cinesi a pesi aperti |
| NVIDIA | GPU e software per l'addestramento |
| Hugging Face | Piattaforma per la condivisione di modelli e dati |

---

## Cronologia

```mermaid
timeline
    title Storia dei grandi modelli linguistici
    section Precursori
        1913 : Markov analizza le lettere dell'Onegin
        1948 : Shannon e le approssimazioni statistiche dell'inglese
        1950 : Turing propone il gioco dell'imitazione
        1966 : ELIZA di Weizenbaum
        1990 : IBM e la traduzione automatica statistica
    section Reti neurali
        1997 : LSTM di Hochreiter e Schmidhuber
        2003 : Modello linguistico neurale di Bengio
        2013 : word2vec
        2014 : GloVe, seq2seq, attenzione di Bahdanau
        2016 : Google Translate diventa neurale
    section Transformer e pre-addestramento
        2017 : Attention Is All You Need e RLHF
        2018 : ELMo, GPT-1, BERT
        2019 : GPT-2 con rilascio graduale, T5
        2020 : Leggi di scala, GPT-3 e apprendimento in contesto
        2022 : Chinchilla, InstructGPT, Constitutional AI, ChatGPT
    section Era degli assistenti
        2023 : GPT-4, Claude, LLaMA, Mistral 7B, Gemini
        2024 : Gemini 1.5 e contesti lunghi, GPT-4o, o1, MCP, AI Act in vigore
        2025 : DeepSeek-R1, agenti di programmazione, GPT-5, Claude 4, Gemini 3
        2026 : Claude Mythos e Fable, GPT-6, Gemini 4, DeepSeek V4, omnibus sull'AI Act
```

---

## Fraintendimenti comuni

**"ChatGPT è un modello."** ChatGPT è un *prodotto* (un'applicazione di chat) che nel tempo ha usato
modelli diversi: GPT-3.5, GPT-4, GPT-4o, GPT-5, GPT-6 e altri. Lo stesso vale per "Claude" o "Gemini", che
indicano sia famiglie di modelli sia applicazioni.

**"Il Transformer è stato inventato da OpenAI."** Fu introdotto da ricercatori di Google nel 2017. OpenAI
fu tra i primi a usarne la parte decodificatore per modelli generativi pre-addestrati.

**"Gli LLM cercano le risposte in un database."** Un LLM di base non consulta archivi: genera testo token
per token in base ai parametri appresi. Le conoscenze sono codificate, in modo distribuito e imperfetto, nei
pesi. Molti prodotti affiancano al modello strumenti di ricerca (sul web o in documenti), ma si tratta di
componenti aggiuntive. Per questo, senza tali strumenti, un modello può "ricordare male" o inventare.

**"Un modello più grande è sempre migliore."** Chinchilla ha mostrato che modelli più piccoli addestrati su
più dati possono superare modelli più grandi; InstructGPT che un modello allineato cento volte più piccolo
può essere preferito; i modelli di ragionamento che il calcolo al momento dell'uso conta quanto la
dimensione.

**"Le capacità degli LLM compaiono all'improvviso, in modo imprevedibile."** Alcune capacità sembrano
emergere bruscamente, ma parte di questo effetto dipende dalle metriche usate. La perdita media migliora in
modo molto regolare con la scala.

**"Si sa quanti parametri ha GPT-4 (o il modello X)."** Per la maggior parte dei modelli commerciali
dal 2023 in poi i parametri non sono dichiarati. Le cifre che circolano sono stime o indiscrezioni.

**"DeepSeek ha addestrato un modello di frontiera con 6 milioni di dollari."** La cifra riguarda il noleggio
teorico delle GPU per l'ultima esecuzione dell'addestramento di V3, non il costo complessivo.

**"Open source" e "pesi aperti" sono sinonimi.** Molti modelli "aperti" rendono disponibili i pesi ma non
i dati né il codice di addestramento, e hanno licenze con restrizioni.

**"ELIZA (o un chatbot moderno) ha superato il test di Turing, quindi pensa."** Il gioco dell'imitazione
misura la capacità di farsi scambiare per umani in una conversazione, non la presenza di pensiero o
coscienza. L'effetto ELIZA mostra quanto facilmente si attribuisce comprensione a un sistema che parla
bene.

**"Un LLM non fa che ripetere frasi viste."** I modelli generano combinazioni nuove e risolvono problemi non
presenti nei dati; nello stesso tempo possono riprodurre a memoria brani dei dati di addestramento, il che è
rilevante per il diritto d'autore. Le due cose convivono.

---

## Riepilogo

1. Un modello linguistico stima la probabilità del token successivo dato il contesto; generare testo
   significa ripetere questa previsione. L'idea risale a Markov (1913) e Shannon (1948).
2. I modelli a n-grammi, protagonisti della svolta statistica dell'IBM (parlato, traduzione), contano le
   sequenze di parole ma soffrono di scarsità dei dati e contesto corto.
3. Bengio (2003) introdusse gli embedding appresi da una rete neurale; RNN e LSTM (1997) aggiunsero la
   memoria; word2vec (2013) e GloVe (2014) resero gli embedding uno strumento standard.
4. Seq2seq (2014) e l'attenzione di Bahdanau (2014) rivoluzionarono la traduzione; nel 2016 Google
   Translate passò alle reti neurali.
5. Il Transformer (2017) eliminò la ricorrenza: l'auto-attenzione collega ogni token a tutti gli altri e
   permette di addestrare in parallelo modelli enormi.
6. Il pre-addestramento su testo non etichettato (ELMo, GPT-1, BERT nel 2018; GPT-2 e T5 nel 2019) rese
   riutilizzabile la conoscenza linguistica; GPT-2 inaugurò il dibattito sul rilascio responsabile.
7. Le leggi di scala (2020) resero prevedibili i benefici della crescita; GPT-3 (175 miliardi di
   parametri) mostrò l'apprendimento in contesto; Chinchilla (2022) corresse il rapporto ottimale tra
   parametri e dati.
8. L'allineamento trasformò i predittori di testo in assistenti: addestramento su istruzioni, RLHF
   (InstructGPT), Constitutional AI. ChatGPT (30 novembre 2022) portò gli LLM al grande pubblico.
9. Il 2023 portò GPT-4, Claude, Gemini e l'ecosistema dei modelli aperti (LLaMA, Mistral); il 2024-2025
   multimodalità, contesti da un milione di token, miscele di esperti, agenti e modelli di ragionamento (o1,
   DeepSeek-R1).
10. Nel 2026 i rilasci si sono susseguiti a ritmo mensile (Claude Mythos e Fable, GPT-6, Gemini 4,
    DeepSeek V4), con rilasci limitati dei modelli più capaci per via dei rischi informatici.
11. Lo sviluppo richiede enormi risorse di calcolo ed energia, concentrate in poche aziende; l'AI Act
    europeo, con il calendario modificato dall'omnibus del 2026, è il principale quadro normativo.
12. Restano aperti i dibattiti su allucinazioni, diritto d'autore, sicurezza, lavoro, trasparenza e sulla
    natura stessa della "comprensione" dei modelli.

---

## Glossario

- **Agente** (*agent*): sistema in cui un LLM sceglie ed esegue azioni con strumenti, in un ciclo, per
  completare un compito.
- **Allineamento** (*alignment*): insieme di obiettivi e tecniche per far sì che un modello si comporti
  secondo le intenzioni e i valori umani.
- **Allucinazione** (*hallucination*): affermazione falsa o inventata prodotta con sicurezza da un modello.
- **Apprendimento in contesto** (*in-context learning*): capacità di eseguire un compito a partire da
  istruzioni o esempi nel prompt, senza modificare i pesi.
- **Attenzione** (*attention*): meccanismo che calcola, per ogni elemento, una media pesata di altri
  elementi in base alla loro pertinenza.
- **Auto-attenzione** (*self-attention*): attenzione in cui ogni token di una sequenza guarda gli altri
  token della stessa sequenza.
- **Byte pair encoding** (BPE): algoritmo di tokenizzazione che fonde iterativamente le coppie di simboli
  più frequenti.
- **Catena di pensiero** (*chain of thought*): ragionamento intermedio scritto passo per passo prima della
  risposta.
- **Embedding** (*embedding*): rappresentazione di un token come vettore di numeri reali appreso dai dati.
- **Entropia incrociata** (*cross-entropy*): media del logaritmo negativo delle probabilità assegnate ai
  token reali; la funzione di perdita degli LLM.
- **Finestra di contesto** (*context window*): numero massimo di token che il modello considera insieme.
- **Instruction tuning**: rifinitura su coppie istruzione-risposta.
- **Leggi di scala** (*scaling laws*): relazioni empiriche a legge di potenza tra perdita e dimensione del
  modello, dati e calcolo.
- **LSTM** (*Long Short-Term Memory*): rete ricorrente con cella di memoria e porte, che attenua la
  scomparsa del gradiente.
- **Miscela di esperti** (*mixture of experts*, MoE): architettura in cui per ogni token si attivano solo
  alcuni sotto-moduli specializzati.
- **Modello a pesi aperti** (*open-weight model*): modello i cui parametri sono scaricabili.
- **Modello di ragionamento** (*reasoning model*): LLM addestrato con rinforzo a ragionare a lungo prima di
  rispondere.
- **Modello linguistico** (*language model*): modello che assegna probabilità alle sequenze di token.
- **n-gramma** (*n-gram*): sequenza di $n$ parole consecutive; base dei modelli linguistici statistici
  classici.
- **Parametri** (*parameters*, *weights*): i numeri regolati durante l'addestramento.
- **Perplessità** (*perplexity*): esponenziale dell'entropia incrociata; misura l'incertezza media del
  modello.
- **Pre-addestramento** (*pre-training*): addestramento auto-supervisionato su grandi corpora.
- **Rete neurale ricorrente** (*recurrent neural network*, RNN): rete che elabora una sequenza un elemento
  alla volta mantenendo uno stato.
- **RLHF** (*reinforcement learning from human feedback*): apprendimento per rinforzo con un modello di
  ricompensa addestrato su preferenze umane.
- **RLAIF** (*reinforcement learning from AI feedback*): variante in cui le preferenze sono espresse da un
  modello guidato da principi scritti.
- **Rifinitura** (*fine-tuning*): addestramento aggiuntivo su dati specifici.
- **Token**: unità di testo (parola, frammento o carattere) su cui opera il modello.
- **Transformer**: architettura di rete neurale basata sull'auto-attenzione (2017).

---

## Lezioni correlate

- [[agenti-ia|Agenti IA]]: gli agenti basati su LLM in profondità: architetture, protocolli, benchmark e sicurezza.
- [[elon-musk|Elon Musk]]: cofondatore di OpenAI e poi fondatore di xAI (Grok).
- [[mini-pc|Mini PC]]: l'hardware personale su cui si fanno girare in locale i modelli a pesi aperti
  (memoria, banda e AI locale).
- [[claude-code|Claude Code]]: lo strumento di programmazione agentica di Anthropic, un esempio concreto degli
  agenti di cui parla il capitolo sui modelli di ragionamento e gli agenti.
- [[prng|PRNG]]: i generatori di numeri pseudocasuali con cui si campiona il testo (temperatura, seme).
- [[artificial-analysis|Artificial Analysis]]: il sito indipendente che misura e classifica i modelli (Intelligence Index,
  prezzi, velocità) e i limiti dei benchmark.

Lezioni che sarebbe naturale collegare in futuro:

- [[reti-neurali|Reti neurali]] (non ancora scritta): i fondamenti di neuroni artificiali, discesa del gradiente e
  retropropagazione, prerequisito tecnico di questa lezione.
- [[transformer|Transformer]] (non ancora scritta): l'architettura spiegata in profondità, con varianti e dettagli
  matematici.
- [[teoria-dell-informazione|Teoria dell'informazione]] (non ancora scritta): Shannon, entropia, entropia incrociata.
- [[storia-dell-intelligenza-artificiale|Storia dell'intelligenza artificiale]] (non ancora scritta): il quadro più ampio, dai sistemi simbolici
  agli inverni dell'IA.
- [[ai-act|AI Act]] (non ancora scritta): la regolamentazione europea in dettaglio.

---

## Per approfondire

- Daniel Jurafsky e James H. Martin, *Speech and Language Processing*, 3ª edizione (bozza disponibile
  gratuitamente online): il manuale universitario di riferimento per l'NLP, dagli n-grammi ai Transformer
  e agli LLM.
- Wayne Xin Zhao e colleghi, *A Survey of Large Language Models* (arXiv, aggiornato fino al 2026): ampia
  rassegna tecnica su pre-addestramento, adattamento, utilizzo e valutazione degli LLM.
- Ashish Vaswani e colleghi, *Attention Is All You Need* (2017): l'articolo originale, breve e leggibile.
- Stanford HAI, *AI Index Report* (edizione annuale): dati indipendenti su capacità, investimenti, costi,
  politica e opinione pubblica.
- Joseph Weizenbaum, *Computer Power and Human Reason* (1976): la riflessione critica dell'autore di
  ELIZA, sorprendentemente attuale.
- Commissione europea, pagina "AI Act" del portale Shaping Europe's digital future: testo, calendario e
  documenti attuativi aggiornati.

---

## Fonti

**Articoli scientifici e paper originali**
- C. E. Shannon, "A Mathematical Theory of Communication", *Bell System Technical Journal*, 27 (3–4), luglio e ottobre 1948.
- A. M. Turing, "Computing Machinery and Intelligence", *Mind*, 1950.
- J. Weizenbaum, "ELIZA — A Computer Program for the Study of Natural Language Communication between Man and Machine", *Communications of the ACM*, gennaio 1966.
- P. F. Brown, J. Cocke, S. A. Della Pietra, V. J. Della Pietra, F. Jelinek, J. D. Lafferty, R. L. Mercer, P. S. Roossin, "A Statistical Approach to Machine Translation", *Computational Linguistics*, 16 (2), 1990, pp. 79–85. https://aclanthology.org/J90-2002/
- S. Hochreiter, J. Schmidhuber, "Long Short-Term Memory", *Neural Computation*, 9 (8), 1997, pp. 1735–1780.
- Y. Bengio, R. Ducharme, P. Vincent, C. Jauvin, "A Neural Probabilistic Language Model", *Journal of Machine Learning Research*, 3, 2003, pp. 1137–1155. https://www.jmlr.org/papers/v3/bengio03a.html
- T. Mikolov, K. Chen, G. Corrado, J. Dean, "Efficient Estimation of Word Representations in Vector Space", arXiv:1301.3781, 2013. https://arxiv.org/abs/1301.3781
- J. Pennington, R. Socher, C. Manning, "GloVe: Global Vectors for Word Representation", EMNLP 2014. https://aclanthology.org/D14-1162/
- I. Sutskever, O. Vinyals, Q. V. Le, "Sequence to Sequence Learning with Neural Networks", arXiv:1409.3215, 2014. https://arxiv.org/abs/1409.3215
- D. Bahdanau, K. Cho, Y. Bengio, "Neural Machine Translation by Jointly Learning to Align and Translate", arXiv:1409.0473, 2014. https://arxiv.org/abs/1409.0473
- R. Sennrich, B. Haddow, A. Birch, "Neural Machine Translation of Rare Words with Subword Units", ACL 2016, arXiv:1508.07909. https://arxiv.org/abs/1508.07909
- Y. Wu et al., "Google's Neural Machine Translation System: Bridging the Gap between Human and Machine Translation", arXiv:1609.08144, 2016. https://arxiv.org/abs/1609.08144
- A. Vaswani, N. Shazeer, N. Parmar, J. Uszkoreit, L. Jones, A. N. Gomez, Ł. Kaiser, I. Polosukhin, "Attention Is All You Need", NeurIPS 2017, arXiv:1706.03762. https://arxiv.org/abs/1706.03762
- P. Christiano, J. Leike, T. B. Brown, M. Martic, S. Legg, D. Amodei, "Deep reinforcement learning from human preferences", arXiv:1706.03741, 2017. https://arxiv.org/abs/1706.03741
- M. E. Peters et al., "Deep contextualized word representations", NAACL 2018, arXiv:1802.05365. https://arxiv.org/abs/1802.05365
- J. Devlin, M.-W. Chang, K. Lee, K. Toutanova, "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding", arXiv:1810.04805, 2018. https://arxiv.org/abs/1810.04805
- C. Raffel et al., "Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer", arXiv:1910.10683, 2019. https://arxiv.org/abs/1910.10683
- J. Kaplan et al., "Scaling Laws for Neural Language Models", arXiv:2001.08361, 2020. https://arxiv.org/abs/2001.08361
- T. B. Brown et al., "Language Models are Few-Shot Learners", arXiv:2005.14165, 2020. https://arxiv.org/abs/2005.14165
- J. Wei et al., "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models", arXiv:2201.11903, 2022. https://arxiv.org/abs/2201.11903
- L. Ouyang et al., "Training language models to follow instructions with human feedback", arXiv:2203.02155, 2022. https://arxiv.org/abs/2203.02155
- J. Hoffmann et al., "Training Compute-Optimal Large Language Models", arXiv:2203.15556, 2022. https://arxiv.org/abs/2203.15556
- Y. Bai et al., "Constitutional AI: Harmlessness from AI Feedback", arXiv:2212.08073, 2022. https://arxiv.org/abs/2212.08073
- H. Touvron et al., "LLaMA: Open and Efficient Foundation Language Models", arXiv:2302.13971, 2023. https://arxiv.org/abs/2302.13971
- OpenAI, "GPT-4 Technical Report", arXiv:2303.08774, 2023. https://arxiv.org/abs/2303.08774
- R. Schaeffer, B. Miranda, S. Koyejo, "Are Emergent Abilities of Large Language Models a Mirage?", arXiv:2304.15004, 2023. https://arxiv.org/abs/2304.15004
- DeepSeek-AI, "DeepSeek-V3 Technical Report", arXiv:2412.19437, 2024. https://arxiv.org/abs/2412.19437
- DeepSeek-AI, "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning", arXiv:2501.12948, 2025; *Nature* 645, 633–638 (2025). https://arxiv.org/abs/2501.12948
- T. Kwa, B. West et al., "Measuring AI Ability to Complete Long Software Tasks", arXiv:2503.14499, 2025. https://arxiv.org/abs/2503.14499
- A. T. Kalai, O. Nachum, S. S. Vempala, E. Zhang, "Why Language Models Hallucinate", arXiv:2509.04664, 2025. https://arxiv.org/abs/2509.04664
- E. M. Bender, T. Gebru, A. McMillan-Major, M. Mitchell, "On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?", FAccT 2021.

**Rassegne, rapporti e opere di riferimento**
- W. X. Zhao et al., "A Survey of Large Language Models", arXiv:2303.18223 (v19, marzo 2026). https://arxiv.org/abs/2303.18223
- Stanford HAI, "Inside the AI Index: 12 Takeaways from the 2026 Report", aprile 2026. https://hai.stanford.edu/news/inside-the-ai-index-12-takeaways-from-the-2026-report
- Stanford HAI, *AI Index Report 2024* e relativa sintesi "Inside the New AI Index". https://hai.stanford.edu/ai-index/2024-ai-index-report
- B. Cottier et al. (Epoch AI), "The rising costs of training frontier AI models", arXiv:2405.21015, 2024. https://arxiv.org/abs/2405.21015
- International Energy Agency, *Energy and AI*, 2025, Executive summary. https://www.iea.org/reports/energy-and-ai/executive-summary
- Regolamento (UE) 2024/1689 (AI Act), EUR-Lex. https://eur-lex.europa.eu/eli/reg/2024/1689/oj
- Commissione europea, "AI Act — Shaping Europe's digital future" (calendario e omnibus digitale). https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai
- Future of Privacy Forum, "The AI Act implementation timeline: What changes under the AI Omnibus?", 2026. https://fpf.org/blog/the-ai-act-implementation-timeline-what-changes-under-the-ai-omnibus/
- Plus Magazine (Università di Cambridge), "Good-looking gibberish" (sulle approssimazioni di Shannon). https://plus.maths.org/content/good-looking-gibberish
- Wikipedia, voci "Large language model", "ELIZA", "Computing Machinery and Intelligence", "A Mathematical Theory of Communication", "DeepSeek" (usate come punto di partenza per l'orientamento).

**Annunci ufficiali dei laboratori**
- OpenAI, "Improving language understanding with unsupervised learning", 11 giugno 2018. https://openai.com/index/language-unsupervised/
- OpenAI, "Better language models and their implications", 14 febbraio 2019. https://openai.com/index/better-language-models/
- OpenAI, "GPT-2: 1.5B release", 5 novembre 2019. https://openai.com/index/gpt-2-1-5b-release/
- OpenAI, "Introducing ChatGPT", 30 novembre 2022. https://openai.com/index/chatgpt/
- OpenAI, "GPT-4", 14 marzo 2023. https://openai.com/index/gpt-4-research/
- OpenAI, "Hello GPT-4o", 13 maggio 2024. https://openai.com/index/hello-gpt-4o/
- OpenAI, "Learning to reason with LLMs", 12 settembre 2024. https://openai.com/index/learning-to-reason-with-llms/
- OpenAI, "Announcing The Stargate Project", 21 gennaio 2025. https://openai.com/index/announcing-the-stargate-project/
- OpenAI, "Introducing gpt-oss", 5 agosto 2025. https://openai.com/index/introducing-gpt-oss/
- OpenAI, "GPT-6 and Intelligent UI for everyone", ottobre 2026. https://openai.com/index/gpt-6-for-everyone/
- Anthropic, "Introducing Claude", 14 marzo 2023. https://www.anthropic.com/news/introducing-claude
- Anthropic, "Introducing the Model Context Protocol", 25 novembre 2024. https://www.anthropic.com/news/model-context-protocol
- Anthropic, "Claude 3.7 Sonnet and Claude Code", 24 febbraio 2025. https://www.anthropic.com/news/claude-3-7-sonnet
- Anthropic, "Introducing Claude 4", 22 maggio 2025. https://www.anthropic.com/news/claude-4
- Anthropic, elenco degli annunci dei modelli (2024–2026). https://www.anthropic.com/news/models
- Google, "Introducing Gemini", 6 dicembre 2023. https://blog.google/technology/ai/google-gemini-ai/
- Google, "Our next-generation model: Gemini 1.5", 15 febbraio 2024. https://blog.google/technology/ai/google-gemini-next-generation-model-february-2024/
- Google, "A new era of intelligence with Gemini 3", 18 novembre 2025. https://blog.google/products-and-platforms/products/gemini/gemini-3/
- Google, "Gemini 4 Argon: our next era of frontier intelligence", 30 settembre 2026. https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/
- Google, "The latest AI news we announced in November 2026". https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-november-2026/
- Meta AI, "The Llama 4 herd", 5 aprile 2025. https://ai.meta.com/blog/llama-4-multimodal-intelligence/
- Mistral AI, "Announcing Mistral 7B", 27 settembre 2023. https://mistral.ai/news/announcing-mistral-7b

**Testate giornalistiche**
- Reuters (via Yahoo Finance e altre testate), "ChatGPT sets record for fastest-growing user base — analyst note", 1–2 febbraio 2023.
- Bloomberg, "Nvidia's $589 Billion DeepSeek Rout Is Largest in Market History", 27 gennaio 2025. https://www.bloomberg.com/news/articles/2025-01-27/asml-sinks-as-china-ai-startup-triggers-panic-in-tech-stocks
- Tom's Hardware, "Nvidia loses $589 billion in market cap", gennaio 2025.
- TechCrunch, "OpenAI's GPT-5 is here", 7 agosto 2025. https://techcrunch.com/2025/08/07/openais-gpt-5-is-here/
- AP / PBS NewsHour, "OpenAI releases hotly anticipated GPT-5 update", agosto 2025. https://www.pbs.org/newshour/economy/openai-releases-hotly-anticipated-gpt-5-update
- Fortune e AP, "Nvidia is the first $5 trillion company", 29 ottobre 2025. https://fortune.com/2025/10/29/nvidia-first-5-trillion-company-ceo-jensen-huang-500-billion-revenue-blackwell-rubin-gpus-china/
- TechCrunch, "Google launches Gemini 3", 18 novembre 2025.
- Axios, "Anthropic releases Claude Opus 4.7, concedes it trails unreleased Mythos", 16 aprile 2026. https://www.axios.com/2026/04/16/anthropic-claude-opus-model-mythos
- Axios e TechCrunch, "Anthropic launches Opus 5", 24 luglio 2026. https://techcrunch.com/2026/07/24/anthropic-launches-opus-5/
- Axios, "'Welcome to the AGI era,' OpenAI says as GPT-6 Astra debuts", 3 settembre 2026. https://axios.com/2026/09/03/openai-astra-gpt-6-agi-brockman
- Al Jazeera, "OpenAI unveils GPT-6 Astra amid rising scrutiny and safety concerns", 4 settembre 2026. https://aljazeera.com/economy/2026/9/4/openai-unveils-gpt-6-astra-amid-rising-scrutiny-and-safety
- Reuters (via Yahoo Finance), "DeepSeek releases official V4 Pro model as it steps up expansion", 13 agosto 2026. https://ca.finance.yahoo.com/news/deepseek-releases-official-v4-pro-125608280.html
- Bloomberg Law, "Anthropic, Authors' $1.5 Billion Deal Earns Final Approval", luglio 2026; JURIST, "Judge approves record $1.5 billion AI copyright settlement involving Anthropic", luglio 2026.
