# Changelog

Registro delle modifiche alla wiki unificata (`docs/claude-config/`, `docs/sagreeventi/`, `docs/license-management/`, `docs/personal-idp/`, `docs/blazor-ui/`, `docs/angular-ui/`, `docs/appengine/`, `docs/registro-servizi/`, `docs/personal-dms/`, `docs/efcore-generic-repository/` e `docs/minimalapi-template/`). Giorni più recenti in alto; dentro lo stesso giorno, gli interventi più recenti in alto.

## 2027-01-02 — MinimalApi Template: middleware e nuove opzioni

**Perché:** il template ha aggiunto le opzioni `--repository` e `--idempotency` e una pipeline configurabile.

**Cosa:** opzioni, configurazione, middleware, funzioni opzionali e novità.

**Dove:** `docs/minimalapi-template/`.

**Verifica:** `npm run typecheck` e `npm run build` riusciti.

---

## 2027-01-01 — claude-config: CLAUDE.md per profilo

**Perché:** il modello del `CLAUDE.md` viene ora copiato con i soli testi del profilo scelto.

**Cosa:** effetto sulla copia, «Scheda di avvio» a otto campi e marcatori dei blocchi per chi modifica il modello.

**Dove:** `docs/claude-config/uso.md`, `docs/claude-config/manutenzione.md`.

**Verifica:** `npm run typecheck` e `npm run build` non eseguibili: dipendenze non installate (`tsc` e `docusaurus` non trovati).

---

## 2027-01-01 — MinimalApi Template: nuova wiki

**Perché:** il template `MinimalApi.Template` 2.0.0 non aveva una wiki.

**Cosa:** sette pagine, sidebar, card in home con copertina, anteprima social e voci nel README.

**Dove:** `docs/minimalapi-template/`, `sidebars/`, `src/data/wikis.ts`, `static/img/`, `social-preview/`.

**Verifica:** `npm run typecheck` e `npm run build`.

---

## 2026-12-31 — AppEngine: motivi di errore personalizzati

**Perché:** `Results.Abstractions` accetterà motivi di errore definiti dall'applicazione.

**Cosa:** sezione sui motivi personalizzati, esempio di mappatura e voce in «Prossimo rilascio».

**Dove:** `docs/appengine/`.

**Verifica:** `npm run typecheck` e `npm run build`.

---

## 2026-12-31 — AppEngine: novità del rilascio 6.1.0

**Perché:** i pacchetti del rilascio sono pubblicati e la pagina li dava ancora come «Prossimo rilascio».

**Cosa:** la sezione diventa «6.1.0 — 31 dicembre 2026», con le versioni sul feed.

**Dove:** `docs/appengine/novita.md`.

**Verifica:** versioni lette dal feed; `npm run typecheck` e `npm run build`.

## 2026-12-31 — AppEngine: pagine allineate al codice

**Perché:** alcune pagine non riportavano lo stato attuale dei pacchetti.

**Cosa:**

- blocco di una riga: i dati *owned* vengono riletti;
- versione di FusionCache 2.11.0;
- `HealthCheckTimeoutSeconds` nell’esempio di configurazione di Redis;
- pacchetti opzionali completi nella pagina del metapacchetto e nella struttura del repository.

**Dove:** `docs/appengine/`.

**Verifica:** `npm run typecheck` e `npm run build`.

---

## 2026-12-31 — AppEngine: risposta del CRUD per una chiave rifiutata

**Perché:** il `422` di EFCore sulla chiave ha ora la forma degli errori di validazione.

**Cosa:** descrizione della risposta e voce in «Correzioni» nelle novità.

**Dove:** `docs/appengine/`.

**Verifica:** `npm run typecheck` e `npm run build`.

---

## 2026-12-31 — AppEngine: pacchetti di diagnostica e idempotenza

**Perché:** AppEngine ha quattro pacchetti nuovi e un controllo di salute per Redis.

**Cosa:** pagine di HealthChecks, CorrelationId, Idempotency e Idempotency.Redis; aggiornate introduzione, installazione, sviluppo, novità e Caching.Redis.

**Dove:** `docs/appengine/`.

**Verifica:** `npm run typecheck` e `npm run build`.

---

## 2026-12-30 — Angular UI: Storybook online

**Perché:** il repository `frontend-components` è pubblico e lo Storybook viene pubblicato su GitHub Pages.

**Cosa:** link allo Storybook online e descrizione del workflow di pubblicazione.

**Dove:** `docs/angular-ui/`.

**Verifica:** `npm run typecheck` e `npm run build`.

---

## 2026-12-30 — claude-config 3.15.0

**Perché:** la versione 3.15.0 del kit è stata rilasciata.

**Cosa:** la guida `appengine` non è più indicata come non pubblicata; novità della versione e tipi di risultato di AppEngine.

**Dove:** `docs/claude-config/`.

**Verifica:** `npm run build`.

---

## 2026-12-30 — AppEngine: tipi Result propri

**Perché:** AppEngine sostituisce la libreria di Marco Minerva con tipi propri.

**Cosa:** nuova pagina di `Results.Abstractions`, pagina di `Results` riscritta, novità del 6.0.0 con le versioni pubblicate sul feed e pagine dei pacchetti allineate.

**Dove:** `docs/appengine/`.

**Verifica:** `npm run build`.

---

## 2026-12-30 — AppEngine: rilascio 5.0.0

**Perché:** i pacchetti sono sul feed, ma la wiki li dava ancora come non pubblicati e alcune pagine descrivevano il comportamento precedente.

**Cosa:** novità del 5.0.0 con le modifiche incompatibili; pagine di `Licensing`, `Serialization`, `Permissions`, `EFCore`, `OpenApi` e `TinyAppEngine` allineate ai README.

**Dove:** `docs/appengine/`.

**Verifica:** `npm run typecheck` e `npm run build`.

---

## 2026-12-29 — Versione 0.15.0

**Perché:** le pagine pubblicate con #147 e #151 non avevano fatto salire la versione.

**Cosa:** versione portata a 0.14.0; con il merge su `main` di oggetto `feat(docs): release 0.15.0` la CI passa a 0.15.0.

**Dove:** `VERSION`, `package.json`, `package-lock.json`.

**Verifica:** `node scripts/bump-version.mjs --dry-run`, `npm run typecheck` e `npm run build`.

---

## 2026-12-29 — Wiki allineate ai repository e README più breve

**Perché:** EFCore Generic Repository è passato al feed privato con nuovo comportamento, `claude-config` ha una guida nuova, e il `README.md` era troppo lungo.

**Cosa:**

- EFCore: feed NuGet, filtri del soft delete, transazioni con nuovi tentativi, cancellazione per chiave;
- claude-config: guida `appengine` (non ancora pubblicata) e versioni 3.13.0 e 3.14.0;
- `README.md` ridotto, con il dettaglio in `guida/`.

**Dove:** `docs/efcore-generic-repository/`, `docs/claude-config/plugin.md`, `README.md`, `guida/`.

**Verifica:** `npm run typecheck` e `npm run build`.

---

## 2026-12-29 — AppEngine: licenze, database per tenant e blocco di riga

**Perché:** il repository ha un pacchetto nuovo e due funzionalità non descritte.

**Cosa:** pagina `Licensing`, sezione sul database per tenant in `Permissions`, blocco di una riga in `EFCore`, voce «Non ancora pubblicato» nelle novità.

**Dove:** `docs/appengine/`.

**Verifica:** `npm run typecheck` e `npm run build` senza errori.

## 2026-12-29 — AppEngine: pagine per area e pacchetti pubblicati

**Perché:** i nuovi pacchetti di AppEngine sono sul feed, quattro non avevano una pagina e gli avvisi di codice non pubblicato erano superati.

**Cosa:** pagine dei pacchetti rigenerate dai README e raccolte per area (indirizzi invariati); pagine nuove per `Permissions`, `Security`, `Auth.Keycloak` e `Auth.Identity`; introduzione, installazione, sviluppo e novità aggiornate.

**Dove:** `docs/appengine/`.

**Verifica:** `npm run typecheck` e `npm run build`.

## 2026-12-29 — claude-config: `/kit:pr` diventa `/kit:pull-request`

**Perché:** nel repository `claude-config` (issue #376) la skill è stata rinominata, perché digitando `/pr` il menu proponeva `/privacy-settings`.

**Cosa:** nome nuovo nelle pagine del plugin, con la nota che vale dalla versione successiva alla 3.13.0.

**Dove:** `docs/claude-config/plugin.md`, `docs/claude-config/contenuto.md`.

**Verifica:** `npm run typecheck` e `npm run build`.

## 2026-12-27 — AppEngine: una pagina per pacchetto e Novità

**Perché:** la sezione era ferma alla versione 2 non pubblicata (issue #156 del repository `appengine`).

**Cosa:** una pagina per ogni pacchetto, ricavata dai README; introduzione, installazione e sviluppo aggiornate; nuova pagina «Novità». Il codice non ancora rilasciato è segnalato nelle pagine.

**Dove:** `docs/appengine/`.

**Verifica:** `npm run typecheck` e `npm run build`.

## 2026-12-26 — AppEngine: pacchetti Auth e OpenApi

**Perché:** nel repository `AppEngine` (piano #101) l’autenticazione JWT e la documentazione OpenAPI sono passate da `Tools` a due pacchetti propri.

**Cosa:** pacchetti `Auth` e `OpenApi`, limiti e validazione all’avvio delle impostazioni JWT, algoritmo accettato, nuovo namespace, `UserId` e `IsAuthenticated` dell’utente corrente.

**Dove:** `docs/appengine/`.

**Verifica:** `npm run typecheck` e `npm run build`.

## 2026-12-24 — AppEngine: nuovi pacchetti della versione 2

**Perché:** nel repository `AppEngine` (piano #101) le funzioni di `Tools` sono state divise in pacchetti separati. La versione 2 non è ancora pubblicata, e le pagine lo dicono.

**Cosa:** quattro nuovi pacchetti (`Serialization`, `Localization`, `Errors`, `Results`), registrazioni per pacchetto, risposta `422` per la validazione, paginazione con `PaginatedList<T>`.

**Dove:** `docs/appengine/`.

**Verifica:** `npm run typecheck` e `npm run build`.

## 2026-12-24 — claude-config: conferma unica, merge di sincronizzazione e revisione fullstack

**Perché:** nel repository `claude-config` (piano #349) sono cambiati il rilascio, la consegna e i temi di `/kit:revisione`.

**Cosa:** una sola conferma per tag, release e pulizia; merge della sola PR di sincronizzazione da parte di Claude; controlli aggiunti in `/kit:consegna` ed elenco dei modelli a fine consegna; tema `fullstack` e checklist di accessibilità per componente.

**Dove:** `docs/claude-config/plugin.md`.

**Verifica:** `npm run typecheck` e `npm run build`.

## 2026-12-23 — claude-config: code review nella consegna, tre nuovi temi e controlli Blazor

**Perché:** nel repository `claude-config` (piano #349) sono cambiati il flusso di consegna, i temi di `/kit:revisione` e gli hook sui file Blazor. Le modifiche non hanno ancora un numero di versione: la wiki descrive il comportamento attuale del repository.

**Cosa:** `/code-review` prima della PR in `/kit:consegna` e `/kit:pr develop` (`senza-review` la salta); i temi `performance-backend`, `contratto` e `audit-blazor`; `async void` e i divieti del C# bloccati anche nei `.razor`.

**Dove:** `docs/claude-config/plugin.md`.

**Verifica:** `npm run typecheck` e `npm run build`.

## 2026-12-23 — Rilascio 0.11.1

### Rilascio 0.11.1

**Sicurezza:** dipendenze aggiornate con `npm audit fix` (`postcss-selector-parser`, `parse5`); restano le voci senza correzione compatibile, descritte in #105.

**Corretto:** la build delle pull request senza segreti (Dependabot) falliva per il nome dell'immagine non valido.

**Perché:** patch SemVer. Il sito non cambia comportamento.

**Dove:** `CHANGELOG.md`; `VERSION`, `package.json` e `package-lock.json` li aggiorna la CI al merge su `main`.

**Verifica:** `npm run typecheck` e `npm run build`.

## 2026-12-23 — Vulnerabilità delle dipendenze e build delle PR di Dependabot

**Perché:** nuove segnalazioni di `npm audit` dopo la deroga di #105. Le PR di Dependabot fallivano perché non ricevono i segreti e il nome dell'immagine risultava non valido.

**Cosa:** `npm audit fix` senza `--force`: `postcss-selector-parser` 6.1.6 e 7.2.1 (comprende la PR #141) e `hast-util-raw` 9.2.2 con `parse5` 8.1.1. Nel workflow il nome dell'immagine ripiega su `local` quando manca l'utente Docker Hub.

**Residuo:** 30 vulnerabilità (1 critica, 19 alte, 10 moderate), dalle catene di `websocket-driver`, `parse5`, `domutils` e `css-what`, senza correzione compatibile.

**Dove:** `package-lock.json`, `.github/workflows/build-push.yml`.

**Verifica:** `npm ci --ignore-scripts`, `npm run typecheck`, `npm run build` e generazione della CSP. La modifica al workflow si verifica solo con una PR verso `main`.

## 2026-12-23 — Rilascio 0.11.0

### Rilascio 0.11.0

**Modificato:** le dieci wiki sono raggruppate nella barra di navigazione in quattro menu (Applicazioni, Servizi, Librerie, Strumenti).

**Corretto:** riquadri informativi che in sei pagine comparivano come testo.

**Perché:** minor SemVer. Cambia la navigazione del sito, senza rotture.

**Dove:** `CHANGELOG.md`; `VERSION`, `package.json` e `package-lock.json` li aggiorna la CI al merge su `main`.

**Verifica:** `npm run typecheck` e `npm run build`.

## 2026-12-23 — Riquadri informativi mostrati come testo

**Perché:** la forma `:::info Titolo` non è riconosciuta con la configurazione attuale: il riquadro compariva come testo grezzo.

**Cosa / Dove:** titolo scritto `:::info[Titolo]` (e `:::note[Titolo]`) in sei pagine di `angular-ui`, `blazor-ui`, `efcore-generic-repository`, `license-management` e `personal-idp`.

**Verifica:** `npm run typecheck`, `npm run build` e controllo dell'HTML generato.

## 2026-12-23 — Menu di navigazione raggruppato

**Perché:** con dieci wiki le voci in fila nella barra in alto (in colonna nel menu ☰ sugli schermi stretti) erano troppe.

**Cosa:** quattro menu a tendina: Applicazioni, Servizi, Librerie e Strumenti, con le wiki in ordine alfabetico. La homepage non cambia.

**Dove:** `src/data/wikis.ts` (campo `category`, obbligatorio), `docusaurus.config.ts`, `README.md`.

**Verifica:** `npm run typecheck`, `npm run build` e schermate del sito servito in locale.

## 2026-12-23 — Rilascio 0.10.0

### Rilascio 0.10.0

**Aggiunto:** wiki di Angular UI, AppEngine, Registro Servizi, Personal DMS ed EFCore Generic Repository.

**Modificato:** favicon, logo, pagina 404 e banner del README ridisegnati; aree della homepage in ordine alfabetico; pagine di Claude Code Kit, Blazor UI, PersonalIdp e SagreEventi aggiornate.

**Corretto:** build dell'immagine, che falliva perché cinque cartelle di documentazione non erano nel repository.

**Perché:** minor SemVer. Ci sono contenuti nuovi e nessuna rottura.

**Dove:** `CHANGELOG.md`; `VERSION`, `package.json` e `package-lock.json` li aggiorna la CI al merge su `main`.

**Verifica:** `npm run typecheck` e `npm run build`.

## 2026-12-23 — Aggiunte al repository le wiki mancanti

**Perché:** il build dell'immagine su `main` falliva: `src/data/wikis.ts` dichiarava dieci wiki, ma cinque cartelle di `docs/` non erano mai state aggiunte a git.

**Cosa / Dove:** `docs/angular-ui/`, `docs/appengine/`, `docs/registro-servizi/`, `docs/personal-dms/` e `docs/efcore-generic-repository/`; insieme, gli aggiornamenti rimasti in locale alle pagine di `claude-config`, `blazor-ui`, `personal-idp` e `sagreeventi` e le sezioni delle nuove wiki in `CLAUDE.md`.

**Verifica:** `npm ci --ignore-scripts`, `npm run typecheck` e `npm run build` su una copia pulita dei soli file committati.

## 2026-12-23 — README allineato alle dieci wiki

**Perché:** il README parlava ancora di sei wiki e non elencava AppEngine, Registro Servizi e Personal DMS.

**Cosa / Dove:** numero, elenco, route e cartelle in `README.md`.

**Verifica:** rilettura delle sezioni modificate.

## 2026-12-23 — Wiki EFCore Generic Repository

**Perché:** richiesta di aggiungere il progetto come fatto per Angular UI, con banner e PNG per la Social preview.

**Cosa:** nuova wiki (introduzione, installazione, sei guide, sviluppo), scheda in homepage, copertina e PNG locale. Le pagine descrivono anche le modifiche non ancora committate nel repository applicativo (versione 1.1, non ancora su NuGet), per scelta dell'utente.

**Dove:** `docs/efcore-generic-repository/`, `sidebars/`, `src/data/wikis.ts`, `static/img/`, `docusaurus.config.ts`, `README.md`, `CLAUDE.md`.

**Verifica:** `npm run typecheck` e `npm run build`; controllo visivo di copertina e PNG.

## 2026-12-23 — Immagini Social preview per i repository GitHub

**Perché:** richiesta di ricavare dai banner le PNG per la Social preview di GitHub, senza versionarle.

**Cosa:** dieci PNG 1280×640 (nome del repository, descrizione e mockup del banner, senza filigrana), generate solo in locale; la cartella è esclusa da Git.

**Dove:** `social-preview/` (non versionata), `.gitignore`.

**Verifica:** dimensioni e peso sotto 1 MB, controllo visivo, `git check-ignore`.

## 2026-12-23 — Wiki di base per AppEngine, Registro Servizi e Personal DMS

**Perché:** richiesta di preimpostare le wiki dei tre progetti, come fatto per Angular UI.

**Cosa:** per ciascuna scheda in homepage, copertina, menu e tre pagine di base scritte dal codice attuale.

**Dove:** `docs/appengine/`, `docs/registro-servizi/`, `docs/personal-dms/`, `sidebars/`, `src/data/wikis.ts`, `static/img/`, `docusaurus.config.ts`, `README.md`, `CLAUDE.md`.

**Verifica:** `npm run typecheck` e `npm run build`; controllo visivo delle copertine.

## 2026-12-23 — Documentazione di Angular UI: due lacune colmate

**Perché:** il confronto tra ciò che la libreria esporta e le pagine ha trovato due dettagli mancanti.

**Cosa:** proprietà dei singoli tipi di campo di `ui-form-builder` e posizioni di `ui-toaster`.

**Dove:** `docs/angular-ui/componenti/compositi.md`, `docs/angular-ui/componenti/feedback.md`.

**Verifica:** `npm run typecheck` e `npm run build`.

## 2026-12-23 — Copertine di Blazor UI e Angular UI come librerie di componenti

**Perché:** le due copertine mostravano dati di un'applicazione (quella di Angular UI richiamava Sagre & Eventi), mentre sono librerie di componenti.

**Cosa:** Blazor UI mostra la pagina galleria con i componenti divisi per area; Angular UI un editor con il template e la relativa anteprima. Le due impaginazioni sono diverse.

**Dove:** `static/img/home-blazor-ui.svg`, `static/img/home-angular-ui.svg`.

**Verifica:** `npm run typecheck` e `npm run build`; controllo visivo in un browser.

## 2026-12-23 — Favicon, logo, pagina 404 e banner del README ridisegnati

**Perché:** richiesta di rendere più realistiche e professionali la favicon e le immagini collegate.

**Cosa:** nuovo libro aperto con copertina, spessore delle pagine e segnalibro, usato in favicon, pagina 404 e banner; la favicon compare anche come logo nella barra in alto.

**Dove:** `static/img/favicon.svg`, `static/img/404.svg`, `static/img/readme-banner.svg`, `docusaurus.config.ts`.

**Verifica:** `npm run typecheck` e `npm run build`; controllo visivo in un browser.

## 2026-12-23

### Copertine della homepage ridisegnate

**Perché:** richiesta di copertine più realistiche e professionali.

**Cosa:** sei mockup vettoriali delle interfacce, con dati di esempio inventati; restano le etichette e la scritta «WORK IN PROGRESS» su Sagre & Eventi e License Manager.

**Dove:** `static/img/home-*.svg`.

**Verifica:** resa controllata in un browser; `npm run typecheck` e `npm run build`.

### Copertina di Sagre & Eventi: nomi delle tecnologie

**Perché:** richiesta di un riferimento alle tecnologie, come per le librerie di componenti.

**Cosa:** etichette «Angular» e «ASP.NET Core».

**Dove:** `static/img/home-sagre.svg`.

**Verifica:** resa controllata in un browser; `npm run build`.

### SagreEventi: screenshot della versione 2.0.0

**Perché:** le immagini mostravano l'interfaccia precedente.

**Cosa:** rifatti i tre screenshot della PWA (online, senza rete, nuova versione) con il client compilato dal ramo `main` e risposte vuote al posto dell'API.

**Dove:** `static/img/pwa-*.png`.

**Verifica:** immagini controllate a vista; `npm run build`.

### Copertine di Blazor UI e Angular UI: nomi delle tecnologie

**Perché:** richiesta di un riferimento alle tecnologie nelle copertine.

**Cosa:** due etichette di testo per copertina (Blazor e MudBlazor, Angular e PrimeNG), senza loghi.

**Dove:** `static/img/home-blazor-ui.svg`, `static/img/home-angular-ui.svg`.

**Verifica:** resa controllata in un browser; `npm run build`.

### Nuova wiki Angular UI

**Perché:** richiesta di una wiki per la libreria di componenti Angular, come quelle esistenti.

**Cosa:** dodici pagine scritte dal codice della versione 0.3.0, sidebar, copertina e voce in homepage.

**Dove:** `docs/angular-ui/`, `sidebars/angular-ui.ts`, `static/img/home-angular-ui.svg`, `src/data/wikis.ts`, `docusaurus.config.ts`, `README.md`, `CLAUDE.md`.

**Verifica:** `npm run typecheck` e `npm run build`.

### Copertina di Blazor UI e allineamento ai repository

**Perché:** richiesta di togliere la filigrana e di verificare che le wiki siano aggiornate.

**Cosa:** tolta la scritta «WORK IN PROGRESS» dalla copertina; Blazor UI portata alla versione 0.1.2; tolta la frase secondo cui il kit non ha regole Blazor.

**Dove:** `static/img/home-blazor-ui.svg`, `docs/blazor-ui/intro.md`, `docs/blazor-ui/installazione.md`, `docs/claude-config/manutenzione.md`.

**Verifica:** confronto con i repository; `npm run typecheck` e `npm run build`.

## 2026-12-22 — claude-config: regole e guide Blazor

**Perché:** il kit copre ora anche i frontend Blazor.
**Cosa / Dove:** modulo `blazor.md` in `docs/claude-config/contenuto.md` e le tre guide in `docs/claude-config/plugin.md`.
**Verifica:** `npm run typecheck` e `npm run build` senza errori.

## 2026-12-22

### Blazor UI: prima versione pubblicata

**Perché:** le pagine dicevano che nessun pacchetto era stato pubblicato e che le pipeline non erano mai state eseguite.

**Cosa:** stato alla versione 0.1.1, indice completo dei componenti, feed in `http` per chi installa e per la pubblicazione.

**Dove:** `docs/blazor-ui/intro.md`, `docs/blazor-ui/installazione.md`, `docs/blazor-ui/sviluppo.md`.

**Verifica:** `npm run typecheck` e `npm run build`.

### Blazor UI: pubblicazione dei pacchetti

**Perché:** la libreria ha ora un workflow di pubblicazione.

**Cosa:** secret richiesti, versione, tag e job del workflow.

**Dove:** `docs/blazor-ui/sviluppo.md`.

### Blazor UI: installazione dei pacchetti

**Perché:** la prova da applicazioni esterne ha mostrato che nella WebAssembly autonoma mancavano gli stili isolati dei componenti.

**Cosa:** installazione dal feed privato con mappatura delle fonti e foglio degli stili dell'applicazione.

**Dove:** `docs/blazor-ui/installazione.md`.

### Blazor UI: form generato da uno schema

**Perché:** nuovo componente composito della libreria.

**Cosa:** sezione su `UiFormFields` e parametro `Error` di `UiFileUpload`.

**Dove:** `docs/blazor-ui/componenti/compositi.md`, `docs/blazor-ui/componenti/form.md`.

### Blazor UI: stato vuoto

**Perché:** primo dei componenti compositi della libreria.

**Cosa:** nuova pagina con `UiEmptyState` e rimando nella pagina di introduzione.

**Dove:** `docs/blazor-ui/componenti/compositi.md`, `docs/blazor-ui/intro.md`.

### Blazor UI: sidebar e struttura dell'applicazione

**Perché:** nuovi componenti di layout della libreria.

**Cosa:** sezione su `UiAppShell` e `UiSidebar`.

**Dove:** `docs/blazor-ui/componenti/layout.md`.

### Blazor UI: percorso, schede e procedura a passi

**Perché:** nuovi componenti di navigazione della libreria.

**Cosa:** sezioni su `UiBreadcrumb`, `UiTabs` e `UiStepper`.

**Dove:** `docs/blazor-ui/componenti/navigazione.md`.

### Blazor UI: menu e menu contestuale (`componenti/navigazione.md`)

**Perché:** la libreria ha i componenti di menu.

**Cosa:** nuova pagina `componenti/navigazione.md`.

**Verifica:** `npm run typecheck` e `npm run build`.

## 2026-12-21

### Blazor UI: dialog e pannello laterale (`componenti/overlay.md`)

**Perché:** la libreria ha i primi componenti di overlay.

**Cosa:** nuova pagina `componenti/overlay.md`.

**Verifica:** `npm run typecheck` e `npm run build`.

### Blazor UI: tema prima dell'interattività (`tema.md`)

**Perché:** `UiStyles` ora applica il tema giusto già alla pagina inviata dal server.

**Cosa:** nuova sezione con il parametro `Mode`; tolto il limite noto.

**Verifica:** `npm run typecheck` e `npm run build`.

### Blazor UI: versione dell'SDK richiesta

**Perché:** `global.json` del progetto ora fissa la versione esatta.

**Cosa:** aggiornate `sviluppo.md` e `intro.md`.

**Verifica:** `npm run typecheck` e `npm run build`.

### Blazor UI: componenti di layout (`componenti/layout.md`)

**Perché:** la libreria ha i primi componenti di layout.

**Cosa:** nuova pagina `componenti/layout.md`: `UiCard`, `UiPageHeader`, `UiAccordion` e `UiAccordionItem`.

**Verifica:** `npm run typecheck` e `npm run build`.

### SagreEventi: versione corrente nella pagina Informazioni (`sagreeventi/informazioni.md`)

**Perché:** richiesta di riallineare le wiki ai repository applicativi; la pagina riportava ancora la versione `1.2.0`, mentre il repository è alla `2.0.0`.

**Cosa:** corretta la versione in `informazioni.md`. Confrontati anche PersonalIdp, claude-config, License Manager e Blazor UI con i rispettivi changelog: dai controlli a campione non risultano altre differenze.

**Verifica:** versione letta da `src/SagreEventi.Web/package.json`; `npm run typecheck` e `npm run build`.

### claude-config: versioni 3.11.0 e 3.12.0 (`claude-config/`)

**Perché:** la sezione delle versioni si fermava alla 3.10.0.

**Cosa:** `plugin.md`, due paragrafi.

**Verifica:** testo confrontato con il `CHANGELOG.md` del kit; `npm run typecheck` e `npm run build` senza errori.

### claude-config: ciclo di lavoro (`claude-config/`)

**Perché:** nel kit c'è un nuovo ciclo di lavoro (ragiona, pianifica, esegui, controlla), valido in ogni profilo.

**Cosa:** `funzionamento.md` (nuova sezione), `intro.md` (rimando) e `plugin.md` (promemoria di `ask-one-question`).

**Verifica:** testo confrontato con `core.md` e `prompt-start.mjs`; `npm run typecheck` e `npm run build` senza errori.

**Note:** le modifiche del kit descritte sono rilasciate nella 3.12.0.

## 2026-12-20

### PersonalIdp: logout verso le applicazioni collegate (`personal-idp/`)

**Perché:** nel repository applicativo l'IdP ora avvisa le applicazioni alla chiusura di una sessione.

**Cosa:** `configurazione.md` (nuova sezione ed eventi di sicurezza) e `intro.md`.

**Verifica:** testo confrontato con il codice; `npm run typecheck` e `npm run build`.

### PersonalIdp: lingua del profilo nella console (`personal-idp/`)

**Perché:** nel repository applicativo la console ora applica e salva la lingua del profilo.

**Cosa:** `configurazione.md`, sezione sulla localizzazione dei messaggi.

**Verifica:** testo confrontato con il codice; `npm run typecheck` e `npm run build`.

## 2026-12-19

### PersonalIdp: Angular 22 e area account (`personal-idp/`)

**Perché:** nel repository applicativo le SPA sono passate ad Angular 22 ed è arrivata l'area account con cambio email, esportazione e cancellazione.

**Cosa:** `intro.md`, `architettura.md`, `configurazione.md` (nuova sezione, eventi di sicurezza, menu e lingua), `avvio.md` (percorsi della SPA di login), `test.md`.

**Verifica:** testo confrontato con il codice; `npm run typecheck` e `npm run build`.

### PersonalIdp: CSP delle immagini di console e login (`personal-idp/`)

**Perché:** con la CSP precedente le due immagini mostravano una pagina bianca.

**Cosa:** `configurazione.md` descrive gli hash degli script scritti alla build dell'immagine.

**Verifica:** `npm run typecheck` e `npm run build`.

### PersonalIdp: console su Angular Material (`personal-idp/`)

**Perché:** nel repository applicativo anche la console di amministrazione è passata da PrimeNG ad Angular Material, e i test di integrazione non dipendono più dai user-secrets dell'API.

**Cosa:** `architettura.md` (libreria e tema della console, tolta la nota sulla console ancora su PrimeNG); `test.md` (dipendenze escluse da Dependabot, isolamento dei test di integrazione).

**Verifica:** testo confrontato con il codice e con `.github/dependabot.yml`; `npm run typecheck` e `npm run build`.

## 2026-12-18

### claude-config: `/kit:pr`, `/kit:consegna`, hook `approve-cleanup` e permessi

**Perché:** nel repository `claude-config` (piano #312) `pr-develop` e `pr-main` sono diventate una sola skill `/kit:pr`, è nata `/kit:consegna`, un nuovo hook `approve-cleanup` approva la cancellazione dei branch con la PR mergiata e una pagina del repository descrive i permessi che tolgono le conferme del flusso di consegna. Le modifiche non hanno ancora un numero di versione: la wiki descrive il comportamento attuale del repository.

**Cosa:**
- `docs/claude-config/plugin.md`: famiglia «approvazioni» e sezione con la tabella di `approve-cleanup`; paragrafo sui permessi; nella tabella dei comandi una riga `/kit:pr` (tre modi: `develop`, `main`, `pulizia`) al posto di `/kit:pr-develop` e `/kit:pr-main`, e una riga `/kit:consegna`; l'unico modo che Claude può lanciare da sé è `/kit:pr develop`; riferimenti in `/kit:commit-passo` e in «Integrazione GitHub»; gli hook sono otto. I comandi restano sedici.
- `docs/claude-config/contenuto.md`: le skill che leggono `git-pr-rilascio.md`.
- Le sezioni «Con la versione X» di `plugin.md` e le voci storiche di questo file non si riscrivono: descrivono versioni già rilasciate.

**Verifica:** `npm ci --ignore-scripts`, `npm run typecheck` e `npm run build` senza errori (nessun link rotto: il build è configurato con `onBrokenLinks: 'throw'`); nelle pagine di `claude-config` nessun riferimento a `pr-develop` o `pr-main` fuori dalle sezioni storiche «Con la versione X» e nessun percorso reale del PC (ricerca di `Disco_E` e `C:\Users`).

**Note:** la pagina `docs/permessi.md` del repository `claude-config` è citata come testo e non come link, perché non è ancora sul branch principale. La wiki aveva già modifiche non committate (17 file, tra cui `plugin.md`, `contenuto.md` e questo file) precedenti a questo intervento: non è stato fatto nessun commit.

### Allineamento di tutte le wiki ai repository applicativi

**Perché:** richiesta dell'utente di rileggere la documentazione dei repository e aggiornare le wiki; `claude-config` era alla 3.10.0, PersonalIdp alla 0.7.0 e SagreEventi alla 2.0.0.

**Cosa:**
- `claude-config/`: versioni 3.9.0 e 3.10.0 (sedici comandi, con `/kit:stato`, `/kit:segnala` e `/kit:eject`), template incluso nel plugin senza più `KIT_CONFIG_TEMPLATE_DIR` obbligatoria, modalità solo avvisi degli hook, misura dei tempi, peso delle regole in `/kit:diagnosi`, sette temi frontend di `/kit:revisione`, `security-avanzata.md` con `paths:`, profilo `standard` consigliato.
- `personal-idp/`: API sotto `/api/v1` (0.7.0), registro attività con `audit.read`, login SPA su Angular Material (ADR 0015, 0016, 0018), correzione di `--encrypt-totp-keys`.
- `sagreeventi/`: requisito Node, anteprima dei link, icone e schermate di avvio della PWA, gzip di nginx.
- `blazor-ui/`: nessuna modifica, il repository non ha cambiamenti dopo il 2026-11-30.
- `license-management/`: non controllato, il repository `license-manager` non è nella cartella dei progetti di questo PC.

**Dove:** `docs/claude-config/` (`plugin.md`, `intro.md`, `contenuto.md`, `uso.md`), `docs/personal-idp/` (tutte le pagine con rotte `/api`), `docs/sagreeventi/` (`sviluppo.md`, `sincronizzazione-pwa.md`, `deployment.md`).

**Verifica:** testo confrontato con i `CHANGELOG.md`, i README e i `docs/` dei repository; `npm run typecheck` e `npm run build` senza errori; ricerca di `Disco_E` e `C:\Users` in `docs/` senza risultati.

## 2026-12-16

### SagreEventi: client su Angular 22 e Angular Material (`sagreeventi/`)

**Perché:** nel repository applicativo PrimeNG è stato sostituito da Angular Material e il client è passato ad Angular 22.

**Cosa:** `architettura.md` (tabella dei progetti e motivazioni dello stack) e `intro.md` (descrizione) non citano più PrimeNG né Angular 21.

**Verifica:** pagine rilette; `npm run typecheck` e `npm run build` non eseguiti in questo intervento.

## 2026-12-14

### Claude config: Angular Material al posto di PrimeNG (`claude-config/`)

**Perché:** PrimeNG dalla 22 non è open source e le regole del kit passano ad Angular Material e CDK.

**Cosa:** libreria UI nella descrizione dei moduli frontend, guida di migrazione nell'elenco di `docs/`, elenco delle librerie da tenere d'occhio. La modifica al kit non è ancora rilasciata.

**Dove:** `docs/claude-config/contenuto.md`, `docs/claude-config/manutenzione.md`.

**Verifica:** `npm run build`.

### PersonalIdp: versioni 0.6.1–0.6.5 (`personal-idp/`)

**Perché:** PersonalIdp ha rilasciato cinque versioni con correzioni alle immagini, controlli sulla supply chain e aggiornamenti di dipendenze che le pagine non descrivevano.

**Cosa:** OpenIddict 7.10; Node 24.15 per i test; revoca dell'autorizzazione al riuso di un refresh token; `tmpfs` di console e login nel compose di produzione; scansione, SBOM e provenienza delle immagini; Dependabot e controllo delle licenze.

**Dove:** `docs/personal-idp/` (`intro.md`, `avvio.md`, `configurazione.md`, `test.md`).

**Verifica:** testo confrontato con `CHANGELOG.md`, `README.md`, `docs/readme/` e compose del repository applicativo; `npm run typecheck` e `npm run build`.

### Claude config: versione 3.8.0 (`claude-config/`)

**Perché:** il repository `claude-config` ha rilasciato la 3.8.0 (tredici comandi) e le pagine davano alcune funzioni come non rilasciate.

**Cosa:** comando `/kit:sessione`; paragrafo della 3.8.0 nelle versioni; prerequisiti di installazione; domanda sulla wiki una volta per sessione e non nel profilo `mini`; riepilogo prima delle domande, worktree e verifica delle prestazioni.

**Dove:** `docs/claude-config/` (`plugin.md`, `intro.md`, `contenuto.md`, `funzionamento.md`, `manutenzione.md`).

**Verifica:** testo confrontato con `docs/`, le skill e `prompt-start.mjs` del repository `claude-config`; `npm run typecheck` e `npm run build`.

## 2026-12-12

### claude-config: versionamento delle API (`claude-config/contenuto.md`)

**Perché:** `contratto.md` del template ora definisce anche versionamento e compatibilità delle API, non ancora rilasciati.

**Cosa:** descrizione di `contratto.md` nella tabella dei moduli.

**Dove:** `docs/claude-config/contenuto.md`.

**Verifica:** `npm run typecheck` e `npm run build`.

## 2026-12-11

### claude-config: allineamento al repository (`claude-config/`)

**Perché:** il template ha cambiato comandi, moduli, flusso dei commit e documentazione, e le pagine non erano più allineate.

**Cosa:** dodici comandi; commit creati senza un ok per ciascuno; modulo `manutenzione-kit.md`, scadenza delle fonti e misura del peso delle regole; politica SemVer e guida di migrazione; descrizioni di `security.md`, `ci/`, `global.example.json` e `settings.example.json`; cartella del template come variabile di sistema o di shell.

**Dove:** `docs/claude-config/` (`contenuto.md`, `funzionamento.md`, `intro.md`, `manutenzione.md`, `plugin.md`, `uso.md`).

**Verifica:** `npm run typecheck` e `npm run build`.

### PersonalIdp: log ed eventi di sicurezza (`personal-idp/`)

**Perché:** PersonalIdp ha cambiato destinazione e formato dei log e aggiunto due eventi di sicurezza (issue #499 del repository applicativo).

**Cosa:** log in JSON su stdout e su file, con la differenza di conservazione; livello di `OpenIddict`; eventi `AuthSecondFactorFailed` e `RefreshTokenReuse`; limiti noti aggiornati.

**Dove:** `docs/personal-idp/configurazione.md`.

**Verifica:** testo allineato a `docs/readme/` del repository applicativo; `npm run typecheck` e `npm run build`.

## 2026-12-10

### PersonalIdp: configurazione di Redis (`personal-idp/`)

**Perché:** Redis conserva il portachiavi che serve anche a decifrare i segreti TOTP, e la wiki non diceva come configurarlo (issue #548 del repository applicativo).

**Cosa:** nuova sezione con AOF, `noeviction`, assenza di TTL, attivazione dell'AOF su un'istanza con dati e backup; rimando dall'avvio con Docker.

**Dove:** `docs/personal-idp/configurazione.md`, `avvio.md`.

**Verifica:** testo allineato a `docs/readme/docker.md` e al runbook del repository applicativo; `npm run typecheck` e `npm run build`.

### PersonalIdp: passkey come secondo fattore (`personal-idp/`)

**Perché:** la versione 0.6.0 di PersonalIdp ha aggiunto le passkey (issue #489 e #538 del repository applicativo) e la wiki non le citava.

**Cosa:** secondo fattore con TOTP o passkey; nuova sezione su gestione, configurazione (`Passkeys:RelyingPartyId`, `PASSKEY_RELYING_PARTY_ID`), endpoint, migrazioni, eventi e passkey persa o rubata; reset dell'MFA, test end-to-end ed elenco degli ADR aggiornati.

**Dove:** `docs/personal-idp/intro.md`, `configurazione.md`, `avvio.md`, `test.md`, `architettura.md`.

**Verifica:** testo confrontato con ADR 0014, runbook, `docs/readme/` ed endpoint del repository applicativo; `npm run typecheck` e `npm run build` eseguiti.

## 2026-12-09

### Claude config: Fase 4 delle skill e degli hook, non ancora rilasciata (`claude-config/plugin.md`)

**Perché:** il repository `claude-config` ha chiuso la Fase 4 (issue #200, passi #201–#210) dopo la 3.7.0; le modifiche sono nel repository ma non ancora rilasciate, e la pagina del plugin non le descriveva tutte.

**Cosa:** nella tabella dei comandi: `/kit:buongiorno` con lo stato di git già raccolto e il modello Sonnet; `/kit:buonasera` con lo script `priorita.mjs`; `/kit:avvia-progetto` con il commit `chore(rules)`; `/kit:regole` con il caso C; `/kit:commit-passo` con `git fetch origin` e partenza da `origin/develop`; frase sugli argomenti corretta (`rilascio` e `revisione` ne hanno due); voce `priorita` di `kit-progetti.json` scritta con lo script. Restano le aggiunte già fatte nella stessa pagina per `/kit:diagnosi`, `KIT_HOOKS` e il registro dei blocchi.

**Dove:** `docs/claude-config/plugin.md`.

**Verifica:** testo confrontato con `plugins/kit/skills/*/SKILL.md`, `plugins/kit/scripts/priorita.mjs` e `docs/skill.md` del repository `claude-config`.

## 2026-12-07

### Claude config: versione 3.7.0 (`claude-config/plugin.md`, `contenuto.md`)

**Perché:** il repository `claude-config` è passato alla 3.7.0 (2026-12-05) e le pagine non descrivevano ancora la divisione di `git-flusso.md`, gli helper condivisi del plugin, il blocco di `gh api` in scrittura e i nuovi segreti riconosciuti.

**Cosa:** `contenuto.md`: la riga di `git-flusso.md` non parla più di PR, rilascio e skill; nuova riga per `git-pr-rilascio.md` (`rules-optional/`, letto prima di PR, tag e rilascio); nella sezione del plugin, gli helper `lib/io.mjs` e `lib/secrets.mjs`. `plugin.md`: `guard-commands` con il blocco di `gh api` in scrittura su impostazioni, accessi, merge, repository e ref; `guard-secrets` con i token GitHub, Slack, Stripe e npm e la chiave di archiviazione; paragrafo «Con la versione 3.7.0» nella sezione «Versioni».

**Dove:** `docs/claude-config/contenuto.md`, `docs/claude-config/plugin.md`.

**Verifica:** testo confrontato con `.claude/rules/`, `.claude/rules-optional/git-pr-rilascio.md`, `plugins/kit/scripts/guard-commands.mjs` e `plugins/kit/scripts/lib/secrets.mjs` del repository `claude-config`.

### PersonalIdp: rotazione della chiave, test di architettura, Redis e pulizia dei token (`personal-idp/`)

**Perché:** il repository `PersonalIdp` ha aggiunto dopo l'ultimo allineamento la rotazione con chiave precedente (#412), i test di architettura con ArchUnitNET (#418), la condivisione in Redis di DataProtection, rate limit e cache della localizzazione (#358 e seguenti), il job notturno di pulizia dei token OpenIddict (#294). La pagina della rotazione diceva che i token in corso smettono di valere subito.

**Cosa:** `avvio.md`: la rotazione passa da `Certificates__PreviousSigningPaths__0` (un'ora di sovrapposizione). `test.md` e `architettura.md`: NetArchTest sostituito da ArchUnitNET; una dipendenza vietata fa fallire i test (non «non compila»). `configurazione.md`: Redis obbligatorio fuori da sviluppo con i tre usi (DataProtection, rate limit fail closed, cache FusionCache); job delle 03:30 per i token OpenIddict.

**Dove:** `docs/personal-idp/avvio.md`, `test.md`, `architettura.md`, `configurazione.md`.

**Verifica:** ogni affermazione confrontata con `src/PersonalIdp.Api/Program.cs`, `Jobs/OpenIddictTokensCleanup.cs`, `Services/RedisFixedWindowRateLimiter.cs`, `Infrastructure/Localization/LocalizationRegistration.cs` e `docs/runbook-sicurezza.md` del repository. Nessun cambio al repository applicativo.

**Note:** la voce «Versione» della pagina PersonalIdp non è stata aggiunta: la pagina non riporta versioni. Avatar, tema nel profilo e pubblicazione su Docker Hub erano già documentati.

### SagreEventi: versione nella pagina Informazioni (`sagreeventi/informazioni.md`)

**Perché:** la pagina diceva che la versione di sviluppo era `1.1.0`, ma `src/SagreEventi.Web/package.json` è alla `1.2.0` dal rilascio del 2026-11-26.

**Cosa:** `informazioni.md`, sezione «Versione e data della build»: `1.1.0` → `1.2.0`.

**Dove:** `docs/sagreeventi/informazioni.md`.

**Verifica:** `src/SagreEventi.Web/package.json` del repository `sagreeventi` (`"version": "1.2.0"`). Le altre pagine di SagreEventi già descrivevano la 1.2.0 (form a tre passi, mappa, periodi dei temi, aggiornamenti della PWA), verificate nel codice.

**Note:** `license-management` e `blazor-ui` controllati senza modifiche: il `CHANGELOG.md` del repository `license-manager` non ha voci dopo l'11 novembre e il pacchetto di test resta `NetArchTest.Rules` 1.3.2 e il changelog di `fe-blazor-components` è coperto dalle voci della wiki.

### Rilascio 0.9.2

**Corretto:** vulnerabilità di sicurezza delle dipendenze transitive, segnalate da `npm audit` (#106): `cross-spawn`, `ws`, `http-proxy-middleware`, `serve-handler` e `minimatch` aggiornati senza cambi di versione maggiore; override `minimatch` alzato a 11.0.10.

**Perché:** patch SemVer. Sono correzioni di sicurezza che non cambiano il comportamento del sito. Le vulnerabilità residue della catena Docusaurus restano tracciate in #105.

**Dove:** `VERSION`, `package.json`, `package-lock.json` e `CHANGELOG.md`.

**Verifica:** `npm run typecheck` e `npm run build` senza errori; `npm audit` passa da 17 a 11 vulnerabilità.

### Rilascio 0.9.1

**Modificato:** action del workflow di build aggiornate al runtime Node 24: `actions/checkout` v7, `actions/setup-node` v7, `docker/setup-buildx-action` v4, `docker/login-action` v4, `docker/build-push-action` v7.

**Perché:** patch SemVer. Non ci sono funzionalità nuove: le pagine sincronizzate (`personal-idp`, `blazor-ui`, `claude-config`) sono documentazione, e la modifica al workflow non cambia il sito. La versione è scelta a mano perché `docs` e `ci` non generano un bump automatico.

**Dove:** `VERSION`, `package.json`, `package-lock.json` e `CHANGELOG.md`.

**Verifica:** `npm run typecheck` e `npm run build` senza errori.

### CI: action del workflow di build aggiornate a Node 24 (`.github/workflows/build-push.yml`)

**Perché:** GitHub segnalava che le action del workflow di build girano su Node 20, deprecato, e forzate su Node 24. Le versioni vecchie vanno aggiornate prima che la piattaforma le rimuova.

**Cosa:** `.github/workflows/build-push.yml`: `actions/checkout` v4 → v7, `actions/setup-node` v4 → v7, `docker/setup-buildx-action` v3 → v4, `docker/login-action` v3 → v4, `docker/build-push-action` v6 → v7. Gli input usati dal workflow restano invariati.

**Verifica:** le versioni e il runtime `node24` sono state lette dai `action.yml` ufficiali e dalle pagine delle release. YAML del workflow valido e nessun riferimento alle versioni vecchie nel repository. Il workflow gira solo su GitHub: l'esito della run è da controllare dopo il merge.

## 2026-12-03

### Plugin `kit`: regola di auto-miglioramento delle skill (`claude-config/plugin.md`)

**Perché:** le skill del plugin hanno ora una sezione «Auto-miglioramento» e la pagina deve dirlo.

**Cosa:** `claude-config/plugin.md`, sezione «Comandi»: una nota in più, con le «Due note pratiche» diventate tre. Descrive la domanda singola, l'aggiornamento solo dopo un sì esplicito e il caso delle quattro skill che vietano `Edit` e `Write`.

**Verifica:** non eseguita (nessuna build della wiki in questo passo).

## 2026-11-30

### Blazor UI: limite del campo con maschera su Server (`componenti/form.md`)

**Perché:** documentare il caso in cui i tasti digitati prima dell'interattività di Interactive Server vanno persi nel campo con maschera (issue #36 del repository), perché la correzione non è risultata affidabile.

**Cosa:** `componenti/form.md`, sezione `UiMaskedInput`: il limite è descritto, con l'indicazione che un campo di testo semplice non ne è colpito e che il caso non è stato riprodotto in WebAssembly.

**Verifica:** affermazioni confrontate con le misure delle sonde nel browser (WebKit e Chromium, Server); `npm run typecheck` e `npm run build` da rieseguire prima della consegna.

**Note:** il caso su WebAssembly non è stato verificato in modo mirato.

### Blazor UI: limite del tema su Server accettato (`tema.md`)

**Perché:** chiudere il problema dell'errore in console quando il tema del dispositivo cambia con il collegamento chiuso (issue #26 del repository). La soluzione tecnica non è stata scelta: il caso è raro e non blocca l'uso.

**Cosa:** `tema.md`: il limite è marcato come accettato; si dichiara che la pagina successiva applica il tema corretto e che l'interruzione di rete con riconnessione non è ancora verificata.

**Verifica:** affermazione confrontata con la riproduzione descritta nella issue (Firefox, Server, ricaricamento). Nessuna modifica al codice; `npm run typecheck` e `npm run build` da rieseguire prima della consegna.

**Note:** resta aperto il punto della riconnessione di rete, da verificare se il caso diventa rilevante.

### Blazor UI: maschera su Server (`componenti/form.md`)

**Perché:** togliere il limite noto della maschera su Interactive Server, dove la digitazione veloce invertiva le cifre (issue #33 del repository).

**Cosa:** `componenti/form.md`, sezione `UiMaskedInput`: il campo non rifiuta più i caratteri mentre si digita; all'uscita dal campo i caratteri non ammessi si tolgono e il testo si riformatta. Il limite su Server è rimosso.

**Verifica:** test nel browser della galleria (55 test) superati su Chromium, Firefox e WebKit; `npm run typecheck` e `npm run build` senza errori.

**Note:** il comportamento della digitazione cambia: un carattere non ammesso resta visibile fino all'uscita dal campo.

### Blazor UI: componenti dati (`componenti/dati.md`)

**Perché:** documentare la tabella, il paginatore, l'elenco e l'albero, con l'esportazione CSV (F4, issue #16).

**Cosa:** nuova pagina `componenti/dati.md`: `UiPaginator`; `UiTable<TItem>` e `UiTableColumn<TItem>` (dati locali e dal server, filtro dopo 300 ms, ordinamento, selezione, esportazione CSV con la protezione dalla formula injection); `UiDataView<TItem>`; `UiTree<TItem>`; limiti.

**Verifica:** affermazioni confrontate con i test unitari della libreria (359 superati) e con i test nel browser della galleria (sezione «Dati», Chromium e Firefox 39 su 39, WebKit i sei nuovi superati); `npm run typecheck` e `npm run build` da rieseguire prima della consegna.

**Note:** su WebKit restano i quattro test di F2 già noti.
### Blazor UI: validazione FluentValidation (`componenti/validazione.md`)

**Perché:** documentare il pacchetto facoltativo che collega FluentValidation ai form, con i nomi dei campi presi dall'attributo `Display` (passo 7 di F2, issue #14).

**Cosa:** nuova pagina `componenti/validazione.md`: registrazione con `AddAngeloUiFluentValidation()` (impostazione globale al processo), modello con nomi da risorse per lingua, collegamento con `EnableUiFluentValidation()` (validazione su invio e sul singolo campo), limiti (regole sincrone, campi annidati, percorsi con indice). `installazione.md`: sezione 4 sul pacchetto facoltativo.

**Verifica:** affermazioni confrontate con i test del pacchetto (11 superati) e con i test nel browser della galleria su Chromium, Server e WebAssembly; `npm run typecheck` e `npm run build` da rieseguire prima della consegna.

**Note:** Firefox e WebKit non ancora eseguiti; trimming in WebAssembly non provato.
### Blazor UI: maschera, cursore e colore (`componenti/form.md`)

**Perché:** documentare gli ultimi tre campi del form, con la maschera per codici e numeri (passo 6 di F2, issue #14).

**Cosa:** `componenti/form.md`: nuove sezioni `UiMaskedInput` (modello con `#` per una cifra e `A` per una lettera; il valore non contiene i caratteri fissi e si aggiorna all'uscita dal campo), `UiSlider` (cursore nativo con `Min`, `Max` e `Step`, valore mostrato accanto) e `UiColorPicker` (valore `#rrggbb` in minuscolo; il formato è controllato solo per i valori inviati dal browser).

**Verifica:** 303 test unitari superati; test nel browser della galleria su Chromium, Server e WebAssembly superati in due esecuzioni consecutive; `npm run typecheck` e `npm run build` senza errori.

**Note:** limite noto su Server: con digitazione senza pause le cifre della maschera possono invertirsi (issue #33 del repository); il test nel browser digita con una pausa di 100 ms. Il valore del selettore di colore impostato dall'applicazione non viene validato. Firefox e WebKit non ancora eseguiti per questo passo.

### Blazor UI: date e ore (`componenti/form.md`)

**Perché:** documentare i campi di data e ora del form (passo 5 di F2, issue #14).

**Cosa:** `componenti/form.md`: nuove sezioni `UiDatePicker`, `UiDateRangePicker` (con il record `UiDateRange`), `UiMultiDatePicker` (date multiple come chip rimovibili, ordinate e senza duplicati) e `UiTimePicker`. `componenti/visualizzazione.md`: parametro `CloseLabel` di `UiChip`, per il nome accessibile del pulsante di rimozione.

**Verifica:** affermazioni confrontate con i test unitari e con i test nel browser della galleria (Chromium, Server e WebAssembly); `npm run typecheck` e `npm run build` eseguiti prima della consegna.

### Blazor UI: selezioni e caricamento file (`componenti/form.md`)

**Perché:** documentare i campi a menu e la selezione dei file del form.

**Cosa:** `componenti/form.md`: nuove sezioni `UiSelect<TValue>`, `UiMultiSelect<TValue>`, `UiAutocomplete<TValue>` (ricerca dell'applicazione, `RequireSelection`, `InitialOption`) e `UiFileUpload` (limiti di numero e dimensione, file non letti dalla libreria).

**Verifica:** affermazioni confrontate con i test unitari e con i test nel browser della galleria; `npm run typecheck` e `npm run build` da rieseguire prima della consegna.

### Blazor UI: scelte (`componenti/form.md`)

**Perché:** documentare casella, interruttore e gruppo di opzioni del form.

**Cosa:** `componenti/form.md`: nuove sezioni `UiCheckbox`, `UiToggleSwitch` e `UiRadioGroup<TValue>`, con parametri, comportamento della sola lettura e opzioni con etichette ripetute.

**Verifica:** affermazioni confrontate con i test unitari e con i test nel browser della galleria; `npm run typecheck` e `npm run build` da rieseguire prima della consegna.

### Blazor UI: tooltip, badge, chip e avatar (`componenti/feedback.md`)

**Perché:** documentare `UiTooltip` e `UiBadge`, con il collegamento della descrizione al pulsante (issue #32).

**Cosa:** `componenti/feedback.md`: nuove sezioni per `UiTooltip` (contenuto focusabile, Esc, descrizione collegata al `UiButton` figlio, issue #32) e `UiBadge` (massimo, zero, `ShowZero`). Nuova pagina `componenti/visualizzazione.md` per `UiChip` e `UiAvatar`, con gli indirizzi di immagine ammessi.

**Verifica:** affermazioni confrontate con i test unitari e con i test nel browser della galleria; `npm run typecheck` e `npm run build` da rieseguire prima della consegna.

### Blazor UI: chiusura di F3 (`intro`, `componenti/azioni`, `componenti/feedback`)

**Perché:** a fine fase le pagine dicevano ancora prototipo e fase di avvio, e il tooltip non spiegava il requisito del contenuto focusabile.

**Cosa:** `intro.md`: stato aggiornato a fase di sviluppo, con la copertura nel browser. `componenti/azioni.md`: stato aggiornato. `componenti/feedback.md`: nota sul contenuto focusabile del tooltip.

**Verifica:** pagine confrontate con la suite nel browser (39 test su Chromium, Firefox e WebKit); `npm run typecheck` e `npm run build` senza errori.

### Blazor UI: conferma (`componenti/feedback.md`)

**Perché:** documentare `IUiConfirmService` e `UiConfirmHost`, con risposta asincrona, annullamento e focus.

**Cosa:** `componenti/feedback.md`: nuova sezione con parametri, risultato `true`/`false`, coda delle richieste e uso del gestore di clic senza attesa.

**Verifica:** affermazioni confrontate con i test unitari e con i test nel browser della galleria; `npm run typecheck` e `npm run build` senza errori.

### Blazor UI: notifiche (`componenti/feedback.md`)

**Perché:** documentare il servizio di notifiche e il suo componente di visualizzazione, con chiusura e scadenza.

**Cosa:** `componenti/feedback.md`: nuova sezione con `IUiNotificationService`, `UiNotificationHost`, durata facoltativa e testo del pulsante di chiusura sostituibile.

**Verifica:** affermazioni confrontate con i test unitari e con i test nel browser della galleria; `npm run typecheck` e `npm run build` senza errori.

### Blazor UI: barre di avanzamento (`componenti/feedback.md`)

**Perché:** documentare `UiProgressBar` e `UiProgressCircular`, con l'avanzamento indeterminato e il movimento ridotto.

**Cosa:** `componenti/feedback.md`: nuove sezioni per i due componenti, con parametri, ruolo `progressbar` e comportamento indeterminato.

**Verifica:** affermazioni confrontate con i test unitari e con i test nel browser della galleria; `npm run typecheck` e `npm run build` senza errori.

### Blazor UI: segnaposto di caricamento (`componenti/feedback.md`)

**Perché:** documentare `UiSkeleton` e il comportamento con movimento ridotto.

**Cosa:** `componenti/feedback.md`: nuova sezione `UiSkeleton` con forme, righe e annuncio ai lettori di schermo.

**Verifica:** affermazioni confrontate con i test unitari e con i test nel browser della galleria; `npm run typecheck` e `npm run build` senza errori.

### Blazor UI: campi di testo, numerici e password

**Perché:** documentare i campi del passo 2 e la regola su quando compaiono gli errori, che la pagina diceva ancora da verificare.

**Cosa:** `componenti/form.md`: nota iniziale aggiornata; regola degli errori (dopo l'uscita dal campo se modificato, su tutti i campi dopo un tentativo di invio) e uso di `EditContext.Validate()` con un gestore d'invio proprio; nuove sezioni per `UiTextarea`, `UiInputNumber<TValue>` e `UiPassword` con i parametri e le chiavi di testo sostituibili.

**Verifica:** affermazioni confrontate con i test unitari e con i test nel browser della galleria (`ComponentsTests`, Server e WebAssembly).

### Blazor UI: messaggi in linea (`componenti/feedback.md`)

**Perché:** documentare il primo componente di feedback della libreria, con la gravità detta a parole.

**Cosa:** nuova pagina `componenti/feedback.md` con `UiMessage`, parametri, ruoli accessibili per gravità e chiavi di testo sostituibili.

**Verifica:** affermazioni confrontate con i test unitari e con i test nel browser della galleria; `npm run typecheck` e `npm run build` senza errori.

### PersonalIdp: URL di avvio racchiusi in codice

**Perché:** il build del sito falliva: in `avvio.md` due indirizzi locali (`https://localhost:7139` e `https://localhost:4200`) erano scritti come URL nudi dentro parentesi e virgolette, e l'analisi MDX non riusciva a chiuderli.

**Cosa:** `avvio.md`: i due indirizzi nelle righe dei task «API» e «Console» racchiusi in backtick, come gli altri nella pagina. Nessun cambio di contenuto.

**Verifica:** `npm run typecheck` e `npm run build` senza errori.

## 2026-11-29

### PersonalIdp: console spostata in src/PersonalIdp.AdminUI

**Perché:** la cartella della console è stata allineata ai progetti `src/PersonalIdp.*`.

**Cosa:** `architettura.md`, `avvio.md`, `intro.md`, `test.md` (`docs/personal-idp/`): percorsi `admin-ui/` sostituiti con `src/PersonalIdp.AdminUI/`.

## 2026-11-28

### Claude config: registro della sincronizzazione e nomi dei controlli

**Perché:** la verifica di allineamento col template sul `main` (3.6.0) ha trovato che la wiki non nominava il registro `.claude/kit-regole.json` del controllo `session-start`, e che i conteggi dei controlli e degli script non erano verificabili dai file.

**Cosa:** `plugin.md`: nella riga di `session-start` il registro `.claude/kit-regole.json` (con `.claude/kit-regole.lock`) e il ramo `bugfix/kit-regole-AAAA-MM-GG`. Rimossi i conteggi di controlli e script; restano i nomi dei controlli.

**Dove:** `docs/claude-config/plugin.md`, `docs/claude-config/contenuto.md`, `docs/claude-config/intro.md`, `CHANGELOG.md`.

**Verifica:** confronto dei nomi di skill, script, test, workflow, file di `_template/` e meccanismi di sincronizzazione con il `main` alla 3.6.0; `npm run typecheck` e `npm run build` senza errori.

### Claude config: storia delle versioni fino alla 3.6.0, controllo `session-start` e struttura del template

**Perché:** il template è alla 3.6.0 (tag su `main`). La storia delle versioni della wiki si fermava alla 3.0.0, manca il controllo `session-start` (3.5.0) e la voce precedente di questo giorno parla di novità non ancora rilasciate: con la 3.6.0 sono rilasciate.

**Cosa:** `plugin.md`: righe delle versioni 3.1.0–3.6.0 nella sezione «Versionamento» e riga del controllo `session-start` nella tabella dei controlli. `contenuto.md`: `docs/` (ADR, archivio del CHANGELOG, `fonti.md`, `skill.md`) e `_template/rules-standard/` nella struttura del template.

**Dove:** `docs/claude-config/plugin.md`, `docs/claude-config/contenuto.md`, `CHANGELOG.md`.

**Verifica:** confronto con il `CHANGELOG.md` e la struttura del template sul `main` alla 3.6.0; `npm run typecheck` e `npm run build` (vedi sotto).

### Claude config: moduli divisi, skill `/kit:rilascio` e comandi aggiornati (da develop)

**Perché:** `develop` del repository `claude-config` ha cambiato moduli, comandi e skill rispetto al `main` pubblicato (3.5.0). Su richiesta dell'utente la wiki descrive `develop`, e segnala le parti non ancora rilasciate.

**Cosa:** `backend.md` e `frontend.md` divisi in `backend-regole.md`, `frontend-angular.md` e `frontend-sicurezza-test.md` (tabella dei moduli in `contenuto.md`, moduli per tipo di progetto in `uso.md`); `osservabilita.md` nel gruppo backend; manifest `_template/moduli.json` descritto in `contenuto.md`; nuova skill `/kit:rilascio` in `plugin.md` (undici comandi); `uso.md` usa i nomi attuali dei moduli (`lavoro`, `git-flusso`, `workflow` al posto di `git`); `funzionamento.md` e `manutenzione.md` riferiscono i nuovi moduli.

**Dove:** `docs/claude-config/contenuto.md`, `docs/claude-config/uso.md`, `docs/claude-config/plugin.md`, `docs/claude-config/intro.md`, `docs/claude-config/funzionamento.md`, `docs/claude-config/manutenzione.md`, `CHANGELOG.md`.

**Verifica:** `npm run typecheck` e `npm run build` senza errori; ricerca di `Disco_E` e `C:Users` in `docs/` senza risultati. Da notare: su `develop` del repository `claude-config` la skill `rilascio` e lo split dei moduli non sono ancora rilasciati, e il `plugin.json` è alla 3.4.1 mentre `main` è alla 3.5.0.

### Rilascio 0.9.0

**Aggiunto:** wiki Blazor UI su `/blazor-ui` (quinta wiki del sito), con copertina, galleria e banner in testa al README.

**Modificato:** sottotitolo e descrizione del sito con tutte le wiki; pagine di `claude-config` allineate alle skill e al promemoria attuali; `CHECKLIST.md` eliminato (il punto aperto è nella issue #87).

**Perché:** nuova wiki (funzionalità, quindi minor SemVer: 0.7.0 → 0.9.0). Il bump manuale a 0.8.0 (`0fedfa0`) è stato alzato a 0.9.0 dalla CI con il merge #90, il cui oggetto è `feat(...)`: la versione del rilascio è quella di `VERSION` su `main`.

**Dove:** `VERSION`, `package.json` e `CHANGELOG.md` (già su `main`); questa PR aggiorna solo il `CHANGELOG.md`.

**Verifica:** `npm run typecheck` e `npm run build` senza errori.


### Claude config: comandi, moduli e controlli allineati al template

**Perché:** le pagine di `docs/claude-config/` citavano `/kit:copia-regole` e `/kit:aggiorna-regole`, sostituiti da `/kit:regole` nella 3.0.0; elencavano moduli che non esistono più (`git.md`, `security-frontend.md`) e conteggi non più corretti. Issue #127 del repository `claude-config`.

**Cosa:** `intro.md`, `manutenzione.md` e `uso.md`: `/kit:regole` al posto dei due comandi rimossi, `git-flusso.md` al posto di `git.md`, moduli del caso «solo Git» (`core`, `lavoro`, `git-flusso`, `workflow`) e file di root chiesti da `/kit:regole`. `contenuto.md`: tabella dei moduli ricavata da `_template/moduli.json`. `plugin.md`: dieci comandi; dodici controlli, con `session-start` (sincronizzazione all'avvio, spenta per default) al posto dei controlli inesistenti `check-plan` e `plan-reminder`; sezione «Attivazione» allineata agli script. Le voci storiche di versione restano invariate.

**Dove:** `docs/claude-config/intro.md`, `docs/claude-config/manutenzione.md`, `docs/claude-config/uso.md`, `docs/claude-config/contenuto.md`, `docs/claude-config/plugin.md`, `CHANGELOG.md`.

**Verifica:** `npm run typecheck` senza errori; `npm run build` completato con successo («Generated static files in "build"», nessun link rotto); grep di `Disco_E` e `C:\Users` in `docs/claude-config/` senza risultati.

## 2026-11-26

### Problemi aperti nelle issue al posto di CHECKLIST.md

**Perché:** richiesta di migrare il contenuto di `CHECKLIST.md` in una issue.

**Cosa:** l'unico punto aperto (file `index.lock` residui) è ora la issue #87; `CHECKLIST.md` è eliminato; in `CLAUDE.md` le pagine da aggiornare si annotano in una issue.

**Dove:** `CHECKLIST.md`, `CLAUDE.md`, `CHANGELOG.md`.

**Verifica:** ricerca dei riferimenti a `CHECKLIST.md`: restano solo nelle voci precedenti di questo file. Nessuna modifica al sito, quindi build non rieseguita.

### Sottotitolo e descrizione del sito

**Perché:** citavano solo tre delle wiki del sito.

**Cosa:** aggiunti Identity Provider e Blazor UI al sottotitolo (`tagline`) e alla descrizione per i motori di ricerca; nella descrizione aggiunta anche la voce «componenti».

**Dove:** `docusaurus.config.ts`, `CHANGELOG.md`.

**Verifica:** `npm run typecheck` e `npm run build` senza errori.

### Copertina di Blazor UI: scritta «WORK IN PROGRESS»

**Perché:** la libreria è in fase di avvio; richiesta di segnalarlo in homepage come per le altre sezioni in lavorazione.

**Cosa:** aggiunta la scritta «WORK IN PROGRESS» con posizione e stile identici a quelli delle altre copertine che la hanno.

**Dove:** `static/img/home-blazor-ui.svg`, `CHANGELOG.md`.

**Verifica:** `npm run typecheck` e `npm run build` senza errori. Resa grafica da controllare a vista.

### Nuova wiki Blazor UI

**Perché:** documentare nel sito la libreria di componenti Blazor `fe-blazor-components`. La wiki diventa l'unica sorgente di quella documentazione.

**Cosa:** quinta wiki su `/blazor-ui`, con le pagine portate dal repository della libreria (front matter aggiunto, link adattati) e una nuova introduzione ricavata dal suo `README.md`; i componenti sono nella categoria «Componenti». Aggiunte copertina e immagine della galleria; regole della sezione in `CLAUDE.md`.

**Dove:** `docs/blazor-ui/`, `sidebars/blazor-ui.ts`, `src/data/wikis.ts`, `static/img/home-blazor-ui.svg`, `static/img/blazor-ui-galleria.png`, `CLAUDE.md`, `README.md`, `CHANGELOG.md`.

**Verifica:** `npm run typecheck` e `npm run build` senza errori; ricerca di `Disco_E` e `C:\Users` in `docs/` senza risultati. Resa grafica da controllare a vista.

### Banner in cima al README

**Perché:** richiesta di un banner professionale in testa al `README.md`.

**Cosa:** illustrazione SVG 1200×300 con titolo, sottotitolo, una pagina di documentazione e un terminale, nei colori del sito. Non elenca i nomi delle wiki, quindi resta valida se se ne aggiungono altre.

**Dove:** `static/img/readme-banner.svg`, `README.md`, `CHANGELOG.md`.

**Verifica:** SVG ben formato (lettura come XML); `npm run typecheck` senza errori; `npm run build` completato con successo; ricerca di `Disco_E` e `C:\Users` in `docs/` senza risultati. Resa grafica da controllare a vista.

### Template Claude Code: skill del plugin e avvio di un progetto

**Perché:** le pagine di `docs/claude-config/` descrivevano il comportamento precedente di alcune skill, del promemoria sul piano e dell'avvio di un progetto. Le modifiche descritte non sono ancora pubblicate nel repository `claude-config`: il passaggio su `main` aspetta che lo siano.

**Cosa:** `plugin.md`: comandi `buongiorno`, `avvia-progetto`, `regole`, `commit-passo`, `pr-main` (argomento `pulizia`) e `verifica`; richiamo a piano e issue del promemoria `ask-one-question`. `uso.md`: avvio con `/kit:avvia-progetto`, `security.md` in ogni profilo, script `regole.mjs`. `intro.md`: conferma unica all'avvio e piano in chat con il profilo `mini`.

**Dove:** `docs/claude-config/plugin.md`, `docs/claude-config/uso.md`, `docs/claude-config/intro.md`, `CHANGELOG.md`.

**Verifica:** `npm run typecheck` senza errori; `npm run build` completato con successo; ricerca di `Disco_E` e `C:\Users` in `docs/` senza risultati.

## 2026-11-25

### Identity Provider: temi della console e test end-to-end con doppio fattore

**Perché:** le pagine di `docs/personal-idp/` non descrivevano i temi della console e non indicavano che i test end-to-end richiedono un amministratore con il doppio fattore attivo (ADR 0009). Il codice descritto non è ancora pubblicato nel repository `PersonalIdp`: la pagina può arrivare su `develop`, mentre il passaggio su `main` aspetta che il codice sia sul `main` di quel repository.

**Cosa:** `architettura.md`: tema chiaro e scuro, palette MidnightOps e scala di spaziature della console. `test.md`: requisito del doppio fattore, variabile `E2E_ADMIN_TOTP_SECRET`, copertura di `console-pages.spec.ts` nei due temi (spec non ancora eseguito su quelle pagine).

**Dove:** `docs/personal-idp/architettura.md`, `docs/personal-idp/test.md`, `CHANGELOG.md`.

**Verifica:** `npm run typecheck` senza errori; `npm run build` completato con successo; grep di `Disco_E` e `C:\Users` in `docs/` senza risultati.

## 2026-11-23

### Identity Provider: MFA obbligatorio nelle pagine (ADR 0009)

**Perché:** le pagine di `docs/personal-idp/` dicevano che l'attivazione del secondo fattore è volontaria da `/Account/Manage/TwoFactor`. Il repository applicativo rende il TOTP obbligatorio per tutti gli utenti (ADR 0009): il primo accesso senza MFA passa da `/Account/MfaSetup`.

**Cosa:** `configurazione.md`: la sezione «Autenticazione a due fattori» descrive l'MFA obbligatorio, il primo accesso con `/Account/MfaSetup` e il cookie di setup a vita breve, la generazione dei codici di recupero dopo l'attivazione, il reset dall'amministratore che riporta alla configurazione. `avvio.md`: aggiunto il passaggio `/Account/MfaSetup` al primo accesso. `architettura.md`: aggiunto l'ADR 0009 alla lista.

**Dove:** `docs/personal-idp/configurazione.md`, `docs/personal-idp/avvio.md`, `docs/personal-idp/architettura.md`, `CHANGELOG.md`.

**Verifica:** `npm run typecheck` senza errori; `npm run build` completato con successo; grep di `Disco_E` e `C:\Users` in `docs/` senza risultati.

## 2026-11-19

### Identity Provider: pagine allineate al repository (console, test, ADR 0008)

**Perché:** le pagine di `docs/personal-idp/` descrivevano la console con `npm start` su HTTP, che non riceve il cookie di sessione (`SameSite=Lax`), e non elencavano l'ADR 0008 né il test end-to-end della console. Il repository applicativo ha `start:https` come comando di sviluppo (README e `admin-ui/package.json`).

**Cosa:** `avvio.md`: la sezione «Console di amministrazione» usa `npm run start:https` su `https://localhost:4200`, spiega perché non usare `npm start`, indica che l'API è letta da `public/config.json` all'avvio. `configurazione.md`: le origini di sviluppo sono quelle per `npm run start:https`. `architettura.md`: aggiunto l'ADR 0008 alla lista. `test.md`: nuova sezione «Test end-to-end della console» con requisiti, variabili d'ambiente, comandi e la tabella dei file di `admin-ui/e2e`.

**Dove:** `docs/personal-idp/avvio.md`, `docs/personal-idp/configurazione.md`, `docs/personal-idp/architettura.md`, `docs/personal-idp/test.md`, `CHANGELOG.md`.

**Verifica:** `npm run typecheck` senza errori; `npm run build` completato con successo («Generated static files in "build"», nessun link rotto).

**Note:** la sezione `Test` del repository applicativo, nell'elenco dei test, era già corretta (progetti Domain, Application, Infrastructure, Api, Architecture). Il dettaglio dei limiti di sicurezza (MFA non imposto al login, header dell'API) resta nel repository applicativo, non nella wiki.

### Identity Provider: prima frase allineata alla card, voci di checklist chiuse

**Perché:** la prima frase di `intro.md` diceva «Identity Provider è un identity provider», mentre la card dice «Personal Identity provider». Il controllo visivo delle card era rimasto aperto: l'utente ha deciso di chiuderlo.
**Cosa:** `intro.md`: la prima frase dice «Identity Provider è un identity provider personale». Chiuse in `CHECKLIST.md` le voci sul controllo visivo e sulla prima frase.
**Dove:** `docs/personal-idp/intro.md`, `CHECKLIST.md`, `CHANGELOG.md`.
**Verifica:** `npm run typecheck` e `npm run build` (vedi sotto).

### Checklist: voce chiusa sulle modifiche non committate

**Perché:** la voce «Modifiche non committate» di `CHECKLIST.md` descriveva la wiki Identity Provider prima del commit. Il lavoro è committato e mergiato in `develop` con la PR #72, quindi la voce non serve più.
**Cosa:** rimossa la voce «Modifiche non committate». Chiusa anche la voce sul crash di `/personal-idp/intro`: la causa ipotizzata (cartella non tracciata) non vale più, perché `docs/personal-idp/` è committata, e il crash non era stato riprodotto nel browser. La voce sulle pagine PersonalIdp è riferita solo a console e documentazione, perché il backend è già su `develop`.
**Dove:** `CHECKLIST.md`, `CHANGELOG.md`.
**Verifica:** controllo a vista del file; nessun'altra modifica.

### Identity Provider: aggiornamento delle pagine alle novità del repository

**Perché:** richiesta dell'utente del 2026-11-19: le pagine della wiki Identity Provider devono riflettere le novità del repository locale `PersonalIdp`. Dal 2026-11-18 sono cambiati la console di amministrazione, i permessi nel database, la sessione a cookie, le origini della SPA e la migrazione dei permessi.
**Cosa:** `intro.md`: console di amministrazione, permessi, API admin estese. `avvio.md`: requisiti per la console, migrazione `AddPermissions`, sezione «Console di amministrazione». `configurazione.md`: nuove sezioni «Sessione della console», «Origini della SPA» e «Permessi». `architettura.md`: sezione sulla console e sul login. `test.md`: test unitari dell'Api, test di contratto OpenAPI e sezione sulla console.
**Dove:** `docs/personal-idp/intro.md`, `avvio.md`, `configurazione.md`, `architettura.md`, `test.md`, `CHANGELOG.md`, `CHECKLIST.md`.
**Verifica:** `npm run typecheck` e `npm run build` senza errori né link rotti; Grep di `Disco_E` e `C:\Users` sulle pagine senza risultati. Controllo visivo nel browser non eseguito.
**Note:** le pagine descrivono anche il lavoro non committato del repository `PersonalIdp` (branch `feature/clean-architecture-validation`, commit di riferimento `c28c1d4`): alla commit va verificato che il comportamento descritto resti quello committato (vedi `CHECKLIST.md`). Modifica committata sul branch `feature/personal-idp-wiki`, PR verso `develop`.

## 2026-11-18

### Wiki PersonalIdp rinominata in Identity Provider (solo titolo)

**Perché:** richiesta dell'utente del 2026-11-18: il nome visibile della wiki deve essere "Identity Provider". La descrizione della card resta "Personal Identity provider", come richiesto.
**Cosa:** cambia il titolo in home e nella navbar (`src/data/wikis.ts`), e l'intestazione e la prima frase della pagina introduzione (`docs/personal-idp/intro.md`). Indirizzo `/personal-idp`, cartella e nome del repository applicativo restano invariati.
**Dove:** `src/data/wikis.ts`, `docs/personal-idp/intro.md`, `CHANGELOG.md`.
**Verifica:** `npm run typecheck` e `npm run build` senza errori. Controllo visivo nel browser non eseguito.
**Note:** modifica non committata.

### Nuova wiki PersonalIdp

**Perché:** il repository `PersonalIdp` (identity provider personale, in sostituzione di Keycloak) non aveva una wiki. La documentazione deve stare in questo sito, come per le altre wiki, e il progetto è ancora in sviluppo. Richiesta dell'utente del 2026-11-18.
**Cosa:** nuova wiki con le pagine introduzione, avvio, configurazione, architettura e test, riassunte dal README e dalla struttura del repository applicativo, senza host, credenziali o dettagli interni. Card in home con cover `home-personalidp.svg` (scudo con chiave, filigrana "WORK IN PROGRESS").
**Dove:** `docs/personal-idp/` (nuova cartella), `sidebars/personal-idp.ts`, `src/data/wikis.ts`, `static/img/home-personalidp.svg`, `README.md`, `CLAUDE.md`, `CHANGELOG.md`.
**Verifica:** `npm run typecheck` e `npm run build` senza errori né link rotti; struttura dell'SVG controllata (gruppi `<g>` bilanciati); nessun percorso reale nei file nuovi. Controllo visivo nel browser non eseguito.
**Note:** modifica non committata.

### Home: filigrana "Work in progress" sulla card License Manager

**Perché:** il progetto License Manager non è concluso e la card in home deve segnalarlo a chi visita il sito. Richiesta dell'utente del 2026-11-18.
**Cosa:** la cover `static/img/home-license.svg` ha una scritta diagonale semitrasparente "WORK IN PROGRESS" sopra l'illustrazione. Le pagine di `docs/license-management/` restano invariate.
**Dove:** `static/img/home-license.svg`, `CHANGELOG.md`.
**Verifica:** `npm ci --ignore-scripts`, `npm run typecheck` e `npm run build` senza errori. Controllo visivo nel browser non eseguito.
**Note:** PR #71, unita su `develop` con squash (commit `29d7ea0`).

### Home: filigrana "Work in progress" sulla card Sagre & Eventi

**Perché:** stessa segnalazione della card License Manager: il progetto non è concluso. Richiesta dell'utente del 2026-11-18.
**Cosa:** la cover `static/img/home-sagre.svg` ha la scritta diagonale "WORK IN PROGRESS" con lo stesso stile della card License Manager (opacità 0,35).
**Dove:** `static/img/home-sagre.svg`, `CHANGELOG.md`.
**Verifica:** `npm run typecheck` e `npm run build` senza errori; struttura XML dell'SVG controllata (gruppi `<g>` bilanciati). Controllo visivo nel browser non eseguito.
**Note:** PR #71, unita su `develop` con squash (commit `29d7ea0`).

## 2026-11-17

### Claude Config: un progetto di unit test per livello (regole 3.45)

**Perché:** le regole di `claude-config` (PR #54 su `claude-config`) prevedono un progetto di unit test per livello in Clean Architecture, così che una dipendenza vietata non compili. Nessuna pagina della wiki descrive la struttura dei progetti di test, quindi le pagine non cambiano.
**Cosa:** solo questa voce nel registro. Le pagine di `docs/claude-config/` restano invariate.
**Dove:** `CHANGELOG.md`.
**Verifica:** solo testo Markdown; `npm run typecheck` e `npm run build` non eseguiti in questa voce.
**Note:** la voce è nel branch `feature/docs-claude-config-test-per-livello`, da portare su `develop` con PR.

## 2026-11-15

### Pagina del plugin 1.15.0 e 1.16.0 in produzione, sincronizzazione di develop

**Perché:** la pagina `docs/claude-config/plugin.md` (PR #65 su `develop`) era ancora solo su `develop`; serviva portarla in produzione. Decisione dell'utente: PR `develop` → `main` e poi allineamento di `develop`.
**Cosa:** PR #66 (`Develop`, merge commit `f32235e`) ha portato su `main` la pagina del plugin. `VERSION` resta 0.7.0: il titolo del merge non è `feat(...)` né `fix(...)`. Il build dell'immagine su `main` è andato a buon fine e la produzione è stata aggiornata dall'utente. `develop` è stato allineato a `main` (fast-forward su `f32235e`), come dopo la #63.
**Dove:** `docs/claude-config/plugin.md` (già su `main`), `CHANGELOG.md`.
**Verifica:** `npm run typecheck` e `npm run build` da eseguire prima della chiusura dell'intervento (vedi sotto); controllo di `Disco_E` e `C:\Users` con Grep sulla wiki.
**Note:** voce scritta dopo il merge della #66; il commit di questa voce va su un branch da `develop`, come la #64.

### Homepage: aree in ordine alfabetico

**Perché:** richiesta dell'utente: le card delle aree in homepage seguivano l'ordine di `wikis.ts`, non quello alfabetico.
**Cosa:** la homepage ordina le card per titolo (`localeCompare` in italiano): Claude Code Kit, License Manager, Sagre & Eventi. Le nuove wiki si ordinano da sole. `wikis.ts` resta invariato (il config ne usa l'ordine).
**Dove:** `src/pages/index.tsx`, `CHANGELOG.md`.
**Verifica:** `npm run typecheck` e `npm run build` senza errori.
**Note:** commit `feat(site)` sul branch `feature/home-alphabetical-order`, insieme alle altre modifiche in sospeso di quel giorno; la versione sale in CI al merge su `main` (oggetto `feat(...)`).

### SagreEventi: modulo di segnalazione a tre passi

**Perché:** il modulo `/eventi/nuovo` e `/eventi/:id/modifica` è stato riorganizzato con uno stepper (Cosa e quando, Dove, Descrizione, con riepilogo prima dell'invio); la pagina sulla mappa descriveva il modulo come una pagina unica.
**Cosa:** `mappa.md`: la riga «Nel modulo di segnalazione e modifica» spiega i tre passi, che il passo «Dove» è facoltativo e che le coordinate a mano stanno in una sezione chiusa. Le altre pagine non descrivono il modulo e non cambiano.
**Dove:** `docs/sagreeventi/mappa.md`, `CHANGELOG.md`.
**Verifica:** solo testo Markdown; `npm run typecheck` e `npm run build` della wiki non eseguiti.
**Note:** il codice del modulo non è ancora committato. Questa voce è nel commit `feat(site)` del branch `feature/home-alphabetical-order`.

### SagreEventi: GPS pubblicato e versione 1.1.0

**Perché:** il frontend del GPS (indirizzo, coordinate, mappa e ricerca indirizzi) è in `develop` con la PR #67 e la release 1.1.0 è pubblicata; la pagina «Informazioni» citava ancora `1.0.0` come versione di `package.json`.
**Cosa:** `informazioni.md`: versione di `package.json` aggiornata a `1.1.0`. Le pagine `mappa.md`, `api.md` e `configurazione.md` descrivevano già il GPS e non cambiano.
**Dove:** `docs/sagreeventi/informazioni.md`, `CHANGELOG.md`.
**Verifica:** solo testo Markdown; `npm run typecheck` e `npm run build` non eseguiti.
**Note:** il GPS non è ancora in produzione: la migrazione `AddPosizioneEventi` va applicata a un SQL Server reale al deploy. Questa voce è nel commit `feat(site)` del branch `feature/home-alphabetical-order`.

### Chiusura del piano e della checklist dell'11/11

**Perché:** i lavori dell'11/11 sono su `main` e il tag `0.6.0` è pubblicato (workflow sul tag concluso con esito positivo, release creata); restavano voci in `PIANO.md` e `CHECKLIST.md` (file non tracciati), da chiudere prima di cancellarli. Decisioni dell'utente.
**Cosa:** punti chiusi come decisioni prese: (1) footer: con un tag `X.Y.Z` vince il tag, nelle build senza tag vale `VERSION` (due fonti accettate, già descritto in `README.md`); (2) tag `latest`: i tag si creano sempre da `main`, quindi `latest` coincide con l'ultimo push su `main`; (3) il tag resta sul commit di merge come da `git.md`, un commit prima del `chore(version)` (il footer non cambia perché il build del tag usa `APP_VERSION`); (4) `develop` resta indietro di un commit `chore(version)` e dei merge commit di `main`, accettato (nessun branch di sincronizzazione); (5) il bump con i merge commit è coperto dalla regola in `CLAUDE.md` (oggetto `feat(...)` o `fix(...)`).
**Dove:** `CHANGELOG.md`; cancellati `PIANO.md` e `CHECKLIST.md`.
**Verifica:** `npm run typecheck` e `npm run build` senza errori, nessuno script di test; solo testo Markdown.
**Note:** resta da provare il ramo del bump con effetto reale: al prossimo rilascio vero, merge su `main` con oggetto `feat(...)` o `fix(...)` e controllo del commit `chore(version)`. Il commit di questa voce non è stato creato.

### Primo tag di rilascio e release su GitHub

**Perché:** provare in pratica il trigger del workflow sui tag `X.Y.Z` senza `v` e avere una prima versione pubblicata con la regola appena scritta in `CLAUDE.md`. Via esplicito dell'utente per ciascuno dei tre passi (creazione del tag, push del tag, release).
**Cosa:** dopo il merge su `main` della PR #56 (merge commit `58572d7`, oggetto `merge: ...`, quindi senza bump) è stato creato il tag annotato `0.6.0` sul commit di merge, coincidente con `VERSION`; il push del tag ha avviato il workflow, concluso con esito positivo (riferito dall'utente). Poi la release `0.6.0` con `gh release`, note in inglese raggruppate in Added, Changed e Notes.
**Dove:** tag `0.6.0` e release `0.6.0` su GitHub; `CHANGELOG.md`.
**Verifica:** `git ls-remote --tags origin` mostra il tag sul remoto. Non verificati da me: i tag dell'immagine su Docker Hub e il footer 0.6.0 (la CI non è leggibile dalle skill).
**Note:** nessun `chore(version)` su `main`, atteso con l'oggetto `merge: ...`. Il commit di questa voce non è stato creato.

### Regola su tag e rilasci in `CLAUDE.md`

**Perché:** nessuna regola diceva quando e come creare tag e rilasci; c'era solo il divieto senza approvazione. Decisione dell'utente: il numero del tag viene da `VERSION` di `main`.
**Cosa:** nuova voce in «Eccezioni alle regole globali»: tag annotato `X.Y.Z` senza `v`, solo da `main` dopo il merge e sul commit di merge; `X.Y.Z` uguale a `VERSION` dopo il commit `chore(version)` del workflow; per far salire la versione il merge commit ha oggetto `feat(...)` o `fix(...)`; via esplicito dell'utente prima del tag, del suo push e di `gh release`.
**Dove:** `CLAUDE.md`, `CHANGELOG.md`.
**Verifica:** `npm run typecheck` e `npm run build` senza errori, nessuno script di test; solo testo Markdown.
**Note:** il tag sul commit di merge precede di un commit il `chore(version)` del workflow, quindi `VERSION` in quel punto è ancora il valore vecchio; il footer non ne risente perché il build del tag usa `APP_VERSION`. Nessun tag creato.

### Tag di rilascio `X.Y.Z`, senza `v`

**Perché:** il kit (`git.md` 1.5 e il plugin `kit` 1.12.0) vuole tag `X.Y.Z` senza prefisso e blocca gli altri nomi, e le pagine di SagreEventi lo usano già; il workflow di questa wiki partiva solo su `vX.Y.Z`, quindi con un tag corretto non sarebbe mai partito. Decisione dell'utente.
**Cosa:** il workflow parte sui tag `X.Y.Z`; il push dell'immagine vale per ogni tag che lo attiva; la versione per il footer si ricava da `refs/tags/X.Y.Z`. Le voci precedenti del CHANGELOG che parlano di `vX.Y.Z` restano come storia.
**Dove:** `.github/workflows/build-push.yml`, `docusaurus.config.ts` (solo commento: il prefisso `v` resta tollerato), `README.md`, `CHANGELOG.md`.
**Verifica:** `npm run typecheck` e `npm run build` senza errori, nessuno script di test; regex del workflow provata in bash su `1.2.3` (accettato), `v1.2.3`, `1.2` e `1.2.3-rc` (scartati). Il workflow non è stato eseguito con un tag.
**Note:** nessun tag creato; resta da scrivere la regola su quando e come crearlo in `CLAUDE.md`.

### Lavori dell'11/11 portati su `main`

**Perché:** i lavori dell'11/11 (wiki License Manager, bump della versione in CI, versione dal tag, home a quattro colonne) erano solo in locale; vanno su `main` per pubblicare il sito e avviare il bump in CI.
**Cosa:** tre commit (`docs(sagreeventi)`, `docs(license-management)`, `feat(site)`) uniti su `develop` con squash (PR #50). `main` aveva sei commit di squash precedenti che `develop` non conteneva, quindi una PR diretta rischiava conflitti `add/add`: prima un merge commit di `main` in `develop` (PR #51, nessuna modifica ai file), poi `develop` su `main` con merge commit (PR #52). Il merge su `main` ha oggetto `merge: ...`, quindi il bump in CI non cambia la versione (resta 0.6.0). Nel `README.md` la frase «vale il titolo della PR» ora vale solo per lo squash su `develop`: su `main` conta l'oggetto del merge commit.
**Dove:** `README.md` (sezione «Versionamento»), `CHANGELOG.md`.
**Verifica:** `npm run typecheck` e `npm run build` senza errori prima dei commit (nessuno script di test); controllo visivo della home fatto dall'utente. Il workflow su `main` è concluso con esito positivo (riferito dall'utente); nessun commit `chore(version)`, come atteso con l'oggetto `merge: ...`. Il ramo con bump effettivo non è ancora provato.
**Note:** da decidere come far scattare il bump con i merge commit su `main` (oggetto scritto a mano o bump calcolato sui commit del merge); poi deciso: oggetto `feat(...)` o `fix(...)` scritto a mano, regola in `CLAUDE.md`.

## 2026-11-12

### SagreEventi: layout della scheda «Temi»

**Perché:** nel repository applicativo la scheda Gestione → Temi affianca ora i periodi a due a due (fix `bugfix/temi-layout`, non ancora committato); la pagina descriveva una scheda per riga.
**Cosa:** una frase nella sezione «Scheda "Temi"» sulla disposizione (due colonne da 768 px, una sul telefono; Inizio sopra Fine, Giorno e Mese sulla stessa riga).
**Dove:** `docs/sagreeventi/temi.md`, `CHANGELOG.md`.
**Verifica:** solo testo; `typecheck` e `build` della wiki non rieseguiti.

### SagreEventi: pagina sui temi e periodi stagionali

**Perché:** i periodi dei temi stagionali ora si leggono dal server e l'Admin li cambia da Gestione → Temi (PR #58 del repository applicativo); le pagine non parlavano dei temi.
**Cosa:** nuova pagina «Temi» (temi disponibili, periodi iniziali, come si sceglie il tema, scheda Admin, endpoint e validazione, cache, rilascio); riga di `/api/temi/periodi` in `api.md`.
**Dove:** `docs/sagreeventi/temi.md`, `docs/sagreeventi/api.md`, `CHANGELOG.md`.
**Verifica:** `npm run typecheck` e `npm run build` senza errori (link validati con `onBrokenLinks: 'throw'`); l'unico avviso è la data di aggiornamento non inferibile per la pagina nuova, non ancora tracciata da git. Contenuto confrontato con `theme.service.ts`, `PeriodoTemaValidator` e `TemiEndpoints` del repository applicativo.

### SagreEventi: il tag di rilascio è `X.Y.Z`, senza `v`

**Perché:** `git.md` 1.5 vuole tag `X.Y.Z` senza prefisso; la CI di SagreEventi è stata allineata e le pagine parlavano ancora di `vX.Y.Z`.
**Cosa / Dove:** `docs/sagreeventi/architettura.md`, `deployment.md`, `informazioni.md`.
**Verifica:** solo testo Markdown, build del sito non eseguita.

### Regole su tag e rilasci del plugin kit 1.12.0

**Perché:** il plugin `kit` 1.12.0 blocca i tag con nome o branch sbagliati e `git.md` 1.5 definisce formato e momento del tag; la pagina del plugin parlava ancora di tag sempre consentiti.
**Cosa:** in `plugin.md` la frase sul blocco dei comandi e la sezione «Integrazione GitHub» descrivono la regola (tag `X.Y.Z` senza `v`, solo da `main`, via dell'utente come regola scritta); aggiunta la nota di aggiornamento alla 1.12.0.
**Dove:** `docs/claude-config/plugin.md`, `CHANGELOG.md`.
**Verifica:** build del sito non eseguita per questa modifica (solo testo Markdown).

## 2026-11-11

### Bump della versione in CI

**Perché:** la versione restava a 0.6.0: il bump locale (hook `post-commit`) scatta solo per `feat`/`fix`/`perf`, i commit recenti sono `docs`/`chore`, le PR sono unite con squash su GitHub dove l'hook non gira, e non ci sono tag. Richiesta dell'utente di spostare il bump in CI.
**Cosa:** a ogni push su `main` il workflow calcola la versione dal messaggio del commit (stessa regola di prima: `feat` minor, `fix`/`perf` patch, breaking major, `docs`/`chore` nessun cambio), la scrive in `VERSION` e `package.json` prima del build, così il footer dell'immagine mostra già il numero nuovo, e a build riuscito registra `chore(version): x.y.z` su `main`. Il push con `GITHUB_TOKEN` non riavvia il workflow. `bump-version.mjs` ha la nuova opzione `--no-commit`. Rimossi l'hook locale `post-commit`, `install-git-hooks.mjs` e il `postinstall`. Su `main` un run non viene più annullato da uno successivo.
**Dove:** `.github/workflows/build-push.yml`, `scripts/bump-version.mjs`, `package.json`, `README.md`, `CHANGELOG.md`; eliminati `.githooks/post-commit` e `scripts/install-git-hooks.mjs`.
**Verifica:** `--dry-run` su `docs`, `fix` e `feat!` (nessun cambio, 0.6.1, 1.0.0); `--no-commit` provato e file ripristinati; `npm run typecheck` e `npm run build` senza errori; nessuno script di test; Grep di `Disco_E` e `C:\Users` in `docs/` senza risultati. Il workflow non è stato eseguito su GitHub.
**Note:** il tag `vX.Y.Z` resta possibile e ha la precedenza sul footer (vedi sotto).

### Versione dal tag di rilascio

**Perché:** la versione nel footer veniva solo da `VERSION`, aggiornato dal bump dopo ogni commit; richiesta dell'utente di ricavarla anche dal tag di rilascio, come per SagreEventi. Il bump esistente resta.
**Cosa:** con il tag `vX.Y.Z` la CI passa `APP_VERSION=X.Y.Z` al build; il footer usa quel valore, altrimenti `VERSION`. Un valore non `X.Y.Z` è scartato. Il workflow parte anche sui tag `vX.Y.Z` e pubblica l'immagine con il tag `X.Y.Z` oltre a `latest` e allo SHA.
**Dove:** `docusaurus.config.ts`, `Dockerfile`, `.github/workflows/build-push.yml`, `README.md`, `CHANGELOG.md`.
**Verifica:** vedi sotto (typecheck e build, anche con `APP_VERSION`).
**Note:** il tag non è stato creato: i tag richiedono l'approvazione dell'utente. Il workflow non è stato eseguito su GitHub.

### Home a quattro colonne

**Perché:** con quattro aree, due colonne lasciavano la home lunga e le card molto grandi; richiesta dell'utente di passare a 3 o 4 colonne.
**Cosa:** le card passano da `col--6` a `col--3` (4 colonne sopra 996px); tra 577px e 996px restano 2 colonne, sotto 1 colonna. Le copertine si ridimensionano da sole (larghezza 100%, proporzioni 3:1), nessuna immagine modificata.
**Dove:** `src/pages/index.tsx`, `src/css/custom.css`, `CHANGELOG.md`.
**Verifica:** vedi sotto (typecheck e build).

### Nuova wiki License Manager

**Perché:** documentare il servizio di gestione delle licenze delle web app SaaS (progetto `license-manager`), come già fatto per Sagre & Eventi e per il kit.
**Cosa:** nuova wiki con sette pagine (introduzione, architettura, sicurezza, configurazione, API di validazione, API di gestione, sviluppo) che descrivono lo stato del backend dopo il passo 6b (prodotti, piani, account e membri); registrata in `src/data/wikis.ts` con sidebar e copertina; titolo, descrizione e README aggiornati; sezione dedicata in `CLAUDE.md`.
**Dove:** `docs/license-management/`, `sidebars/license-management.ts`, `static/img/home-license.svg`, `src/data/wikis.ts`, `docusaurus.config.ts`, `README.md`, `CLAUDE.md`, `CHANGELOG.md`.
**Verifica:** vedi la voce di verifica sotto (typecheck e build).

### Chiusura dei punti aperti del piano

**Perché:** restavano due passi in `PIANO.md`: la verifica di `mappa.md`, delle pagine sul frontend e della versione dal tag, e la scelta del `sidebar_position` di `mappa.md`.
**Cosa:** verifica chiusa per decisione dell'utente sul codice non committato: nei worktree locali ci sono le cartelle per elemento di `core/`, `shared/` e `features/`, `build-info.generated.ts`, `APP_VERSION` in `build-push.yml` e `build-info.mjs`, e la mappa e `geocoding.service.ts` in `sagreeventi-gps`; su `develop` del repository applicativo ancora no. `sidebar_position: 12` di `mappa.md` confermato dall'utente.
**Dove:** `PIANO.md`, `CHECKLIST.md` (poi eliminati, vedi sotto), `CHANGELOG.md`.
**Verifica:** nessun file toccato in `docs/`: typecheck e build restano quelli del 2026-11-11, senza errori.
**Note:** il controllo va ripetuto al merge nel repository applicativo: `mappa.md`, le pagine sul frontend (`architettura.md`, `informazioni.md`, `sviluppo.md`) e la versione dal tag (`APP_VERSION`). Con l'eliminazione di `CHECKLIST.md` il promemoria resta solo qui.

### Eliminazione di `PIANO.md` e `CHECKLIST.md`

**Perché:** il piano è concluso (nessun passo né decisione aperta) e l'utente ha chiesto di togliere i file di lavoro.
**Cosa:** eliminati `PIANO.md` e `CHECKLIST.md`; `CLAUDE.md` continua a rimandare a `CHECKLIST.md` per le annotazioni future, che si ricrea al bisogno. Branch locali già ridotti a `develop` e `main`.
**Dove:** `PIANO.md`, `CHECKLIST.md`, `CHANGELOG.md`.
**Verifica:** nessun file di `docs/` toccato: typecheck e build restano quelli del 2026-11-11, senza errori.

### Pulizia dei branch e aggiornamento di PIANO e CHECKLIST

**Perché:** le PR #40, #42 e #44 sono unite in `develop` (la #44 è proprio l'aggiornamento di questi file); i file di lavoro dovevano riflettere lo stato reale.
**Cosa:** cancellati i branch locali `feature/sagreeventi-mappa-frontend`, `bugfix/claude-md-gh-cli` e `bugfix/piano-checklist-aggiornamento`; `develop` e `main` portati in fast-forward a `origin`. Controllati i punti aperti nel repository applicativo: su `develop` non ci sono ancora mappa, refactoring P1–P4 né `APP_VERSION`, quindi `mappa.md` e le pagine sul frontend restano da verificare. `sidebar_position: 12` di `mappa.md` non ha conflitti.
**Dove:** `PIANO.md`, `CHECKLIST.md`, `CHANGELOG.md`.
**Verifica:** `git branch -vv` mostra `develop` e `main` allineati a `origin`; nessun file toccato in `docs/`, quindi typecheck e build restano quelli del 2026-11-11 senza errori.
**Note:** i branch remoti `bugfix/claude-md-gh-cli` e `bugfix/piano-checklist-aggiornamento` sono stati poi cancellati dall'utente: su `origin` restano solo `develop` e `main`.

### Registrazione della GitHub CLI in `CLAUDE.md`

**Perché:** l'hook `guard-commands` blocca `gh pr create` finché il progetto non registra se `gh` è installata (`git.md`, «Integrazione GitHub»).
**Cosa:** aggiunta la riga «GitHub CLI (gh) installata: sì (2026-11-11)» nella sezione «Eccezioni alle regole globali».
**Dove:** `CLAUDE.md`, `CHANGELOG.md`.
**Verifica:** `npm run typecheck` e `npm run build` senza errori; nessuna occorrenza di `Disco_E` e `C:\Users` in `docs/`.

### Allineamento dei branch locali e pulizia del branch di bugfix

**Perché:** la PR #38 (squash) aveva già portato su `develop` il lavoro di `bugfix/claude-config-docs-allineamento`, e #39 aveva unito `develop` in `main`.
**Cosa:** `main` e `develop` locali portati in fast-forward a `origin` (`6ac0256`, `88caece`); verificato che il bugfix non differiva da `develop` (`git diff` vuoto); cancellato il branch locale. Le modifiche non committate sono rimaste nel working tree, ora su `develop`.
**Dove:** nessun file della wiki; solo stato di git. Annotato in `CHANGELOG.md` e nella voce `sito` del progetto in `kit-progetti.json` (nessun sito esterno).
**Verifica:** `git branch -vv` mostra `develop` e `main` allineati a `origin`. `npm ci --ignore-scripts`, `npm run typecheck` e `npm run build` senza errori né link rotti (resta l'avviso sulla data di aggiornamento dei file non tracciati); nessuna occorrenza di `Disco_E` e `C:\Users` in `docs/`. Questo vale anche per le voci del 2026-11-09 e del 2026-11-10 che riportavano build non eseguita.
**Note:** il branch remoto `bugfix/claude-config-docs-allineamento` è stato cancellato dall'utente (non compare più in `git ls-remote`). Le modifiche non committate sono finite nel commit sul branch `feature/sagreeventi-mappa-frontend`. Restano aperti la verifica di `mappa.md` e delle pagine sul frontend al merge nel repository applicativo e la scelta del `sidebar_position` di `mappa.md`.

## 2026-11-10

### Versione dell'app dal tag di rilascio (SagreEventi)

**Perché:** nel repository applicativo la versione mostrata in Informazioni non viene più da `package.json` incrementato a mano, ma dal tag git `vX.Y.Z` passato dalla CI (`PLAN-versione-da-tag`).
**Cosa:** descritto che la versione è `APP_VERSION` (tag `vX.Y.Z`) con ripiego su `package.json` nelle build senza tag, e che le immagini ricevono anche il tag `X.Y.Z`.
**Dove:** `docs/sagreeventi/informazioni.md`, `docs/sagreeventi/deployment.md`, `docs/sagreeventi/architettura.md`, `CHANGELOG.md`.
**Verifica:** `npm run typecheck` e `npm run build` senza errori (resta l'avviso già presente sulla data di aggiornamento dei file non tracciati); nessun percorso reale nelle pagine toccate.

### Percorsi generici nell'esempio di `kit-progetti.json`

**Perché:** le pagine non devono divulgare percorsi reali del PC in uso (richiesta dell'utente).
**Cosa:** nell'esempio JSON le chiavi e il `percorso` usano segnaposto (`/percorso/del/progetto-con-sito`, `/percorso/della/wiki`) al posto di `E:/Disco_E/Progetti/...`.
**Regola:** aggiunta in `CLAUDE.md` (voce «Percorsi»): vale per tutta la wiki, con la ricerca di `Disco_E` e `C:\Users` prima di chiudere un intervento.
**Dove:** `docs/claude-config/plugin.md`, `CLAUDE.md`, `CHANGELOG.md`.
**Verifica:** ricerca di `Disco_E` e `C:\Users` in tutto il repository (esclusi `node_modules`, `build`): nessun'altra occorrenza. `npm run typecheck` e `npm run build` non eseguiti (mancano le dipendenze).

## 2026-11-09

### Struttura del frontend nelle pagine di SagreEventi

**Perché:** il frontend ha cartelle per elemento (`frontend.md` v1.1): `core/<nome>/`, `shared/<nome>/`, `features/<area>/<pagina>/`. Le pagine citavano i percorsi vecchi e la regola dei confini che il lint ora verifica.
**Cosa:** `architettura.md`: pattern dei test del client (`src/app/**/*.spec.ts`), descrizione delle cartelle per elemento e dei confini verificati dal lint. `informazioni.md`: percorso del file generato `core/build-info-generated/build-info.generated.ts`. `sviluppo.md`: posizione dei test del client e il lint che controlla anche i confini.
**Dove:** `docs/sagreeventi/architettura.md`, `docs/sagreeventi/informazioni.md`, `docs/sagreeventi/sviluppo.md`, `CHANGELOG.md`.
**Verifica:** percorsi verificati sul repository applicativo dopo il refactoring (P1–P4: `core/`, `shared/`, `features/` nel working tree, non ancora committato). `npm run typecheck` e `npm run build` senza errori né link rotti.
**Note:** la descrizione vale quando il refactoring sarà committato su `develop`. Le altre modifiche non committate di questa cartella (`configurazione.md`, `intro.md`, `mappa.md`) non sono state toccate.

### Pagina Mappa e posizione per SagreEventi

**Perché:** la mappa degli eventi (fasi A2–A4 del GPS) manda dati a servizi esterni e ha impostazioni nuove in `config.json`. Chi usa l'app o configura il deploy deve saperlo.
**Cosa:** nuova pagina `docs/sagreeventi/mappa.md` (cosa si vede, servizi esterni e dati inviati, comportamento offline, configurazione `mappa` di `config.json` con le regole https e placeholder, nota sulla CSP, accessibilità). `configurazione.md`: righe `mappa.tileUrl` e `mappa.nominatimUrl`. `intro.md`: riga nella tabella «Da dove iniziare».
**Dove:** `docs/sagreeventi/mappa.md`, `docs/sagreeventi/configurazione.md`, `docs/sagreeventi/intro.md`, `CHANGELOG.md`.
**Verifica:** descrizione verificata sul codice del repository applicativo (branch `feature/gps-eventi`, fasi A2–A4): `config.service.ts` (https, tile con `{z}`, `{x}`, `{y}`), `geocoding.service.ts` (una richiesta al secondo, cache in memoria), `mappa.component.ts` (tile OSM, attribuzione, testo con le coordinate), `evento-form` (limiti di latitudine e longitudine, 6 decimali, coppia obbligatoria, pulsante attivo con la città). `npm run typecheck` e `npm run build` (con `onBrokenLinks: 'throw'`).
**Note:** la pagina descrive il codice in `feature/gps-eventi`, ancora non unito a `develop`: al merge va verificata. Il `sidebar_position` (12) è dopo Informazioni: l'ordine si può cambiare insieme alle altre pagine.

### Documentazione di SagreEventi: sorgente unica nella wiki

**Perché:** le pagine di SagreEventi erano nel repository applicativo e poi in un sito separato (`sagreeventi.docs`, non più presente). La sorgente unica è questa wiki: il repository applicativo ha solo `README.md`, `DEPLOY.md`, `CHANGELOG.md`, `CLAUDE.md`, `CHECKLIST.md` e `docs/piani/`.

**Cosa:** aggiunte al `CLAUDE.md` le regole della documentazione di SagreEventi (sorgente unica, lingua, front matter, screenshot, verifica, changelog, git); creato questo `CHANGELOG.md`.

**Dove:** `CLAUDE.md`, `CHANGELOG.md`.

**Verifica:** confronto con l'ultima versione delle pagine nel repository applicativo (commit `b2e3fe1^`): nessuna pagina mancante. Le differenze sono aggiornamenti già presenti nella wiki (per esempio posizione dell'evento, anti-bot, scadenza automatica, avvisi email) e la rimozione dei link «Torna al README», non più validi in Docusaurus. Screenshot: i tre PNG sono in `static/img/`. `npm ci --ignore-scripts`, `npm run typecheck` e `npm run build` (con `onBrokenLinks: 'throw'`) senza errori.

**Note:** la storia precedente delle pagine è nel repository applicativo (`CHANGELOG.md` del 2026-11-06 e commit fino a `b2e3fe1`). Il link del dominio della documentazione (`http://wiki.aepserver.it`) va verificato online al rilascio.
