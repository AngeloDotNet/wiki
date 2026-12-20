---
title: Test
sidebar_position: 5
---

# Test

## Test automatici

`dotnet test` dalla radice della soluzione esegue i test unitari, un progetto per livello, e i test di architettura e di integrazione.

- **Test unitari** per Domain, Application, Infrastructure e Api, con xUnit v3 sul Microsoft Testing Platform.
- **Test di contratto OpenAPI**: il documento servito in ambiente di sviluppo deve restare compatibile con `src/PersonalIdp.AdminUI/openapi/openapi.json`. Una modifica compatibile passa; una incompatibile (endpoint, parametro o proprietà rimossi, tipo cambiato, campo obbligatorio aggiunto) fa fallire il test, a meno che la versione dello schema (`info.version`) non sia salita. Lo schema si rigenera con `PERSONALIDP_UPDATE_OPENAPI=true dotnet test tests/PersonalIdp.IntegrationTests --filter OpenApi`.
- **Test di architettura** con ArchUnitNET (`TngTech.ArchUnitNET`): verificano che i livelli dipendano solo da quelli consentiti. Una dipendenza vietata fa fallire il test.
- **Test di integrazione** con `WebApplicationFactory` su un database PostgreSQL di prova.

### Database dei test di integrazione

L'host di test non carica i user-secrets dell'API, così la configurazione locale dello sviluppatore (per esempio la registrazione spenta) non cambia l'esito.

A ogni esecuzione i test creano un database con nome `personalidp_test_<guid>`, applicano le migrazioni e lo cancellano alla fine. L'utente del server deve poter creare ed eliminare database.

La connessione al server va nei user-secrets del progetto di test, mai nel repository:

```powershell
cd tests/PersonalIdp.IntegrationTests
dotnet user-secrets set "ConnectionStrings:Test" "Host=<host>;Port=5432;Database=postgres;Username=<utente>;Password=<password>"
```

In alternativa si usa la variabile d'ambiente `ConnectionStrings__Test`. Senza una delle due, i test di integrazione falliscono e l'errore nomina entrambe le fonti.

### Copertura

```powershell
dotnet test PersonalIdp.slnx --coverlet --coverlet-output-format cobertura
```

Il requisito di progetto è una copertura dell'80% sulla logica di business del codice nuovo o modificato.

### Console di amministrazione

Dalla cartella `src/PersonalIdp.AdminUI/`:

```powershell
npm test
npm run lint
npm run build
```

I test usano Vitest. `npm run build` lancia prima la generazione del client API, quindi richiede `dotnet tool restore` dalla radice del repository.

### Test end-to-end della console

Con Playwright e `@axe-core/playwright` (accessibilità, WCAG 2 A e AA), in `src/PersonalIdp.AdminUI/e2e`. I test creano un account di prova con MFA attivo, entrano con la password e il codice TOTP, e lo cancellano a fine esecuzione.

Servono l'API avviata su `https://localhost:7139`, le migrazioni applicate e un amministratore con il doppio fattore attivo (ADR 0009). Le credenziali e il segreto TOTP dell'amministratore passano da variabili d'ambiente, mai dal repository. Il segreto compare una sola volta, durante la configurazione dell'autenticatore: va salvato in quel momento, perché dopo non si può più leggere.

L'amministratore accede una volta sola in `global-setup.ts` e i test riusano quella sessione. Un codice TOTP già usato è rifiutato: tra due esecuzioni ravvicinate attendere 30 secondi. L'API limita le richieste di accesso a 10 al minuto per IP: per l'intera suite avviarla in sviluppo con un limite più alto, per esempio `App__AuthRequestsPerMinute=100`.

```powershell
cd src/PersonalIdp.AdminUI
npx playwright install chromium
$env:E2E_ADMIN_EMAIL = "<email dell'amministratore>"
$env:E2E_ADMIN_PASSWORD = "<password dell'amministratore>"
$env:E2E_ADMIN_TOTP_SECRET = "<segreto TOTP dell'amministratore, in base32>"
npm run build
npx playwright test
```

| File | Cosa verifica |
|---|---|
| `permissions.spec.ts` | Pagina Permessi: crea, legge, modifica ed elimina con conferma; axe in tema chiaro e scuro |
| `console-pages.spec.ts` | Pagine Utenti, Ruoli, Permessi, Client e Scope: nome dei pulsanti e axe in tema chiaro e scuro (da eseguire con il segreto TOTP dell'amministratore) |
| `security-headers.spec.ts` | CSP e header di sicurezza sulla risposta HTTP della build di produzione, tipi MIME, path traversal rifiutato, avvio senza violazioni CSP |
| `passkey.spec.ts` | Setup, accesso e conferma di un'azione sensibile con una passkey (autenticatore virtuale di Chromium) |
| `admin-session.spec.ts` | Accesso dell'amministratore con il secondo fattore, contro un'API finta (non serve l'applicazione) |
| `test-user.spec.ts`, `totp.spec.ts` | Account di prova con MFA; codici TOTP contro i vettori RFC 6238 |

`passkey.spec.ts` richiede un database appena creato, perché l'amministratore non deve avere un secondo fattore: si avvia l'API su quel database, la console sulla porta 4200 e la SPA di login sulla 4300, entrambe in HTTPS, con `E2E_FRESH_ADMIN_EMAIL` ed `E2E_FRESH_ADMIN_PASSWORD` uguali all'amministratore del seed.

`npm run build` serve ai test degli header, che leggono la build. Lo spec `console-pages.spec.ts` copre ora il tema scuro, ma non è ancora stato eseguito su queste pagine.

## Controlli sulle dipendenze

- **Aggiornamenti:** Dependabot controlla ogni settimana NuGet, npm, GitHub Actions e le immagini dei Dockerfile, con 7 giorni di attesa sulle versioni nuove, e apre le PR verso `develop` (quelle di sicurezza puntano a `main`). Il progetto resta su .NET 10 e Angular 22: le major di .NET, Angular e TypeScript sono escluse, come le major di Node e le versioni mainline di nginx.
- **Licenze:** la CI controlla le licenze di pacchetti NuGet e npm sulle PR verso `main`; in locale `node tools/license-check/check.mjs`, dopo `dotnet tool restore` e il ripristino della soluzione. Licenze ammesse ed eccezioni, con il motivo, sono in `tools/license-check/allowed-licenses.json`.

## Scansione dinamica (DAST)

Il workflow `.github/workflows/dast.yml` del repository applicativo fa una scansione passiva con OWASP ZAP baseline (#290). Parte su ogni pull request verso `main` e a mano, e non gira sul PC di sviluppo: il runner di GitHub Actions ha Docker.

- Il job avvia l'API in `Development` con un PostgreSQL di servizio e un database di prova. Il certificato HTTPS è quello di sviluppo; l'amministratore di prova ha una password generata a ogni esecuzione, senza segreti nel repository.
- Lo scanner è il container `zap-baseline.py`, con immagine fissata al digest. Il report JSON e HTML è caricato come artefatto `zap-baseline-report`.
- Il job fallisce solo su vulnerabilità di gravità alta. Gli avvisi minori restano nel report.
- I falsi positivi stanno in `.zap/rules.tsv`, ognuno con il motivo sulla riga sopra. All'avvio il file è vuoto.
- Stato: il workflow è stato eseguito in CI (run 48118222777) e il report non ha vulnerabilità di gravità alta: 1 avviso minore (HSTS non impostato) e 1 informativo. Il certificato di sviluppo non ha impedito la scansione. Limite: la baseline analizza solo tre URL (`/`, `/robots.txt`, `/sitemap.xml`); gli endpoint dell'API non sono coperti, e non c'è una issue che lo tracci.

## Test end-to-end

I test end-to-end sono solo quelli Playwright della console (`src/PersonalIdp.AdminUI/e2e`, sezione precedente). Gli script PowerShell di `tools/e2e` sono stati eliminati (#57). Gli helper Playwright fanno il login con la pagina Razor `/Account/Login`: via richiesta HTTP per l'account di prova, nel browser per il flusso con il codice TOTP. Il flusso OIDC con PKCE è coperto dai test di integrazione (`OidcSignInFlowTests`).
