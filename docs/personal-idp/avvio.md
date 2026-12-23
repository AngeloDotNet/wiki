---
title: Avvio
sidebar_position: 2
---

# Avvio

## Requisiti

- Runtime .NET 10. Il progetto punta a `net10.0`, quindi si può compilare anche con un SDK più recente.
- Node 24 LTS (dalla 24.15 per i test), che serve a Tailwind (`src/PersonalIdp.Api`) e alla console (`src/PersonalIdp.AdminUI/`): la build rigenera `wwwroot/css/app.css` se esiste `node_modules`.
- Un server PostgreSQL raggiungibile e un server SMTP di test.

## Prima configurazione

Dalla cartella del progetto host (`src/PersonalIdp.Api`):

```powershell
npm ci
dotnet user-secrets set "ConnectionStrings:Default" "Host=<host>;Port=5432;Database=<database>;Username=<utente>;Password=<password>"
dotnet user-secrets set "Seed:Admin:Email" "admin@example.com"
dotnet user-secrets set "Seed:Admin:Password" "<password forte per l'amministratore>"
dotnet user-secrets set "Seed:Clients:1:ClientSecret" "<segreto casuale di 64 caratteri>"
dotnet user-secrets set "Coravel:Mail:Host" "<host SMTP>"
dotnet user-secrets set "Coravel:Mail:Username" "<utente SMTP>"
dotnet user-secrets set "Coravel:Mail:Password" "<password SMTP>"
```

I segreti non vanno mai nel repository: restano nei user-secrets della macchina di sviluppo o nelle variabili d'ambiente del server.

Per applicare le migrazioni al primo avvio si imposta una volta sola la variabile `Database__MigrateOnStartup` a `true`. Dopo il primo avvio non serve più. Le migrazioni `AddLocalization` e `AddPermissions` vanno applicate prima di usare la localizzazione e la gestione dei permessi. Dalla 0.10.0 servono anche `AddSessionClients`, `AddLogoutNotifications` e `AddLogoutIssuer`, per il logout verso le applicazioni collegate.

Su un database già esistente, `Database__MigrateOnStartup` può fallire con `PendingModelChangesWarning`: in quel caso le migrazioni si applicano con `dotnet ef database update`, passando la connessione dai user-secrets.

Le chiavi dell'autenticatore (TOTP) salvate prima della cifratura a riposo sono in chiaro. Prima del deploy, una volta sola, si cifrano con `dotnet run --launch-profile https -- --encrypt-totp-keys` da `src/PersonalIdp.Api`, con la stessa configurazione e lo stesso keyring di Data Protection dell'app. Il comando è idempotente e termina senza avviare l'API: cifra solo i valori che sono davvero una chiave in chiaro (Base32); quelli già cifrati, anche con un altro keyring, restano invariati e il log ne riporta il numero e l'id utente (mai il valore). Le chiavi cifrate per errore due volte con una versione precedente non si recuperano: per quegli utenti serve il reset dell'MFA. Senza, gli utenti con MFA attivo non completano il secondo fattore.

## Avvio in locale

```powershell
dotnet run --launch-profile https
```

L'applicazione risponde su `https://localhost:7139`.

### Debug in VS Code

Ogni servizio ha la sua cartella `.vscode/` con la configurazione di debug:

- **API:** apri `src/PersonalIdp.Api` e avvia «API (`https://localhost:7139`)». Il task `build-api` compila prima del debug. Serve l'estensione C# (o C# Dev Kit).
- **Console:** avvia `npm run start:https` da `src/PersonalIdp.AdminUI`, poi «Console (Chrome, `https://localhost:4200`)» dalla cartella della console.

Le due cartelle vanno aperte separatamente: un avvio combinato tra cartelle richiede un workspace multi-root. Il login è servito dall'API su `https://localhost:7139/Account/Login`.

Una volta sola: `dotnet dev-certs https --trust` per il certificato HTTPS dell'API, e `npm ci` nella console. Il certificato di `ng serve --ssl` è auto-firmato: il browser chiede di accettarlo.

## Console di amministrazione

La console è un'applicazione Angular separata, nella cartella `src/PersonalIdp.AdminUI/`. Richiede l'API avviata su `https://localhost:7139`: l'indirizzo dell'API si legge da `public/config.json` (`apiBaseUrl`) all'avvio.

Dalla radice del repository, una volta sola:

```powershell
dotnet tool restore
```

Poi dalla cartella `src/PersonalIdp.AdminUI/`:

```powershell
npm ci
npm run start:https
```

`npm run start:https` avvia il server di sviluppo su `https://localhost:4200`. `npm start` fa la stessa cosa: la console gira sempre in HTTPS, perché in HTTP il cookie di sessione (`SameSite=Lax`) non arriva alle chiamate e dopo il login si torna alla pagina di accesso.

Il client API è generato dallo schema `src/PersonalIdp.AdminUI/openapi/openapi.json`: `npm run build` lancia prima la generazione, quindi richiede `dotnet tool restore`.

## Avvio con Docker

Lo stack ha tre immagini, una per applicazione: API, console di amministrazione e SPA di login. Si costruiscono dalla radice del repository con il compose base più quello di produzione:

```powershell
Copy-Item .env.example .env   # poi compilare .env: resta fuori dal repository
docker compose -f docker-compose.yml -f docker-compose.prod.yml --env-file .env up -d --build
```

PostgreSQL e Redis sono esterni: su produzione esiste già un'istanza di ciascuno sul server (per Redis vedi [Configurazione di Redis](configurazione.md#configurazione-di-redis)). I certificati di firma e cifratura sono file sull'host, montati in sola lettura. Il reverse proxy nginx dell'host pubblica tre host distinti sotto lo stesso dominio registrabile, uno per container, senza regole per percorso: API, console e SPA di login. `LOGIN_ORIGIN` è anche l'indirizzo dei link nelle email. I container sono raggiungibili solo da `127.0.0.1`.

Al primo avvio su un database vuoto impostare `DATABASE_MIGRATE_ON_STARTUP=true`, poi riportarlo a `false`. Le variabili sono descritte in [Configurazione](configurazione.md#docker).

### Certificati OpenIddict sul server Ubuntu

I certificati di firma e cifratura dei token non sono quelli TLS di certbot: non si riusano, perché il rinnovo di certbot cambia la chiave privata. Si generano una volta sola sul server, con `openssl`, in una shell root (`sudo -s`). La cartella è di proprietà dell'utente 1654, quello del container API.

```bash
mkdir -p /etc/personalidp/certs
chown 1654:1654 /etc/personalidp/certs
chmod 0750 /etc/personalidp/certs
cd /etc/personalidp/certs

read -rs -p "Password dei certificati: " CERTIFICATES_PASSWORD; echo
export CERTIFICATES_PASSWORD
umask 077

openssl req -x509 -newkey rsa:3072 -sha256 -days 90 -nodes \
  -keyout signing.key -out signing.crt -subj "/CN=PersonalIdp signing"
openssl pkcs12 -export -out signing.pfx -inkey signing.key -in signing.crt \
  -passout env:CERTIFICATES_PASSWORD
shred -u signing.key signing.crt

openssl req -x509 -newkey rsa:3072 -sha256 -days 90 -nodes \
  -keyout encryption.key -out encryption.crt -subj "/CN=PersonalIdp encryption"
openssl pkcs12 -export -out encryption.pfx -inkey encryption.key -in encryption.crt \
  -passout env:CERTIFICATES_PASSWORD
shred -u encryption.key encryption.crt

chown 1654:1654 signing.pfx encryption.pfx
chmod 0400 signing.pfx encryption.pfx

openssl pkcs12 -in signing.pfx -info -noout -passin env:CERTIFICATES_PASSWORD
unset CERTIFICATES_PASSWORD
exit
```

Nel `.env` del server: `CERTS_DIR=/etc/personalidp/certs`, `SIGNING_CERT_FILE=signing.pfx`, `ENCRYPTION_CERT_FILE=encryption.pfx` e `CERTIFICATES_PASSWORD`; poi `chmod 0600 .env`. I certificati durano 90 giorni, e `CERTIFICATE_ALERT_EMAIL` riceve un avviso 14 giorni prima della scadenza: alla rotazione si generano file con nuovo nome, si aggiorna `SIGNING_CERT_FILE` e la chiave vecchia resta per la sola validazione in `Certificates__PreviousSigningPaths__0` per un'ora, la durata degli access token: così i token già emessi restano validi fino alla rotazione completa. Il server firma sempre con la chiave nuova. Poi la riga si toglie e l'API si riavvia: i token firmati con la chiave vecchia smettono di valere. Il passaggio completo, con le note su backup e verifica, è nel `README.md` del repository.

## Primi percorsi

| Percorso | A cosa serve |
|---|---|
| `/sign-in` (SPA di login) | Login con l'account amministratore dei secrets; al primo accesso l'MFA va configurato nella pagina `/setup` della SPA di login, con app di autenticazione o passkey |
| `/.well-known/openid-configuration` | Discovery OpenID Connect |
| `/profile` (SPA di login) | Profilo: nome, cognome, lingua, immagine |
| `/password` (SPA di login) | Cambio password |
| `/mfa` (SPA di login) | Gestione dell'autenticazione a due fattori |
| `/account` (SPA di login) | Cambio email, esportazione e cancellazione dell'account |
| `/users` (console) | Console di amministrazione, con la sezione utenti come pagina iniziale |

Le opzioni di configurazione sono descritte in [Configurazione](configurazione.md).
