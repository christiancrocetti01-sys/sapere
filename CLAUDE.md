# Sapere — memoria del progetto

> Questo file è la memoria del progetto: viene letto all'avvio di ogni sessione (anche dopo `/clear`).
> Tienilo aggiornato quando cambiano decisioni, convenzioni o stato dei lavori.

## Scopo

Database personale di **lezioni accademiche** su argomenti che interessano all'utente, scritte come
capitoli di un libro di testo: complete, didattiche, verificate su fonti. Serve a non dimenticare
ciò che si impara chiedendo spiegazioni all'AI. È pubblicato come sito web con Quartz:
**https://christiancrocetti01-sys.github.io/sapere/**

## Struttura

```
sapere/
├── CLAUDE.md                     ← questa memoria (escluso dal sito)
├── AGENTS.md                     ← puntatore per altri agenti (escluso dal sito)
├── index.md                      ← home del sito + catalogo di tutte le lezioni, per materia
├── quartz.config.yaml            ← configurazione del sito Quartz (extends: default)
├── .github/workflows/deploy.yml  ← build e pubblicazione su GitHub Pages a ogni push su main
├── .claude/skills/lezione/
│   ├── SKILL.md                  ← procedura per creare una lezione
│   └── modello.md                ← modello (template) di una lezione
└── lezioni/
    ├── index.md                  ← pagina della cartella "Lezioni"
    └── <materia>/
        ├── index.md              ← dà il nome alla materia nel sito (title: Economia, ...)
        └── <slug>.md             ← le lezioni
```

## Come si crea una lezione

Usare la skill **`lezione`** (`/lezione <argomento>`), definita in `.claude/skills/lezione/SKILL.md`.
Qualsiasi agente che non supporta le skill deve comunque leggere e seguire quel file alla lettera.

## Convenzioni (decise con l'utente)

- **Lingua**: italiano. Termini tecnici con l'originale inglese tra parentesi alla prima occorrenza,
  es. "entropia (*entropy*)".
- **Lunghezza**: il più completa possibile, nessun limite. Profondità da manuale universitario,
  ma con spiegazioni che partono dall'intuizione.
- **Niente esercizi né domande di verifica.**
- **Autonomia**: la skill lavora dall'inizio alla fine senza chiedere conferme (nemmeno sull'indice).
  Più lezioni si possono generare in parallelo con **un sotto-agente per argomento**
  (mai più sotto-agenti sullo stesso argomento; regole nella sezione "Esecuzione in parallelo"
  della skill). Per lanci grandi meglio 3–4 lezioni alla volta (6 in parallelo hanno esaurito
  il limite di utilizzo; i sotto-agenti interrotti si riprendono con SendMessage).
- **Ricerca**: la skill è ottimizzata per una ricerca il più completa possibile, con verifica
  incrociata dei fatti. Le **fonti vanno solo in fondo** alla lezione (sezione "Fonti"),
  senza richiami nel testo che interrompano la lettura.
- **File**: `lezioni/<materia>/<slug>.md`, nomi in minuscolo, kebab-case, senza accenti
  (es. `lezioni/fisica/entropia.md`). Materie in minuscolo senza accenti (es. `filosofia`, `economia`).
- **Titolo**: solo nel `title` del frontmatter, **nessun `# Titolo`** nel corpo (Quartz lo mostra già).
  Il `title` è breve (es. "Caffeina", "Mini PC"); il sottotitolo va nel campo `description`.
- **Informazioni che invecchiano** (prezzi, mercato, normative, eventi recenti): sempre datate
  ("a dicembre 2026"), mai "oggi" o "attualmente".
- **Salute**: le lezioni su farmaci, integratori, alimentazione e simili hanno in cima un riquadro
  di avvertenza ("non sostituisce il parere di un medico").
- **Riquadri**: solo i tipi supportati da Quartz (`note`, `tip`, `warning`, `example`, ...);
  `[!definition]` non esiste.
- **Collegamenti tra lezioni**: wikilink stile Obsidian/Quartz **sempre con il testo**, es.
  `[[relativita-generale|Relatività generale]]`: un `[[slug]]` nudo sul sito mostra lo slug grezzo
  ("relativita-generale"). Dentro le tabelle la barra va scritta `\|`. I link a lezioni non ancora
  scritte sono ammessi (promemoria): appaiono sbiaditi e non cliccabili.
- **Formule** in LaTeX (`$...$`, `$$...$$`), **diagrammi** in Mermaid, **riquadri** con la sintassi
  callout di Obsidian/Quartz (`> [!note]`, `> [!warning]`, `> [!example]`, ecc.).
- Ogni nuova lezione va aggiunta a `index.md` nel formato `- [[slug|Titolo breve]]: descrizione`
  e salvata con un commit git + push (il push pubblica il sito).

## Sito web (Quartz 5)

- Costruito dalla **GitHub Action ufficiale** `quartz-community/action@v1` (nessuna copia di Quartz
  nel repo), con `directory: .`; pubblicato su GitHub Pages (Source: GitHub Actions).
- `quartz.config.yaml` esclude dal sito `.claude`, `.github`, `quartz`, `CLAUDE.md`, `AGENTS.md`.
- `strictLineBreaks: true` (plugin obsidian-flavored-markdown): un a capo singolo nel sorgente è uno spazio,
  così le righe spezzate a ~100 caratteri non producono `<br>` (su mobile spezzavano le frasi) (2026-12-14).
- CSS personalizzato in `quartz/styles/custom.scss` (la Action lo copia sopra quello di Quartz): riquadri
  che non si allargano oltre lo schermo e formule in blocco con scorrimento orizzontale (2026-12-14).
- Frecce su/giù da PC: tenendole premute la pagina scorre a velocità di lettura costante, senza accelerazione
  (richiesta dell'utente: tenere premuto mentre legge). Plugin locale in `quartz/static/scorrimento/`
  (la Action copia `quartz/static/`); la velocità è `VELOCITA` in `dist/index.js`, 250 px/s (scelta dall'utente, 2026-12-15).
- Prova in locale: clonare `jackyzha0/quartz` in una cartella temporanea, `npm ci`, copiarci
  sopra `quartz/static/` e `quartz/styles/custom.scss`, `npx quartz plugin install --config <config>`, poi
  `npx quartz build -d <percorso di sapere> --config <percorso di sapere>/quartz.config.yaml -o <out>` (cancellare il `quartz.lock.json` che crea nel repo)
  e servire `<out>` (es. `npx http-server`). In locale l'Esplora punta a `/sapere/...` e dà 404: è normale.
- Documentazione: https://quartz.jzhao.xyz/

## Decisioni prese

- Repo GitHub **pubblico**: https://github.com/christiancrocetti01-sys/sapere (branch `main`).
- Sito gratuito su **GitHub Pages**: https://christiancrocetti01-sys.github.io/sapere/
- Analytics disattivati.
- **Immagini nelle lezioni: per ora no** (2026-12-10). Idea discussa e rinviata: se un giorno si
  aggiungono, solo poche e mirate, con licenza libera (Wikimedia Commons, pubblico dominio),
  scaricate nel repo, con didascalia, autore e licenza; niente immagini generate dall'AI per
  contenuti tecnici.

## Stato dei lavori

- [x] Struttura del progetto, memoria, skill `lezione` e modello (2026-12-10)
- [x] Prime 6 lezioni generate in parallelo, un sotto-agente per argomento (2026-12-10):
  aliexpress, temu, mini-pc, storia-degli-llm, caffeina, creatina
- [x] Creare repo GitHub (pubblico) e fare push (2026-12-10)
- [x] Sito Quartz su GitHub Pages (2026-12-10)
- [x] Rilette le prime lezioni (verifiche a campione: fatti corretti) e rivista la skill:
  titoli brevi + `description`, informazioni datate, avvertenza salute, tipi di riquadro,
  commit solo dei file toccati (2026-12-10)
- [x] Lezioni Vinted, Honda CBR600RR (nuova materia `motori`) e Red Bull, in parallelo (2026-12-10)
- [x] Lezione Epicondilite ed epitrocleite, con focus sulla riabilitazione (nuova materia `medicina`) (2026-12-10)
- [x] Lezioni Calisthenics endurance (nuova materia `sport`), Fryderyk Chopin (nuova materia `musica`),
  Claude Code e S&P 500, in parallelo con 4 sotto-agenti (2026-12-10)
- [x] Lezione Pusheen (nuova materia `cultura-pop`) (2026-12-10)
- [x] Lezione Civiltà greca, quadro d'insieme (nuova materia `storia`) (2026-12-10)
- [x] Lezioni Agenti IA, Elon Musk, Amazon, FitGirl Repacks ed eBay, in parallelo con 5 sotto-agenti
  (5 insieme sono andati a buon fine) (2026-12-11)
- [x] Lezioni Israele e Conflitto israelo-palestinese (nuova materia `geopolitica`), Comunità ebraiche
  (nuova materia `religione`) e Israele e le multinazionali (economia), in parallelo con 4 sotto-agenti;
  istruzioni di neutralità, posizioni attribuite e distinzione Stato di Israele / ebrei (2026-12-11)
- [x] Lezioni Carte Pokémon e Surugaya (economia) e Hikikomori (nuova materia `psicologia`),
  in parallelo con 3 sotto-agenti (2026-12-11)
- [x] Lezione PRNG, generatori di numeri pseudocasuali (informatica) (2026-12-12)
- [x] Lezioni Shutter Island (nuova materia `cinema`) e L'isola di Epstein (nuova materia `cronaca`),
  in parallelo con 2 sotto-agenti; per Epstein regole su livelli di evidenza, repliche e vittime (2026-12-12).
  Da aggiornare: esito del Transparency Act II (veto entro il 16/12/2026) e indagini britanniche
  su Andrew Mountbatten-Windsor e Mandelson
- [x] Lezioni Interstellar e Tenet (cinema), in parallelo con 2 sotto-agenti (2026-12-12)
- [x] Lezione Vivo, il produttore cinese di smartphone (economia) (2026-12-14)
- [x] Lezioni Buco nero (nuova materia `fisica`), Kick (economia) ed Emme Team e Bugalalla (cronaca,
  un'unica lezione su richiesta dell'utente perché le due vicende sono intrecciate), in parallelo con
  3 sotto-agenti (2026-12-14). Da aggiornare: processo per diffamazione a Bugamelli (udienza 28/01/2027),
  opposizione Mediaset al blocco del servizio delle Iene, inchiesta francese su Kick (caso Pormanove)
- [x] Controllo del sito da mobile e correzioni (a capo, riquadri, formule in blocco) (2026-12-14)
- [x] Lezioni sulla lore di Hollow Knight e Hollow Knight: Silksong (nuova materia `videogiochi`), in parallelo
  con 2 sotto-agenti (2026-12-14). Le wiki dei fan (hollowknight.wiki, Fandom) bloccano la lettura automatica.
  Da aggiornare: lore di Sea of Sorrow (espansione di Silksong uscita l'11/12/2026)
- [x] Lezione Artificial Analysis, il sito della classifica dei modelli di IA (informatica) (2026-12-14).
  Da aggiornare: versioni dell'Intelligence Index e classifica (cambiano ogni pochi mesi)
- [x] Lezione Marvel prima di Doomsday (cinema): ripasso del MCU senza spoiler del nuovo film (2026-12-16). Metodo anti-spoiler:
  Wikipedia via API con la revisione precedente a una data limite (`rvstart`), articoli da web.archive.org, filtro sulle frasi
  che nominano il film. Non aggiungere la trama di Doomsday a questa lezione: semmai farne una separata
