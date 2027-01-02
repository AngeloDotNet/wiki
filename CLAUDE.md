# CLAUDE.md

## Documentazione di SagreEventi (`docs/sagreeventi/`)

- **Sorgente unica:** le pagine di documentazione di SagreEventi vivono solo qui (decisione dell'utente del 2026-11-08). Il repository applicativo `AngeloDotNet/SagreEventi` non conserva copie di `docs/*.md` né degli screenshot: il README e il DEPLOY linkano le pagine di questa wiki (`http://wiki.aepserver.it/sagreeventi/<pagina>`).
- **Lingua:** italiano per il testo delle pagine; nomi di file, identificatori ed endpoint restano nella forma originale.
- **Percorsi:** in tutta la wiki (`docs/sagreeventi/` e `docs/claude-config/`) niente percorsi reali del PC in uso (unità, cartelle utente, cartelle dei progetti): solo segnaposto generici, per esempio `/percorso/del/progetto`. Prima di chiudere un intervento si cerca `Disco_E` e `C:\Users` con Grep (decisione dell'utente del 2026-11-10).
- **Fonte di verità:** le pagine descrivono il comportamento del repository applicativo. Quando il codice cambia, la pagina cambia nello stesso intervento (o si annota in una issue GitHub di questo repository).
- **Front matter:** ogni pagina ha `title` e `sidebar_position`. Link tra pagine con percorsi relativi (`api.md`); link al repository con URL assoluto.
- **Screenshot:** in `static/img/`, riferiti con percorso assoluto dal sito (`/img/<file>.png`).
- **Verifica:** prima di chiudere un intervento, `npm run typecheck` e `npm run build` senza errori. Il build è configurato con `onBrokenLinks: 'throw'`: un link rotto blocca il build.
- **Changelog:** ogni intervento aggiunge una voce in cima a `CHANGELOG.md` (data, **Perché:**, **Cosa:**/**Dove:**, **Verifica:**).
- **Git:** commit locali solo con conferma esplicita dell'utente. Mai push, PR, tag o rilasci senza approvazione (vedi sotto).
- **Dipendenze:** installazione con `npm ci --ignore-scripts`.

## Documentazione di License Manager (`docs/license-management/`)

- **Sorgente unica:** le pagine del servizio di gestione delle licenze vivono solo qui (richiesta dell'utente del 2026-11-11); il repository applicativo le linka (`http://wiki.aepserver.it/license-management/<pagina>`). Le regole di lingua, percorsi, front matter, verifica, changelog e git della sezione precedente valgono anche per questa wiki.
- **Fonte di verità:** le pagine descrivono il comportamento del repository `license-manager`, che a ogni passo del piano che cambia comportamento, configurazione o struttura aggiorna anche queste pagine.
- **Nessun dettaglio interno:** il sito è pubblico, quindi niente host reali dell'infrastruttura, indirizzi, credenziali o nomi di realm; solo segnaposto.

## Documentazione di PersonalIdp (`docs/personal-idp/`)

- **Sorgente unica:** le pagine dell'identity provider personale vivono solo qui (richiesta dell'utente del 2026-11-18); il repository applicativo le linka (`http://wiki.aepserver.it/personal-idp/<pagina>`). Le regole di lingua, percorsi, front matter, verifica, changelog e git delle sezioni precedenti valgono anche per questa wiki.
- **Fonte di verità:** le pagine descrivono il comportamento del repository `PersonalIdp`. Quando il codice cambia, la pagina cambia nello stesso intervento.
- **Nessun dettaglio interno:** il sito è pubblico, quindi niente host reali, indirizzi, credenziali, client secret, nomi di realm o dettagli di infrastruttura; solo segnaposto. Il runbook di sicurezza e gli ADR restano nel repository applicativo: qui si riassumono senza copiarli.

## Documentazione di Blazor UI (`docs/blazor-ui/`)

- **Sorgente unica:** le pagine della libreria di componenti Blazor vivono solo qui (decisione dell'utente del 2026-11-26); il repository applicativo le linka (`http://wiki.aepserver.it/blazor-ui/<pagina>`) e in `docs/` tiene solo le immagini del `README.md`. Le regole di lingua, percorsi, front matter, verifica, changelog e git delle sezioni precedenti valgono anche per questa wiki.
- **Fonte di verità:** le pagine descrivono il comportamento del repository `fe-blazor-components`, che a ogni passo del piano che cambia comportamento, configurazione o struttura aggiorna anche queste pagine. La documentazione di un nuovo componente va in `docs/blazor-ui/componenti/<area>.md`.
- **Nessun dettaglio interno:** il sito è pubblico, quindi niente host reali (compreso il feed NuGet), indirizzi o credenziali; solo segnaposto.

## Documentazione di Angular UI (`docs/angular-ui/`)

- **Sorgente unica:** le pagine della libreria di componenti Angular vivono qui (richiesta dell'utente del 2026-12-23: una wiki come le altre); i link alle pagine hanno la forma `http://wiki.aepserver.it/angular-ui/<pagina>`. Le regole di lingua, percorsi, front matter, verifica, changelog e git delle sezioni precedenti valgono anche per questa wiki.
- **Fonte di verità:** le pagine descrivono il comportamento del repository `frontend-components`. Quando il codice cambia, la pagina cambia nello stesso intervento. La documentazione di un nuovo componente va in `docs/angular-ui/componenti/<area>.md`.
- **Nessun dettaglio interno:** il sito è pubblico, quindi niente indirizzi interni, token o credenziali; solo segnaposto.

## Documentazione di AppEngine (`docs/appengine/`)

- **Sorgente unica:** le pagine vivono qui (richiesta dell'utente del 2026-12-23: una wiki come le altre); i link hanno la forma `http://wiki.aepserver.it/appengine/<pagina>`. Le regole di lingua, percorsi, front matter, verifica, changelog e git delle sezioni precedenti valgono anche per questa wiki.
- **Fonte di verità:** le pagine descrivono il comportamento del repository `appengine`. Quando il codice cambia, la pagina cambia nello stesso intervento.
- **Nessun dettaglio interno:** il sito è pubblico, quindi niente host reali (compreso il feed NuGet), indirizzi o credenziali; solo segnaposto.

## Documentazione di Registro Servizi (`docs/registro-servizi/`)

- **Sorgente unica:** le pagine vivono qui (richiesta dell'utente del 2026-12-23: una wiki come le altre); i link hanno la forma `http://wiki.aepserver.it/registro-servizi/<pagina>`. Le regole di lingua, percorsi, front matter, verifica, changelog e git delle sezioni precedenti valgono anche per questa wiki.
- **Fonte di verità:** le pagine descrivono il comportamento del repository `RegistroServizi`. Quando il codice cambia, la pagina cambia nello stesso intervento.
- **Nessun dettaglio interno:** il sito è pubblico, quindi niente indirizzi, credenziali, dati reali di persone o problemi di sicurezza aperti; solo segnaposto.

## Documentazione di Personal DMS (`docs/personal-dms/`)

- **Sorgente unica:** le pagine vivono qui (richiesta dell'utente del 2026-12-23: una wiki come le altre); i link hanno la forma `http://wiki.aepserver.it/personal-dms/<pagina>`. Le regole di lingua, percorsi, front matter, verifica, changelog e git delle sezioni precedenti valgono anche per questa wiki.
- **Fonte di verità:** le pagine descrivono il comportamento del repository `personal.dsm`. Quando il codice cambia, la pagina cambia nello stesso intervento.
- **Nessun dettaglio interno:** il repository è privato e il sito pubblico, quindi niente host, indirizzi, credenziali, nomi di realm o di client, deroghe di sicurezza o dettagli di infrastruttura; qui si riassume senza copiare.

## Documentazione di EFCore Generic Repository (`docs/efcore-generic-repository/`)

- **Sorgente unica:** le pagine vivono qui (richiesta dell'utente del 2026-12-23: una wiki come le altre); i link hanno la forma `http://wiki.aepserver.it/efcore-generic-repository/<pagina>`. Le regole di lingua, percorsi, front matter, verifica, changelog e git delle sezioni precedenti valgono anche per questa wiki.
- **Fonte di verità:** le pagine descrivono il comportamento del repository `EFCore-GenericRepository`. Quando il codice cambia, la pagina cambia nello stesso intervento.
- **Nessun dettaglio interno:** il sito è pubblico, quindi niente stringhe di connessione, host o credenziali; solo segnaposto.

## Documentazione di MinimalApi Template (`docs/minimalapi-template/`)

- **Sorgente unica:** le pagine vivono qui (richiesta dell'utente del 2027-01-01: una wiki come le altre); i link hanno la forma `http://wiki.aepserver.it/minimalapi-template/<pagina>`. Le regole di lingua, percorsi, front matter, verifica, changelog e git delle sezioni precedenti valgono anche per questa wiki.
- **Fonte di verità:** le pagine descrivono il comportamento del repository `MinimalApi.Template`. Quando il codice cambia, la pagina cambia nello stesso intervento.
- **Nessun dettaglio interno:** il sito è pubblico, quindi niente host reali (compreso il feed NuGet), indirizzi o credenziali; solo segnaposto.

## Eccezioni alle regole globali

- **Integrazione GitHub approvata:** PR sì, push sì, tag no, rilasci no (2026-11-07)
- **GitHub CLI (gh) installata:** sì (2026-11-11)
- **Tag e rilasci (regola dell'utente del 2026-11-14):** il tag è annotato, nel formato `X.Y.Z` senza `v` (`git.md` 1.5), creato solo da `main`, dopo il merge, sul commit di merge e solo se la PR porta un rilascio. `X.Y.Z` è il contenuto di `VERSION` su `main` dopo il commit `chore(version)` del workflow (una sola fonte). Il bump in CI legge solo la prima riga dell'ultimo commit su `main`: per un rilascio il merge commit ha oggetto `feat(...)` o `fix(...)`; con `merge: ...` la versione non cambia. Prima di creare il tag e prima del push del tag Claude chiede il via esplicito dell'utente; dopo il tag propone `gh release` e chiede di nuovo il via. Senza via nessun tag e nessun rilascio (resta il blocco dell'hook `guard-commands`).
