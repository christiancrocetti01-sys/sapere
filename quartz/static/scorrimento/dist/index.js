// Plugin locale di Quartz: tenendo premuta la freccia giù (o su) la pagina scorre a velocità
// costante, adatta a leggere mentre scorre, senza la pausa e l'accelerazione del browser.
// Sta in quartz/static/ perché è la cartella che la GitHub Action copia dentro Quartz.

// Velocità in pixel al secondo: è l'unico valore da cambiare per regolarla. Nelle lezioni una
// parola occupa in media 2,7 px di altezza (schermo da 1440 px): 120 px/s = circa 2700 parole al minuto.
const VELOCITA = 120

// Eseguita nel browser (viene inserita nella pagina come testo).
function scorrimento(velocita) {
  // Con la navigazione SPA lo script può essere rieseguito: si attiva una volta sola.
  if (window.scorrimentoAttivo) return
  window.scorrimentoAttivo = true

  const TOCCO_MS = 200 // sotto questa durata è un tocco, non una pressione
  const TOCCO_PX = 60 // avanzamento di un tocco: circa due righe

  let tasto = null
  let verso = 0
  let inizio = 0
  let prima = 0
  let posizione = 0
  let fotogramma = 0

  // Campi di testo e riquadri con scorrimento proprio (es. risultati della ricerca)
  // mantengono il comportamento normale delle frecce.
  function usaLeFrecce(elemento) {
    if (!(elemento instanceof Element)) return false
    if (elemento.closest("input, textarea, select, video, audio, [contenteditable], [role=dialog]"))
      return true
    for (let e = elemento; e && e !== document.body && e !== document.documentElement; e = e.parentElement) {
      if (e.scrollHeight > e.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(e).overflowY))
        return true
    }
    return false
  }

  function passo(ora) {
    // Il limite evita un salto se il browser si blocca per un momento.
    const secondi = Math.min(Math.max(ora - prima, 0), 100) / 1000
    prima = ora
    // Se la pagina è stata spostata in altro modo (es. rotellina), si riparte da lì.
    if (Math.abs(window.scrollY - posizione) > 2) posizione = window.scrollY
    const massimo = document.documentElement.scrollHeight - window.innerHeight
    posizione = Math.min(Math.max(posizione + verso * velocita * secondi, 0), massimo)
    window.scrollTo({ top: posizione, behavior: "instant" })
    fotogramma = requestAnimationFrame(passo)
  }

  function ferma() {
    cancelAnimationFrame(fotogramma)
    tasto = null
  }

  window.addEventListener("keydown", (evento) => {
    if (evento.key !== "ArrowDown" && evento.key !== "ArrowUp") return
    if (evento.ctrlKey || evento.altKey || evento.metaKey || evento.shiftKey) return ferma()
    if (evento.defaultPrevented || usaLeFrecce(evento.target)) return
    evento.preventDefault()
    if (evento.key === tasto) return // ripetizione automatica del tasto già premuto
    ferma()
    tasto = evento.key
    verso = tasto === "ArrowDown" ? 1 : -1
    inizio = prima = performance.now()
    posizione = window.scrollY
    fotogramma = requestAnimationFrame(passo)
  })

  window.addEventListener("keyup", (evento) => {
    if (evento.key !== tasto) return
    ferma()
    if (performance.now() - inizio < TOCCO_MS) {
      window.scrollBy({ top: verso * TOCCO_PX, behavior: "smooth" })
    }
  })

  // Se la finestra perde il fuoco il rilascio del tasto non arriva.
  window.addEventListener("blur", ferma)
  document.addEventListener("visibilitychange", ferma)
}

export default function Scorrimento() {
  return {
    name: "Scorrimento",
    markdownPlugins: () => [], // Quartz richiede almeno un metodo da "transformer"
    externalResources: () => ({
      js: [
        {
          loadTime: "afterDOMReady",
          contentType: "inline",
          script: `(${scorrimento.toString()})(${VELOCITA})`,
        },
      ],
    }),
  }
}
