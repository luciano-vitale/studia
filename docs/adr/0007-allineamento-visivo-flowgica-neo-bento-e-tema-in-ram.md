# Allineamento visivo al sistema Neo-Bento / Dev-Hub di Flowgica con tema solo in RAM

Stato: accepted

Per offrire coerenza identitaria all'interno dell'ecosistema Flowgica senza compromettere i vincoli di laboratorio scolastico, **StudIA Tutor Maieutico** adotta il sistema dual-theme di `flowgica-portal` — **Tech Neo-Bento** chiaro (`#F8F9FB`) e **Dev-Hub** scuro (`#0B0F19`) — con simbolo a nodi SVG in testata e favicon, font variable `Inter` e `JetBrains Mono` auto-ospitati offline (`.woff2`, licenza OFL), grammatica semantica a filetto sinistro per gli avvisi e selettore tema a 2 stati sole/luna con rilevamento automatico di `prefers-color-scheme`. A differenza di `flowgica-portal`, l'eventuale override manuale del tema è mantenuto esclusivamente in memoria volatile (RAM) senza scrivere nulla in `localStorage` ([ADR-0001](./0001-stateless-inference-loopback-and-lan.md)), mentre il terzo stato visivo di **scaffolding cognitivo** ad alto contrasto (`html.tm-high-contrast`, [ADR-0002](./0002-udl-scaffolding-without-health-profiling.md)) resta prioritario e disattiva griglia tecnica, bagliori radiali e gradienti.

## Opzioni considerate

- **Salvare la preferenza manuale del tema in `localStorage` come su `flowgica-portal`**: scartato perché violerebbe il **regime zero-data** stretto in RAM ([ADR-0001](./0001-stateless-inference-loopback-and-lan.md)) e lascerebbe preferenze residue su postazioni condivise tra studenti diversi nello stesso laboratorio.
- **Caricare `Inter` e `JetBrains Mono` da CDN o affidarsi ai soli font di sistema**: scartato perché una CDN violerebbe l'isolamento offline 100% ([ADR-0004](./0004-offline-static-bundle-and-rubber-duck-fallback.md)), mentre i soli font di sistema farebbero divergere la tipografia sulle postazioni scolastiche prive di questi caratteri installati.
- **Mantenere griglia tecnica e gradienti anche in modalità alto contrasto UDL**: scartato perché degraderebbe il contrasto netto e la leggibilità compensativa garantiti da [ADR-0002](./0002-udl-scaffolding-without-health-profiling.md).

## Conseguenze

- I quattro file `.woff2` variable (`Inter` e `JetBrains Mono`, normal/italic) e le relative licenze OFL sono inclusi in `src/assets/fonts/` e risolti da Vite con percorsi relativi compatibili con `base: './'`; `@fontsource/atkinson-hyperlegible` resta invariato per il controllo UDL *Font ad alta leggibilità*, che disattiva anche eventuali trasformazioni in tutto maiuscolo sui badge tecnici.
- [ADR-0006](./0006-ephemeral-reasoning-viewport-and-in-chat-pedagogical-guardrail.md) aggiorna il solo riferimento cromatico dell'anello di pulsazione di invito maieutico al token `--tm-pulse-ring` (`#2563eb` / `#38bdf8`), preservando inalterata la doppia dinamica ritmica.
- [GLOSSARY.md](../../GLOSSARY.md) rimane invariato e privo di dettagli stilistici o implementativi.
