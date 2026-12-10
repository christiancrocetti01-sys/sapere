# Sapere — memoria del progetto

> Questo file è la memoria del progetto: viene letto all'avvio di ogni sessione (anche dopo `/clear`).
> Tienilo aggiornato quando cambiano decisioni, convenzioni o stato dei lavori.

## Scopo

Database personale di **lezioni accademiche** su argomenti che interessano all'utente, scritte come
capitoli di un libro di testo: complete, didattiche, verificate su fonti. Serve a non dimenticare
ciò che si impara chiedendo spiegazioni all'AI. In futuro verrà pubblicato come sito web con Quartz.

## Struttura

```
sapere/
├── CLAUDE.md                    ← questa memoria
├── AGENTS.md                    ← puntatore per altri agenti (Codex, Cursor, ecc.)
├── INDICE.md                    ← catalogo di tutte le lezioni, per materia
├── .claude/skills/lezione/
│   ├── SKILL.md                 ← procedura per creare una lezione
│   └── modello.md               ← modello (template) di una lezione
└── lezioni/<materia>/<slug>.md  ← le lezioni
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
  della skill).
- **Ricerca**: la skill è ottimizzata per una ricerca il più completa possibile, con verifica
  incrociata dei fatti. Le **fonti vanno solo in fondo** alla lezione (sezione "Fonti"),
  senza richiami nel testo che interrompano la lettura.
- **File**: `lezioni/<materia>/<slug>.md`, nomi in minuscolo, kebab-case, senza accenti
  (es. `lezioni/fisica/entropia.md`). Materie in minuscolo senza accenti (es. `filosofia`, `economia`).
- **Collegamenti tra lezioni**: wikilink stile Obsidian/Quartz, es. `[[entropia]]` o
  `[[entropia|testo del link]]`.
- **Formule** in LaTeX (`$...$`, `$$...$$`), **diagrammi** in Mermaid, **riquadri** con la sintassi
  callout di Obsidian/Quartz (`> [!note]`, `> [!warning]`, `> [!example]`, ecc.).
- Ogni nuova lezione va aggiunta a `INDICE.md` e salvata con un commit git.

## Decisioni prese

- Sito statico con **Quartz** (grafo dei collegamenti, backlink, ricerca), da fare **dopo**
  aver provato la prima lezione.
- Repo GitHub **pubblico**: https://github.com/christiancrocetti01-sys/sapere (branch `main`).
  Il sito verrà pubblicato gratis su **GitHub Pages**.

## Stato dei lavori

- [x] Struttura del progetto, memoria, skill `lezione` e modello (2026-12-10)
- [x] Prime 6 lezioni generate in parallelo, un sotto-agente per argomento (2026-12-10):
  aliexpress, temu, mini-pc, storia-degli-llm, caffeina, creatina
- [ ] Rileggere le prime lezioni e rivedere la skill in base al risultato
- [x] Creare repo GitHub (pubblico) e fare push (2026-12-10)
- [ ] Impostare il sito Quartz e pubblicarlo
