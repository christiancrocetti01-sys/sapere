---
name: lezione
description: Crea una lezione accademica completa, da libro di testo, su un argomento richiesto dall'utente, dopo una ricerca approfondita e verificata su fonti autorevoli, e la salva nel database "sapere". Usala quando l'utente chiede di creare, scrivere o preparare una lezione, un capitolo o una spiegazione da conservare su un argomento (es. "/lezione entropia", "fammi una lezione sulla Guerra dei Trent'anni").
argument-hint: <argomento>
---

# Skill: creare una lezione

Obiettivo: produrre una lezione che l'utente possa studiare **come un capitolo di un buon manuale
universitario**: completa, rigorosa, chiara, verificata. La qualità della lezione dipende soprattutto
dalla **qualità della ricerca**: non scrivere mai a memoria ciò che puoi verificare.

Leggi prima `CLAUDE.md` (convenzioni del progetto) e usa `modello.md` (in questa cartella) come struttura.

---

## Fase 0 — Inquadramento

La skill lavora **in completa autonomia**, dall'inizio alla fine, senza fermarsi a chiedere conferme
all'utente (così può girare anche come sotto-agente, più lezioni in parallelo).

1. Leggi `index.md`: esiste già una lezione sull'argomento o su argomenti vicini?
   - Se esiste già, **non sovrascriverla**: crea una lezione più specifica su un aspetto non coperto,
     oppure, se la richiesta è chiaramente di ampliarla, ampliala. Spiegalo nel resoconto finale.
   - Annota le lezioni esistenti collegabili (prerequisiti, correlate): le citerai con wikilink.
2. Definisci con precisione **cosa copre e cosa non copre** la lezione. Se l'argomento è troppo
   vasto per una sola lezione (es. "la fisica quantistica"), scegli tu un primo blocco coerente,
   scrivi quello e nel resoconto finale proponi le lezioni successive.
3. Scegli la **materia** (cartella) e lo **slug** del file secondo le convenzioni di `CLAUDE.md`.

## Fase 1 — Mappatura dell'argomento (ricerca esplorativa)

Prima di scrivere l'indice, capisci com'è fatto il campo:

- Cerca come l'argomento è organizzato nelle fonti di riferimento: indici di manuali universitari,
  programmi di corsi (syllabus), voci di enciclopedie specialistiche, articoli di rassegna (*review*).
- Individua: concetti fondamentali, sviluppo storico, figure chiave, formalizzazione (se esiste),
  applicazioni, dibattiti aperti, fraintendimenti diffusi, collegamenti con altre discipline.
- Fai ricerche **sia in italiano sia in inglese** (in inglese le fonti accademiche sono molto più
  numerose).

## Fase 2 — Indice dei capitoli

Stabilisci tu l'**indice dei capitoli** e il perimetro, sulla base della mappatura: deve coprire
l'argomento come lo coprirebbe un buon manuale (storia, fondamenti, meccanismi, applicazioni,
questioni aperte, fraintendimenti). **Non fermarti a chiedere approvazione**: procedi subito.
L'indice finale va riportato nel resoconto (Fase 6).

## Fase 3 — Ricerca approfondita

Questa è la fase più importante. Regole:

### Strategia
- Per **ogni capitolo** dell'indice fai ricerche dedicate, con più query diverse (sinonimi,
  termine inglese, nomi degli autori chiave, "lecture notes", "introduction to", "review").
- Usa la ricerca web nella modalità più approfondita disponibile (es. WebSearch `extended`) per
  argomenti di nicchia, recenti o tecnici.
- **Leggi le pagine per intero** (WebFetch / agente web-fetch), non accontentarti degli snippet
  dei risultati di ricerca.
- La ricerca di una lezione la fa **un solo agente**, capitolo per capitolo: **non** lanciare
  sotto-agenti per dividersi i capitoli dello stesso argomento. I sotto-agenti servono solo per
  lavorare su **argomenti diversi** in parallelo (vedi "Esecuzione in parallelo").

### Gerarchia delle fonti (dalla più alla meno affidabile)
1. Fonti primarie e accademiche: manuali universitari, articoli peer-reviewed, articoli di rassegna,
   dispense e corsi universitari (es. MIT OpenCourseWare), monografie.
2. Opere di riferimento specialistiche: Stanford Encyclopedia of Philosophy, Enciclopedia Treccani,
   Encyclopaedia Britannica, Oxford Reference, Scholarpedia, siti di enti ufficiali (ISTAT, NASA,
   CERN, OMS, musei, archivi).
3. Divulgazione di qualità: riviste scientifiche divulgative, libri divulgativi di esperti.
4. Wikipedia: **solo come punto di partenza** per orientarsi e trovare fonti migliori nelle note;
   non deve essere la fonte unica di nessun fatto importante.
5. Da evitare: blog anonimi, siti di contenuti generati in massa, forum, siti commerciali.

### Verifica dei fatti
- Ogni **dato puntuale** (date, numeri, nomi, citazioni, formule, attribuzioni di scoperte) va
  confermato da **almeno due fonti indipendenti** affidabili.
- Se le fonti sono in disaccordo, riportalo nella lezione ("le stime variano tra X e Y"; "secondo
  alcuni storici… secondo altri…").
- Distingui sempre **fatti consolidati**, **interpretazioni prevalenti** e **questioni dibattute**.
- Se qualcosa non sei riuscito a verificarlo, o lo togli o lo segnali esplicitamente con un
  riquadro `> [!warning] Da verificare`.
- Attenzione ai miti e alle attribuzioni false molto diffuse (aneddoti apocrifi, citazioni
  inventate): cercali attivamente e, se pertinenti, smontali nella sezione sui fraintendimenti.

### Durante la ricerca tieni un elenco delle fonti
Per ogni fonte effettivamente usata annota: autore/ente, titolo, editore o sito, anno, URL.
Non elencare fonti che non hai letto.

## Fase 4 — Scrittura

Segui `modello.md`. Principi didattici:

- **Dall'intuizione al rigore**: prima l'idea con un esempio concreto o un'analogia, poi la
  definizione precisa, poi la formalizzazione (formule, modelli, teoremi) se pertinente.
- **Perché prima del cosa**: spiega quale problema ha motivato un concetto e come ci si è arrivati.
- **Una cosa alla volta**: ogni concetto nuovo si appoggia solo su concetti già spiegati
  (nella lezione o in prerequisiti dichiarati).
- **Esempi svolti** e casi concreti in ogni capitolo, non solo teoria astratta.
- Termini tecnici: alla prima occorrenza in **grassetto**, con l'inglese tra parentesi in corsivo,
  es. **entropia** (*entropy*); poi vanno nel glossario.
- Formule in LaTeX, sempre seguite dal significato di ogni simbolo e da una lettura "a parole".
  Le formule in blocco (`$$...$$`) vanno sempre separate dal testo da una riga vuota, anche dentro i
  riquadri (riga `>` vuota prima e dopo): attaccate al testo finiscono dentro il paragrafo e su mobile
  spezzano le righe.
- Diagrammi Mermaid quando una struttura, un processo o una cronologia si capiscono meglio visivamente.
- Riquadri callout per definizioni (`> [!note] Definizione`), esempi (`> [!example]`),
  avvertenze (`> [!warning]`), curiosità (`> [!tip]`). Usa solo i tipi supportati da Quartz
  (`note`, `abstract`, `info`, `todo`, `tip`, `success`, `question`, `warning`, `failure`, `danger`,
  `bug`, `example`, `quote`): **non** esiste `[!definition]`.
- **Informazioni che invecchiano** (prezzi, quote di mercato, normative in corso, prodotti, classifiche,
  eventi degli ultimi mesi): datale sempre in modo esplicito ("a dicembre 2026", "nel primo semestre
  2026"), mai "oggi", "attualmente" o "recentemente" senza data. I capitoli dedicati a fatti molto
  recenti si aprono con un riquadro `> [!warning] Storia recentissima` che avverte che il quadro può
  cambiare e che le dichiarazioni delle aziende non sono valutazioni indipendenti.
- **Argomenti di salute** (farmaci, integratori, alimentazione, malattie, sport): subito dopo il riquadro
  "In sintesi" metti un riquadro `> [!warning] Avvertenza` che dica che la lezione ha scopo
  informativo e di studio e non sostituisce il parere di un medico o di un altro professionista
  sanitario. Dosi e protocolli si riportano come descritti dalle fonti, mai come consigli personali.
- **Nessun richiamo alle fonti nel testo** (niente note a piè di pagina, niente "[1]"): le fonti
  stanno tutte nella sezione finale. Fanno eccezione solo le citazioni testuali, che vanno attribuite.
- **Niente esercizi né domande di verifica.**
- Prosa scorrevole e ragionata, non un elenco di punti: gli elenchi solo dove servono davvero.
- Nessun limite di lunghezza: la lezione deve essere completa. Ma niente riempitivi né ripetizioni.

## Fase 5 — Revisione

Prima di salvare, rileggi tutta la lezione come un revisore severo:
- Ogni affermazione fattuale è supportata dalla ricerca? Ci sono dati scritti "a memoria" non verificati?
- La sequenza è logica? Ci sono concetti usati prima di essere spiegati?
- Le formule sono corrette e i simboli spiegati? Il Mermaid ha una sintassi valida?
- Ci sono contraddizioni interne? Ripetizioni? Parti troppo sbrigative rispetto all'indice stabilito nella Fase 2?
- Le fonti in fondo sono complete e corrispondono a ciò che hai effettivamente usato?
- Il `title` è breve e c'è la `description`? I riquadri usano solo tipi supportati da Quartz?
- Le informazioni che invecchiano sono tutte datate? Se l'argomento riguarda la salute, c'è l'avvertenza?

Correggi tutto ciò che trovi.

## Fase 6 — Salvataggio

1. Salva in `lezioni/<materia>/<slug>.md`. Il file **non** ha un titolo `# ...` nel corpo: il titolo
   è il `title` del frontmatter (il sito lo mostra già). Il `title` è **breve**: il nome
   dell'argomento in poche parole, senza due punti né sottotitolo (es. `"Caffeina"`, `"Mini PC"`,
   `"Storia degli LLM"`). Il sottotitolo va nel campo `description`: una frase che dice cosa copre la
   lezione (Quartz la usa per anteprime e motori di ricerca). Se la cartella della materia è nuova,
   crea anche `lezioni/<materia>/index.md` con `title: <Materia con l'iniziale maiuscola>`
   (dà il nome alla cartella nel sito), copiando lo stile delle altre materie.
2. Aggiungi la lezione a `index.md` (la home del sito) sotto la materia giusta (sezione `### <Materia>`,
   creala se manca, in ordine alfabetico), nel formato `- [[slug|Titolo breve]]: descrizione in una riga`.
3. Se esistono lezioni correlate, aggiungi in esse un wikilink verso la nuova lezione nella
   sezione "Lezioni correlate" (così il grafo resta connesso).
   Ogni wikilink, nella nuova lezione e in quelle correlate, ha **sempre il testo**:
   `[[slug|Titolo]]`, mai `[[slug]]` nudo (sul sito mostrerebbe lo slug grezzo). Dentro le tabelle
   Markdown la barra va scritta `\|`, es. `[[temu\|Temu]]`.
4. Aggiorna la sezione "Stato dei lavori" di `CLAUDE.md` se pertinente.
5. Commit git aggiungendo **solo i file che hai creato o modificato** (mai `git add -A`, che
   salverebbe anche file estranei presenti nella cartella), es.
   `git add lezioni/<materia>/<slug>.md index.md && git commit -m "Lezione: <titolo>"`, più
   l'eventuale `lezioni/<materia>/index.md`, le lezioni correlate toccate e `CLAUDE.md`.
   Controlla con `git status` che non resti nulla di tuo fuori dal commit. Se esiste un remote,
   fai anche `git push`.
6. Riferisci all'utente: percorso del file, indice finale dei capitoli, numero di fonti usate,
   eventuali punti segnalati "da verificare", eventuali lezioni successive suggerite.

---

## Esecuzione in parallelo (più lezioni insieme)

Quando l'utente chiede più lezioni insieme, l'agente principale (*orchestratore*) lancia
**un sotto-agente per argomento** (es. uno sulla creatina, uno sui mini PC…), ciascuno con
l'istruzione di seguire questo file. Mai più sotto-agenti sullo stesso argomento. Per evitare conflitti:

- **Ogni sotto-agente** esegue le Fasi 0–5, salva **solo** il proprio file
  `lezioni/<materia>/<slug>.md` e **non** modifica `index.md`, `CLAUDE.md` né altre lezioni,
  e **non** fa commit né push. Restituisce all'orchestratore: percorso del file, una riga di
  descrizione per l'indice, lezioni correlate da collegare, punti "da verificare".
- **L'orchestratore**, quando tutti hanno finito, esegue la Fase 6 per tutte le lezioni:
  aggiorna `index.md` e i collegamenti tra lezioni (anche tra quelle appena create),
  poi un unico commit (`Lezioni: <titolo1>, <titolo2>, …`), aggiungendo solo i file delle lezioni
  e quelli modificati in Fase 6, e push.
- Ogni sotto-agente fa da solo tutta la ricerca della Fase 3 per il proprio argomento.
