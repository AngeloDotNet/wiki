# Sviluppo

[← README](../README.md)

---

## Come è fatto il sito

Ogni wiki è un'istanza separata del plugin `docs` di Docusaurus, con un proprio identificativo, un percorso di route uguale al nome della cartella (per esempio `/appengine`) e una propria sidebar.

- La navbar passa da una wiki all'altra con quattro menu a tendina: Applicazioni, Servizi, Librerie, Strumenti.
- Le sidebar sono generate dalle cartelle in `docs/` e ordinate con `sidebar_position`.
- La home (`src/pages/index.tsx`) porta alla prima pagina di ciascuna wiki.
- I file `.md` sono interpretati come CommonMark, quindi segnaposto come `<percorso del template>` non vengono letti come JSX.
- Il sito ha una sola lingua, l'italiano.

---

## Tecnologie

- [Docusaurus](https://docusaurus.io/) 3.10 con preset `classic`
- React 19 e TypeScript
- Prism per l'evidenziazione del codice (tema GitHub in chiaro, Dracula in scuro)
- Node.js 24 per il build Docker, Node.js 20 o superiore in locale
- nginx per il runtime (vedi [Docker e sicurezza](docker.md))

---

## Struttura del progetto

```
.
├── docs/                 # Le wiki, una cartella ciascuna (Markdown)
├── guida/                # Documentazione di questo repository
├── sidebars/             # Configurazione delle sidebar
├── src/
│   ├── css/custom.css    # Stili globali
│   └── pages/index.tsx   # Home con una card per wiki
├── static/img/           # Immagini statiche e favicon
├── nginx/                # Configurazione nginx e header di sicurezza
├── scripts/              # Script Node.js: versionamento, CSP, date di aggiornamento
├── .github/workflows/    # Workflow GitHub Actions
├── docusaurus.config.ts  # Configurazione del sito
├── Dockerfile            # Build multi-stage: Node.js → nginx
└── VERSION               # Versione corrente x.y.z
```

---

## Comandi

| Comando | Effetto |
|---|---|
| `npm ci --ignore-scripts` | Installa le dipendenze |
| `npm start` | Avvia il server di sviluppo con ricaricamento a caldo |
| `npm run build` | Genera il sito statico in `build/` |
| `npm run serve` | Serve in locale il contenuto di `build/` (dopo il build) |
| `npm run typecheck` | Controlla i tipi TypeScript con `tsc` |
| `npm run clear` | Pulisce la cache di Docusaurus |

---

## Aggiungere una pagina

1. Crea un file `.md` nella cartella della wiki, in `docs/`.
2. Imposta `title` e `sidebar_position` nel front matter.
3. Usa percorsi relativi per i link tra pagine: con `onBrokenLinks: 'throw'` un link rotto blocca il build.
4. Aggiungi una voce in cima al [changelog](../CHANGELOG.md).
5. Esegui `npm run typecheck` e `npm run build`.
