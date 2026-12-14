---
title: "PRNG"
description: "I generatori di numeri pseudocasuali dei computer: caso vero e pseudocaso, storia da von Neumann a PCG e xoshiro, generatori congruenziali lineari e su GF(2), Mersenne Twister, test statistici, distribuzioni e mescolamenti, generatori crittografici, casi di fallimento celebri e generatori usati dai linguaggi a dicembre 2026."
materia: informatica
tags: [prng, numeri-casuali, algoritmi, crittografia, simulazione, statistica]
livello: intermedio
creata: 2026-12-12
aggiornata: 2026-12-12
prerequisiti: []
---

> [!abstract] In sintesi
> Un computer è una macchina deterministica: con gli stessi dati fa sempre la stessa cosa. Eppure
> videogiochi, simulazioni scientifiche, statistica e crittografia hanno bisogno di numeri "a caso".
> La soluzione quasi universale è il **generatore di numeri pseudocasuali** (*pseudorandom number
> generator*, PRNG): un algoritmo che, partendo da un piccolo numero iniziale (il **seme**), produce
> una sequenza lunghissima di numeri che *sembrano* casuali pur essendo interamente determinati.
> La lezione spiega come funzionano, come si è arrivati ai generatori moderni, come si verifica
> che siano "abbastanza casuali", perché per la sicurezza ne servono di speciali (i CSPRNG) e quali
> disastri reali sono nati da generatori sbagliati.

## Perché è importante

Quando nel 1946 a Los Alamos si cominciarono a usare i primi calcolatori elettronici per simulare
il comportamento dei neutroni nelle armi nucleari con il **metodo Monte Carlo**, ci si trovò di
fronte a un problema pratico: servivano milioni di numeri casuali, e servivano velocemente. Lanciare
dadi era impensabile, leggere tabelle stampate troppo lento, e i dispositivi fisici dell'epoca erano
lenti e difettosi. La risposta fu calcolare i numeri con una formula. Da allora quasi tutti i numeri
"casuali" che un computer usa sono numeri calcolati.

Oggi i PRNG stanno dappertutto, spesso senza che ce ne accorgiamo:

- nelle **simulazioni** scientifiche e finanziarie (Monte Carlo per la fisica delle particelle, il
  clima, il prezzo delle opzioni, l'affidabilità di un ponte);
- nella **statistica** e nell'**apprendimento automatico**: campionamento, bootstrap, inizializzazione
  dei pesi delle reti neurali, mescolamento dei dati di addestramento, campionamento del testo nei
  modelli linguistici (vedi [[storia-degli-llm|Storia degli LLM]]);
- nei **videogiochi**: danni critici, bottini, mappe generate proceduralmente;
- negli **algoritmi randomizzati**: quicksort con pivot casuale, tabelle hash, test di primalità;
- nella **crittografia**: chiavi, password temporanee, token di sessione, numeri monouso (*nonce*).

In tutti questi usi la qualità del generatore conta, ma in modi diversi. Una simulazione vuole
numeri statisticamente indistinguibili dal caso e riproducibili; la crittografia vuole numeri
**imprevedibili** anche per un avversario intelligente. Confondere le due esigenze è uno degli errori
più frequenti e più costosi dell'informatica, come vedremo nel capitolo 8.

## Prerequisiti

- **Aritmetica modulare**: "$a \bmod m$" è il resto della divisione di $a$ per $m$ (es. $17 \bmod 5 = 2$).
  È l'aritmetica dell'orologio: dopo il 12 si ricomincia da 1.
- **Numeri binari** e operazioni sui bit: XOR ($\oplus$, vale 1 se i due bit sono diversi),
  scorrimento (*shift*) a sinistra e a destra ($\ll$, $\gg$).
- Nozioni elementari di **probabilità**: distribuzione uniforme, media, indipendenza.

Il resto viene spiegato strada facendo.

## 1. Caso vero e pseudocaso

### 1.1 Che cosa vuol dire "casuale"

Intuitivamente una sequenza di cifre è casuale se nessuno può indovinare la cifra successiva meglio
che tirando a indovinare, e se nel lungo periodo ogni cifra compare con la stessa frequenza, ogni
coppia di cifre pure, e così via. Ma questa idea ha due facce che conviene separare subito:

- la faccia **statistica**: la sequenza *ha l'aspetto* del caso, cioè supera tutti i controlli di
  regolarità che un osservatore può fare (frequenze, correlazioni, ripetizioni);
- la faccia dell'**imprevedibilità**: anche conoscendo tutti i valori passati, chi non conosce il
  segreto non riesce a calcolare quelli futuri.

Le cifre di $\pi$ sono un esempio perfetto della differenza: per quanto se ne sa superano ogni test
statistico di uniformità, ma sono la cosa meno imprevedibile del mondo, perché chiunque può calcolarle.

### 1.2 Generatori veri e generatori pseudo

Esistono due grandi famiglie di sorgenti di numeri casuali.

> [!note] Definizione
> Un **generatore di numeri veramente casuali** (*true random number generator*, TRNG, o generatore
> hardware) ricava i numeri da un fenomeno fisico ritenuto imprevedibile: rumore termico in un
> resistore, decadimento radioattivo, instabilità di un circuito, tempi tra eventi del sistema.
> Un **generatore di numeri pseudocasuali** (*pseudorandom number generator*, PRNG) è invece un
> algoritmo deterministico che, a partire da un valore iniziale detto **seme** (*seed*), produce una
> sequenza di numeri che imita il comportamento statistico di una sequenza casuale.

Un esempio storico di generatore fisico è la "roulette elettronica" con cui la RAND Corporation,
a partire dal 1947, produsse il libro *A Million Random Digits with 100,000 Normal Deviates*
(pubblicato nel 1955): 400 pagine di cifre casuali, 50 righe da 50 cifre ciascuna. La macchina
originale mostrava distorsioni statisticamente significative; gli ingegneri dovettero modificare i
circuiti e, alla fine, "ripulire" le cifre sommandole a coppie modulo 10. È una lezione che vale
ancora: **anche le sorgenti fisiche sono imperfette** e vanno corrette.

Un esempio moderno e pittoresco è *LavaRand* di Cloudflare: dal 2017 una telecamera riprende una
parete di lampade di lava nell'ufficio di San Francisco, e le immagini vengono trasformate in
entropia per i server dell'azienda (in seguito si sono aggiunti pendoli caotici a Londra e, nel
marzo 2025, una parete di macchine a onde a Lisbona). Si tratta però di una sorgente *aggiuntiva*,
mescolata con altre, non dell'unica fonte di sicurezza.

I generatori fisici hanno tre difetti pratici: sono **lenti**, possono essere **distorti** e
**non sono riproducibili** (non si può rifare due volte lo stesso esperimento). I PRNG hanno i pregi
opposti: velocissimi (miliardi di numeri al secondo), uniformi per costruzione, e riproducibili, che
per la scienza è un vantaggio enorme. In pratica i sistemi moderni usano **entrambi**: un po' di
entropia fisica per scegliere il seme, un PRNG per moltiplicarla (capitolo 7).

### 1.3 Anatomia di un PRNG

Ogni PRNG, dal più antico al più moderno, ha la stessa struttura, formalizzata da Pierre L'Ecuyer:

```mermaid
flowchart LR
    S["Seme s"] --> X0["Stato iniziale x0"]
    X0 -->|"f"| X1["Stato x1"]
    X1 -->|"f"| X2["Stato x2"]
    X2 -->|"f"| X3["..."]
    X1 -->|"g"| U1["Uscita u1"]
    X2 -->|"g"| U2["Uscita u2"]
```

> [!note] Definizione
> Un PRNG è una quintupla $(S, \mu, f, U, g)$ dove:
> - $S$ è l'insieme finito degli **stati** (*state space*);
> - $\mu$ è la regola con cui si sceglie lo **stato iniziale** $x_0$ a partire dal seme;
> - $f: S \to S$ è la **funzione di transizione** (*transition function*): $x_{n+1} = f(x_n)$;
> - $U$ è l'insieme delle **uscite** (es. interi a 32 bit, o numeri reali in $[0,1)$);
> - $g: S \to U$ è la **funzione di uscita** (*output function*): $u_n = g(x_n)$.

Leggendo a parole: il generatore tiene in memoria uno stato (qualche numero), a ogni chiamata lo
trasforma con una regola fissa $f$ e restituisce una funzione $g$ dello stato. Tutta la
"casualità" sta nel seme; il resto è puro calcolo.

Da questa definizione seguono subito alcune proprietà fondamentali.

**Il periodo.** Poiché $S$ è finito, prima o poi la sequenza degli stati ripete uno stato già
visto, e da lì in poi si ripete identica: il generatore entra in un ciclo. La lunghezza del ciclo è
il **periodo** (*period*). Se lo stato occupa $k$ bit, il periodo non può superare $2^k$. Un
generatore con stato a 32 bit si ripete dopo al più circa 4,3 miliardi di numeri: su un processore
moderno, pochi secondi di calcolo. Per questo i generatori moderni hanno stati da 64, 128, 256 bit
o anche molti di più.

**Il seme determina tutto.** Due esecuzioni con lo stesso seme danno la stessa sequenza. Questo è
il motivo per cui un esperimento numerico si può riprodurre, ma anche il motivo per cui, se il seme
è indovinabile, tutta la sequenza lo è.

**Il numero di sequenze diverse è limitato dal seme.** Se il seme ha 32 bit, esistono al massimo
$2^{32}$ sequenze diverse, qualunque sia la lunghezza dello stato. Un esempio concreto: un mazzo di
52 carte ha $52! \approx 8 \times 10^{67}$ ordinamenti possibili, cioè circa $2^{226}$. Un programma
di poker che mescola il mazzo con un generatore inizializzato da un seme a 32 bit può produrre solo
una frazione infinitesimale dei mescolamenti possibili, e un avversario che conosce l'algoritmo può
provarli tutti.

### 1.4 Che cosa chiediamo a un buon PRNG

Le qualità desiderabili, in ordine di importanza variabile secondo l'uso, sono:

1. **Uniformità e indipendenza statistica**: le uscite devono essere distribuite uniformemente e
   non mostrare correlazioni rilevabili, anche guardate a gruppi di 2, 3, 10 valori consecutivi.
2. **Periodo lungo**: molto più lungo di quanto qualunque applicazione userà mai.
3. **Velocità** e **stato piccolo** (conta nelle GPU, dove si fanno girare migliaia di generatori).
4. **Riproducibilità e portabilità**: stesso seme, stessa sequenza, su qualunque macchina.
5. **Salti e flussi indipendenti** (*jump-ahead*, *streams*): poter dare a ogni processore di un
   calcolo parallelo una porzione della sequenza che non si sovrapponga alle altre.
6. **Imprevedibilità**, richiesta solo per gli usi crittografici, e molto più difficile da ottenere.

## 2. Breve storia, da von Neumann a oggi

```mermaid
timeline
    title Tappe principali dei generatori pseudocasuali
    1946-1949 : von Neumann propone il metodo del quadrato medio
              : Lehmer presenta il generatore congruenziale (1949)
    1955 : RAND pubblica A Million Random Digits
    1962-1968 : Teorema di Hull e Dobell (1962)
              : Marsaglia, i numeri cadono nei piani (1968)
    1969 : Knuth, The Art of Computer Programming vol. 2
    1982-1986 : Teoria dei generatori crittografici (Yao, Blum-Micali, Blum Blum Shub)
    1988 : Park e Miller, il minimal standard
    1995-1998 : Diehard di Marsaglia
              : Mersenne Twister (1997-98)
    2003-2007 : Xorshift (2003), TestU01 (2007)
    2011-2014 : Philox e Threefry (2011), PCG e SplitMix (2014)
    2015-2024 : V8 passa a xorshift128+ (2015)
              : xoshiro (2018), Java 17 con LXM (2021), Go 1.22 con ChaCha8 (2024)
```

### 2.1 Von Neumann e il metodo del quadrato medio

Il primo PRNG per calcolatore elettronico fu proposto da John von Neumann intorno al 1946 e
descritto in una conferenza nel 1949 (gli atti uscirono nel 1951): il **metodo del quadrato medio**
(*middle-square method*). Si prende un numero di $n$ cifre, lo si eleva al quadrato (ottenendo, con
zeri a sinistra, $2n$ cifre) e si tengono le $n$ cifre centrali come numero successivo.

> [!example] Esempio svolto: il quadrato medio a 4 cifre
> Seme: 1234. $1234^2 = 1\,522\,756$, cioè `01522756` su 8 cifre; le 4 centrali sono **5227**.
> $5227^2 = 27\,321\,529$ → **3215**. $3215^2 = 10\,336\,225$ → **3362**. Poi 3030, 1809, 2724,
> 4201, 6484… Sembra caso. Ma proseguendo, dopo 56 passi la sequenza arriva a …, 3317, 24, 5, **0**,
> e da lì $0^2 = 0$ per sempre. Altri semi finiscono in cicli brevissimi: per esempio
> $2500^2 = 6\,250\,000$ → `06250000` → 2500, che si ripete all'infinito.

Von Neumann conosceva benissimo questi difetti. Riteneva anzi un vantaggio che il metodo "morisse"
in modo vistoso, perché un generatore che degenera in zero si riconosce subito, mentre uno che
degenera in modo sottile no. A lui si attribuisce anche la battuta più citata della materia: chi
pensa di produrre cifre casuali con metodi aritmetici "è, naturalmente, in stato di peccato". Il
senso non era condannare i PRNG, che lui stesso usava, ma ricordare che i numeri ottenuti così non
sono casuali: sono solo una buona imitazione, da usare sapendo cosa si sta facendo. Le fonti
riportano la frase con piccole varianti di formulazione.

### 2.2 Lehmer e i generatori congruenziali

Nel settembre 1949, a un simposio di Harvard sul calcolo automatico, il matematico Derrick Henry
Lehmer presentò un'idea molto più robusta: moltiplicare lo stato per una costante e prendere il
resto modulo un numero fisso. Lehmer, che aveva lavorato sull'ENIAC, ne aveva usato una versione con
$x_{n+1} = 23\,x_n \bmod (10^8 + 1)$. È il capostipite dei **generatori congruenziali lineari**, che
avrebbero dominato per mezzo secolo e che sono ancora ovunque (capitolo 3). La variante con una
costante additiva, $x_{n+1} = (a x_n + c) \bmod m$, fu proposta nel 1958 da Thomson e Rotenberg.

### 2.3 Gli anni della teoria e degli scandali

Negli anni Sessanta i generatori congruenziali entrarono nelle librerie dei grandi elaboratori.
Nel 1962 Hull e Dobell stabilirono le condizioni per avere il periodo massimo. Nel 1968 George
Marsaglia pubblicò l'articolo dal titolo memorabile *Random Numbers Fall Mainly in the Planes*
("i numeri casuali cadono soprattutto nei piani"), che dimostrava un difetto strutturale di tutti
i generatori congruenziali e ne mostrava le conseguenze su RANDU, il generatore della libreria
scientifica IBM (capitolo 3.4). Nel 1969 Donald Knuth dedicò ai numeri casuali un lungo capitolo del
secondo volume di *The Art of Computer Programming*, che resta il riferimento classico. Vi racconta
anche di un suo "super-generatore" giovanile, un algoritmo volutamente contorto che alla prova cadde
subito in un ciclo, da cui la massima: i numeri casuali non dovrebbero essere generati con un metodo
scelto a caso. Serve teoria.

Nel 1988 Stephen Park e Keith Miller, in un articolo intitolato *Random Number Generators: Good Ones
Are Hard to Find*, denunciarono la pessima qualità di molti generatori allora in uso e proposero un
"minimo standard" (*minimal standard*) affidabile.

### 2.4 L'era moderna

Gli anni Novanta portarono batterie di test sistematiche (Diehard di Marsaglia, intorno al 1995) e
il **Mersenne Twister** di Matsumoto e Nishimura (1997-1998), con periodo $2^{19937}-1$, che divenne
il generatore predefinito di mezzo mondo. Nel 2003 Marsaglia propose i velocissimi **xorshift**; nel
2007 L'Ecuyer e Simard pubblicarono **TestU01**, la batteria di test oggi di riferimento. Nel 2011
Salmon e colleghi introdussero i generatori **basati su contatore** (Philox, Threefry), pensati per
le GPU; nel 2014 arrivarono **PCG** di Melissa O'Neill e **SplitMix** di Steele, Lea e Flood; nel
2018 **xoshiro/xoroshiro** di Blackman e Vigna. In parallelo, dagli anni Ottanta si sviluppò la
teoria dei generatori **crittograficamente sicuri** (capitolo 7).

## 3. I generatori congruenziali lineari

### 3.1 La formula

> [!note] Definizione
> Un **generatore congruenziale lineare** (*linear congruential generator*, LCG) produce la sequenza
>
> $$x_{n+1} = (a\,x_n + c) \bmod m$$
>
> dove $m > 0$ è il **modulo**, $0 < a < m$ il **moltiplicatore**, $0 \le c < m$ l'**incremento** e
> $x_0$ il seme. Se $c = 0$ si parla di generatore **moltiplicativo** (*multiplicative congruential
> generator*, MCG) o di **generatore di Lehmer**.

A parole: si moltiplica il numero precedente per $a$, si aggiunge $c$ e si tiene il resto della
divisione per $m$. Per ottenere un numero reale tra 0 e 1 si calcola $u_n = x_n / m$.

L'LCG è il PRNG più semplice che funzioni decentemente: una moltiplicazione, un'addizione e un
modulo, che se $m = 2^{32}$ o $2^{64}$ è gratis (basta lasciare che l'aritmetica del processore
"trabocchi").

> [!example] Esempio svolto: un LCG giocattolo
> Prendiamo $m = 16$, $a = 5$, $c = 3$ e seme $x_0 = 7$.
> $x_1 = (5 \cdot 7 + 3) \bmod 16 = 38 \bmod 16 = 6$; $x_2 = (30 + 3) \bmod 16 = 1$; poi 8, 11, 10,
> 5, 12, 15, 14, 9, 0, 3, 2, 13, 4, 7, e poi di nuovo 6.
> La sequenza tocca **tutti e 16** i valori da 0 a 15 prima di ripetersi: periodo pieno.
> Se invece scegliamo $a = 4$, $c = 1$ con lo stesso seme: 7 → 13 → 5 → 5 → 5… La sequenza si
> blocca dopo due passi.

### 3.2 Quando il periodo è massimo: il teorema di Hull e Dobell

Perché $a = 5$ funziona e $a = 4$ no? La risposta è un teorema del 1962.

> [!note] Teorema di Hull e Dobell
> Un LCG con $c \neq 0$ ha periodo pieno $m$ per ogni seme se e solo se:
> 1. $c$ e $m$ sono **coprimi** (non hanno divisori comuni oltre a 1);
> 2. $a - 1$ è divisibile per **tutti i fattori primi** di $m$;
> 3. se $m$ è divisibile per 4, anche $a - 1$ è divisibile per 4.

Verifichiamo sull'esempio: $m = 16 = 2^4$ ha come unico fattore primo 2. Con $a = 5$, $c = 3$:
3 e 16 sono coprimi; $a - 1 = 4$ è divisibile per 2 e per 4. Tutte e tre le condizioni valgono,
periodo pieno. Con $a = 4$: $a - 1 = 3$ non è divisibile per 2, e il periodo crolla.

Per i generatori moltiplicativi ($c = 0$) il valore 0 è vietato (lo stato resterebbe 0 per sempre),
quindi il periodo massimo è $m - 1$, raggiunto quando $m$ è primo e $a$ è una **radice primitiva**
modulo $m$ (un numero le cui potenze producono tutti i resti non nulli).

> [!warning] Periodo pieno non significa buon generatore
> La sequenza $x_{n+1} = (x_n + 1) \bmod m$ ha periodo pieno ($a = 1$, $c = 1$ soddisfano il
> teorema), ma produce 0, 1, 2, 3… che non ha nulla di casuale. Il periodo è una condizione
> necessaria, non sufficiente.

### 3.3 Il "minimo standard" di Park e Miller

Il generatore proposto da Park e Miller nel 1988 è moltiplicativo con

$$m = 2^{31} - 1 = 2\,147\,483\,647, \qquad a = 7^5 = 16\,807.$$

Il modulo è un numero primo (un primo di Mersenne, cioè della forma $2^p - 1$) e $16\,807$ è una
radice primitiva, quindi il periodo è $m - 1 = 2\,147\,483\,646$. Il generatore, noto come
**MINSTD**, fu criticato in seguito (per esempio da Marsaglia e Sullivan nel 1993) ma è ancora
disponibile, tra l'altro nella libreria standard del C++ (dal 2011) con il nome `minstd_rand0`.
Oggi il suo periodo di circa due miliardi è considerato troppo corto per qualsiasi uso serio.

### 3.4 Il difetto strutturale: i numeri cadono nei piani

Ecco il problema scoperto da Marsaglia. Prendiamo le uscite di un LCG a gruppi di tre consecutive,
$(u_n, u_{n+1}, u_{n+2})$, e disegniamole come punti in un cubo di lato 1. Se il generatore fosse
davvero casuale, i punti riempirebbero il cubo uniformemente. Invece Marsaglia dimostrò che, per
qualunque LCG, i punti stanno tutti su un numero limitato di piani paralleli: è come se il cubo fosse
affettato e i punti stessero solo sulle fette. Lo stesso accade in ogni dimensione $d$: i punti
giacciono su un **reticolo** (*lattice*), cioè su un insieme di iperpiani paralleli, e il loro
numero massimo è circa $(d! \, m)^{1/d}$, che cresce molto lentamente.

Il caso più famoso è **RANDU**, usato sui mainframe IBM negli anni Sessanta e Settanta:

$$x_{n+1} = 65\,539 \, x_n \bmod 2^{31}.$$

Il moltiplicatore era stato scelto perché $65\,539 = 2^{16} + 3$, il che rendeva la moltiplicazione
rapida sulle macchine dell'epoca. Ma proprio questa scelta è fatale. Calcoliamo $a^2$:

$$a^2 = (2^{16}+3)^2 = 2^{32} + 6 \cdot 2^{16} + 9 \equiv 6 \cdot 2^{16} + 9 = 6(2^{16}+3) - 9 = 6a - 9 \pmod{2^{31}}$$

(il termine $2^{32}$ sparisce perché è un multiplo di $2^{31}$). Quindi, applicando due volte la
formula,

$$x_{n+2} \equiv 6\,x_{n+1} - 9\,x_n \pmod{2^{31}}.$$

Ogni terzo numero è una combinazione fissa dei due precedenti! Passando ai reali in $[0,1)$, questo
significa che $9u_n - 6u_{n+1} + u_{n+2}$ è sempre un numero intero, e siccome è compreso tra $-6$ e
$10$ può assumere pochissimi valori: tutte le terne cadono su **appena 15 piani**. Un generatore che
avrebbe potuto teoricamente distribuire i punti su oltre duemila piani li concentra su quindici.
Knuth lo definì "davvero orribile". Il guaio è che RANDU passava i test semplici di uniformità e fu
usato per anni in simulazioni pubblicate, i cui risultati andarono poi riconsiderati.

Per misurare quanto sono distanti i piani si usa il **test spettrale** (*spectral test*), reso popolare
da Knuth: più i piani sono vicini (cioè più sono numerosi),
meglio è. Un moltiplicatore va scelto superando il test spettrale in molte dimensioni, non a caso.

### 3.5 I bit bassi

C'è un secondo difetto, specifico dei generatori con $m = 2^k$. Torniamo all'esempio giocattolo con
$m = 16$: la sequenza 6, 1, 8, 11, 10, 5, 12, 15… alterna **pari e dispari** con regolarità
perfetta (0, 1, 0, 1, …). Non è un caso: in un LCG con modulo potenza di 2, il bit meno significativo
ha periodo al più 2, i due bit più bassi periodo al più 4, e in generale i $j$ bit più bassi hanno
periodo al più $2^j$. Solo i bit alti sono "buoni".

Per questo `java.util.Random`, che è un LCG a 48 bit con moltiplicatore `0x5DEECE66D` e incremento
11, restituisce soltanto i bit più alti dello stato, e la sua documentazione avverte che i bit bassi
dei generatori di questo tipo hanno periodi brevi. Un programmatore che scrive `rand() % 2` per
simulare una moneta con un LCG mal implementato rischia di ottenere testa, croce, testa, croce…

### 3.6 Bilancio sugli LCG

Gli LCG sono veloci, piccoli e matematicamente ben compresi, e permettono di "saltare" in avanti di
$k$ passi in tempo logaritmico (basta calcolare $a^k \bmod m$). Ma hanno struttura a reticolo,
bit bassi scadenti e, con stati a 32 o 48 bit, periodi troppo corti. Da soli non sono più
raccomandabili per lavori seri; sopravvivono però come **motore** dentro generatori moderni che ne
correggono l'uscita (PCG, LXM, capitolo 5).

## 4. Generatori lineari sui bit: dagli LFSR al Mersenne Twister

### 4.1 Aritmetica dei bit e registri a scorrimento

Una seconda grande famiglia lavora non con le moltiplicazioni ma con lo **XOR** e gli scorrimenti
dei bit, operazioni velocissime per un processore. Matematicamente, lo XOR è l'addizione modulo 2:
$1 \oplus 1 = 0$, come $1 + 1 = 2 \equiv 0$. L'insieme $\{0, 1\}$ con queste operazioni si chiama
**campo di Galois a due elementi**, $\mathbb{F}_2$ o GF(2). Un generatore in cui il nuovo stato è
ottenuto dal vecchio solo con XOR e scorrimenti è **lineare su $\mathbb{F}_2$**: si può scrivere come

$$\mathbf{x}_{n+1} = A\,\mathbf{x}_n,$$

dove $\mathbf{x}_n$ è il vettore dei $k$ bit dello stato e $A$ una matrice $k \times k$ di zeri e
uni, con le operazioni fatte modulo 2.

L'antenato è il **registro a scorrimento a retroazione lineare** (*linear feedback shift register*,
LFSR), un circuito che a ogni passo fa scorrere i bit di una posizione e calcola il bit nuovo come
XOR di alcuni bit in posizioni fisse. Se le posizioni sono scelte in modo che il polinomio associato
sia **primitivo**, il periodo è il massimo possibile per $k$ bit di stato non tutti nulli:
$2^k - 1$. Gli LFSR sono stati per decenni la base dei generatori in hardware e nelle telecomunicazioni.

### 4.2 Xorshift (2003)

Nel 2003 Marsaglia mostrò che bastano tre operazioni del tipo "stato XOR stato scorso" per ottenere
un generatore lineare con periodo $2^k - 1$ e qualità sorprendente per la sua semplicità. Una
versione a 64 bit (con costanti 13, 7, 17, una delle terne valide) si scrive così:

```c
uint64_t x;               /* stato: qualunque valore tranne 0 */
uint64_t xorshift64(void) {
    x ^= x << 13;
    x ^= x >> 7;
    x ^= x << 17;
    return x;
}
```

Analisi successive (Brent nel 2004, Panneton e L'Ecuyer) ridimensionarono le aspettative: essendo
lineari, gli xorshift "puri" falliscono alcuni test, in particolare quelli di **complessità
lineare** (capitolo 6). La cura, come vedremo, è applicare all'uscita una trasformazione non lineare.

### 4.3 Il Mersenne Twister (1997-1998)

Il **Mersenne Twister** di Makoto Matsumoto e Takuji Nishimura, pubblicato su *ACM Transactions on
Modeling and Computer Simulation* nel gennaio 1998 (la versione più diffusa si chiama MT19937), è un
generatore lineare su $\mathbb{F}_2$ con:

- **stato** di 624 parole da 32 bit (circa 2,5 KB);
- **periodo** $2^{19937} - 1$, un primo di Mersenne (da cui il nome), un numero di circa 6000 cifre
  decimali;
- **equidistribuzione in 623 dimensioni** (con 32 bit di precisione): considerando gruppi di fino a
  623 uscite consecutive, sull'intero periodo ogni combinazione compare con la stessa frequenza
  (salvo lo stato tutto nullo).

L'uscita passa per una trasformazione detta *tempering* (una serie di XOR e scorrimenti) che migliora
la distribuzione dei bit. Per un quarto di secolo MT19937 è stato il generatore predefinito di Python,
R, MATLAB, Ruby, PHP e molti altri; il C++ lo offre come `std::mt19937`. A dicembre 2026 è ancora il
generatore del modulo `random` di Python.

Ma il Mersenne Twister ha limiti noti:

- **fallisce i test di complessità lineare** delle batterie Crush e BigCrush di TestU01, un difetto
  comune a tutti i generatori puramente lineari su $\mathbb{F}_2$;
- se lo stato contiene molti zeri (per esempio dopo un'inizializzazione sbrigativa) impiega molti
  passi a "riprendersi" e produce uscite poco casuali; la procedura di inizializzazione originale
  aveva difetti e fu migliorata nel 2002;
- lo stato è grande, il che pesa quando si fanno girare migliaia di generatori in parallelo;
- è **completamente prevedibile**: chi osserva 624 uscite consecutive a 32 bit può invertire il
  *tempering*, ricostruire lo stato interno e calcolare tutte le uscite future e passate.

Quest'ultimo punto non è un difetto per una simulazione, ma lo è gravemente per la sicurezza.

## 5. Generatori moderni non crittografici

L'idea che accomuna i generatori del XXI secolo è semplice: prendere un **motore** veloce con buone
proprietà matematiche ma uscita imperfetta (un LCG o un generatore lineare su $\mathbb{F}_2$) e
applicargli una **funzione di uscita non lineare** che ne nasconda i difetti.

### 5.1 PCG (2014)

**PCG** (*permuted congruential generator*) di Melissa O'Neill, presentato nel 2014 in un rapporto
tecnico dell'Harvey Mudd College, usa come motore un LCG con modulo $2^{64}$ o $2^{128}$ e poi
applica all'uscita una **permutazione** che dipende dai bit alti dello stato stesso. La variante
più raccomandata, PCG-XSH-RR, ha 64 bit di stato e 32 di uscita: fa uno XOR e uno scorrimento
(*xorshift high*) e poi una rotazione dei bit di un numero di posizioni deciso dai bit più alti
(*random rotation*). Così i bit bassi difettosi dell'LCG vengono "rimescolati" con quelli alti, e la
struttura a reticolo sparisce. Il risultato è piccolo, veloce e supera BigCrush. NumPy usa
**PCG64** come generatore predefinito di `default_rng` (introdotto con la versione 1.17); la
documentazione annuncia che diventerà predefinita la variante migliorata PCG64DXSM. La libreria
`math/rand/v2` di Go offre PCG come generatore statistico.

### 5.2 Xoshiro e xoroshiro (2018)

Sebastiano Vigna e David Blackman hanno proposto nel 2018 (versione definitiva su *ACM Transactions
on Mathematical Software*, 2021) la famiglia dei **generatori lineari rimescolati** (*scrambled
linear generators*): un motore lineare su $\mathbb{F}_2$ della famiglia xorshift, migliorato con
rotazioni (da cui *xoshiro*: xor, shift, rotate), seguito da uno *scrambler* che usa moltiplicazioni
e somme. Il più noto, **xoshiro256\*\***, ha 256 bit di stato, periodo $2^{256}-1$ ed è
equidistribuito in 4 dimensioni. La variante **xorshift128+**, una generazione precedente dello
stesso autore, è dal 2015 il motore di `Math.random()` nel motore JavaScript V8 (Chrome, Node.js),
dopo che il generatore precedente, MWC1616, si era rivelato di qualità scadente; anche Firefox e
Safari adottarono xorshift128+.

Tra O'Neill e Vigna c'è stato un vivace dibattito pubblico sui pregi rispettivi dei due approcci
(prevedibilità, comportamento dei bit bassi delle varianti "+", qualità dei test). È un buon esempio
di come, in questo campo, le scelte siano compromessi tra velocità, qualità statistica e
semplicità, più che verità assolute.

### 5.3 SplitMix e i generatori "divisibili" (2014)

Nei linguaggi con parallelismo a grana fine serve poter **dividere** (*split*) un generatore in due
generatori indipendenti, da passare a due compiti diversi. **SplitMix**, presentato da Guy Steele,
Doug Lea e Christine Flood a OOPSLA 2014, fa esattamente questo con 9 operazioni a 64 bit per numero
generato: lo stato è un contatore che avanza di una costante dispari, e l'uscita è una funzione di
mescolamento (*mix*) del contatore. È entrato in Java 8 come `java.util.SplittableRandom`, e
SplitMix64 è ormai il modo standard per espandere un seme a 64 bit nello stato più grande di altri
generatori. Java 17 (JEP 356) ha poi introdotto un'interfaccia comune `RandomGenerator` e la famiglia
**LXM**, che combina un LCG e un generatore xorshift/xoroshiro con una funzione di mescolamento.

### 5.4 Generatori basati su contatore (2011)

Tutti i generatori visti finora sono **sequenziali**: per avere il milionesimo numero bisogna
calcolare (o saltare) i precedenti. Su una GPU con migliaia di thread questo è scomodo. Nel 2011
John Salmon, Mark Moraes, Ron Dror e David Shaw (D. E. Shaw Research) proposero, in un articolo dal
titolo *Parallel Random Numbers: As Easy as 1, 2, 3* premiato come migliore articolo alla conferenza
SC11, di rovesciare la prospettiva: il numero $n$-esimo si calcola **direttamente** come

$$u_n = h_k(n),$$

dove $n$ è un semplice **contatore** e $h_k$ una funzione di mescolamento forte che dipende da una
chiave $k$. Lo stato è solo il contatore: ogni thread usa la propria chiave o il proprio intervallo
di contatori, e non c'è nulla da sincronizzare. I loro generatori **Philox** (basato su
moltiplicazioni larghe e una rete di Feistel) e **Threefry** (adattamento non crittografico del
cifrario a blocchi Threefish) superano BigCrush e sono usati in ambito scientifico e nelle librerie
di apprendimento automatico per GPU. L'idea è la stessa di un cifrario a blocchi in "modalità
contatore", e anticipa il collegamento con la crittografia del capitolo 7.

### 5.5 Calcolo parallelo e riproducibilità

Nelle simulazioni su molti processori l'errore classico è dare a ogni processore lo stesso seme
(sequenze identiche) o semi consecutivi con un generatore debole (sequenze correlate). Le soluzioni
corrette sono tre: **salti** (*jump-ahead*: ogni processore parte da un punto lontanissimo della
stessa sequenza, cosa che LCG, xoshiro e Mersenne Twister permettono), **flussi indipendenti**
(PCG ha un parametro di flusso, i generatori a contatore una chiave) e **generatori divisibili**
(SplitMix, LXM). Per la riproducibilità scientifica bisogna anche annotare *quale* generatore e quale
versione della libreria si è usato: NumPy, per esempio, avverte che il flusso di bit dei suoi
generatori può cambiare tra versioni con l'arrivo di algoritmi migliori.

## 6. Come si verifica un PRNG: i test statistici

### 6.1 L'idea: cercare regolarità

Non esiste una prova positiva che una sequenza "sia casuale". Esistono solo **test** che cercano un
tipo specifico di regolarità e controllano se la sequenza se ne discosta più di quanto farebbe il
caso. Un test statistico calcola una grandezza dalla sequenza (una **statistica**) di cui si conosce
la distribuzione nell'ipotesi di casualità perfetta, e restituisce un **valore p** (*p-value*): la
probabilità che una sequenza veramente casuale dia un risultato almeno così estremo. Un valore p
minuscolo (es. $10^{-10}$) o vicinissimo a 1 (troppa regolarità, "troppo bello per essere vero")
indica un fallimento.

> [!example] Esempio svolto: il test del chi quadrato su un dado
> Simuliamo 600 lanci di un dado. Ci aspettiamo $E = 100$ uscite per faccia. Otteniamo
> $O = (95, 108, 92, 110, 97, 98)$. La statistica del **chi quadrato** è
>
> $$\chi^2 = \sum_{i=1}^{6} \frac{(O_i - E)^2}{E} = \frac{25 + 64 + 64 + 100 + 9 + 4}{100} = 2{,}66.$$
>
> $O_i$ è il numero di uscite osservate per la faccia $i$, $E$ quello atteso. Con 6 categorie i
> **gradi di libertà** sono $6 - 1 = 5$, e per 5 gradi di libertà un valore superiore a circa 11,07
> si avrebbe per caso solo nel 5% dei casi. 2,66 è del tutto normale: il test non trova anomalie.
> Ma attenzione: anche la sequenza 1, 2, 3, 4, 5, 6, 1, 2, 3… ripetuta cento volte darebbe
> $\chi^2 = 0$, cioè supererebbe "fin troppo bene" questo test. Per questo un test solo non basta.

### 6.2 Le famiglie di test

Le batterie di test combinano decine di prove diverse, ciascuna sensibile a un difetto:

- **frequenza**: ogni valore (o ogni bit) compare con la frequenza giusta?
- **seriali** e **di coppie/terne**: le coppie e le terne di valori consecutivi sono uniformi? (È il
  tipo di test che smaschera i piani di RANDU.)
- **di sequenze crescenti** (*runs*): le serie di valori crescenti hanno la lunghezza attesa?
- **di distanza tra ripetizioni** (*gap*) e dei **compleanni** (*birthday spacings*): quanti valori
  coincidono in un campione, rispetto al paradosso del compleanno?
- **del poker** e del **collezionista di figurine** (*coupon collector*);
- **del rango di matrici binarie**: si riempiono matrici con i bit del generatore e se ne calcola il
  rango su $\mathbb{F}_2$; un generatore lineare produce matrici di rango troppo basso;
- **di complessità lineare** (*linear complexity*): misura la lunghezza del più corto LFSR capace di
  riprodurre la sequenza di bit. Per una sequenza casuale cresce come metà della lunghezza; per un
  generatore lineare su $\mathbb{F}_2$ si ferma alla dimensione dello stato (19 937 per il Mersenne
  Twister). È il test che il Mersenne Twister fallisce.

### 6.3 Le batterie principali

- **Diehard** di George Marsaglia (circa 1995, distribuito anche su CD-ROM): la prima batteria
  largamente usata, una quindicina di test. Esteso poi da Robert G. Brown in **Dieharder**, che
  include anche test del NIST.
- **TestU01** di Pierre L'Ecuyer e Richard Simard (Université de Montréal, pubblicato su *ACM
  Transactions on Mathematical Software* nel 2007): libreria in C con tre batterie di severità
  crescente, **SmallCrush**, **Crush** e **BigCrush** (quest'ultima richiede ore). Superare BigCrush
  è oggi il requisito minimo citato per un generatore statistico moderno.
- **PractRand** di Chris Doty-Humphrey: batteria in C++ che analizza flussi di dati di lunghezza
  crescente e trova spesso difetti sfuggiti a TestU01.
- **NIST SP 800-22** (revisione 1a, aprile 2010): batteria del NIST pensata per generatori usati in
  crittografia. Il NIST stesso avverte che i test statistici **non sostituiscono la crittoanalisi**.

> [!warning] Superare i test non basta
> Tutti i test sono **necessari ma non sufficienti**. Un generatore può superare BigCrush ed essere
> banalmente prevedibile: con quattro uscite consecutive di xoshiro256\*\* si ricostruisce lo stato.
> E un generatore che supera tutti i test noti può avere un difetto che nessuno ha ancora pensato di
> cercare, come accadde a RANDU prima di Marsaglia.

## 7. Dai bit ai numeri utili: distribuzioni e mescolamenti

Un PRNG produce interi uniformi su 32 o 64 bit. Le applicazioni però chiedono "un numero da 1 a 6",
"un reale tra 0 e 1", "un valore con distribuzione normale", "una permutazione del mazzo". Queste
conversioni sono una fonte di errori sottovalutata.

### 7.1 Interi in un intervallo e la distorsione del modulo

Il modo ingenuo per avere un intero tra 0 e $s - 1$ è prendere `x % s`. È sbagliato, a meno che $s$
non sia una potenza di 2.

> [!example] Esempio svolto: il dado da un byte
> Abbiamo un generatore che produce byte uniformi, da 0 a 255, e vogliamo un dado: `x % 6`.
> Poiché $256 = 42 \cdot 6 + 4$, i valori da 0 a 251 si distribuiscono equamente (42 per ciascun
> resto), ma i 4 valori "avanzati" (252-255) danno resto 0, 1, 2, 3. Risultato: le facce 0-3 escono
> con probabilità $43/256 \approx 16{,}8\%$, le facce 4 e 5 con $42/256 \approx 16{,}4\%$.

Con un generatore a 32 bit e $s$ piccolo la distorsione è minuscola, ma con $s$ grande (per esempio
due miliardi) diventa enorme. La soluzione corretta è il **rifiuto** (*rejection sampling*): si
scartano le estrazioni che cadono nella zona "avanzata" e si ripete. Daniel Lemire ha mostrato
(*ACM TOMACS*, 2019) come farlo quasi senza divisioni, usando una moltiplicazione a doppia
precisione e un rifiuto raro; il metodo è stato adottato, tra gli altri, dal linguaggio Go per il
mescolamento.

### 7.2 Numeri reali tra 0 e 1

Un numero in virgola mobile a doppia precisione ha 53 bit di mantissa. Il modo standard per ottenere
un reale uniforme in $[0,1)$ da un intero $x$ a 64 bit è tenere i 53 bit alti e scalarli:

$$u = \lfloor x / 2^{11} \rfloor \cdot 2^{-53}.$$

Così $u$ assume $2^{53}$ valori equispaziati. Dividere semplicemente per $2^{64}$ può invece produrre,
per arrotondamento, il valore 1, che molti programmi non si aspettano.

### 7.3 Altre distribuzioni

Dall'uniforme si ottiene qualunque distribuzione.

**Metodo dell'inversione** (*inverse transform sampling*). Se $F$ è la funzione di ripartizione della
distribuzione voluta e $U$ è uniforme in $(0,1)$, allora $X = F^{-1}(U)$ ha distribuzione $F$.
Esempio: per la distribuzione **esponenziale** di parametro $\lambda$ (tempi di attesa tra eventi
casuali, come i decadimenti radioattivi) si ha $F(x) = 1 - e^{-\lambda x}$, quindi

$$X = -\frac{\ln(1 - U)}{\lambda}.$$

A parole: si prende il logaritmo di un numero uniforme, lo si cambia di segno e lo si divide per il
tasso $\lambda$.

**Trasformazione di Box-Muller** (Box e Muller, *Annals of Mathematical Statistics*, 1958). Da due
uniformi indipendenti $U_1, U_2$ in $(0,1)$ si ottengono due variabili **normali standard**
indipendenti:

$$Z_0 = \sqrt{-2 \ln U_1}\,\cos(2\pi U_2), \qquad Z_1 = \sqrt{-2 \ln U_1}\,\sin(2\pi U_2).$$

L'idea geometrica: $\sqrt{-2\ln U_1}$ fissa una distanza dall'origine con la distribuzione giusta,
$2\pi U_2$ un angolo uniforme. Le librerie moderne preferiscono spesso metodi più veloci (il metodo
polare di Marsaglia, l'algoritmo *ziggurat*), ma il principio è lo stesso.

**Metodo del rifiuto**: si estraggono punti uniformi in una regione che contiene il grafico della
densità e si accettano solo quelli che cadono sotto la curva.

### 7.4 Mescolare un mazzo: Fisher-Yates

Per ottenere una permutazione uniforme di $n$ oggetti l'algoritmo corretto risale a Ronald Fisher e
Frank Yates (1938, come procedura carta e matita) nella versione per computer di Richard Durstenfeld
(*Communications of the ACM*, 1964, "Algorithm 235"), resa famosa da Knuth:

```text
per i da n-1 fino a 1:
    j = intero casuale uniforme tra 0 e i (estremi inclusi)
    scambia a[i] e a[j]
```

L'errore classico è scegliere `j` tra 0 e $n-1$ a ogni passo invece che tra 0 e $i$: sembra
equivalente, ma produce $n^n$ esiti equiprobabili da distribuire su $n!$ permutazioni, e poiché
$n^n$ non è in generale multiplo di $n!$ alcune permutazioni risultano più probabili di altre. E
naturalmente, come visto in 1.3, nessun mescolamento può essere più "ricco" del seme del generatore.

## 8. Generatori crittograficamente sicuri

### 8.1 Una richiesta diversa: l'imprevedibilità

Per generare una chiave, un token di accesso o il numero monouso di una firma digitale non basta
che i numeri *sembrino* casuali: devono essere **imprevedibili** per chi osserva le uscite
precedenti. Tutti i generatori visti finora falliscono questa prova: il Mersenne Twister si ricostruisce
da 624 uscite, un LCG da poche, xoshiro da quattro.

> [!note] Definizione
> Un **generatore pseudocasuale crittograficamente sicuro** (*cryptographically secure
> pseudorandom number generator*, CSPRNG) è un PRNG tale che nessun algoritmo efficiente (cioè in
> tempo polinomiale) che conosce i primi $n$ bit dell'uscita, ma non lo stato, riesce a indovinare il
> bit $n+1$ con probabilità apprezzabilmente maggiore di $1/2$ (**test del bit successivo**,
> *next-bit test*). Si richiede inoltre che la compromissione dello stato attuale non permetta di
> ricostruire le uscite passate (**resistenza all'indietro**, *backtracking resistance*).

Questa definizione, sviluppata all'inizio degli anni Ottanta da Andrew Yao e da Manuel Blum e Silvio
Micali, è equivalente a dire che l'uscita è **indistinguibile** da una sequenza veramente casuale da
parte di qualunque test efficiente: non solo i test di una batteria, ma *ogni* test possibile.

### 8.2 Generatori con dimostrazione e generatori pratici

Il generatore **Blum Blum Shub** (Lenore Blum, Manuel Blum e Michael Shub, *SIAM Journal on
Computing*, 1986) è l'esempio da manuale di un generatore "dimostrabilmente" sicuro:

$$x_{n+1} = x_n^2 \bmod N, \qquad N = p\,q,$$

con $p$ e $q$ primi grandi segreti; a ogni passo si emette il bit meno significativo di $x_n$.
Prevederlo è difficile quanto fattorizzare $N$, un problema ritenuto intrattabile. Ma è lentissimo,
e nella pratica non si usa.

I CSPRNG reali sono costruiti con primitive crittografiche veloci e molto studiate:

- un **cifrario a flusso** come **ChaCha20** (il PRNG produce il flusso di chiave cifrando un
  contatore);
- un **cifrario a blocchi** in modalità contatore (per esempio AES-CTR);
- funzioni **hash** o **HMAC**.

Il NIST ne ha standardizzato tre costruzioni nella raccomandazione **SP 800-90A**: Hash_DRBG,
HMAC_DRBG e CTR_DRBG (dove DRBG sta per *deterministic random bit generator*, il nome NIST dei PRNG).

### 8.3 Lo scandalo Dual_EC_DRBG

La prima edizione di SP 800-90A (giugno 2006) conteneva un quarto generatore, **Dual_EC_DRBG**,
basato sulle curve ellittiche, lento e con una distorsione nota. Soprattutto, usava due punti
costanti $P$ e $Q$ di cui lo standard non spiegava l'origine: già poco dopo la standardizzazione alcuni crittografi
fecero notare che chi conoscesse una relazione segreta tra $P$ e $Q$ avrebbe potuto prevedere le uscite,
cioè che l'algoritmo si prestava a una **porta di servizio** (*backdoor*). Dopo i documenti diffusi da
Edward Snowden nel 2013, che indicavano un ruolo della NSA, nell'aprile 2014 il NIST lo ritirò dalla
bozza delle sue raccomandazioni, e la revisione 1 del giugno 2015 lo eliminò. Secondo un'inchiesta
Reuters del dicembre 2013 la NSA avrebbe pagato 10 milioni di dollari a RSA Security perché lo
rendesse predefinito nella sua libreria BSAFE; RSA ha negato di aver inserito consapevolmente una
backdoor. Il caso è diventato l'esempio canonico del perché le costanti di un algoritmo crittografico
devono avere un'origine verificabile.

### 8.4 L'architettura dei generatori di sistema

Nei sistemi operativi moderni il CSPRNG è un servizio del nucleo, e la sua architettura combina
le due famiglie del capitolo 1:

```mermaid
flowchart LR
    E1["Eventi hardware: interrupt, tempi del disco, input"] --> P["Raccolta e mescolamento dell'entropia (hash)"]
    E2["Generatore hardware della CPU, es. RDRAND"] --> P
    E3["Seme salvato all'avvio precedente"] --> P
    P -->|"seme e rinnovi periodici"| C["CSPRNG: cifrario a flusso o a blocchi"]
    C --> O["getrandom(), /dev/urandom, BCryptGenRandom..."]
```

L'entropia fisica, raccolta lentamente, serve solo a **seminare** e **rinnovare** (*reseed*) il
CSPRNG, che poi produce quanti byte servono. Nel kernel Linux, dopo il lavoro di Jason Donenfeld
nelle versioni 5.17 e 5.18 (2022), l'entropia viene estratta con l'hash BLAKE2s (al posto del vecchio
SHA-1) e usata per seminare generatori ChaCha20, e `/dev/random` e `/dev/urandom` si comportano ormai
allo stesso modo. Dal 2012 i processori Intel (a partire da Ivy Bridge) hanno un generatore hardware
interrogabile con l'istruzione **RDRAND**; i kernel lo usano come una sorgente fra tante, anche
perché non è verificabile dall'esterno.

> [!tip] Regola pratica
> Per qualunque cosa debba restare segreta (password, token, chiavi, identificativi di sessione)
> si usa il generatore crittografico del sistema, attraverso l'interfaccia apposita del linguaggio:
> `secrets` in Python, `crypto.getRandomValues()` in JavaScript, `SecureRandom` in Java,
> `crypto/rand` in Go. Mai `random`, `Math.random()` o `rand()`.

## 9. Quando il generatore sbaglia: casi celebri

La storia dell'informatica è piena di sistemi sicuri sulla carta e violati perché i loro numeri
casuali non lo erano. Quasi mai il problema è l'algoritmo del PRNG in sé: è il **seme**.

**Netscape, 1995.** Ian Goldberg e David Wagner, allora studenti a Berkeley, ricostruirono per
ingegneria inversa il generatore che il browser Netscape usava per le chiavi di sessione SSL. Il seme
dipendeva solo dall'ora del giorno, dall'identificativo del processo e da quello del processo padre,
quantità in gran parte prevedibili: nei casi peggiori le possibilità si riducevano a circa un milione,
provabili in pochi secondi. La falla fu resa nota nel settembre 1995 e raccontata su *Dr. Dobb's
Journal* nel gennaio 1996; Netscape corresse la generazione del seme nelle versioni successive.

**Debian e OpenSSL, 2006-2008.** Nel 2006 un manutentore di Debian, per eliminare un avviso di uno
strumento di analisi della memoria, rimosse una riga del pacchetto OpenSSL che mescolava entropia nel
generatore. Per quasi due anni l'unico dato "casuale" usato fu l'identificativo del processo, che su
Linux era al massimo 32 768: tutte le chiavi SSH e SSL generate su Debian, Ubuntu e derivate tra
settembre 2006 e il 13 maggio 2008 appartenevano a un insieme di poche decine di migliaia di chiavi
possibili, che si potevano precalcolare tutte (vulnerabilità CVE-2008-0166).

**Sony PlayStation 3, 2010.** Le firme ECDSA richiedono per ogni firma un numero segreto $k$ diverso e
casuale. Sony usava lo stesso $k$ per più firme del firmware; il gruppo fail0verflow lo mostrò al
congresso 27C3 nel dicembre 2010: da due firme con lo stesso $k$ si ricava con un po' di algebra la
chiave privata. Un "numero casuale" che non cambia mai è il fallimento più elementare possibile.

**Chiavi deboli su Internet, 2012.** Nadia Heninger, Zakir Durumeric, Eric Wustrow e J. Alex
Halderman (*Mining Your Ps and Qs*, USENIX Security 2012) raccolsero le chiavi RSA di milioni di
server e cercarono fattori primi in comune: se due moduli condividono un primo, il massimo comun
divisore li fattorizza entrambi istantaneamente. Ottennero le chiavi private dello 0,50% degli host
TLS. Quasi tutte appartenevano a dispositivi di rete (router, firewall) che generavano le chiavi al
primo avvio, quando il generatore non aveva ancora raccolto entropia.

**Portafogli Bitcoin su Android, 2013.** Un'inizializzazione errata del generatore usato dalla classe
`SecureRandom` di Android fece sì che alcune app di portafogli Bitcoin producessero firme con valori
ripetuti; i fondi furono rubati con la stessa algebra del caso PS3. Google pubblicò nell'agosto 2013
una correzione e la raccomandazione di inizializzare esplicitamente il generatore.

**La lotteria truccata (scoperta nel 2015).** Eddie Tipton, responsabile della sicurezza informatica della
Multi-State Lottery Association statunitense, installò nei computer che estraevano i numeri un codice
che, in alcuni giorni precisi dell'anno, generava sequenze prevedibili. Fu condannato per frode; le
indagini ricostruirono vincite truccate in più Stati. Qui il generatore non era debole: era stato
manomesso, il che ricorda che la sicurezza di un generatore dipende anche da chi controlla il codice.

## 10. I PRNG nella pratica

### 10.1 I generatori predefiniti dei linguaggi (dicembre 2026)

| Linguaggio / libreria | Generatore statistico predefinito | Generatore per la sicurezza |
|---|---|---|
| C (`rand()`) | non specificato dallo standard, spesso un LCG; `RAND_MAX` può valere solo 32 767 | nessuno nello standard; funzioni del sistema |
| C++ (`<random>`, dal 2011) | a scelta: `mt19937`, `minstd_rand`, ecc. | `random_device` (dipende dall'implementazione) |
| Python (`random`) | Mersenne Twister MT19937 | modulo `secrets` (dalla 3.6, PEP 506) |
| NumPy (`default_rng`) | PCG64 | — |
| Java | `java.util.Random` (LCG a 48 bit); `SplittableRandom` (SplitMix); famiglia LXM dalla 17 | `SecureRandom` |
| JavaScript (V8) | xorshift128+ per `Math.random()` | `crypto.getRandomValues()` |
| Go (`math/rand/v2`, dalla 1.22) | ChaCha8 per il generatore globale; PCG disponibile | `crypto/rand` |
| Rust (`rand`) | `StdRng` e `ThreadRng` basati su ChaCha12 | generatore del sistema operativo |

Due tendenze emergono. La prima: i linguaggi nuovi (Go dal 2024, Rust) scelgono come generatore
predefinito anche per gli usi comuni un generatore di derivazione crittografica (ChaCha a 8 o 12
round), un po' più lento ma imprevedibile, così che usare per errore il generatore "sbagliato" faccia
meno danni. La seconda: i linguaggi storici mantengono i vecchi generatori per compatibilità, perché
cambiarli romperebbe la riproducibilità di programmi esistenti. Python, per esempio, ha discusso nel
2015 (PEP 504) di rendere sicuro il modulo `random` per impostazione predefinita, e ha invece scelto
di aggiungere il modulo separato `secrets`.

### 10.2 Simulazione e Monte Carlo

Nel metodo Monte Carlo una quantità si stima come media di molti esperimenti casuali, e l'errore
statistico diminuisce come $1/\sqrt{N}$, dove $N$ è il numero di esperimenti. Questo vale però solo
se i numeri si comportano davvero come casuali: un generatore con correlazioni nascoste introduce un
**errore sistematico** che non diminuisce aumentando $N$, e che quindi è invisibile all'analisi
dell'errore. È esattamente ciò che accadde con RANDU. Per la simulazione contano soprattutto la
qualità statistica, la velocità, il periodo e la gestione dei flussi paralleli; la sicurezza
crittografica non serve.

### 10.3 Videogiochi

I videogiochi usano PRNG ovunque, spesso semplicissimi. Un esempio classico è *Doom* (1993): il suo
file `m_random.c` contiene una tabella fissa di 256 byte con i valori da 0 a 255 in ordine
rimescolato, e la funzione `P_Random` restituisce semplicemente l'elemento successivo, ricominciando da
capo dopo il 255. Questo "generatore" ha periodo 256, ma aveva un pregio enorme: rendeva il gioco
**deterministico**, per cui una partita poteva essere registrata come semplice sequenza di comandi
(*demo*) e riprodotta identica. Doom usava due indici separati, uno per gli eventi di gioco e uno per
quelli puramente estetici (come la variazione dell'intonazione dei suoni), così che gli effetti
cosmetici non alterassero la sincronia delle demo.

La prevedibilità dei generatori dei giochi è anche alla base della **manipolazione del RNG** praticata
negli *speedrun*: conoscendo l'algoritmo e il modo in cui il seme dipende dal tempo o dalle azioni del
giocatore, si possono provocare di proposito gli esiti più favorevoli.

## Fraintendimenti comuni

**"Il computer genera numeri casuali."** Quasi sempre genera numeri pseudocasuali, interamente
determinati dal seme. La casualità vera, quando c'è, viene da sorgenti fisiche usate per il seme.

**"Pseudocasuale vuol dire di qualità inferiore."** Per la simulazione un buon PRNG è spesso
*migliore* di una sorgente fisica: più uniforme, più veloce e riproducibile. E un buon CSPRNG,
seminato bene, è indistinguibile dal caso vero per qualunque avversario realistico.

**"Più lungo è il periodo, migliore è il generatore."** Il periodo lungo è necessario ma non
sufficiente: $x_{n+1} = x_n + 1$ ha periodo pieno e non è casuale; il Mersenne Twister ha un periodo
astronomico e fallisce test che generatori con periodo molto più corto superano.

**"Se supera i test statistici è sicuro."** No: i test misurano la somiglianza statistica, non
l'imprevedibilità. Mersenne Twister e xoshiro superano molti test e si prevedono da poche uscite.

**"Usare l'ora corrente come seme rende i numeri imprevedibili."** L'ora è la cosa più prevedibile
che esista: un attaccante deve provare solo i pochi secondi (o microsecondi) plausibili. È il difetto
di Netscape nel 1995.

**"Basta mescolare le cose in modo complicato."** È l'errore del "super-generatore" di Knuth: la
complessità non garantisce nulla, spesso nasconde cicli brevi. Servono costruzioni con proprietà
dimostrate e testate.

**"/dev/random è più sicuro di /dev/urandom."** Era un consiglio diffuso, basato sull'idea che
`/dev/random` "consumasse" entropia e bloccasse quando finiva. Una volta che il generatore è stato
seminato correttamente, un CSPRNG moderno non "esaurisce" l'entropia; sui kernel Linux recenti i due
dispositivi si comportano allo stesso modo, e l'interfaccia raccomandata è `getrandom()`, che aspetta
solo finché il generatore non è inizializzato.

**"`rand() % n` va bene."** Introduce la distorsione del modulo (capitolo 7.1) e, con i vecchi LCG,
pesca proprio dai bit bassi, i peggiori.

**"Le cifre di $\pi$ sono un buon generatore."** Sono statisticamente ottime (per quanto si sa), ma
del tutto prevedibili e lente da calcolare: un esempio da manuale della differenza tra casualità
statistica e imprevedibilità.

## Riepilogo

1. Un PRNG è un algoritmo deterministico: stato, funzione di transizione, funzione di uscita.
   Tutta la variabilità viene dal **seme**; lo stato finito impone un **periodo**.
2. Generatori fisici (TRNG) e PRNG si completano: i primi forniscono entropia per il seme, i secondi
   la moltiplicano in modo rapido e riproducibile.
3. Storia: quadrato medio di von Neumann (anni Quaranta), LCG di Lehmer (1949), crisi di RANDU (1968),
   Mersenne Twister (1998), xorshift (2003), generatori a contatore (2011), PCG e SplitMix (2014),
   xoshiro (2018).
4. Gli **LCG** ($x_{n+1} = (a x_n + c) \bmod m$) hanno periodo pieno se valgono le condizioni di Hull e
   Dobell, ma i loro punti stanno su reticoli (Marsaglia) e i bit bassi sono scadenti.
5. I generatori **lineari su GF(2)** (LFSR, xorshift, Mersenne Twister) sono veloci e hanno periodi
   enormi, ma falliscono i test di complessità lineare e sono prevedibili.
6. I generatori moderni combinano un motore semplice con una **funzione di uscita non lineare**
   (PCG, xoshiro, LXM); quelli a contatore (Philox) calcolano direttamente l'$n$-esimo numero.
7. La qualità si valuta con batterie di test (Diehard, TestU01/BigCrush, PractRand, NIST SP 800-22),
   necessarie ma non sufficienti.
8. Trasformare i bit in numeri utili richiede attenzione: distorsione del modulo, reali in $[0,1)$ con
   53 bit, inversione e Box-Muller per le distribuzioni, Fisher-Yates per i mescolamenti.
9. I **CSPRNG** devono essere imprevedibili (test del bit successivo); si costruiscono con cifrari e
   hash (ChaCha20, AES-CTR, DRBG del NIST) e si seminano con entropia del sistema.
10. I disastri reali (Netscape, Debian, PS3, chiavi deboli, Android) nascono quasi sempre da semi
    prevedibili o da numeri riutilizzati, non dall'algoritmo in sé.

## Glossario

- **Seme** (*seed*): valore iniziale da cui il PRNG ricava lo stato iniziale; determina l'intera sequenza.
- **Stato** (*state*): i dati interni che il generatore tiene in memoria e aggiorna a ogni passo.
- **Periodo** (*period*): lunghezza del ciclo dopo cui la sequenza si ripete.
- **Generatore di numeri pseudocasuali** (*pseudorandom number generator*, PRNG): algoritmo
  deterministico che imita una sequenza casuale.
- **Generatore di numeri veramente casuali** (*true random number generator*, TRNG): dispositivo che
  ricava numeri da un fenomeno fisico.
- **Entropia** (*entropy*): misura dell'imprevedibilità di una sorgente; in pratica, i bit "veramente
  casuali" raccolti per il seme.
- **Generatore congruenziale lineare** (*linear congruential generator*, LCG): $x_{n+1} = (a x_n + c) \bmod m$.
- **Generatore di Lehmer** o moltiplicativo (*multiplicative congruential generator*): LCG con $c = 0$.
- **Teorema di Hull e Dobell**: condizioni per cui un LCG con $c \ne 0$ ha periodo pieno.
- **Reticolo** (*lattice*): struttura regolare su cui cadono le $d$-uple di un LCG; misurata dal
  **test spettrale** (*spectral test*).
- **Registro a scorrimento a retroazione lineare** (*linear feedback shift register*, LFSR): generatore
  di bit basato su scorrimenti e XOR.
- **Equidistribuzione** (*equidistribution*): proprietà per cui, sull'intero periodo, ogni combinazione
  di $k$ uscite consecutive compare con la stessa frequenza.
- **Complessità lineare** (*linear complexity*): lunghezza del più corto LFSR che riproduce una sequenza.
- **Tempering**: trasformazione dell'uscita del Mersenne Twister che migliora la distribuzione dei bit.
- **Scrambler** / funzione di uscita (*output function*): trasformazione non lineare applicata allo
  stato per migliorare la qualità delle uscite.
- **Generatore basato su contatore** (*counter-based RNG*): calcola l'$n$-esimo numero come funzione
  di $n$ e di una chiave.
- **Salto in avanti** (*jump-ahead*): avanzare lo stato di moltissimi passi senza calcolarli uno a uno.
- **Valore p** (*p-value*): probabilità che una sequenza veramente casuale dia un risultato almeno così
  estremo in un test.
- **Distorsione del modulo** (*modulo bias*): non uniformità introdotta da `x % s` quando $s$ non divide
  il numero di valori possibili.
- **Campionamento con rifiuto** (*rejection sampling*): tecnica che scarta le estrazioni non valide e
  ripete.
- **Generatore crittograficamente sicuro** (*cryptographically secure PRNG*, CSPRNG): PRNG le cui uscite
  sono imprevedibili per qualunque avversario efficiente.
- **Test del bit successivo** (*next-bit test*): criterio di sicurezza dei CSPRNG.
- **DRBG** (*deterministic random bit generator*): nome usato dal NIST per i PRNG crittografici.
- **Nonce** (*number used once*): numero da usare una volta sola, per esempio nelle firme ECDSA.
- **Backdoor**: accesso nascosto che permette a chi ne conosce il segreto di aggirare la sicurezza.

## Lezioni correlate

- [[storia-degli-llm|Storia degli LLM]]: i modelli linguistici scelgono la parola successiva campionando da una
  distribuzione, con un PRNG; il seme rende riproducibili le risposte.
- [[fitgirl-repacks|FitGirl Repacks]]: tratta l'entropia nel senso della compressione dei dati, concetto collegato a
  quello di entropia della sorgente casuale.
- [[kick|Kick]]: lo streaming di slot online, i cui esiti dipendono da generatori di numeri casuali.
- [[entropia|Entropia]]: il concetto di entropia in fisica e in teoria dell'informazione (lezione non ancora scritta).
- [[metodo-monte-carlo|Metodo Monte Carlo]]: la principale applicazione scientifica dei PRNG (lezione non ancora scritta).
- [[crittografia|Crittografia]]: cifrari, hash e firme digitali su cui si basano i CSPRNG (lezione non ancora scritta).

## Per approfondire

- Donald E. Knuth, *The Art of Computer Programming*, vol. 2, *Seminumerical Algorithms*, cap. 3
  "Random Numbers": il trattato classico, con teoria degli LCG, test spettrale e test statistici.
- Pierre L'Ecuyer, "Random Number Generation", capitolo dell'*Handbook of Computational Statistics*
  (Springer): rassegna rigorosa e aggiornata delle famiglie di generatori.
- Melissa E. O'Neill, rapporto tecnico su PCG (2014): leggibile anche da non specialisti, con una
  buona discussione di cosa si chiede a un PRNG.
- David Blackman e Sebastiano Vigna, *Scrambled Linear Pseudorandom Number Generators* (2021): il
  punto di vista opposto, con un'analisi accurata dei generatori lineari.
- Niels Ferguson, Bruce Schneier e Tadayoshi Kohno, *Cryptography Engineering* (Wiley, 2010): capitolo
  sulla generazione di numeri casuali in crittografia, con il progetto Fortuna.
- Jason Donenfeld, "Random number generator enhancements for Linux 5.17 and 5.18" (2022): resoconto
  di prima mano della riscrittura del generatore di Linux.

## Fonti

**Testi e articoli accademici**
- L. Blum, M. Blum, M. Shub, "A Simple Unpredictable Pseudo-Random Number Generator", *SIAM Journal
  on Computing* 15(2), 364-383, 1986. https://shub.ccny.cuny.edu/articles/1986-A_simple_unpredictable_pseudo-random_number_generator.pdf
- D. Blackman, S. Vigna, "Scrambled Linear Pseudorandom Number Generators", *ACM Transactions on
  Mathematical Software* 47(4), 2021. https://arxiv.org/abs/1805.01407
- G. E. P. Box, M. E. Muller, "A Note on the Generation of Random Normal Deviates", *Annals of
  Mathematical Statistics* 29(2), 610-611, 1958 (citato tramite MathWorld e Wolfram Demonstrations).
- R. P. Brent, "Note on Marsaglia's Xorshift Random Number Generators", *Journal of Statistical
  Software* 11, 2004. https://maths-people.anu.edu.au/~brent/pd/rpb218.pdf
- R. Durstenfeld, "Algorithm 235: Random permutation", *Communications of the ACM* 7(7), 420, 1964
  (citato tramite NIST DADS e MIT Algorithm Wiki).
- I. Goldberg, D. Wagner, "Randomness and the Netscape Browser", *Dr. Dobb's Journal*, gennaio 1996.
  https://people.eecs.berkeley.edu/~daw/papers/ddj-netscape.html
- N. Heninger, Z. Durumeric, E. Wustrow, J. A. Halderman, "Mining Your Ps and Qs: Detection of
  Widespread Weak Keys in Network Devices", USENIX Security 2012. https://factorable.net/paper.html
- P. L'Ecuyer, R. Simard, "TestU01: A C Library for Empirical Testing of Random Number Generators",
  *ACM Transactions on Mathematical Software* 33(4), 2007 (con le slide del corso di M. Mascagni, FSU).
  https://www.cs.fsu.edu/~mascagni/DSoR/Slides/TestU01.pdf
- D. Lemire, "Fast Random Integer Generation in an Interval", *ACM Transactions on Modeling and
  Computer Simulation* 29(1), 2019. https://arxiv.org/abs/1805.10941
- P. Leopardi, articolo sui risultati di MT19937 e xor4096 nelle batterie di TestU01. https://maths-people.anu.edu.au/~leopardi/Leopardi-TestU01-paper-final.pdf
- G. Marsaglia, "Random Numbers Fall Mainly in the Planes", *Proceedings of the National Academy of
  Sciences* 61(1), 25-28, 1968.
- G. Marsaglia, "Xorshift RNGs", *Journal of Statistical Software* 8(14), 2003. https://ideas.repec.org/a/jss/jstsof/v008i14.html
- M. Matsumoto, T. Nishimura, "Mersenne Twister: A 623-dimensionally equidistributed uniform
  pseudorandom number generator", *ACM TOMACS* 8(1), 3-30, 1998; pagina degli autori:
  https://math.sci.hiroshima-u.ac.jp/m-mat/MT/ewhat-is-mt.html
- M. E. O'Neill, "PCG: A Family of Simple Fast Space-Efficient Statistically Good Algorithms for Random
  Number Generation", Harvey Mudd College, HMC-CS-2014-0905, 2014. https://www.pcg-random.org/paper.html
- S. K. Park, K. W. Miller, "Random Number Generators: Good Ones Are Hard to Find", *Communications of
  the ACM* 31(10), 1192-1201, 1988 (citato tramite fonti secondarie).
- J. K. Salmon, M. A. Moraes, R. O. Dror, D. E. Shaw, "Parallel Random Numbers: As Easy as 1, 2, 3",
  SC11, 2011. https://users.cs.utah.edu/~hari/teaching/bigdata/random123sc11.pdf
- G. L. Steele Jr., D. Lea, C. H. Flood, "Fast Splittable Pseudorandom Number Generators", OOPSLA 2014,
  453-472. https://2014.splashcon.org/event/oopsla2014-fast-splittable-pseudorandom-number-generators
- "Neutronics Calculation Advances at Los Alamos: Manhattan Project to Monte Carlo", arXiv:2103.06260
  (storia del metodo Monte Carlo e di von Neumann). https://arxiv.org/pdf/2103.06260
- "It Is High Time We Let Go Of The Mersenne Twister", arXiv:1910.06437. https://arxiv.org/html/1910.06437v3

**Opere di riferimento e documenti ufficiali**
- NIST, *SP 800-22 Rev. 1a: A Statistical Test Suite for Random and Pseudorandom Number Generators for
  Cryptographic Applications*, aprile 2010. https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-22r1a.pdf
- NIST, National Vulnerability Database, CVE-2008-0166. https://nvd.nist.gov/vuln/detail/CVE-2008-0166
- Debian Wiki, "SSLkeys". https://wiki.debian.org/SSLkeys
- IEEE Computer Society, "Derrick Henry Lehmer". https://history.computer.org/pioneers/lehmer.html
- RAND Corporation, *A Million Random Digits with 100,000 Normal Deviates*. https://www.rand.org/pubs/monograph_reports/MR1418.html
- Python Software Foundation, PEP 506 "Adding A Secrets Module To The Standard Library" e PEP 504.
  https://peps.python.org/pep-0506/ e https://peps.python.org/pep-0504/
- NumPy, documentazione "Random Generator" e "Upgrading PCG64 with PCG64DXSM".
  https://numpy.org/doc/stable/reference/random/generator.html
- OpenJDK, JEP 356 "Enhanced Pseudo-Random Number Generators". https://openjdk.org/jeps/356
- Codice sorgente di `java.util.Random` (commento sul generatore a 48 bit). https://developers.google.com/j2objc/javadoc/jre/reference/java/util/Random
- V8, "There's Math.random(), and then there's Math.random()", 2015. https://v8.dev/blog/math-random
- The Go Blog, "Secure Randomness in Go 1.22" e "Evolving the Go Standard Library with math/rand/v2", 2024.
  https://go.dev/blog/chacha8rand e https://go.dev/blog/randv2
- Rust, documentazione del crate `rand` (`ThreadRng`, `StdRng`). https://rust-random.github.io/rand/src/rand/rngs/thread.rs.html
- Intel, *Intel Digital Random Number Generator (DRNG) Software Implementation Guide*. https://www.intel.com/content/www/us/en/developer/articles/guide/intel-digital-random-number-generator-drng-software-implementation-guide.html
- J. A. Donenfeld, "Random number generator enhancements for Linux 5.17 and 5.18", 2022. https://www.zx2c4.com/projects/linux-rng-5.17-5.18
- Arch Wiki, "Random number generation". https://wiki.archlinux.org/title/Random_number_generation
- Android Developers Blog, "Some SecureRandom Thoughts", agosto 2013. https://android-developers.googleblog.com/2013/08/some-securerandom-thoughts.html
- Doom Wiki, "Pseudorandom number generator", e sorgente `m_random.c` di linuxdoom-1.10. https://doomwiki.org/wiki/RNG

**Altre fonti**
- Wikipedia (punto di partenza per orientarsi): voci "Middle-square method", "Linear congruential
  generator", "Lehmer random number generator", "RANDU", "Marsaglia's theorem", "Mersenne Twister",
  "Permuted congruential generator", "Counter-based random number generator", "Dual EC DRBG",
  "NIST SP 800-90A", "Fisher-Yates shuffle", "Box-Muller transform", "Hot Lotto fraud scandal", "RDRAND".
- Cloudflare Blog, "Harnessing chaos in Cloudflare offices" e post su LavaRand. https://blog.cloudflare.com/harnessing-office-chaos/
- S. Vigna e M. O'Neill, discussione su xoshiro256\*\*: "A Quick Look at Xoshiro256\*\*". https://pcg-random.org/posts/a-quick-look-at-xoshiro256.html
- The Register, "Android bug batters Bitcoin wallets", agosto 2013. https://www.theregister.com/2013/08/12/android_bug_batters_bitcoin_wallets/
- Sophos Naked Security, "Forensics uncover how brothers rigged the lottery", 2016. https://news.sophos.com/en-us/2016/04/08/forensics-uncover-how-brothers-rigged-the-lottery/
- Techdirt, "NIST Finally Removes NSA-Compromised Crypto Algorithm From Random Number Generator
  Recommendations", aprile 2014.
- Schneier on Security, "Linux Improves Its Random Number Generator", marzo 2022. https://www.schneier.com/blog/archives/2022/03/linux-improves-its-random-number-generator.html
- F. Grieu, messaggio su sci.crypt sul caso PS3 (riuso del numero segreto nelle firme ECDSA). https://groups.google.com/g/sci.crypt/c/3isJl28Slrw
- J. Swartz, articolo su ;login: (USENIX) con il racconto del "super-generatore" di Knuth. https://www.usenix.net/system/files/login/articles/1413-swartz.pdf
