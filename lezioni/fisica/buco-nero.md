---
title: "Buco nero"
description: "I buchi neri in astrofisica e relatività generale: storia dell'idea, orizzonte e singolarità, buchi neri rotanti, formazione, osservazioni (dalle stelle S alle onde gravitazionali e alle immagini dell'EHT), termodinamica, radiazione di Hawking e paradosso dell'informazione, aggiornati a dicembre 2026."
materia: fisica
tags: [buchi-neri, relativita-generale, astrofisica, onde-gravitazionali, cosmologia]
livello: intermedio
creata: 2026-12-14
aggiornata: 2026-12-14
prerequisiti: []
---

> [!abstract] In sintesi
> Un **buco nero** è una regione dello spaziotempo da cui nulla, nemmeno la luce, può uscire. Nasce come
> curiosità newtoniana nel Settecento (le "stelle oscure" di Michell e Laplace), diventa una soluzione
> esatta delle equazioni di Einstein nel 1916 (Schwarzschild) e per mezzo secolo resta un oggetto
> sospetto, finché negli anni Sessanta la relatività generale ne dimostra l'inevitabilità e l'astronomia
> comincia a trovarli. A dicembre 2026 i buchi neri sono osservati in tre modi indipendenti: dal moto
> della materia attorno a essi, dalle onde gravitazionali emesse quando si fondono (390 eventi nel
> catalogo LIGO-Virgo-KAGRA) e dalle immagini dirette della loro "ombra" (M87\* nel 2019, Sagittarius A\*
> nel 2022). Sono insieme gli oggetti più semplici dell'universo (li descrivono tre numeri) e il
> principale banco di prova per unire gravità e meccanica quantistica.

## Perché è importante

I buchi neri sono il punto in cui la nostra migliore teoria della gravità, la **relatività generale**
(*general relativity*) di Einstein, viene spinta al limite. Lì lo spazio e il tempo si deformano
così tanto che concetti quotidiani come "fermarsi", "tornare indietro" o "adesso" smettono di avere
il significato abituale. Per decenni sono stati considerati un artefatto matematico; oggi sappiamo che
la Via Lattea ne contiene probabilmente cento milioni di origine stellare e uno da oltre quattro milioni
di masse solari al centro, e che quasi ogni grande galassia ospita un buco nero supermassiccio.

Capirli serve a molte cose diverse. In **astrofisica**, i buchi neri che inghiottono gas sono i motori
più efficienti dell'universo: alimentano i quasar, regolano la crescita delle galassie, lanciano getti
lunghi migliaia di anni luce. In **fisica fondamentale**, sono l'unico laboratorio naturale in cui la
gravità è fortissima e la relatività generale può essere messa alla prova (e finora ha sempre passato
l'esame). E nella **fisica teorica**, la scoperta di Hawking che i buchi neri hanno una temperatura e
un'entropia ha aperto il problema forse più profondo della fisica contemporanea: che fine fa
l'informazione che vi cade dentro.

## Prerequisiti

Bastano la meccanica di base (velocità, energia, gravità newtoniana) e qualche nozione di relatività
ristretta (la velocità della luce è la stessa per tutti e nulla la supera; il tempo scorre in modo
diverso per osservatori in moto relativo). Le idee di relatività generale necessarie sono spiegate nel
capitolo 3. Per il concetto di **entropia**, usato nel capitolo 11, è utile la lezione [[tenet|Tenet]], che
discute il secondo principio della termodinamica e la freccia del tempo. La lezione [[interstellar|Interstellar]]
racconta come un buco nero rotante (Gargantua) sia stato rappresentato in un film con criteri scientifici.

## 1. L'intuizione: una gravità da cui non si scappa

### 1.1 La velocità di fuga

Se lanciamo una palla verso l'alto, ricade. Se la lanciamo più forte, sale più in alto prima di
ricadere. Esiste però una velocità oltre la quale la palla non ricade più: la **velocità di fuga**
(*escape velocity*), con cui l'energia cinetica basta a vincere per sempre l'attrazione del pianeta.
Uguagliando energia cinetica ed energia potenziale gravitazionale:

$$\frac{1}{2} m v_f^2 = \frac{G M m}{r} \quad\Longrightarrow\quad v_f = \sqrt{\frac{2GM}{r}}$$

dove $G \approx 6{,}674 \times 10^{-11}\ \text{m}^3\,\text{kg}^{-1}\,\text{s}^{-2}$ è la costante di
gravitazione universale, $M$ la massa del corpo celeste, $r$ la distanza dal suo centro (alla superficie,
il suo raggio) e $m$ la massa del proiettile, che si semplifica. A parole: la velocità di fuga cresce
con la massa e diminuisce con la distanza dal centro. Per la Terra vale circa 11,2 km/s; per il Sole,
dalla superficie, circa 618 km/s.

La formula contiene un'idea semplice e potente: se comprimiamo un corpo **senza cambiarne la massa**,
la velocità di fuga dalla sua superficie aumenta. Comprimendolo abbastanza, prima o poi supera la
velocità della luce $c \approx 299\,792$ km/s. Ponendo $v_f = c$ si ottiene il raggio critico:

$$r = \frac{2GM}{c^2}$$

È esattamente il ragionamento fatto nel Settecento, e per una coincidenza (in parte fortunata) il
risultato coincide con quello, corretto, della relatività generale: il **raggio di Schwarzschild**,
che vedremo nel capitolo 4.

> [!example] Esempio: quanto bisognerebbe comprimere il Sole e la Terra
> Il Sole ha massa $M_\odot \approx 1{,}989 \times 10^{30}$ kg. Inserendo i numeri:
>
> $$r = \frac{2 \times 6{,}674\times10^{-11} \times 1{,}989\times10^{30}}{(2{,}998\times10^{8})^2} \approx 2{,}95\ \text{km}$$
>
> Per diventare un buco nero il Sole, oggi largo circa 1,4 milioni di chilometri, dovrebbe essere
> compresso in una sfera di circa 3 km di raggio. La Terra ($5{,}97 \times 10^{24}$ kg) in una sfera
> di circa **9 millimetri**: una biglia.

### 1.2 Perché il ragionamento newtoniano non basta

L'argomento della velocità di fuga è utile come intuizione ma sbagliato nei dettagli. Nella fisica di
Newton la luce che parte da una "stella oscura" salirebbe un po' e poi ricadrebbe, come la palla, e un
osservatore vicino potrebbe ancora vederla; inoltre nulla vieta di uscire lentamente con un razzo che
spinge di continuo. In un vero buco nero, invece, **nessuna traiettoria** che parte dall'interno
dell'orizzonte raggiunge l'esterno, con qualunque motore, perché tutte le direzioni future puntano
verso l'interno. Non è che la gravità "trattiene" la luce come una molla: è la struttura stessa dello
spazio e del tempo a non offrire vie d'uscita. Per capire perché serve la relatività generale.

## 2. Storia di un'idea

### 2.1 Le stelle oscure di Michell e Laplace

Il primo a ragionare su corpi da cui la luce non può uscire fu il geologo e astronomo inglese
**John Michell**, rettore di Thornhill nello Yorkshire. In una lettera all'amico Henry Cavendish datata
26 maggio 1783, letta alla Royal Society il 27 novembre 1783 e pubblicata nelle *Philosophical
Transactions* (le fonti datano la pubblicazione al 1783 o al 1784), Michell trattava la luce come fatta
di corpuscoli rallentati dalla gravità, secondo l'ottica newtoniana. Calcolò che una stella con la
stessa densità del Sole ma un raggio circa **500 volte** maggiore avrebbe trattenuto la propria luce, e
chiamò questi oggetti *dark stars*, stelle oscure. Ebbe anche un'intuizione notevole per i tempi: una
stella oscura, pur invisibile, si sarebbe potuta scoprire dal moto di una stella luminosa che le orbita
attorno. È esattamente il metodo con cui, due secoli dopo, si sono trovati i primi buchi neri.

Indipendentemente, **Pierre-Simon de Laplace** espose un'idea simile nella prima edizione
dell'*Exposition du système du monde* (1796) e ne diede una dimostrazione matematica nel 1799, su
richiesta dell'astronomo Franz Xaver von Zach. Nelle edizioni successive del libro Laplace eliminò il
passo: quando, all'inizio dell'Ottocento, la teoria ondulatoria della luce di Young e Fresnel soppiantò
quella corpuscolare, non era più chiaro come la gravità potesse agire sulla luce, e l'idea fu
dimenticata per oltre un secolo.

### 2.2 Schwarzschild e la prima soluzione (1915-1916)

Einstein presentò le equazioni definitive della relatività generale nel novembre 1915. Poche settimane
dopo, il 22 dicembre 1915, l'astronomo tedesco **Karl Schwarzschild**, direttore dell'osservatorio di
Potsdam e in quel momento ufficiale di artiglieria sul fronte russo, gli scrisse una lettera con la
prima **soluzione esatta** delle equazioni: il campo gravitazionale all'esterno di una massa sferica
non rotante. Einstein rispose il 29 dicembre sorpreso che il problema si potesse risolvere in modo così
semplice e presentò il lavoro all'Accademia prussiana delle scienze all'inizio del 1916. Schwarzschild,
ammalatosi al fronte di una grave malattia della pelle, fu rimandato a casa e morì l'11 maggio 1916 a
Potsdam, a 42 anni.

La soluzione conteneva una stranezza: a una distanza dal centro pari a $2GM/c^2$ alcune quantità della
formula diventavano infinite. Per decenni si discusse se questa "singolarità di Schwarzschild" fosse
fisica o un difetto della descrizione, e la conclusione prevalente, fino agli anni Trenta e oltre, fu
che nessun corpo reale potesse essere tanto compatto da renderla rilevante: le stelle sono sempre molto
più grandi del loro raggio di Schwarzschild.

### 2.3 Chandrasekhar, Eddington e il limite delle nane bianche

La domanda decisiva diventò allora: **che cosa succede quando una stella esaurisce il combustibile
nucleare?** Senza la pressione del calore prodotto dalle reazioni nucleari, la gravità la comprime. Per
le stelle come il Sole, la compressione si arresta quando gli elettroni sono pigiati così fitti che il
**principio di esclusione di Pauli** impedisce di stiparli ulteriormente: nasce una **nana bianca**
(*white dwarf*), sostenuta dalla **pressione di degenerazione** (*degeneracy pressure*) degli elettroni.

Nel 1930, durante il viaggio in nave dall'India all'Inghilterra, il diciannovenne **Subrahmanyan
Chandrasekhar** combinò questa idea con la relatività ristretta e scoprì che, sopra una certa massa, gli
elettroni diventano relativistici e la loro pressione non basta più: esiste una massa massima per una
nana bianca, oggi nota come **limite di Chandrasekhar** (*Chandrasekhar limit*), circa 1,4 masse solari.
Quando l'11 gennaio 1935 Chandrasekhar presentò i risultati alla Royal Astronomical Society, **Arthur
Eddington**, il più autorevole astrofisico dell'epoca, li ridicolizzò subito dopo in pubblico,
sostenendo che dovesse esistere una legge di natura capace di impedire a una stella di comportarsi in
modo così assurdo. Il prestigio di Eddington ritardò di anni l'accettazione dell'idea; Chandrasekhar
ricevette il premio Nobel per la fisica nel 1983.

### 2.4 Oppenheimer e il collasso gravitazionale (1939)

Nel 1932 Chadwick scoprì il neutrone e poco dopo Baade e Zwicky ipotizzarono le **stelle di neutroni**,
sostenute dalla pressione di degenerazione dei neutroni. Nel 1939 **J. Robert Oppenheimer** e George
Volkoff, sulla scia di Tolman, mostrarono che anche le stelle di neutroni hanno una massa massima (oggi
chiamata **limite di Tolman-Oppenheimer-Volkoff**, o TOV). Sopra quel limite nessuna forza nota può
fermare il collasso.

Lo stesso anno Oppenheimer e il suo studente **Hartland Snyder** pubblicarono il modello del collasso di
una nube sferica di polvere senza pressione. Il loro articolo uscì il 1° settembre 1939, il giorno in
cui la Germania invase la Polonia, e passò quasi inosservato. Conteneva però l'essenziale: la stella
collassa oltre il proprio raggio di Schwarzschild e si isola dal resto dell'universo. Per un osservatore
lontano il collasso sembra rallentare e congelarsi all'orizzonte, mentre la luce si arrossa e si
affievolisce; per un osservatore che cade con la stella, l'attraversamento dell'orizzonte avviene in un
tempo finito e senza nulla di speciale. Nello stesso 1939 Einstein pubblicò un articolo in cui sosteneva
che oggetti del genere non potessero formarsi in natura.

### 2.5 L'età d'oro (1958-1975)

Dopo la guerra, lo sviluppo della fisica nucleare (anche per le bombe) e dei calcolatori riportò
l'interesse sul collasso stellare. In pochi anni l'idea cambiò statuto:

- **1958**: David Finkelstein mostra con un nuovo sistema di coordinate che la "singolarità di
  Schwarzschild" non è una vera singolarità ma una **membrana a senso unico**: l'orizzonte degli eventi.
  Nel 1960 Kruskal e Szekeres trovano la descrizione completa dello spaziotempo di Schwarzschild.
- **1963**: il matematico neozelandese **Roy Kerr** trova la soluzione esatta per un buco nero rotante,
  generalizzata nel 1965 da Ezra Newman e collaboratori al caso con carica elettrica.
- **1963**: Maarten Schmidt identifica il primo **quasar** (3C 273), un oggetto lontanissimo e
  luminosissimo; negli anni successivi Salpeter, Zel'dovich e Lynden-Bell propongono che a
  produrne l'energia sia gas che cade in un buco nero gigante.
- **1965**: **Roger Penrose** dimostra il primo **teorema di singolarità**: in relatività generale, una
  volta che si forma una "superficie intrappolata", una singolarità è inevitabile, senza bisogno di
  ipotizzare una simmetria perfetta. Per questo lavoro riceverà metà del premio Nobel per la fisica 2020.
- **1967-1975**: Werner Israel, Brandon Carter, Stephen Hawking e David Robinson dimostrano i teoremi di
  unicità che portano al teorema "no-hair" (capitolo 7).
- **1969**: Penrose scopre il processo per estrarre energia da un buco nero rotante e formula
  l'ipotesi della **censura cosmica**.
- **1971-1973**: Hawking dimostra il **teorema dell'area**; Jacob Bekenstein propone che i buchi neri
  abbiano un'**entropia** proporzionale all'area; Bardeen, Carter e Hawking formulano le **quattro leggi
  della meccanica dei buchi neri**.
- **1974**: **Hawking** dimostra che, per effetto della meccanica quantistica, i buchi neri emettono
  radiazione ("Black hole explosions?", *Nature*).

### 2.6 Il nome

Il nome *black hole* è tradizionalmente attribuito al fisico americano **John Archibald Wheeler**, che
lo rese popolare in una conferenza a New York alla fine di dicembre 1967 e lo usò per iscritto nel 1968.
Wheeler raccontò che l'espressione gli era stata suggerita da qualcuno del pubblico, stanco di sentirgli
ripetere "oggetto completamente collassato gravitazionalmente". In realtà il termine circolava già:
fu pronunciato al primo Texas Symposium di Dallas nel dicembre 1963 e compare in stampa in un articolo
della giornalista **Ann Ewing** sulla *Science News Letter* del 18 gennaio 1964, che riferiva le parole di
un relatore non identificato a un convegno dell'AAAS. Chi l'abbia detto per primo è tuttora sconosciuto.
Prima si parlava di "stelle congelate" (in russo) o "stelle collassate".

### 2.7 Dalle prove indirette alle immagini

```mermaid
timeline
    title Buchi neri, dalle idee alle osservazioni
    1783-1799 : Michell e Laplace, stelle oscure
    1915-1916 : Schwarzschild, prima soluzione esatta
    1930-1939 : Chandrasekhar, limite delle nane bianche
              : Oppenheimer e Snyder, collasso gravitazionale
    1958-1965 : Finkelstein, orizzonte degli eventi
              : Kerr, buco nero rotante
              : Penrose, teorema di singolarità
    1964-1972 : Cygnus X-1, primo candidato
    1974 : Radiazione di Hawking
    1992-2018 : Stelle S attorno a Sagittarius A*
    2015 : Prima onda gravitazionale, GW150914
    2019 : Prima immagine, M87*
    2022 : Immagine di Sagittarius A*
    2026 : 390 eventi nel catalogo GWTC-5.0
```

La parte osservativa della storia (Cygnus X-1, il centro galattico, le onde gravitazionali, l'Event
Horizon Telescope) è raccontata nel capitolo 10.

## 3. La relatività generale in breve

### 3.1 Il principio di equivalenza

Il punto di partenza di Einstein è un'osservazione nota da Galileo: tutti i corpi cadono con la stessa
accelerazione, indipendentemente dalla loro massa e composizione. Einstein ne trasse una conseguenza
radicale, il **principio di equivalenza** (*equivalence principle*): in una piccola regione, gli effetti
della gravità sono indistinguibili da quelli di un'accelerazione. Chi si trova in un ascensore in caduta
libera non sente il proprio peso, come un astronauta in orbita: localmente la gravità "sparisce".

Se la gravità si può eliminare localmente scegliendo il giusto sistema di riferimento, allora non è una
forza come le altre. Einstein la reinterpretò come **geometria**: la massa e l'energia **curvano lo
spaziotempo** (*spacetime*), l'insieme quadridimensionale di spazio e tempo, e i corpi in caduta libera
seguono le traiettorie "più dritte possibili" in questo spaziotempo curvo, dette **geodetiche**
(*geodesics*). La Terra gira attorno al Sole non perché tirata da una forza, ma perché segue una geodetica
nello spaziotempo deformato dalla massa del Sole.

> [!tip] L'analogia del telo elastico, e i suoi limiti
> La classica immagine di una palla da bowling che deforma un telo elastico aiuta a visualizzare la
> curvatura, ma è fuorviante su un punto: sul telo le biglie rotolano verso la palla **perché c'è la
> gravità terrestre** che le tira verso il basso. Nella relatività generale non c'è un "sotto". Inoltre
> la curvatura più importante, per i corpi lenti come i pianeti, non è quella dello spazio ma quella del
> **tempo**: vicino a una massa il tempo scorre più lentamente, e sono queste differenze di ritmo a
> produrre gran parte di ciò che chiamiamo caduta.

### 3.2 Le equazioni di campo

La relazione tra materia e geometria è espressa dalle **equazioni di campo di Einstein** (*Einstein field
equations*):

$$G_{\mu\nu} = \frac{8\pi G}{c^4}\, T_{\mu\nu}$$

A sinistra, il **tensore di Einstein** $G_{\mu\nu}$ descrive la curvatura dello spaziotempo; a destra,
il **tensore energia-impulso** $T_{\mu\nu}$ descrive la distribuzione di massa, energia, pressione e
quantità di moto. Gli indici $\mu, \nu$ vanno da 0 a 3 (tempo e tre direzioni dello spazio), quindi si
tratta di un sistema di dieci equazioni differenziali accoppiate. A parole, nella formula di John
Wheeler: *la materia dice allo spaziotempo come curvarsi, lo spaziotempo dice alla materia come
muoversi*. Il fattore $8\pi G/c^4$ è minuscolo: serve una quantità enorme di massa-energia per produrre
una curvatura apprezzabile, ed è per questo che la gravità è la più debole delle forze nella vita
quotidiana.

### 3.3 La metrica e il tempo proprio

La geometria dello spaziotempo è codificata nella **metrica** (*metric*) $g_{\mu\nu}$, che dice come
calcolare la "distanza" $ds$ tra due eventi vicini:

$$ds^2 = g_{\mu\nu}\, dx^\mu dx^\nu$$

(con la convenzione di sommare sugli indici ripetuti). Nello spaziotempo piatto della relatività ristretta,
in coordinate cartesiane, $ds^2 = -c^2 dt^2 + dx^2 + dy^2 + dz^2$. Per un orologio che si muove nello
spaziotempo, $d\tau = \sqrt{-ds^2}/c$ è il **tempo proprio** (*proper time*): il tempo che l'orologio
stesso misura. Il punto fondamentale è che orologi diversi, lungo percorsi diversi o in posizioni
diverse del campo gravitazionale, accumulano tempi propri diversi.

### 3.4 I coni di luce

Lo strumento concettuale più utile per capire i buchi neri è il **cono di luce** (*light cone*). Da
ogni evento dello spaziotempo i raggi di luce partono in tutte le direzioni, formando un cono (in un
diagramma con il tempo in verticale). Poiché nulla supera la velocità della luce, ogni oggetto materiale
che passa per quell'evento deve restare **dentro** il suo cono di luce futuro: il cono delimita tutti i
futuri possibili.

In uno spaziotempo piatto i coni sono tutti uguali e dritti. In uno spaziotempo curvo si inclinano e si
deformano. Vicino a un buco nero, avvicinandosi all'orizzonte, i coni si inclinano sempre più verso il
centro; sull'orizzonte il bordo esterno del cono diventa "verticale" (un raggio di luce diretto verso
l'esterno resta fermo sul posto); all'interno, **tutto il cono punta verso il centro**. Non esiste più
alcuna direzione futura che porti fuori: uscire richiederebbe di muoversi più veloci della luce, cioè di
uscire dal proprio cono, che è impossibile. Questo è il significato preciso di "nemmeno la luce può
uscire".

## 4. Il buco nero di Schwarzschild

### 4.1 La metrica

La soluzione di Schwarzschild descrive lo spaziotempo attorno a una massa $M$ sferica, non rotante e
senza carica, nel vuoto. In coordinate di Schwarzschild $(t, r, \theta, \phi)$:

$$ds^2 = -\left(1 - \frac{r_s}{r}\right)c^2 dt^2 + \left(1 - \frac{r_s}{r}\right)^{-1} dr^2 + r^2\left(d\theta^2 + \sin^2\theta\, d\phi^2\right)$$

dove:

- $t$ è il tempo misurato da un osservatore fermo molto lontano;
- $r$ è la **coordinata radiale**, definita in modo che la superficie di una sfera centrata sul buco nero
  abbia area $4\pi r^2$ (non è la distanza misurata con un metro dal centro, che come vedremo non ha
  significato);
- $\theta$ e $\phi$ sono gli angoli consueti su una sfera;
- $r_s = 2GM/c^2$ è il **raggio di Schwarzschild** (*Schwarzschild radius*).

A parole: lontano dal buco nero ($r \gg r_s$) i fattori tra parentesi valgono quasi 1 e si ritrova lo
spaziotempo piatto; avvicinandosi, il coefficiente di $dt^2$ si riduce (il tempo rallenta) e quello di
$dr^2$ cresce (lo spazio in direzione radiale si "allunga"). A $r = r_s$ il primo coefficiente si annulla
e il secondo diverge: è l'**orizzonte degli eventi**. A $r = 0$ la curvatura diventa infinita: è la
**singolarità**.

Il **teorema di Birkhoff** (1923) garantisce una proprietà importante: lo spaziotempo all'esterno di
**qualunque** distribuzione di massa a simmetria sferica è descritto dalla metrica di Schwarzschild.
Fuori dal Sole, dalla Terra o da un buco nero della stessa massa, la gravità è identica. Se il Sole
fosse sostituito da un buco nero di una massa solare, la Terra continuerebbe a orbitare esattamente come
prima (al buio).

> [!note] Definizione
> **Raggio di Schwarzschild** (*Schwarzschild radius*): il raggio dell'orizzonte degli eventi di un buco
> nero non rotante di massa $M$,
>
> $$r_s = \frac{2GM}{c^2} \approx 2{,}95\ \text{km} \times \frac{M}{M_\odot}$$
>
> È proporzionale alla massa: raddoppiando la massa raddoppia il raggio.

### 4.2 Qualche numero

| Oggetto | Massa | Raggio di Schwarzschild |
|---|---|---|
| Terra | $6 \times 10^{24}$ kg | circa 9 mm |
| Sole | 1 $M_\odot$ | circa 3 km |
| Buco nero stellare tipico | 10 $M_\odot$ | circa 30 km |
| Sagittarius A\* (centro della Via Lattea) | circa $4{,}3 \times 10^6\ M_\odot$ | circa 12,7 milioni di km (circa 0,085 UA, un quinto dell'orbita di Mercurio) |
| Gargantua di *Interstellar* | circa $10^8\ M_\odot$ | circa 300 milioni di km (circa 2 UA) |
| M87\* | circa $6{,}5 \times 10^9\ M_\odot$ | circa 19 miliardi di km (circa 130 UA, più di quattro volte l'orbita di Nettuno) |

*(UA = unità astronomica, la distanza media Terra-Sole, circa 150 milioni di km.)*

Poiché il raggio cresce come $M$ e il volume come $r_s^3 \propto M^3$, la **densità media** entro
l'orizzonte (massa divisa per il volume di una sfera di raggio $r_s$, un'operazione solo indicativa,
perché la geometria interna non è quella euclidea) **diminuisce** come $1/M^2$:

$$\bar\rho = \frac{M}{\tfrac{4}{3}\pi r_s^3} = \frac{3c^6}{32\pi G^3 M^2} \approx 1{,}8\times 10^{19}\ \text{kg/m}^3 \times \left(\frac{M_\odot}{M}\right)^2$$

> [!example] Esempio: buchi neri "più leggeri dell'aria"
> Per una massa solare la densità media è di circa $10^{19}$ kg/m³, ben oltre quella di un nucleo atomico.
> Per Sagittarius A\* scende a circa $10^6$ kg/m³ (mille volte l'acqua). Per un buco nero di $10^8$ masse
> solari è circa 1.800 kg/m³, poco più dell'acqua. Per M87\*, con 6,5 miliardi di masse solari, è circa
> 0,4 kg/m³: **meno dell'aria** a livello del mare (1,2 kg/m³). Un buco nero supermassiccio non nasce
> necessariamente da materia compressa a densità inaudite: basta accumulare abbastanza massa.

### 4.3 La dilatazione gravitazionale del tempo e il redshift

Un orologio fermo alla coordinata $r$ (fuori dall'orizzonte) misura un tempo proprio $d\tau$ legato al
tempo $dt$ dell'osservatore lontano da:

$$d\tau = \sqrt{1 - \frac{r_s}{r}}\; dt$$

A parole: più l'orologio è vicino all'orizzonte, più va lento rispetto a quello lontano; sull'orizzonte
il fattore va a zero. Un effetto analogo, molto più debole, esiste anche sulla Terra: gli orologi dei
satelliti GPS, più in alto nel campo gravitazionale, guadagnano per questo effetto circa 45 microsecondi
al giorno rispetto a quelli a terra (circa 38 al netto del ritardo opposto dovuto alla velocità
orbitale), e il sistema deve correggerlo.

La stessa formula spiega il **redshift gravitazionale** (*gravitational redshift*): la luce emessa vicino
all'orizzonte e ricevuta lontano ha frequenza ridotta dello stesso fattore, cioè è spostata verso il rosso
e indebolita. Per questo, guardando una stella che collassa, la si vede arrossarsi, rallentare e
affievolirsi fino a sparire, senza mai vederla "attraversare" l'orizzonte.

> [!example] Esempio: il pianeta di Miller
> In *Interstellar* un'ora sul pianeta di Miller corrisponde a sette anni sulla Terra: un fattore di
> circa 61.000. Con la formula di Schwarzschild servirebbe stare fermi pericolosamente vicini
> all'orizzonte, e un'orbita stabile lì non esiste. Il film giustifica il numero con la rotazione
> quasi massima di Gargantua, che permette orbite stabili molto più vicine all'orizzonte (paragrafo 6.4).
> La discussione dettagliata è nella lezione [[interstellar|Interstellar]].

### 4.4 Le orbite: la sfera fotonica e l'ultima orbita stabile

Attorno a un buco nero di Schwarzschild alcune distanze hanno un ruolo speciale:

- **$r = 3GM/c^2 = 1{,}5\, r_s$, la sfera fotonica** (*photon sphere*): qui la luce può orbitare in
  cerchio attorno al buco nero. L'orbita è instabile: la minima perturbazione fa cadere il fotone dentro o
  lo fa sfuggire. Un ipotetico osservatore sulla sfera fotonica, guardando di lato, vedrebbe la propria nuca.
- **$r = 6GM/c^2 = 3\, r_s$, l'ultima orbita circolare stabile** (*innermost stable circular orbit*,
  ISCO): più all'interno non esistono orbite circolari stabili per la materia, che dopo questo punto
  precipita rapidamente verso l'orizzonte. L'ISCO segna di solito il bordo interno dei dischi di
  accrescimento e determina quanta energia il gas può irradiare prima di cadere (capitolo 9).

Anche fuori da queste zone l'orbita di un corpo non è un'ellisse chiusa come nella teoria newtoniana:
ruota lentamente nel proprio piano (**precessione di Schwarzschild**). È lo stesso effetto che spiega
lo spostamento anomalo del perielio di Mercurio, 43 secondi d'arco per secolo, il primo successo della
relatività generale nel 1915, ed è stato misurato nel 2020 nell'orbita della stella S2 attorno al
buco nero centrale della Via Lattea (paragrafo 10.3).

### 4.5 L'ombra

Un buco nero davanti a una sorgente luminosa (per esempio il gas caldo che lo circonda) appare come un
disco scuro più grande dell'orizzonte: la luce che passa troppo vicina alla sfera fotonica viene catturata,
e la gravità piega i raggi in modo che la regione scura appaia ingrandita. Per un buco nero di
Schwarzschild il bordo dell'**ombra** (*shadow*) corrisponde a raggi con parametro d'impatto

$$b = \sqrt{27}\,\frac{GM}{c^2} \approx 2{,}6\, r_s$$

cioè l'ombra ha un diametro di circa $10{,}4\,GM/c^2$, più di due volte e mezza il diametro
dell'orizzonte. Per un buco nero rotante la forma cambia di pochi punti percentuali. Attorno all'ombra
la luce che ha fatto uno o più giri vicino alla sfera fotonica forma un **anello di fotoni** (*photon
ring*) sottile e brillante.

> [!example] Esempio: l'anello di M87\* calcolato a mano
> M87\* ha una massa di circa $6{,}5 \times 10^9 M_\odot$, quindi $GM/c^2 \approx 9{,}6 \times 10^{12}$ m,
> e dista circa 16,8 megaparsec ($5{,}2 \times 10^{23}$ m). L'angolo sotteso da $GM/c^2$ è
> $9{,}6\times10^{12} / 5{,}2\times10^{23} \approx 1{,}85 \times 10^{-11}$ rad, circa 3,8 microsecondi
> d'arco. Il diametro dell'ombra previsto è quindi $10{,}4 \times 3{,}8 \approx 40$ microsecondi d'arco.
> L'Event Horizon Telescope ha misurato un anello di circa 42 microsecondi d'arco: un accordo notevole,
> considerando che l'anello luminoso è un po' più largo dell'ombra vera e propria. Per confronto,
> 40 microsecondi d'arco è la dimensione apparente di un'arancia sulla Luna vista dalla Terra.

### 4.6 Le forze di marea e la "spaghettificazione"

La gravità non è uniforme: i piedi di un astronauta che cade di piedi verso un buco nero sono attratti più
della testa. La differenza di accelerazione tra due punti a distanza $L$ lungo la direzione radiale è,
in buona approssimazione,

$$\Delta a \approx \frac{2GM L}{r^3}$$

Questa **forza di marea** (*tidal force*) stira il corpo in lunghezza e lo comprime ai lati, un processo
che gli astrofisici chiamano scherzosamente **spaghettificazione** (*spaghettification*). Valutandola
all'orizzonte ($r = r_s$) si ottiene $\Delta a \approx L c^6 / (4 G^2 M^2)$, che **diminuisce con il
quadrato della massa**.

> [!example] Esempio: cadere in un buco nero piccolo o grande
> Per un astronauta alto 2 metri all'orizzonte di un buco nero di 10 masse solari, $\Delta a$ vale circa
> $2\times10^8$ m/s², venti milioni di volte l'accelerazione di gravità terrestre: verrebbe smembrato molto
> prima di raggiungere l'orizzonte. All'orizzonte di Sagittarius A\* la differenza è di circa un
> millesimo di m/s²: l'astronauta non sentirebbe nulla di particolare attraversandolo. Sarebbe stirato
> solo molto più all'interno, avvicinandosi alla singolarità. Quando una stella passa troppo vicino a un
> buco nero supermassiccio le forze di marea la fanno a pezzi: questi **eventi di distruzione mareale**
> (*tidal disruption events*) si osservano come lampi che durano mesi.

### 4.7 Che cosa succede davvero all'orizzonte

La metrica di Schwarzschild sembra dire che all'orizzonte qualcosa diventa infinito, ma è un'illusione
delle coordinate, come il fatto che sulla mappa di Mercatore il Polo Nord appaia come una linea infinita
pur essendo un punto qualunque. Con coordinate migliori (quelle di **Eddington-Finkelstein**, o di
**Kruskal-Szekeres**) la geometria all'orizzonte è perfettamente regolare: la curvatura è finita e, per
buchi neri grandi, anche piccola.

Due descrizioni dello stesso evento convivono senza contraddizione:

- **Per chi cade**, l'attraversamento dell'orizzonte non ha nulla di speciale: nessun muro, nessuna
  sensazione. Il tempo proprio necessario per arrivare dall'orizzonte alla singolarità è finito e breve:
  al massimo $\pi G M/c^3$, circa 15 microsecondi per una massa solare e circa un minuto per
  Sagittarius A\*.
- **Per chi guarda da lontano**, chi cade sembra rallentare sempre di più avvicinandosi all'orizzonte, la
  sua immagine si arrossa e si spegne in modo esponenziale, ma non lo si vede mai attraversarlo.

All'interno, i ruoli di $r$ e $t$ si scambiano: il coefficiente di $dt^2$ cambia segno, e la coordinata
$r$ diventa "di tipo tempo". Diminuire $r$ non è più una scelta, come muoversi nello spazio, ma una
necessità, come invecchiare. La singolarità non è un punto **da qualche parte** davanti a chi cade: è un
**momento** nel suo futuro, e non si può evitare più di quanto si possa evitare il domani.

## 5. L'orizzonte degli eventi e la singolarità

### 5.1 Definizioni

> [!note] Definizione
> **Buco nero** (*black hole*): regione dello spaziotempo da cui nessun segnale può raggiungere osservatori
> molto lontani. **Orizzonte degli eventi** (*event horizon*): il confine di questa regione, cioè la
> superficie che separa gli eventi che possono comunicare con l'infinito da quelli che non possono.

Questa definizione rigorosa ha una conseguenza sorprendente: l'orizzonte degli eventi è **teleologico**,
dipende da tutta la storia futura dello spaziotempo. Se tra un milione di anni cadrà nel buco nero una
grande nube di gas, l'orizzonte **oggi** è già un po' più grande di quanto sarebbe senza la nube. Per
questo i fisici usano anche nozioni locali, come l'**orizzonte apparente** (*apparent horizon*), il
bordo esterno della regione dove anche la luce diretta verso l'esterno viene trascinata verso l'interno
(una "superficie intrappolata"). In un buco nero stazionario i due orizzonti coincidono.

L'orizzonte non è una superficie materiale: è un confine causale, fatto di raggi di luce che "restano
sul posto". Non ha densità, non ha temperatura classica, non ha una superficie su cui appoggiarsi.

### 5.2 I teoremi di singolarità

Per molto tempo si pensò che la singolarità al centro della soluzione di Schwarzschild fosse un
artefatto della simmetria sferica perfetta: in una stella reale, irregolare e in rotazione, le varie parti
avrebbero potuto mancare il centro e rimbalzare. Nel 1965 Penrose dimostrò che non è così. Il suo
**teorema di singolarità** afferma, in sostanza, che se in uno spaziotempo si forma una **superficie
intrappolata** (*trapped surface*: una superficie chiusa da cui anche la luce emessa verso l'esterno
converge) e l'energia della materia è positiva (in un senso preciso), allora lo spaziotempo è
**geodeticamente incompleto**: esistono traiettorie di particelle o di luce che finiscono dopo un tempo
finito, senza poter essere prolungate. Questo è il significato tecnico di **singolarità** (*singularity*).
Con Hawking, nel 1970, Penrose estese il risultato alla cosmologia: anche l'universo in espansione, se
la relatività generale vale fino in fondo, deve avere avuto un inizio singolare.

I teoremi non dicono **che cosa** succede alla singolarità, ma che la relatività generale prevede da sé il
proprio fallimento. Quasi tutti i fisici ritengono che una teoria quantistica della gravità sostituirà la
singolarità con qualcosa di diverso, su scale dell'ordine della **lunghezza di Planck** (circa
$1{,}6 \times 10^{-35}$ m). Che cosa sia, non lo sa nessuno.

### 5.3 La censura cosmica

Una singolarità visibile dall'esterno, detta **singolarità nuda** (*naked singularity*), sarebbe un
problema serio: lì le leggi della fisica smettono di funzionare e ciò che ne esce sarebbe imprevedibile.
Nel 1969 Penrose propose l'**ipotesi della censura cosmica** (*cosmic censorship conjecture*): in
condizioni fisicamente realistiche, le singolarità prodotte dal collasso gravitazionale sono sempre
nascoste dietro un orizzonte. A dicembre 2026 è ancora una **congettura**: non è stata dimostrata in
generale, e si conoscono controesempi in situazioni molto idealizzate o in dimensioni diverse da quattro,
che però non sembrano rilevanti in natura.

## 6. Buchi neri rotanti e carichi

### 6.1 La soluzione di Kerr

Quasi tutte le stelle ruotano, e un corpo che collassa conserva il proprio **momento angolare**
(*angular momentum*), girando sempre più in fretta come una pattinatrice che chiude le braccia. I buchi
neri reali ruotano quindi, spesso molto velocemente. La soluzione che li descrive, trovata da Roy Kerr nel
1963, dipende da due parametri: la massa $M$ e il momento angolare $J$, di solito espresso tramite il
**parametro di spin** adimensionale

$$\chi = \frac{c J}{G M^2}, \qquad 0 \le \chi \le 1$$

$\chi = 0$ è il caso di Schwarzschild; $\chi = 1$ è il buco nero **estremale** (*extremal*), che ruota
alla massima velocità consentita. In unità in cui $G = c = 1$ (molto usate in relatività) si scrive
$a = J/M$ e la condizione diventa $a \le M$.

La geometria di Kerr è più ricca di quella di Schwarzschild. In unità $G = c = 1$:

- l'**orizzonte esterno** si trova a $r_+ = M + \sqrt{M^2 - a^2}$: vale $2M$ (cioè $r_s$) senza rotazione
  e si riduce fino a $M$ (metà di $r_s$) nel caso estremale;
- esiste un **orizzonte interno** a $r_- = M - \sqrt{M^2 - a^2}$, la cui fisica è probabilmente
  instabile e non descrive l'interno dei buchi neri reali;
- la singolarità non è un punto ma un **anello** nel piano equatoriale;
- c'è una regione esterna all'orizzonte, l'**ergosfera**.

Se $a$ fosse maggiore di $M$ non ci sarebbe orizzonte e la singolarità ad anello sarebbe nuda: secondo la
censura cosmica, ciò non può accadere in natura. Un calcolo di Kip Thorne (1974), il cosiddetto
**limite di Thorne**, mostra che un buco nero
che cresce assorbendo gas da un disco raggiunge al massimo $\chi \approx 0{,}998$, perché cattura
preferenzialmente i fotoni che ne frenano la rotazione.

### 6.2 Il trascinamento dei sistemi di riferimento e l'ergosfera

Un corpo rotante trascina con sé lo spaziotempo circostante: è l'**effetto Lense-Thirring** o
**trascinamento dei sistemi di riferimento** (*frame dragging*), misurato anche attorno alla Terra dai
satelliti LAGEOS e dalla sonda Gravity Probe B (2011), dove è minuscolo. Vicino a un buco nero rotante
diventa dominante.

Dentro una certa superficie, il trascinamento è così forte che **nessun oggetto può restare fermo**
rispetto alle stelle lontane: anche muovendosi alla velocità della luce in senso opposto alla rotazione
si viene comunque trascinati. Questa superficie è il **limite statico** (*static limit*), e la regione
tra il limite statico e l'orizzonte è l'**ergosfera** (*ergosphere*, dal greco *ergon*, lavoro). In
unità $G = c = 1$ il limite statico è a

$$r_E(\theta) = M + \sqrt{M^2 - a^2 \cos^2\theta}$$

dove $\theta$ è l'angolo dall'asse di rotazione. Ai poli coincide con l'orizzonte; all'equatore vale
sempre $2M$. L'ergosfera ha quindi la forma di una zucca schiacciata attorno all'orizzonte. Al contrario
dell'orizzonte, dall'ergosfera **si può uscire**.

### 6.3 Il processo di Penrose e l'energia di rotazione

Nel 1969 Penrose scoprì che dall'ergosfera si può **estrarre energia** dal buco nero. Dentro l'ergosfera
esistono traiettorie con energia **negativa**, misurata da un osservatore lontano. Se un oggetto entra
nell'ergosfera e si divide in due pezzi, uno dei quali cade nel buco nero su una di queste traiettorie,
l'altro pezzo può uscire con **più energia** di quella con cui l'oggetto era entrato. Il buco nero perde
energia, e quindi massa, rallentando la propria rotazione.

Non tutta la massa di un buco nero rotante è estraibile. Christodoulou dimostrò nel 1970 che esiste una
**massa irriducibile** (*irreducible mass*), legata all'area dell'orizzonte, che nessun processo classico
può diminuire. Per un buco nero estremale l'energia di rotazione estraibile è al massimo il
$1 - 1/\sqrt{2} \approx 29\%$ della massa totale: un serbatoio di energia enorme. Il processo di Penrose
con le particelle è poco efficiente in pratica, ma la sua versione elettromagnetica, il **meccanismo di
Blandford-Znajek** (1977), in cui i campi magnetici del gas ancorati all'ergosfera estraggono l'energia di
rotazione, è considerato il motore più probabile dei **getti relativistici** (*relativistic jets*), come
quello lungo migliaia di anni luce che esce da M87.

### 6.4 Le orbite attorno a un buco nero rotante

La rotazione cambia la posizione dell'ultima orbita stabile. Per orbite che girano nello stesso verso del
buco nero (**progradi**), l'ISCO si avvicina all'orizzonte: da $6GM/c^2$ per $\chi = 0$ fino a $GM/c^2$
per $\chi = 1$. Per le orbite **retrograde** si allontana fino a $9GM/c^2$. Questo ha due conseguenze
importanti. In astrofisica, i dischi di accrescimento attorno a buchi neri che ruotano velocemente
arrivano più vicini e irradiano più energia; misurando dove finisce il disco si può stimare lo spin.
Nella fantascienza, è ciò che permette al pianeta di Miller di *Interstellar* di orbitare stabilmente
in una zona di dilatazione temporale estrema.

### 6.5 La carica elettrica

La soluzione di **Reissner-Nordström** (1916-1918) descrive un buco nero carico non rotante, quella di
**Kerr-Newman** (1965) un buco nero carico e rotante. Sono importanti in teoria, ma in astrofisica la
carica è trascurabile: un buco nero carico attirerebbe rapidamente cariche di segno opposto dal plasma
circostante e si neutralizzerebbe.

## 7. Il teorema "no-hair"

### 7.1 Tre numeri bastano

Una stella è un oggetto complicatissimo: composizione chimica, campi magnetici, macchie, montagne sulla
crosta di una stella di neutroni. Quando collassa in un buco nero, tutta questa complessità sparisce. I
**teoremi di unicità** dimostrati tra il 1967 e il 1975 da Werner Israel (1967, caso non rotante), Brandon
Carter (1971), Stephen Hawking e David Robinson (1975) stabiliscono che, in relatività generale, un buco
nero stazionario isolato è descritto **completamente** da tre soli numeri:

1. la **massa** $M$;
2. il **momento angolare** $J$;
3. la **carica elettrica** $Q$.

Wheeler riassunse il risultato con la frase "un buco nero non ha capelli" (*a black hole has no hair*),
da cui il nome di **teorema no-hair** (*no-hair theorem*), anche se tecnicamente si tratta di un insieme
di teoremi con ipotesi precise (vuoto attorno al buco nero, solo gravità ed elettromagnetismo). Due buchi
neri con gli stessi $M$, $J$ e $Q$ sono identici, che siano nati da una stella, da una nube di gas o da
un'enciclopedia.

### 7.2 Come si perdono i "capelli"

Durante il collasso, le irregolarità della stella vengono irradiate via come **onde gravitazionali** o
inghiottite: Richard Price dimostrò nel 1972 che ogni deviazione dalla forma di Kerr decade nel tempo.
Il buco nero appena formato (o appena nato da una fusione) "vibra" come una campana colpita, emettendo
onde gravitazionali con frequenze e tempi di smorzamento precisi, i **modi quasi-normali**
(*quasinormal modes*), che dipendono **solo** da massa e spin. Questa fase si chiama *ringdown*.

### 7.3 Mettere alla prova il teorema

La **spettroscopia dei buchi neri** (*black hole spectroscopy*) confronta le frequenze del ringdown
misurate dai rivelatori di onde gravitazionali con quelle previste per un buco nero di Kerr: se più modi
sono coerenti con la stessa coppia ($M$, $\chi$), il buco nero "non ha capelli". L'evento GW250114,
osservato nel gennaio 2025 con un segnale di intensità record, ha permesso i test più precisi in questo
senso, risultati compatibili con la relatività generale. Un altro test viene dalle orbite delle stelle e
dalle immagini dell'ombra: la forma dell'ombra di M87\* e di Sagittarius A\* è coerente con quella di un
buco nero di Kerr.

Il teorema ha anche un risvolto profondo: se un buco nero è descritto da tre numeri, dove finisce
l'informazione su ciò che vi è caduto dentro? La domanda tornerà nel capitolo 12.

## 8. Come nascono i buchi neri

### 8.1 Il destino delle stelle

Il destino di una stella dipende quasi interamente dalla sua massa iniziale. Una stella vive bruciando
idrogeno e poi elementi più pesanti nel nucleo; quando il combustibile finisce, il nucleo collassa e
viene fermato, se possibile, da una pressione di degenerazione.

```mermaid
flowchart TD
    A["Stella alla fine della vita"] --> B{"Massa del nucleo residuo"}
    B -->|"sotto circa 1,4 masse solari (limite di Chandrasekhar)"| C["Nana bianca, sostenuta dagli elettroni degeneri"]
    B -->|"tra circa 1,4 e 2-2,5 masse solari (limite TOV)"| D["Stella di neutroni, sostenuta dai neutroni degeneri"]
    B -->|"oltre il limite TOV"| E["Collasso inarrestabile"]
    E --> F["Buco nero di massa stellare"]
    D -->|"accrescimento o fusione con un'altra stella di neutroni"| F
```

Per le stelle con massa iniziale superiore a circa 8 masse solari, il nucleo di ferro, che non può
produrre energia con la fusione, collassa in meno di un secondo. In molti casi il rimbalzo e i neutrini
producono un'esplosione di **supernova** (*core-collapse supernova*) e resta una stella di neutroni; se il
nucleo residuo supera il **limite TOV**, il cui valore esatto dipende dall'equazione di stato della
materia nucleare, poco nota, e secondo le stime attuali è compreso tra circa 2 e 2,5 masse solari, nasce
un buco nero. Talvolta il collasso avviene quasi senza esplosione: la stella "sparisce" (*failed
supernova*). Buchi neri possono nascere anche dalla fusione di due stelle di neutroni, come probabilmente
accaduto nell'evento GW170817 del 2017.

### 8.2 I "vuoti" nella distribuzione delle masse

I buchi neri di origine stellare noti hanno masse tra circa 3 e qualche decina di masse solari. Due
intervalli sono considerati teoricamente sospetti:

- il **vuoto di massa inferiore** (*lower mass gap*), tra la massa massima delle stelle di neutroni
  (circa 2-2,5) e circa 5 masse solari, dove a lungo non si sono trovati oggetti nei sistemi binari a raggi
  X. L'evento gravitazionale GW230529, osservato nel 2023, ha coinvolto un oggetto di circa 2,5-4,5 masse
  solari, probabilmente un buco nero dentro questo intervallo;
- il **vuoto di massa superiore** (*upper mass gap* o *pair-instability gap*), approssimativamente tra
  50 e 130 masse solari: stelle con nuclei così massicci dovrebbero esplodere per **instabilità di
  coppia** (la produzione di coppie elettrone-positrone fa crollare la pressione) senza lasciare resti.
  Buchi neri in quest'intervallo possono però nascere da **fusioni gerarchiche**, cioè dalla fusione di
  buchi neri a loro volta nati da fusioni, in ambienti densi come gli ammassi stellari. L'evento
  GW231123 (paragrafo 10.4) ha componenti probabilmente in questo intervallo.

### 8.3 I buchi neri supermassicci

Al centro di quasi tutte le galassie massicce c'è un **buco nero supermassiccio** (*supermassive black
hole*), da centinaia di migliaia a miliardi di masse solari. La sua massa è correlata alle proprietà della
galassia ospite: in particolare la **relazione M-sigma**, scoperta nel 2000, lega la massa del buco nero
alla dispersione delle velocità delle stelle del rigonfiamento centrale, anche se il buco nero ne
influenza direttamente solo una piccolissima parte. Si interpreta come segno che buchi neri e galassie
**crescono insieme**: l'energia liberata dal buco nero quando accresce (*feedback*) scalda o espelle il gas
e frena la formazione stellare.

Come si formino resta uno dei grandi problemi aperti. Esistono quasar con miliardi di masse solari già
quando l'universo aveva meno di un miliardo di anni, e crescere così in fretta partendo da un buco nero
stellare richiede di accrescere quasi senza sosta al ritmo massimo. Le ipotesi principali sui **semi**
(*seeds*) sono:

- **semi leggeri**: resti delle prime stelle (Popolazione III), da decine a centinaia di masse solari,
  cresciuti con accrescimento rapidissimo, a tratti oltre il limite di Eddington (paragrafo 9.2);
- **semi pesanti**: buchi neri da $10^4$-$10^5$ masse solari nati dal **collasso diretto** (*direct
  collapse*) di enormi nubi di gas primordiale, senza passare per le stelle;
- **fusioni** a catena in ammassi stellari densissimi.

Il telescopio spaziale **James Webb** (JWST), operativo dal 2022, ha trovato molti buchi neri attivi
nell'universo primordiale, più numerosi e più massicci rispetto alle galassie ospiti di quanto previsto.
Due casi illustrano quanto il quadro sia in movimento a dicembre 2026:

- **UHZ1**, una galassia vista circa 470 milioni di anni dopo il Big Bang, in cui nel 2023 osservazioni
  combinate di JWST e del telescopio a raggi X Chandra avevano indicato un buco nero di decine di milioni
  di masse solari, interpretato come prova di un seme pesante. Una rianalisi completa dei dati Chandra
  pubblicata nel 2026 ha trovato che il segnale X è molto meno significativo di quanto riportato
  (2,3-2,9 sigma invece di 4,4), rimettendo in discussione l'interpretazione;
- i **"piccoli punti rossi"** (*little red dots*), oggetti compatti e molto rossi scoperti da JWST a
  partire dal 2023. Tra il 2025 e il 2026 ha guadagnato consenso l'ipotesi che si tratti di
  **"stelle-buco nero"** (*black hole stars*): buchi neri in rapida crescita avvolti in un denso bozzolo
  di gas, che li fa apparire come stelle enormi e fredde. L'interpretazione è ancora dibattuta e le stime
  delle masse sono incerte.

### 8.4 I buchi neri di massa intermedia

Tra le decine e le centinaia di migliaia di masse solari le prove sono state a lungo scarse. Nel 2020 la
fusione GW190521 ha prodotto un buco nero di circa 140 masse solari, il primo di massa intermedia
osservato direttamente. Nel 2024 il moto di stelle velocissime al centro dell'ammasso globulare Omega
Centauri ha indicato un buco nero di almeno circa 8.000 masse solari. Questi oggetti sono candidati
anelli mancanti tra i buchi neri stellari e i semi dei supermassicci.

### 8.5 I buchi neri primordiali

I **buchi neri primordiali** (*primordial black holes*), proposti da Zel'dovich e Novikov nel 1966-67 e da
Hawking nel 1971, si sarebbero formati nei primissimi istanti dell'universo, dal collasso diretto di
regioni con densità leggermente superiore alla media, senza passare per le stelle. Potrebbero avere
qualunque massa, da pochi grammi a migliaia di masse solari. Hanno attirato interesse per due motivi:

- potrebbero costituire una parte o tutta la **materia oscura**. Le osservazioni (microlenti
  gravitazionali, radiazione cosmica di fondo, raggi gamma) escludono questa possibilità in gran parte
  degli intervalli di massa; secondo le rassegne di Carr e Kühnel resta aperta soprattutto una finestra
  di "massa asteroidale", tra circa $10^{17}$ e $10^{23}$ grammi, e una più controversa tra decine e
  migliaia di masse solari;
- quelli nati con circa $5 \times 10^{11}$ kg (la massa di una montagna, compressa in un oggetto grande
  quanto un protone) dovrebbero star finendo di **evaporare** proprio ora per radiazione di Hawking
  (capitolo 11), con un lampo finale di raggi gamma. Non è mai stato osservato.

A dicembre 2026 nessun buco nero primordiale è stato identificato con certezza: esistono solo ipotesi
e limiti.

## 9. Accrescimento e getti: i buchi neri come motori

### 9.1 Il disco di accrescimento

Un buco nero isolato è invisibile. Ma se attorno c'è gas, per esempio strappato a una stella compagna o
presente al centro di una galassia, il gas non cade dritto: possiede momento angolare e forma un **disco
di accrescimento** (*accretion disk*) in rotazione. L'attrito viscoso, dovuto soprattutto a turbolenza
magnetica, trasferisce momento angolare verso l'esterno e permette al gas di spiraleggiare lentamente
verso l'interno, scaldandosi a milioni di gradi. I dischi attorno a buchi neri stellari brillano nei
raggi X; quelli attorno ai supermassicci soprattutto nell'ultravioletto e nell'ottico.

L'**efficienza** di questo motore, cioè la frazione della massa a riposo del gas trasformata in
radiazione, è data dall'energia di legame all'ultima orbita stabile:

$$\eta = 1 - \frac{E_{\text{ISCO}}}{mc^2}$$

Per un buco nero di Schwarzschild $\eta = 1 - \sqrt{8/9} \approx 5{,}7\%$; per un buco nero di Kerr con
$\chi = 0{,}998$ circa 32%, e nel caso estremale ideale $1 - 1/\sqrt{3} \approx 42\%$. Per confronto, la
fusione nucleare dell'idrogeno in elio trasforma in energia lo 0,7% della massa. L'accrescimento su un
buco nero è il modo più efficiente noto, dopo l'annichilazione materia-antimateria, per ricavare energia
dalla materia.

### 9.2 Il limite di Eddington

La radiazione emessa dal gas spinge a sua volta sul gas che cade. Quando la pressione di radiazione
sugli elettroni (diffusione Thomson) eguaglia l'attrazione gravitazionale sui protoni, l'accrescimento
si autoregola. La luminosità corrispondente è il **limite di Eddington** (*Eddington limit*):

$$L_{\text{Edd}} = \frac{4\pi G M m_p c}{\sigma_T} \approx 1{,}26 \times 10^{31}\ \text{W} \times \frac{M}{M_\odot}$$

dove $m_p$ è la massa del protone e $\sigma_T$ la sezione d'urto di Thomson dell'elettrone. A parole: un
buco nero di una massa solare non può brillare stabilmente più di circa 30.000 volte il Sole; uno di un
miliardo di masse solari più di circa $3 \times 10^{13}$ volte il Sole, più di mille galassie come la
nostra. Il limite si può superare per brevi periodi o in geometrie non sferiche (accrescimento
**super-Eddington**), e questo è uno degli ingredienti per spiegare la crescita rapida dei primi
buchi neri.

### 9.3 Quasar, nuclei galattici attivi e getti

Un buco nero supermassiccio che accresce è un **nucleo galattico attivo** (*active galactic nucleus*,
AGN); i più luminosi sono i **quasar**, che possono superare in splendore l'intera galassia ospite. Molti
lanciano **getti relativistici** perpendicolari al disco, flussi di plasma a velocità prossime a quella
della luce, probabilmente alimentati dall'energia di rotazione del buco nero attraverso il meccanismo di
Blandford-Znajek. Nella nostra galassia i **sistemi binari a raggi X** (*X-ray binaries*), in cui un buco
nero stellare strappa gas a una stella compagna, sono la versione in miniatura dello stesso fenomeno
(alcuni, con getti, sono chiamati **microquasar**).

## 10. Le osservazioni

Un buco nero non si vede, ma si vedono i suoi effetti. A dicembre 2026 le prove della loro esistenza
vengono da tre direzioni indipendenti: le orbite della materia, le onde gravitazionali e le immagini
dell'ombra.

### 10.1 Cygnus X-1, il primo candidato

Nel 1964 un razzo dotato di rivelatori a raggi X scoprì una sorgente intensa nella costellazione del
Cigno, Cygnus X-1. Dopo le osservazioni del satellite Uhuru (1971), che ne mostrarono la rapida
variabilità, nel 1972 Louise Webster e Paul Murdin, e indipendentemente Tom Bolton, identificarono la
controparte ottica: una supergigante blu (HDE 226868) che orbita ogni 5,6 giorni attorno a un compagno
invisibile. Dal moto della stella si ricavò una massa del compagno troppo grande per una stella di
neutroni: era il primo buco nero quasi certo. Nel 1974-75 Stephen Hawking e Kip Thorne fecero una
celebre scommessa, Hawking contro l'esistenza del buco nero (come "assicurazione" in caso di delusione);
nel 1990 Hawking ammise la sconfitta.

Misure di precisione pubblicate nel 2021 su *Science* (Miller-Jones e collaboratori), basate sulla
parallasse radio, hanno rivisto la distanza a circa 2,2 kiloparsec (circa 7.200 anni luce) e la massa del
buco nero a **circa 21 masse solari**, più del previsto, con uno spin quasi massimo.

Oggi si conoscono decine di buchi neri in sistemi binari a raggi X. La missione **Gaia** dell'ESA ne ha
trovati anche di "dormienti", che non accrescono e si rivelano solo dal moto della compagna: **Gaia BH1**
(2022), il più vicino noto, a circa 1.560 anni luce, e **Gaia BH3** (annunciato nell'aprile 2024), a circa
1.930 anni luce nell'Aquila, con **circa 33 masse solari**: il buco nero di origine stellare più massiccio
noto nella Via Lattea. È esattamente il metodo immaginato da Michell nel 1783.

### 10.2 I quasar e i nuclei galattici

L'idea che i quasar siano alimentati da buchi neri supermassicci si affermò negli anni Settanta e
Ottanta. La prova più nitida venne negli anni Novanta dalla galassia NGC 4258: radiotelescopi in
interferometria osservarono nubi di vapore acqueo che emettono come laser naturali (*maser*) disposte in un
disco che ruota attorno al centro con velocità perfettamente kepleriane. La massa al centro, circa 40
milioni di masse solari, è concentrata in una regione così piccola che nessun ammasso di stelle
potrebbe restare stabile: deve essere un buco nero.

### 10.3 Sagittarius A\* e le stelle S

Il caso più convincente di tutti è il centro della nostra galassia. Nel 1974 fu scoperta una sorgente
radio compatta, poi chiamata **Sagittarius A\*** (Sgr A\*). Dall'inizio degli anni Novanta due gruppi
indipendenti, quello di **Reinhard Genzel** (Max Planck Institute for Extraterrestrial Physics, con i
telescopi dell'ESO in Cile) e quello di **Andrea Ghez** (UCLA, con i telescopi Keck alle Hawaii),
seguono le orbite delle **stelle S**, che girano attorno al centro galattico. Per vedere attraverso la
polvere osservano nell'infrarosso, e per correggere la turbolenza dell'atmosfera hanno sviluppato
tecniche di ottica adattiva.

La protagonista è la stella **S2**, che compie un'orbita molto ellittica in circa 16 anni e al passaggio
più vicino, nel maggio 2018, si è avvicinata a circa 120 unità astronomiche (circa 17 ore luce) dal centro,
a una velocità superiore a 7.000 km/s, oltre il 2% della velocità della luce. Dalle orbite si ricava una
massa di circa **4,3 milioni di masse solari** concentrata in una regione più piccola dell'orbita di S2.
Lo strumento **GRAVITY** sul Very Large Telescope dell'ESO ha misurato nel 2018 il redshift
gravitazionale della luce di S2 e nel 2020 la **precessione di Schwarzschild** della sua orbita, entrambi
in accordo con la relatività generale. Il centro galattico dista circa 8,3 kiloparsec, circa 27.000 anni
luce.

Il **premio Nobel per la fisica 2020** è andato per metà a Roger Penrose, per aver dimostrato che la
formazione dei buchi neri è una previsione robusta della relatività generale, e per l'altra metà a
Genzel e Ghez, per la scoperta di un oggetto compatto supermassiccio al centro della galassia.

> [!note] Che cosa dimostrano davvero le stelle S
> Le orbite dimostrano che al centro della Via Lattea c'è una massa di milioni di soli in una regione
> poco più grande del Sistema solare, invisibile e senza stelle. Un buco nero è l'**unica spiegazione
> nota** compatibile con tutti i dati; le alternative (ammassi di oggetti oscuri, ipotetiche "stelle di
> bosoni") sono escluse o fortemente sfavorite, ma le orbite da sole non "vedono" l'orizzonte.

### 10.4 Le onde gravitazionali: LIGO, Virgo e KAGRA

Due buchi neri che orbitano l'uno attorno all'altro perdono energia emettendo **onde gravitazionali**
(*gravitational waves*), increspature dello spaziotempo previste da Einstein nel 1916 che viaggiano alla
velocità della luce. L'orbita si stringe, i buchi neri accelerano e alla fine si fondono in un unico buco
nero che vibra e si stabilizza (ringdown). Il segnale ha una forma caratteristica, il *chirp*: frequenza
e ampiezza crescono fino al picco, poi si spengono.

Gli interferometri **LIGO** (due rivelatori negli Stati Uniti, a Hanford e Livingston, con bracci di 4
km), **Virgo** (vicino a Pisa, a Cascina, bracci di 3 km) e **KAGRA** (in Giappone, sotterraneo e
criogenico) misurano variazioni nella lunghezza dei bracci più piccole di un millesimo del diametro di un
protone.

> [!example] GW150914, il primo segnale
> Il 14 settembre 2015 i due rivelatori LIGO registrarono, a 7 millisecondi di distanza, il segnale della
> fusione di due buchi neri di circa **36 e 29 masse solari**, a circa 1,3 miliardi di anni luce. Il buco
> nero finale aveva circa **62 masse solari** e spin $\chi \approx 0{,}67$: circa **3 masse solari** erano
> state convertite in onde gravitazionali in una frazione di secondo, con una potenza di picco superiore a
> quella di tutte le stelle dell'universo osservabile messe insieme. L'annuncio arrivò l'11 febbraio 2016.
> Fu la prima rivelazione diretta di onde gravitazionali e la prima osservazione di un sistema binario di
> buchi neri. Il **premio Nobel per la fisica 2017** fu assegnato a Rainer Weiss, Barry Barish e Kip Thorne.

Da allora i rivelatori hanno alternato periodi di osservazione (*observing runs*, O1, O2, O3, O4) a
periodi di miglioramento. Il quarto periodo, **O4**, iniziato il 24 maggio 2023, si è concluso il **18
novembre 2025**. Il catalogo **GWTC-5.0**, pubblicato il **26 maggio 2026**, copre i dati fino alla
seconda parte di O4 (gennaio 2025) e conta **390 eventi** confermati dal 2015, quasi tutti fusioni di
buchi neri; i dati della parte finale di O4 (O4c) erano attesi per la pubblicazione alla fine del 2026.
Alcuni eventi notevoli:

- **GW250114** (14 gennaio 2025): il segnale più forte mai registrato (rapporto segnale/rumore 76,9,
  quasi il doppio del precedente record), da due buchi neri quasi gemelli di circa 32 e 34 masse solari.
  Ha permesso il test più preciso della relatività generale con onde gravitazionali e la conferma del
  **teorema dell'area** di Hawking (paragrafo 11.1): l'area dell'orizzonte finale è maggiore della somma
  delle aree iniziali;
- **GW231123** (23 novembre 2023, annunciato nel luglio 2025): la fusione più massiccia osservata, con una
  massa totale stimata tra circa 190 e 265 masse solari e spin altissimi (circa 0,9 e 0,8). Le masse
  cadono probabilmente nel vuoto di instabilità di coppia, il che suggerisce fusioni gerarchiche;
- **GW241011** e **GW241110**: i loro spin suggeriscono buchi neri di "seconda generazione", nati da
  fusioni precedenti.

Secondo i piani della collaborazione aggiornati nella primavera 2026, i rivelatori erano in fase di
aggiornamento, con un periodo di osservazione intermedio di circa sei mesi previsto a cavallo tra la fine
del 2026 e il 2027 e il quinto periodo (O5) non prima della fine del 2027-2028, con un calendario in corso
di revisione.

> [!warning] Da verificare
> Le date del periodo di osservazione intermedio e di O5 sono cambiate più volte e le fonti consultate
> non concordano (fine estate, autunno o novembre 2026 per il periodo intermedio). Vanno controllate sulla
> pagina ufficiale dei piani di osservazione LIGO-Virgo-KAGRA.

Per i buchi neri supermassicci servono frequenze molto più basse. Le reti di **pulsar timing** (NANOGrav,
EPTA, PPTA e altre) hanno annunciato nel 2023 indizi di un **fondo di onde gravitazionali** a frequenze
di nanohertz, compatibile con l'insieme delle coppie di buchi neri supermassicci nell'universo. Il
rivelatore spaziale **LISA** dell'ESA, approvato nel 2024, dovrebbe essere lanciato verso la metà degli
anni Trenta e osservare fusioni di buchi neri da milioni di masse solari.

### 10.5 L'Event Horizon Telescope: le prime immagini

Per "vedere" l'ombra di un buco nero serve una risoluzione angolare enorme: decine di microsecondi d'arco.
L'**Event Horizon Telescope** (EHT) la ottiene collegando radiotelescopi sparsi su tutta la Terra con la
tecnica dell'**interferometria a lunghissima base** (*very long baseline interferometry*, VLBI): ogni
telescopio registra il segnale con orologi atomici, i dati vengono poi combinati con supercalcolatori, e
l'insieme si comporta come un telescopio virtuale grande quanto il pianeta. Osserva alla lunghezza d'onda
di 1,3 millimetri, alla quale il gas attorno al buco nero è abbastanza trasparente.

- **M87\*** (10 aprile 2019): la prima immagine di un buco nero, il supermassiccio al centro della galassia
  M87, a circa 55 milioni di anni luce, con una massa di circa **6,5 miliardi di masse solari**. I dati
  erano stati raccolti nell'aprile 2017 da otto osservatori; la collaborazione contava oltre 200
  ricercatori. L'immagine mostra un anello luminoso asimmetrico di circa 42 microsecondi d'arco attorno a
  una regione scura: più brillante nella parte in cui il gas si muove verso di noi (effetto Doppler
  relativistico). Nel 2021 fu pubblicata l'immagine in luce polarizzata, che mostra la struttura dei campi
  magnetici; nel 2024 quella dai dati del 2018, con un anello della stessa dimensione ma con il punto più
  brillante spostato, come previsto per un gas turbolento attorno a un orizzonte fisso.
- **Sagittarius A\*** (12 maggio 2022): l'immagine del buco nero della Via Lattea, anch'essa da dati del
  2017, opera di oltre 300 ricercatori di 80 istituti. Malgrado la massa mille volte minore, l'anello
  appare di dimensione simile, circa 52 microsecondi d'arco, perché Sgr A\* è circa duemila volte più vicino.
  È stato più difficile da ottenere perché il gas gli gira attorno in pochi minuti, mentre attorno a M87\*
  impiega giorni o settimane, e l'immagine cambia durante l'osservazione.
- **Variabilità di M87\***: confrontando le campagne del 2017, 2018 e 2021, nel settembre 2025 la
  collaborazione ha mostrato che la dimensione dell'anello resta costante, come previsto per un orizzonte
  di massa fissa, mentre la direzione della polarizzazione si è **invertita** tra il 2017 e il 2021, segno
  di campi magnetici turbolenti o di plasma interposto.
- **La campagna del 2026**: nella primavera 2026 la rete ha osservato M87\* circa due volte a settimana per
  circa due mesi (18 osservazioni), con l'obiettivo di ricostruire una sequenza temporale, un primo
  "filmato" dell'ambiente attorno al buco nero. Nel novembre 2026 è stata diffusa una prima immagine
  ricostruita da una singola osservazione di quattro minuti del 3 aprile 2026, che mostra l'anello e
  l'ombra centrale. Sempre nel novembre 2026 un gruppo indipendente ha riottenuto l'anello del 2019
  con una tecnica di ricostruzione diversa.

> [!tip] Le immagini di *Interstellar* e quelle vere
> Nel 2014 il team di effetti visivi di *Interstellar*, con Kip Thorne, aveva calcolato con il software
> DNGR l'aspetto di un buco nero rotante circondato da un disco sottile, ottenendo l'arco luminoso che
> sembra passare sopra e sotto il buco nero (è il retro del disco, deviato dalla gravità). Le immagini
> dell'EHT sono molto meno spettacolari per due motivi: la risoluzione è appena sufficiente a distinguere
> l'anello, e il gas attorno a M87\* e Sgr A\* non è un disco sottile ma un flusso caldo e rarefatto. Il
> confronto è discusso nella lezione [[interstellar|Interstellar]].

## 11. La termodinamica dei buchi neri e la radiazione di Hawking

### 11.1 Il teorema dell'area

Nel 1971 Hawking dimostrò che, in relatività generale classica e con energia positiva, l'**area
dell'orizzonte** di un buco nero **non può mai diminuire**: può solo crescere o restare uguale. Quando due
buchi neri si fondono, l'area dell'orizzonte finale è maggiore della somma delle aree iniziali, anche se
parte della massa se ne va in onde gravitazionali. È ciò che è stato verificato con GW250114.

L'analogia con il **secondo principio della termodinamica**, secondo cui l'**entropia** (*entropy*) di un
sistema isolato non diminuisce mai, è evidente. Inizialmente Hawking la considerava solo una somiglianza
formale.

### 11.2 Bekenstein: i buchi neri hanno entropia

Il dottorando di Wheeler **Jacob Bekenstein** prese l'analogia sul serio (1972-73) con un argomento
semplice. Se si getta una tazza di tè caldo in un buco nero, la sua entropia sembra sparire
dall'universo, e il secondo principio sarebbe violato. Per salvarlo, il buco nero stesso deve avere
un'entropia, che cresce quando inghiotte qualcosa: l'area dell'orizzonte era la candidata naturale.
Bekenstein propose una **seconda legge generalizzata** (*generalized second law*): la somma dell'entropia
ordinaria e dell'entropia dei buchi neri non diminuisce mai. (Per il significato di entropia e del secondo
principio si veda la lezione [[tenet|Tenet]].)

Nel 1973 Bardeen, Carter e Hawking formularono le **quattro leggi della meccanica dei buchi neri**, che
ricalcano quelle della termodinamica con la **gravità superficiale** $\kappa$ (l'accelerazione,
misurata da lontano, necessaria per restare fermi sull'orizzonte) al posto della temperatura e l'area al
posto dell'entropia:

| Legge | Termodinamica | Buchi neri |
|---|---|---|
| Zero | la temperatura è uniforme all'equilibrio | $\kappa$ è uniforme sull'orizzonte di un buco nero stazionario |
| Prima | $dE = T\,dS + \text{lavoro}$ | $dM = \frac{\kappa}{8\pi}\,dA + \Omega\, dJ + \Phi\, dQ$ (unità $G=c=1$) |
| Seconda | $dS \ge 0$ | $dA \ge 0$ |
| Terza | non si può raggiungere $T = 0$ in un numero finito di passi | non si può raggiungere $\kappa = 0$ (buco nero estremale) |

Qui $\Omega$ è la velocità angolare dell'orizzonte e $\Phi$ il potenziale elettrico. Il problema era che,
classicamente, un buco nero assorbe tutto e non emette nulla: la sua temperatura dovrebbe essere zero,
e allora l'analogia non poteva essere più di un'analogia.

### 11.3 Hawking: i buchi neri non sono neri

Nel 1973 Hawking visitò Mosca, dove Zel'dovich e Starobinsky gli spiegarono che, per la meccanica
quantistica, un buco nero rotante dovrebbe emettere particelle. Tentando di dimostrare che l'effetto
svaniva senza rotazione, Hawking trovò l'opposto: combinando la **teoria quantistica dei campi**
(*quantum field theory*) con lo spaziotempo curvo di un buco nero, dimostrò nel 1974 che **ogni** buco
nero emette radiazione termica, come un corpo nero, con temperatura:

$$T_H = \frac{\hbar c^3}{8 \pi G M k_B} \approx 6{,}2 \times 10^{-8}\ \text{K} \times \frac{M_\odot}{M}$$

dove $\hbar$ è la costante di Planck ridotta e $k_B$ la costante di Boltzmann. A parole: la temperatura è
**inversamente proporzionale alla massa**. Un buco nero di una massa solare ha circa 60 miliardesimi di
kelvin, molto più freddo della radiazione cosmica di fondo (2,7 K): oggi assorbe più di quanto emette e
cresce. Solo un buco nero di meno di circa $4{,}5 \times 10^{22}$ kg (poco più della metà della massa
della Luna, con un orizzonte di circa 0,07 mm) è più caldo dell'universo che lo circonda.

L'immagine divulgativa, usata dallo stesso Hawking, è quella di coppie di particelle virtuali che nascono
dal vuoto vicino all'orizzonte: una cade dentro con energia negativa, l'altra sfugge. È una metafora
utile ma imprecisa: il calcolo vero mostra che il concetto stesso di "vuoto" e di "particella" dipende
dall'osservatore in uno spaziotempo curvo, e che lo stato quantistico che per chi cade è vuoto appare,
per chi resta lontano, come un bagno termico. Un effetto strettamente legato è l'**effetto Unruh**: un
osservatore accelerato nel vuoto percepisce una radiazione termica.

Con la temperatura fissata, la prima legge fissa anche l'entropia, l'**entropia di Bekenstein-Hawking**:

$$S_{BH} = \frac{k_B c^3 A}{4 G \hbar} = \frac{k_B A}{4\, \ell_P^2}$$

dove $A$ è l'area dell'orizzonte e $\ell_P = \sqrt{G\hbar/c^3} \approx 1{,}6 \times 10^{-35}$ m la lunghezza di
Planck. A parole: l'entropia è un quarto dell'area dell'orizzonte misurata in "mattonelle" di Planck.

> [!example] Esempio: quanta entropia
> Per un buco nero di una massa solare $A = 4\pi r_s^2 \approx 1{,}1 \times 10^8$ m², e $S_{BH}/k_B \approx
> 10^{77}$. Il Sole, come stella, ha un'entropia di circa $10^{58}\,k_B$: collassando in un buco nero la sua
> entropia aumenterebbe di circa 19 ordini di grandezza. Il buco nero di Sgr A\*, con $S/k_B \sim 10^{90}$,
> da solo ha molta più entropia di tutte le stelle dell'universo osservabile messe insieme. I buchi neri sono gli
> oggetti con la massima entropia possibile per le loro dimensioni.

Che l'entropia sia proporzionale all'**area** e non al **volume**, come per qualunque sistema ordinario,
è uno degli indizi più profondi sulla gravità quantistica: ha ispirato il **principio olografico**
(*holographic principle*, 't Hooft e Susskind, anni Novanta), secondo cui l'informazione contenuta in una
regione di spazio è codificata sul suo bordo. Nel 1996 Strominger e Vafa, nella teoria delle stringhe,
riuscirono a "contare" gli stati microscopici di una classe particolare di buchi neri ritrovando
esattamente $A/4$.

### 11.4 L'evaporazione

Un buco nero che emette radiazione perde massa; perdendo massa si scalda ed emette più in fretta: il
processo accelera fino a una fine esplosiva. Il tempo di evaporazione, considerando solo l'emissione di
fotoni, è

$$t_{ev} = \frac{5120\,\pi\, G^2 M^3}{\hbar c^4} \approx 2 \times 10^{67}\ \text{anni} \times \left(\frac{M}{M_\odot}\right)^3$$

Cresce con il cubo della massa: per un buco nero stellare è inimmaginabilmente più lungo dell'età
dell'universo (circa $1{,}4 \times 10^{10}$ anni), e in ogni caso un buco nero stellare non evaporerà
finché l'universo non si sarà raffreddato sotto la sua temperatura. Solo buchi neri primordiali di circa
$5 \times 10^{11}$ kg avrebbero un tempo di vita pari all'età dell'universo (paragrafo 8.5).

La radiazione di Hawking dei buchi neri astrofisici è troppo debole per essere misurata. Ne sono state
però studiate versioni **analoghe** in laboratorio: in un fluido che scorre più veloce del suono si forma
un "orizzonte acustico" da cui le onde sonore non possono risalire. Nel 2016 e negli anni seguenti il
gruppo di Jeff Steinhauer al Technion ha riportato l'osservazione dell'analogo quantistico della radiazione
di Hawking, con la sua temperatura, in condensati di Bose-Einstein. Gli esperimenti confermano che il
meccanismo matematico funziona, non che i buchi neri veri lo seguano.

## 12. Il paradosso dell'informazione

### 12.1 Il problema

In meccanica quantistica l'evoluzione di un sistema isolato è **unitaria** (*unitary*): l'informazione
sullo stato iniziale non si perde mai, anche se si mescola in modo inestricabile. Bruciare un libro lo
rende illeggibile, ma in linea di principio, misurando con precisione infinita il fumo, la cenere e la
luce, si potrebbe ricostruirne il testo.

Nel 1976 Hawking sostenne che con i buchi neri non è così. La radiazione di Hawking è **termica**: secondo
il suo calcolo dipende solo da massa, spin e carica, non da ciò che è caduto dentro. Se il buco nero
evapora completamente, di un'enciclopedia e di un uguale peso di sabbia resta la stessa radiazione.
L'informazione sarebbe **distrutta**, e la meccanica quantistica violata. Questo è il **paradosso
dell'informazione dei buchi neri** (*black hole information paradox*).

Il problema è sottile, perché le alternative sembrano tutte costose:

- l'informazione si **perde** davvero (posizione iniziale di Hawking), e la meccanica quantistica va
  modificata;
- l'informazione **esce** con la radiazione, codificata in correlazioni sottili; ma allora sembra
  violarsi qualcosa di sacro della relatività generale, cioè che l'orizzonte sia un luogo tranquillo per
  chi cade, o il fatto che l'informazione non possa essere copiata (*no-cloning*);
- l'informazione **resta** in un residuo microscopico (*remnant*) quando l'evaporazione si ferma vicino
  alla scala di Planck; ma oggetti minuscoli capaci di contenere informazione arbitraria creano altri
  problemi.

### 12.2 La curva di Page e la complementarità

Nel 1993 Don Page mostrò che, se l'evaporazione è unitaria, l'entropia di entanglement della radiazione
deve prima crescere e poi, a partire da circa metà della vita del buco nero (il **tempo di Page**),
diminuire fino a zero: la **curva di Page** (*Page curve*). Il calcolo di Hawking dava invece una crescita
continua. Riprodurre la curva di Page con un calcolo di gravità è diventato il criterio per dire che il
paradosso è risolto.

Negli anni Novanta Susskind, Thorlacius e Uglum proposero la **complementarità dei buchi neri**: per chi
resta fuori l'informazione resta su una membrana appena sopra l'orizzonte e viene riemessa, per chi cade
attraversa l'orizzonte senza notare nulla, e le due descrizioni non sono mai confrontabili da un singolo
osservatore. La corrispondenza **AdS/CFT** di Maldacena (1997), che descrive certi universi con gravità
come teorie quantistiche ordinarie (unitarie) sul loro bordo, convinse la maggior parte dei teorici che
l'informazione in qualche modo si conserva. Nel 2004, a Dublino, Hawking cambiò idea pubblicamente e
pagò la scommessa fatta nel 1997 con John Preskill (Kip Thorne, che stava con Hawking, non si dichiarò
convinto).

### 12.3 Firewall, isole e wormhole di replica

Nel 2012 Almheiri, Marolf, Polchinski e Sully (AMPS) mostrarono che le ipotesi della complementarità
sono in tensione: se l'informazione esce e la meccanica quantistica vale, allora chi attraversa
l'orizzonte di un buco nero "vecchio" dovrebbe incontrare un **firewall**, un muro di particelle
energetiche, contro il principio di equivalenza. La proposta suscitò un lungo dibattito e idee come
**ER = EPR** (Maldacena e Susskind, 2013), secondo cui le particelle entangled sono collegate da
microscopici ponti di Einstein-Rosen.

La svolta più discussa è del 2019. Due gruppi (Penington; Almheiri, Engelhardt, Marolf e Maxfield; e
poi Almheiri, Hartman, Maldacena, Shaghoulian e Tajdini, e Penington, Shenker, Stanford e Yang) hanno
mostrato che, calcolando l'entropia della radiazione con le regole della gravità quantistica
semiclassica, compaiono contributi da **"isole"** (*islands*): regioni dentro il buco nero che, dopo il
tempo di Page, vanno considerate parte della radiazione stessa. Le geometrie responsabili sono chiamate
**wormhole di replica** (*replica wormholes*). Il risultato riproduce la curva di Page.

> [!warning] Una questione aperta
> A dicembre 2026 il paradosso non è considerato chiuso. I calcoli con le isole sono ben stabiliti in
> modelli semplificati, soprattutto in universi anti-de Sitter e in due dimensioni, e convincono molti
> teorici che l'informazione esca dal buco nero. Ma mostrano **che** la curva di Page si ottiene, non
> **come** l'informazione venga concretamente trasferita nella radiazione; alcuni autori contestano le
> ipotesi delle derivazioni e la loro validità per buchi neri realistici in uno spaziotempo come il
> nostro. Non esiste alcuna verifica sperimentale.

## 13. Questioni aperte

A dicembre 2026, le principali domande aperte sui buchi neri sono:

- **Che cosa c'è al centro?** La singolarità segnala il limite della relatività generale; la gravità
  quantistica (stringhe, gravità quantistica a loop, altre proposte) dovrebbe sostituirla, ma non c'è
  consenso né prova.
- **L'informazione esce, e come?** Il problema del capitolo 12, collegato alla natura microscopica
  dell'entropia di Bekenstein-Hawking.
- **Come sono nati i supermassicci così presto?** Semi leggeri o pesanti, crescita super-Eddington,
  natura dei "piccoli punti rossi": JWST sta producendo dati più in fretta di quanto le teorie riescano a
  interpretarli.
- **I buchi neri sono davvero di Kerr?** Possibili deviazioni (oggetti esotici senza orizzonte,
  "echi" dopo il ringdown, strutture quantistiche vicino all'orizzonte) sono cercate nelle onde
  gravitazionali e nelle immagini; finora nessuna è stata trovata.
- **Esistono buchi neri primordiali?** E costituiscono una parte della materia oscura?
- **Da dove vengono i buchi neri che si fondono?** Sistemi binari isolati, ammassi stellari, dischi di
  nuclei galattici attivi: la distribuzione di masse e spin dei 390 eventi catalogati comincia a dare
  risposte statistiche.

Gli strumenti dei prossimi anni (i periodi di osservazione di LIGO-Virgo-KAGRA, LISA, i rivelatori di
terza generazione Einstein Telescope, per cui l'Italia ha candidato la Sardegna, e Cosmic Explorer, l'EHT
di nuova generazione e i telescopi spaziali) sono costruiti in buona parte attorno a queste domande.

## Fraintendimenti comuni

**"I buchi neri risucchiano tutto come aspirapolveri cosmici."** No. A grande distanza un buco nero
attrae esattamente come qualunque altro corpo della stessa massa (teorema di Birkhoff). Se il Sole
diventasse un buco nero di una massa solare, l'orbita della Terra non cambierebbe. Gli effetti speciali si
manifestano solo a pochi raggi di Schwarzschild: per finirci dentro bisogna perdere quasi tutto il
proprio momento angolare, e infatti cadere nel Sole o in un buco nero è difficilissimo.

**"Un buco nero è un buco, un'apertura verso altro."** È una regione dello spaziotempo, non un foro in
una superficie. Il nome è una metafora.

**"Un buco nero è un oggetto infinitamente denso."** Infinita sarebbe, nella relatività generale
classica, la curvatura nella singolarità, che quasi certamente non descrive la fisica reale. Il buco nero
come oggetto ha una massa finita e un orizzonte di dimensioni finite; la densità media entro l'orizzonte
di un supermassiccio può essere inferiore a quella dell'acqua o dell'aria.

**"L'orizzonte è una superficie fisica, un muro."** L'orizzonte è un confine causale, non un oggetto. Per
un buco nero grande, chi lo attraversa non nota nulla di locale (la questione del firewall riguarda
ipotesi di gravità quantistica non verificate).

**"Si vede un oggetto cadere nel buco nero."** Da lontano lo si vede rallentare, arrossarsi e spegnersi
avvicinandosi all'orizzonte, senza mai vederlo entrare. Non significa che l'oggetto "resti sospeso": per
lui l'attraversamento avviene in un tempo finito.

**"Le immagini dell'EHT mostrano l'orizzonte degli eventi."** Mostrano la luce del gas caldo attorno al
buco nero, deviata dalla gravità, e una regione centrale scura legata all'**ombra**, che è circa 2,5 volte
più grande dell'orizzonte. L'orizzonte in sé non emette nulla e non si può fotografare.

**"I buchi neri vivono per sempre."** Per la radiazione di Hawking evaporano, anche se per un buco nero
stellare ci vogliono più di $10^{67}$ anni.

**"La radiazione di Hawking è stata osservata."** Non da buchi neri astrofisici: è troppo debole. Sono
stati osservati in laboratorio i suoi **analoghi** in fluidi e condensati.

**"Il Large Hadron Collider potrebbe creare un buco nero che inghiotte la Terra."** In alcune teorie
speculative con dimensioni extra, l'LHC potrebbe produrre buchi neri microscopici, che evaporerebbero
istantaneamente. Le analisi di sicurezza del CERN (2008) hanno osservato inoltre che i raggi cosmici
producono da miliardi di anni collisioni molto più energetiche sulla Terra, sul Sole e sulle stelle di
neutroni, senza conseguenze. Nessun buco nero è stato prodotto all'LHC.

**"Dentro un buco nero si va in un altro universo o si viaggia nel tempo."** La soluzione di Schwarzschild
eterna contiene un **ponte di Einstein-Rosen** (1935) verso un'altra regione, e la soluzione di Kerr ideale
contiene regioni ancora più strane oltre l'orizzonte interno; ma in un buco nero nato dal collasso di una
stella queste parti non esistono o sono instabili. I **wormhole** attraversabili richiederebbero materia con
energia negativa in quantità non note in natura. Il "buco bianco", inverso temporale del buco nero, è una
soluzione matematica senza riscontri osservativi.

**"Wheeler ha inventato il nome."** Lo ha reso famoso; il termine circolava già nel 1963-64, e chi l'abbia
coniato non si sa.

**"Michell e Laplace avevano previsto i buchi neri."** Avevano previsto corpi così massicci da trattenere
la luce in un quadro newtoniano: un'idea notevole e con lo stesso raggio critico, ma fisicamente diversa
(nella loro teoria la luce sale e ricade, e un osservatore vicino potrebbe vederla).

## Riepilogo

1. Un buco nero è una regione dello spaziotempo da cui nessun segnale può raggiungere l'esterno; il suo
   confine è l'orizzonte degli eventi.
2. L'idea nasce con le stelle oscure di Michell (1783) e Laplace (1796); la versione relativistica con la
   soluzione di Schwarzschild (1916). Chandrasekhar (1930-35) e Oppenheimer-Snyder (1939) mostrarono che le
   stelle massicce possono collassare; Finkelstein, Kerr, Penrose, Wheeler e Hawking ne fecero negli anni
   Sessanta e Settanta un oggetto centrale della fisica.
3. In relatività generale la gravità è curvatura dello spaziotempo; vicino a un buco nero i coni di luce si
   inclinano finché, dentro l'orizzonte, tutti i futuri portano verso il centro.
4. Il raggio di Schwarzschild $r_s = 2GM/c^2$ vale circa 3 km per massa solare; la densità media diminuisce
   con il quadrato della massa. La sfera fotonica è a $1{,}5\,r_s$, l'ultima orbita stabile a $3\,r_s$,
   l'ombra appare con un raggio di circa $2{,}6\,r_s$.
5. All'orizzonte nulla di locale accade a chi cade; da lontano lo si vede rallentare e spegnersi. Le forze
   di marea sono letali all'orizzonte dei buchi neri piccoli, trascurabili per i supermassicci.
6. I teoremi di Penrose rendono le singolarità inevitabili in relatività generale; la censura cosmica,
   non dimostrata, afferma che sono sempre nascoste dietro un orizzonte.
7. I buchi neri reali ruotano (soluzione di Kerr): attorno all'orizzonte c'è l'ergosfera, da cui si può
   estrarre fino al 29% della massa come energia di rotazione; è probabilmente l'origine dei getti.
8. Per il teorema no-hair un buco nero stazionario è descritto solo da massa, momento angolare e carica.
9. I buchi neri nascono dal collasso delle stelle oltre il limite TOV, crescono per accrescimento e
   fusioni; l'origine dei supermassicci, che JWST trova già nell'universo giovane, è un problema aperto; i
   primordiali restano ipotetici.
10. L'accrescimento converte in radiazione fino a decine di punti percentuali della massa, molto più della
    fusione nucleare: alimenta quasar e binarie a raggi X.
11. Le prove osservative sono di tre tipi: orbite (Cygnus X-1, Gaia BH3, le stelle S attorno a Sgr A\*,
    Nobel 2020), onde gravitazionali (GW150914, Nobel 2017; 390 eventi nel catalogo GWTC-5.0 di maggio
    2026) e immagini dell'ombra (M87\* nel 2019, Sgr A\* nel 2022, campagna di monitoraggio del 2026).
12. I buchi neri hanno un'entropia proporzionale all'area dell'orizzonte e, per la meccanica quantistica,
    una temperatura inversamente proporzionale alla massa: emettono radiazione di Hawking ed evaporano.
13. Il paradosso dell'informazione chiede se l'evaporazione distrugga l'informazione; i calcoli con le
    isole (2019) riproducono la curva di Page, ma la questione non è chiusa a dicembre 2026.

## Glossario

- **Buco nero** (*black hole*): regione dello spaziotempo da cui nessun segnale può raggiungere
  osservatori lontani.
- **Orizzonte degli eventi** (*event horizon*): il confine di un buco nero; superficie oltre la quale
  nessun segnale può uscire.
- **Orizzonte apparente** (*apparent horizon*): bordo esterno della regione di superfici intrappolate;
  definizione locale dell'orizzonte.
- **Raggio di Schwarzschild** (*Schwarzschild radius*): $r_s = 2GM/c^2$, raggio dell'orizzonte di un buco
  nero non rotante.
- **Singolarità** (*singularity*): luogo in cui lo spaziotempo è geodeticamente incompleto e la curvatura,
  nei casi noti, diverge; la relatività generale cessa di valere.
- **Superficie intrappolata** (*trapped surface*): superficie chiusa da cui anche la luce diretta verso
  l'esterno converge.
- **Censura cosmica** (*cosmic censorship*): congettura di Penrose secondo cui le singolarità realistiche
  sono nascoste da un orizzonte.
- **Cono di luce** (*light cone*): l'insieme dei raggi di luce che partono da un evento; delimita i futuri
  possibili.
- **Tempo proprio** (*proper time*): il tempo misurato da un orologio lungo la propria traiettoria.
- **Geodetica** (*geodesic*): traiettoria di un corpo in caduta libera nello spaziotempo curvo.
- **Redshift gravitazionale** (*gravitational redshift*): diminuzione della frequenza della luce che
  risale da un campo gravitazionale.
- **Sfera fotonica** (*photon sphere*): superficie a $1{,}5\,r_s$ dove la luce può orbitare (in modo
  instabile) attorno a un buco nero di Schwarzschild.
- **Ultima orbita circolare stabile** (*innermost stable circular orbit*, ISCO): orbita circolare stabile
  più vicina al buco nero; $3\,r_s$ senza rotazione.
- **Ombra** (*shadow*): regione scura apparente attorno a un buco nero, circa 2,5 volte più grande
  dell'orizzonte.
- **Forza di marea** (*tidal force*): differenza di attrazione gravitazionale tra punti diversi di un
  corpo; causa la spaghettificazione.
- **Buco nero di Kerr** (*Kerr black hole*): buco nero rotante.
- **Parametro di spin** (*spin parameter*): $\chi = cJ/(GM^2)$, tra 0 (fermo) e 1 (estremale).
- **Trascinamento dei sistemi di riferimento** (*frame dragging*): trascinamento dello spaziotempo
  attorno a un corpo rotante (effetto Lense-Thirring).
- **Ergosfera** (*ergosphere*): regione attorno a un buco nero rotante dove nulla può restare fermo; da qui
  si può estrarre energia.
- **Processo di Penrose** (*Penrose process*): meccanismo di estrazione di energia di rotazione
  dall'ergosfera.
- **Meccanismo di Blandford-Znajek** (*Blandford-Znajek process*): estrazione elettromagnetica
  dell'energia di rotazione; probabile motore dei getti.
- **Teorema no-hair** (*no-hair theorem*): un buco nero stazionario è descritto solo da massa, momento
  angolare e carica.
- **Modi quasi-normali** (*quasinormal modes*): oscillazioni smorzate di un buco nero perturbato; la fase
  del segnale gravitazionale che le contiene è il *ringdown*.
- **Limite di Chandrasekhar** (*Chandrasekhar limit*): massa massima di una nana bianca, circa 1,4 masse
  solari.
- **Limite di Tolman-Oppenheimer-Volkoff** (*TOV limit*): massa massima di una stella di neutroni, circa
  2-2,5 masse solari.
- **Pressione di degenerazione** (*degeneracy pressure*): pressione quantistica dovuta al principio di
  esclusione di Pauli.
- **Buco nero supermassiccio** (*supermassive black hole*): buco nero da centinaia di migliaia a miliardi
  di masse solari, al centro delle galassie.
- **Buco nero primordiale** (*primordial black hole*): ipotetico buco nero nato nell'universo primordiale.
- **Collasso diretto** (*direct collapse*): formazione ipotetica di un buco nero pesante da una nube di gas
  senza passare per le stelle.
- **Disco di accrescimento** (*accretion disk*): disco di gas in rotazione che spiraleggia verso un oggetto
  compatto.
- **Limite di Eddington** (*Eddington limit*): luminosità alla quale la pressione di radiazione bilancia la
  gravità.
- **Nucleo galattico attivo** (*active galactic nucleus*, AGN): buco nero supermassiccio che accresce;
  i più luminosi sono i quasar.
- **Onde gravitazionali** (*gravitational waves*): increspature dello spaziotempo che si propagano alla
  velocità della luce.
- **Interferometria a lunghissima base** (*very long baseline interferometry*, VLBI): tecnica che combina
  radiotelescopi lontani in un telescopio virtuale.
- **Gravità superficiale** (*surface gravity*): $\kappa$, accelerazione (vista da lontano) necessaria per
  restare sull'orizzonte; ha il ruolo della temperatura.
- **Teorema dell'area** (*area theorem*): classicamente l'area dell'orizzonte non diminuisce mai.
- **Entropia di Bekenstein-Hawking** (*Bekenstein-Hawking entropy*): $S = k_B A / (4\ell_P^2)$.
- **Radiazione di Hawking** (*Hawking radiation*): radiazione termica emessa dai buchi neri per effetti
  quantistici.
- **Principio olografico** (*holographic principle*): ipotesi secondo cui l'informazione di una regione è
  codificata sul suo bordo.
- **Paradosso dell'informazione** (*information paradox*): conflitto tra l'evaporazione termica dei buchi
  neri e la conservazione dell'informazione in meccanica quantistica.
- **Curva di Page** (*Page curve*): andamento dell'entropia della radiazione di Hawking previsto da
  un'evaporazione unitaria.
- **Isola** (*island*): regione interna al buco nero che, nei calcoli del 2019, contribuisce all'entropia
  della radiazione.

## Lezioni correlate

- [[interstellar|Interstellar]]: Gargantua, il buco nero rotante del film, la dilatazione del tempo sul pianeta di
  Miller, il renderer DNGR e il confronto con le immagini dell'EHT.
- [[tenet|Tenet]]: l'entropia e il secondo principio della termodinamica, alla base della termodinamica dei buchi
  neri (capitolo 11).
- [[relativita-generale|Relatività generale]]: lezione non ancora scritta, che svilupperebbe in dettaglio i fondamenti del
  capitolo 3.
- [[onde-gravitazionali|Onde gravitazionali]]: lezione non ancora scritta, sulla fisica e la tecnologia dei rivelatori.
- [[stelle-di-neutroni|Stelle di neutroni]]: lezione non ancora scritta, sull'altro possibile resto del collasso stellare.

## Per approfondire

- **Kip S. Thorne**, *Buchi neri e salti temporali* (*Black Holes and Time Warps*, 1994): la storia dei
  buchi neri raccontata da uno dei protagonisti, con le idee spiegate senza formule. La lettura divulgativa
  migliore sull'argomento.
- **Kip S. Thorne**, *La scienza di Interstellar* (2014): fisica dei buchi neri rotanti e dei wormhole
  attraverso il film.
- **Stephen Hawking**, *Dal big bang ai buchi neri* (*A Brief History of Time*, 1988): classico
  divulgativo, utile per il punto di vista di Hawking, superato su alcuni punti (l'informazione).
- **James B. Hartle**, *Gravity: An Introduction to Einstein's General Relativity* (2003): manuale
  universitario introduttivo, che arriva presto ai buchi neri con matematica minima.
- **Sean M. Carroll**, *Spacetime and Geometry* (2004; disponibili gratuitamente anche le sue dispense
  *Lecture Notes on General Relativity*, 1997): il manuale di riferimento per un corso di relatività
  generale.
- **Charles Misner, Kip Thorne, John Wheeler**, *Gravitation* (1973): il classico enciclopedico.
- **Robert M. Wald**, *General Relativity* (1984): più matematico; capitoli fondamentali su singolarità,
  buchi neri e teoria quantistica dei campi in spaziotempo curvo.
- **Almheiri, Hartman, Maldacena, Shaghoulian, Tajdini**, "The entropy of Hawking radiation", *Reviews
  of Modern Physics* (2021): rassegna avanzata sul paradosso dell'informazione e le isole.
- I siti dell'**Event Horizon Telescope** e di **LIGO** pubblicano sintesi divulgative di ogni risultato
  ("science summaries" per ogni articolo LIGO, tradotte anche in italiano).

## Fonti

**Testi e articoli accademici**
- J. Montgomery, W. Orchiston, I. Whittingham, "Michell, Laplace and the Origin of the Black Hole
  Concept", *Journal of Astronomical History and Heritage* 12, 2009.
  https://articles.adsabs.harvard.edu/pdf/2009JAHH...12...90M
- LIGO Scientific Collaboration e Virgo Collaboration, "Properties of the Binary Black Hole Merger
  GW150914", *Physical Review Letters* 116, 2016. https://arxiv.org/abs/1602.03840
- LIGO-Virgo-KAGRA, "GW231123: a Binary Black Hole Merger with Total Mass 190-265 M⊙", 2025.
  https://arxiv.org/abs/2507.08219
- LIGO-Virgo-KAGRA, "Observation of Gravitational Waves from the Coalescence of a 2.5-4.5 M⊙ Compact
  Object and a Neutron Star" (GW230529), 2024. https://arxiv.org/abs/2404.04248
- J. C. A. Miller-Jones et al., "Cygnus X-1 contains a 21-solar mass black hole: Implications for
  massive star winds", *Science* 371, 2021. https://arxiv.org/abs/2102.09091
- GRAVITY Collaboration, "Detection of the Schwarzschild precession in the orbit of the star S2 near the
  Galactic centre massive black hole", *Astronomy & Astrophysics* 636, L5, 2020.
  https://arxiv.org/abs/2004.07187
- GRAVITY Collaboration, "Mass distribution in the Galactic Center based on interferometric
  astrometry of multiple stellar orbits", *Astronomy & Astrophysics*, 2022. https://arxiv.org/abs/2112.07478
- P. Natarajan et al., "First Detection of an Over-Massive Black Hole Galaxy UHZ1: Evidence for Heavy
  Black Hole Seed Formation from Direct Collapse", *Astrophysical Journal Letters*, 2024.
  https://arxiv.org/abs/2308.02654
- "Revisiting the Claim for a Direct-Collapse Black Hole in UHZ1 at z=10.05", *Astrophysical Journal*,
  2026. https://arxiv.org/abs/2603.24893
- "Little Red Dots host Black Hole Stars: A unified family of gas-reddened AGN revealed by JWST/NIRSpec
  spectroscopy", 2025. https://arxiv.org/abs/2511.21820
- B. Carr, F. Kühnel, "Primordial Black Holes as Dark Matter Candidates", *SciPost Physics Lecture Notes*
  48, 2022. https://arxiv.org/abs/2110.02821
- B. Carr, K. Kohri, Y. Sendouda, J. Yokoyama, "Constraints on Primordial Black Holes", *Reports on
  Progress in Physics*, 2021. https://arxiv.org/abs/2002.12778
- A. Almheiri, T. Hartman, J. Maldacena, E. Shaghoulian, A. Tajdini, "Replica Wormholes and the Entropy
  of Hawking Radiation", *JHEP*, 2020. https://arxiv.org/abs/1911.12333
- A. Almheiri, T. Hartman, J. Maldacena, E. Shaghoulian, A. Tajdini, "The entropy of Hawking radiation",
  *Reviews of Modern Physics* 93, 2021. https://arxiv.org/abs/2006.06872
- "A comprehensive survey of Schwarzschild's original papers", 2023. https://arxiv.org/abs/2312.01865
- E. Riojas, preprint critico sulla derivazione della curva di Page con le isole in gravità standard,
  2026. https://arxiv.org/abs/2602.06543

**Opere di riferimento e storia della scienza**
- J. J. O'Connor, E. F. Robertson, "The development of the 'black hole' concept", *MacTutor History of
  Mathematics*, University of St Andrews. https://mathshistory.st-andrews.ac.uk/HistTopics/Black_Holes/
- APS News, "November 27, 1783: John Michell anticipates black holes", 2009.
  https://www.aps.org/apsnews/2009/11/1783-john-michell-black-holes
- The Collected Papers of Albert Einstein, vol. 8, corrispondenza con K. Schwarzschild (dicembre 1915),
  Princeton University Press. https://einsteinpapers.press.princeton.edu/vol8-trans/197
- T. Siegfried, "50 years later, it's hard to say who named black holes", *Science News*, 2017.
  https://www.sciencenews.org/blog/context/50-years-later-its-hard-say-who-named-black-holes
- Wikipedia, voci "Black hole" e "Hawking radiation" (consultate come punto di partenza).
  https://en.wikipedia.org/wiki/Black_hole · https://en.wikipedia.org/wiki/Hawking_radiation

**Enti di ricerca e collaborazioni**
- LIGO Scientific Collaboration, "GWTC-5.0: Updating the catalog with observations from the second part
  of the fourth LIGO-Virgo-KAGRA observing run" (sintesi scientifica), maggio 2026.
  https://ligo.org/science-summaries/o4b_catalog_omnibus/
- LIGO Caltech, comunicato del 26 maggio 2026 sul catalogo GWTC-5.0.
  https://www.ligo.caltech.edu/news/ligo20260526
- LIGO-Virgo-KAGRA, comunicati sulla conclusione di O4 (18 novembre 2025) e piani di osservazione.
  https://www.ligo.caltech.edu/news/ligo20251118 · https://observing.docs.ligo.org/plan/
- Max Planck Institute for Gravitational Physics (AEI), "The first binary black hole merger observed by
  LIGO". https://www.aei.mpg.de/168249/the-first-binary-black-hole-merger-observed-by-ligo
- ESO, "Astronomers Capture First Image of a Black Hole" (eso1907), 10 aprile 2019.
  https://www.eso.org/public/news/eso1907/
- ESO, "Astronomers reveal first image of the black hole at the heart of our galaxy" (eso2208), 12 maggio
  2022. https://www.eso.org/public/news/eso2208-eht-mw/
- Event Horizon Telescope, "New EHT Images Reveal Unexpected Polarization Flips at M87\*", settembre 2025.
  https://eventhorizontelescope.org/new-eht-images-reveal-unexpected-polarization-flips-at-m87
- IRAM, "From Years to Months: A New Era for Black Hole Imaging", 19 novembre 2026.
  https://iram-institute.org/newsroom/general/from-years-to-months-a-new-era-for-black-hole-imaging/
- ESA, "Sleeping giant surprises Gaia scientists" (Gaia BH3), aprile 2024.
  https://www.esa.int/Science_Exploration/Space_Science/Gaia/Sleeping_giant_surprises_Gaia_scientists
- Max Planck Institute for Extraterrestrial Physics, "Reinhard Genzel receives the Nobel Prize for
  Physics 2020". https://www.mpe.mpg.de/7509210/news_publication_15493117_transferred

**Divulgazione scientifica di qualità**
- Physics Today, "Nobel Prize in Physics honors research on black holes", 2020.
  https://physicstoday.aip.org/news/nobel-prize-in-physics-honors-research-on-black-holes
- MIT News, "Astronomers discover a brand-new type of astrophysical object: A black hole star", 2026.
  https://news.mit.edu/2026/astronomers-discover-brand-new-type-astrophysical-object-black-hole-star-0812
- Phys.org, "Independent technique validates landmark M87\* image", novembre 2026.
  https://phys.org/news/2026-11-independent-technique-validates-landmark-m87.html
