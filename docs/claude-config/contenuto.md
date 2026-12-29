---
sidebar_position: 4
sidebar_label: Cosa contiene
---

# Cosa contiene

```
.claude/
  rules/            moduli caricati da Claude Code in automatico
  rules-optional/   moduli opzionali, NON caricati: si attivano su richiesta
.claude-plugin/     marketplace `claude-config` (marketplace.json)
plugins/kit/ plugin con i controlli personali (negli script) e i comandi (vedi plugin.md)
plugins/kit/skills/ un comando per cartella, richiamato come `/kit:<nome>` (un `SKILL.md` per comando)
CLAUDE.md           modello del CLAUDE.md di progetto (campi [..] da compilare)
CHANGELOG.md        modifiche alle regole del template (in un progetto nuovo va sostituito); le voci fino al 15 novembre 2026 sono in `docs/changelog/` (un file per mese)
.github/workflows/  workflow del repository: `plugin-tests.yml` lancia i test del plugin a ogni pull request e a ogni push su `develop` e `main`
.editorconfig       solo backend .NET (analyzer di sicurezza a severità error)
NuGet.config        solo backend .NET (package source mapping)
.gitattributes      fine riga (text=auto)
.gitignore          Visual Studio / .NET / Angular, file locali di Claude Code
_template/          materiale del template
docs/               ADR (`adr/`), archivio del CHANGELOG (`changelog/`), date di verifica delle fonti (`fonti.md`), riepilogo dei comandi (`skill.md`), guida di migrazione tra versioni (`migrazione.md`), guida per passare da PrimeNG ad Angular Material (`migrazione-primeng-material.md`), mappa di skill, hook e regole (`mappa-kit.md`), installazione, aggiornamento e problemi (`installazione.md`, con la versione italiana `installazione.it.md`) e funzionamento del plugin (`plugin.md`)
```

In un progetto nuovo Claude elimina il materiale che appartiene al template e non al progetto: `_template/`, `.claude-plugin/` e `plugins/`; restano `.claude/rules/` e `.claude/rules-optional/`, così le regole si possono aggiornare, aggiungere o rimuovere anche a progetto avviato; `README.md` e `CHANGELOG.md` si sostituiscono con quelli del progetto (`_template/avvio-progetto.md`, §3).

## Moduli delle regole

| Modulo | Dove | Quando si carica |
|---|---|---|
| `core.md` | `rules/` | all'avvio (sempre) |
| `git-flusso.md` | `rules/` | profili standard e strutturato: branch, commit e flusso git (le regole minime di Git sono in `core.md` §5c, sempre attive); nel profilo mini sta in `rules-optional/` |
| `git-pr-rilascio.md` | `rules-optional/` | pull request, rilascio e skill, estratti da `git-flusso.md` in ogni profilo. Non si carica da solo: Claude lo legge prima di aprire una PR, creare un tag o un rilascio, e lo leggono le skill `/kit:pull-request` e `/kit:rilascio` |
| `workflow.md`, `qualita.md`, `documentazione.md` | `rules/` | profili standard e strutturato (nel mini stanno in `rules-optional/`): workflow esteso, checklist di consegna e test, README e CHANGELOG |
| `operativita.md` | `rules/` | solo sui file `.github/**`: controlli obbligatori della CI, cache, release |
| `contratto.md` | `rules/` | quando si legge o modifica un file backend o frontend (contratto API, OpenAPI, versionamento e compatibilità delle API) |
| `osservabilita.md` | `rules/` | quando si legge o modifica un `*.cs`, `*.csproj`, `*.props`, Dockerfile o file compose |
| `lavoro.md` | `rules/` | all'avvio (sempre; breve: contesto e token, criterio `/clear` o `/compact`, indagine dei difetti, review, contenuti non fidati, imprevisti e rollback) |
| `manutenzione-kit.md` | `rules/`, solo nel repository del template | fonti verificate in `docs/fonti.md`, con scadenza di 6 mesi; si carica sui file di regole, `_template/` e `fonti.md`, e non si copia nei progetti |
| `security.md` | `rules/` | all'avvio (sempre; principi minimi: segreti, password, log, dati di test, security review e test con input malevoli) |
| `security-backend.md` | `rules/` | quando si legge o modifica un `*.cs`, `*.csproj`, `*.props` (autenticazione, chiavi e password .NET, protezione dell'API, abuso di risorse, vulnerabilità applicative, upload) |
| `security-avanzata.md` | `rules/` | profili standard e strutturato (nel mini sta in `rules-optional/`); si carica solo sui file pertinenti (backend .NET, `package.json` e lock file, `.github/**`, Dockerfile e compose, `docs/dati-personali.md`) e si legge con `Read` prima di pianificare: progettazione fail closed, crittografia, supply chain, database e dati personali, GDPR operativo |
| `security-strutturato.md` | `rules/` | solo profilo strutturato (negli altri sta in `rules-optional/`): threat model, ASVS, scansione dinamica, log di sicurezza e allerta, test di sicurezza automatici |
| `frontend.md`, `frontend-angular.md`, `frontend-sicurezza-test.md` | `rules/` | quando si legge o modifica un `*.ts`, `*.html`, `*.css`, `*.scss`, `angular.json` o `tsconfig*.json` (i tre moduli frontend si caricano insieme): UI con Angular Material e CDK (un progetto esistente su PrimeNG resta sulla 21 finché non si concorda la migrazione), i18n, GDPR, tabelle, Blazor e micro frontend; regole Angular e TypeScript (componenti, template, DI, stato); sicurezza frontend (innerHTML, storage, CSP, Trusted Types, postMessage) e test |
| `blazor.md` | `rules/` | solo frontend Blazor, al posto dei tre moduli Angular: quando si legge o modifica un `*.razor`, `*.razor.cs` o `*.razor.css` (dalla 3.13.0) |
| `backend.md`, `backend-regole.md`, `backend-architecture.md`, `backend-app.md` | `rules/` | quando si legge o modifica un `*.cs`, `*.csproj`, `*.props` (i moduli backend si caricano insieme: stack, comunicazione e dati; struttura, convenzioni, validazione, errori e configurazione; architettura e accesso ai dati; logica applicativa, errori e test) |
| `feature-workflow.md` | `rules-optional/` | solo fullstack e su conferma: flusso per entità, backend → frontend |
| `backend-email.md` | `rules-optional/` | quando serve l'invio di email |
| `backend-infra.md` | `rules-optional/` | quando servono messaggistica, cache applicativa o eventi |
| `mobile.md` | `rules-optional/` | solo se il progetto ha un client mobile: regole di base, da attivare spostandolo in `rules/` |
| `docker.md` | `rules-optional/` | solo su richiesta esplicita (per esempio «crea un Dockerfile»); attivato, si carica quando si legge o modifica un Dockerfile, un file compose o `docker/**` |

I moduli per area (`frontend`, `backend` e, se attivato, `docker`) usano l'intestazione `paths:` con glob per estensione, quindi sono identici in ogni progetto e non occupano contesto finché non si tocca un file corrispondente.

Ogni `.md` in `.claude/rules/` viene caricato: non vanno aggiunti file che non siano regole.

## `_template/`

| File | Scopo |
|---|---|
| `avvio-progetto.md` | Procedura che Claude segue per avviare un progetto (nuovo o esistente): domande, ispezioni, scelta dei moduli, compilazione del `CLAUDE.md`, tabella delle decisioni «chiesto, non presunto» con il campo del `CLAUDE.md` e la regola di ciascuna. Non va aperta né citata a Claude: la legge da solo (vedi "Come si usa, in breve" nella [pagina iniziale](intro.md)). |
| `moduli.json` | Manifest dei moduli di regole: per ogni modulo cartella, applicabilità (sempre, profilo, backend, frontend, sicurezza estesa, opzionale), profilo minimo e versione breve. Lo legge `plugins/kit/scripts/regole.mjs` per copiare e confrontare le regole; un test controlla che ogni modulo abbia la sua voce. |
| `rules-standard/` | Versioni brevi di quattro moduli (`git-flusso.md`, `workflow.md`, `qualita.md`, `documentazione.md`) per il profilo `standard`: il manifest le indica con `versioneBreve`. |
| `ci/` | Esempi di workflow da adattare al progetto: `ci.yml` (job backend e frontend con build, test, lint e audit a ogni pull request, action fissate allo SHA; non eseguito su GitHub, da verificare al primo uso) e il controllo CI delle deroghe `kit-allow` (`kit-allow.yml`) con lo script che genera il report (`kit-allow-report.mjs`, con i suoi test), e il controllo del titolo delle PR verso `develop` secondo Conventional Commits (`pr-title.yml`). |
| `global.example.json` | Fissa l'SDK .NET 10 (`10.0.100`, `rollForward: latestFeature`): per un backend .NET Claude lo copia come `global.json` nella root della soluzione, senza sovrascrivere un file esistente. |
| `eslint.config.example.js` | Esempio di configurazione ESLint (flat config con `angular-eslint`) che applica le regole di `frontend.md` controllabili da un linter. I nomi delle regole non sono provati su un progetto reale: si verificano con `npm run lint`. |
| `settings.example.json` | Esempio di permessi per `.claude/settings.json` (`deny` di lettura e modifica per `.env`, chiavi, certificati e `secrets/` a qualsiasi profondità; `allow` per i comandi di sola lettura o verifica). Non si copia da solo: la sintassi va verificata sulla versione di Claude Code installata. |

## Plugin `kit`

I controlli personali, negli script (blocchi di comandi, segreti e pattern vietati; avvisi di qualità e di pratica; promemoria su piano, chiusura, regole aggiornate e sito di documentazione) stanno nel plugin `plugins/kit/`, distribuito dal marketplace `.claude-plugin/marketplace.json`. Gli script condividono gli helper di `plugins/kit/scripts/lib/`: `io.mjs` (JSON senza BOM, scrittura atomica con nuovo tentativo su Windows, git con argomenti separati) e `secrets.mjs` (i pattern dei segreti usati da `guard-write` e da `guard-commands`). Cosa fanno e come si installano: [plugin.md](plugin.md). Dalla versione 1.9.0 il plugin aggiunge anche i comandi `/kit:...` (oggi sedici), uno per cartella in `plugins/kit/skills/`: vedi [Comandi](plugin.md#comandi).
