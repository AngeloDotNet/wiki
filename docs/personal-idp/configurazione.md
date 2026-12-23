---
title: Configurazione
sidebar_position: 3
---

# Configurazione

## Posta (SMTP)

`Coravel:Mail:Host` è obbligatorio fuori da sviluppo: senza, l'applicazione non si avvia e l'errore nomina la chiave mancante. Porta, utente e password SMTP si impostano con le chiavi `Coravel:Mail:*`. La porta di sviluppo è in `appsettings.Development.json`, e un secret `Coravel:Mail:Port` ha la precedenza su di essa.

## Opzioni validate all'avvio

Le sezioni `Mfa` e `Password` sono validate all'avvio. Un valore non valido blocca l'avvio, e il messaggio di errore indica la chiave da correggere.

## Scadenza della password

La chiave `Password:MaxAgeDays` in `appsettings.json` controlla la durata della password:

- `0` (valore predefinito): nessuna scadenza.
- Un valore maggiore di zero: una password più vecchia obbliga al cambio. Il login e `/connect/authorize` portano alla pagina di cambio password, e il refresh token restituisce `invalid_grant`.

## Sessione della console

La console usa il cookie di sessione del login. Due valori ne fissano la durata, nella sezione `Session` di `appsettings.json`:

- `Session:IdleMinutes` (predefinito `30`): scadenza per inattività.
- `Session:AbsoluteHours` (predefinito `8`): durata massima dalla data di accesso, anche con uso continuo.

Le richieste `/api` senza sessione valida ricevono `401` o `403`, non un redirect alla pagina di login.

### Sessioni del browser

Ogni accesso apre una sessione del browser, registrata nella tabella `UserSessions`. La pagina `/sessions` della SPA di login elenca le sessioni attive dell'utente, con l'etichetta del dispositivo (browser e sistema operativo, mai l'user-agent intero né l'indirizzo IP), e permette di revocarne una o tutte le altre. Chiudono le sessioni: il logout (della SPA e quello OIDC diretto, #505), la revoca manuale, il cambio password (chiude le altre sessioni e lascia aperta quella corrente), il reset password, il blocco e la cancellazione dell'utente. Una sessione revocata o scaduta rifiuta il cookie alla richiesta successiva. Revocare una sessione non tocca i token OpenIddict; il cambio e il reset della password li revocano. Ogni notte alle 03:00 (ora del server) un job elimina le sessioni scadute o revocate (issue #339). Alle 03:30 un altro job (`OpenIddictTokensCleanup`) revoca i token OpenIddict scaduti ancora validi ed elimina token e autorizzazioni non più validi; non ritenta in caso di errore, e gira in una sola istanza senza lock.

## Docker

Le variabili di produzione stanno in `.env`, copiato da `.env.example` nella radice del repository e mai committato. Nel compose i segreti sono solo segnaposto `${VAR}`.

- **Database e Redis:** `CONNECTION_STRING_DEFAULT` (PostgreSQL, con `SslMode=VerifyFull`) e `REDIS_CONNECTION_STRING` (Redis esistente sul server, con password e `abortConnect=False`). Fuori da sviluppo Redis è obbligatorio e serve a tre cose: le chiavi di ASP.NET Data Protection condivise tra le istanze (`PersonalIdp-DataProtection-Keys`), i contatori dei limiti sull'autenticazione (prefisso `PersonalIdp-ratelimit`; se Redis non risponde le richieste vengono rifiutate) e la cache del dizionario di localizzazione (FusionCache, con backplane Redis per invalidare le altre istanze).
- **Indirizzi pubblici:** `PUBLIC_API_BASE_URL`, `ADMIN_ORIGIN` e `LOGIN_ORIGIN`. Le ultime due sono le origini ammesse per il CORS con credenziali (`Spa:AllowedOrigins`).
- **Proxy e host:** `TRUSTED_PROXY_IP` è l'IP puntuale del reverse proxy dell'host; `ALLOWED_HOSTS` elenca gli host ammessi dall'API: fuori da sviluppo è obbligatorio, e vuoto o `*` impediscono l'avvio con un messaggio che nomina la variabile. Un certificato o la password mancanti fanno fallire l'avvio indicando la variabile del `.env` da impostare.
- **Certificati:** `CERTS_DIR` punta alla cartella sull'host con i file `SIGNING_CERT_FILE` e `ENCRYPTION_CERT_FILE`, letti in sola lettura con `CERTIFICATES_PASSWORD`. `CERTIFICATE_ALERT_EMAIL` riceve ogni giorno alle 08:00 un avviso se i certificati scadono entro 14 giorni, sono scaduti o non si leggono; vuoto disattiva l'avviso; un indirizzo non valido non viene inviato e produce un avviso nei log ogni giorno. L'avvio non si blocca per la scadenza.
- **Log:** l'API scrive in JSON su stdout (`docker logs`) e su file nel volume `api-logs`. I 90 giorni di conservazione (90 file giornalieri) valgono per i file; la copia su stdout segue la rotazione di Docker (nel compose di produzione 5 file da 10 MB). Le categorie `OpenIddict` e `Microsoft.EntityFrameworkCore.Database.Command` registrano solo da `Warning` in su: la prima per non scrivere le richieste del protocollo, la seconda per non scrivere ogni comando SQL.
- **Avatar:** `Storage__AvatarPath` punta a `/app/avatars`, nel volume dedicato `api-avatars`: i file restano fuori dall'immagine e dalla webroot.
- **Immagini su Docker Hub:** il workflow `.github/workflows/build-push.yml` pubblica `personalidp-api`, `personalidp-adminui` e `personalidp-loginui` a ogni push su `main` e a ogni tag `X.Y.Z`, con i tag `latest`, lo SHA del commit e la versione. Usa i segreti del repository `DOCKERHUB_USERNAME` e `DOCKERHUB_TOKEN`. Vedi [Controlli sulle immagini](#controlli-sulle-immagini).
- **Passkey:** `PASSKEY_RELYING_PARTY_ID` è obbligatorio, vedi «Passkey».
- **Seed:** `SEED_ADMIN_EMAIL` e `SEED_ADMIN_PASSWORD` creano l'amministratore iniziale. I client di prova `test-spa` e `test-service` esistono solo in sviluppo (`appsettings.Development.json`, #401): in produzione il seed non li crea, e il secret di `test-service` sta in user-secrets.
- **Migrazioni:** `DATABASE_MIGRATE_ON_STARTUP` è `true` solo per il primo avvio su un database vuoto.

I limiti `*_MEM_LIMIT` e `*_CPUS` sono valori proposti, da confermare per il server.

### Console e login con filesystem in sola lettura

Nel compose di produzione i container di console e login hanno il filesystem in sola lettura. nginx genera la configurazione a ogni avvio in `/etc/nginx/conf.d`, che per questo è un `tmpfs` di proprietà dell'utente 101. Chi aggiorna da una versione precedente alla 0.6.5 deve aggiornare anche `docker-compose.prod.yml`, altrimenti i due container si riavviano in ciclo.

La CSP di console e login ammette solo gli script della build: gli hash si scrivono nella configurazione di nginx durante la costruzione dell'immagine, che si ferma se mancano. Le immagini precedenti a questa correzione mostrano una pagina bianca. Il reverse proxy non deve sostituire l'header `Content-Security-Policy` delle due applicazioni.

### Controlli sulle immagini

- **Scansione:** ogni immagine è analizzata con Trivy prima della pubblicazione; il job fallisce su vulnerabilità HIGH e CRITICAL che hanno una correzione. Le eccezioni stanno in `.trivyignore`, ognuna con motivo e scadenza. Ogni immagine ha il suo job: prima di aggiornare il server si controlla che siano tutti verdi.
- **SBOM e provenienza:** le immagini pubblicate hanno nel registry l'SBOM (SPDX) e la provenienza della build (`mode=max`), non firmati. Si leggono con `docker buildx imagetools inspect <utente>/personalidp-api:<versione> --format "{{ json .SBOM.SPDX }}"` (per la provenienza `.Provenance.SLSA`). Per console e login i pacchetti npm sono in `.SBOM.AdditionalSPDXs`.
- **Immagine di base delle SPA:** `nginx-unprivileged` stabile, con gli aggiornamenti Alpine applicati in build e la versione di nginx indicata nei Dockerfile, che si aggiorna a mano.

### Configurazione di Redis

Redis non è solo una cache: conserva il portachiavi di Data Protection (`PersonalIdp-DataProtection-Keys`). Se va perso, sessioni e link di reimpostazione e conferma smettono di valere e **i segreti TOTP nel database non si decifrano più**.

| Impostazione | Valore | Perché |
|---|---|---|
| password | `--requirepass` | il portachiavi è salvato in chiaro: chi legge Redis e il database può decifrare i segreti TOTP |
| `appendonly` | `yes` | con i soli snapshot RDB un crash può perdere le ultime scritture |
| `maxmemory-policy` | `noeviction` | con una policy `allkeys-*` Redis può eliminare il portachiavi |
| `/data` | volume o cartella del server | i dati restano quando il container viene ricreato |

La chiave del portachiavi non ha un TTL e non va impostato: la scadenza è dentro ogni chiave (90 giorni), e quelle scadute servono ancora a decifrare i dati precedenti.

In produzione Redis è l'istanza del server; nel `docker-compose.yml` del repository c'è un servizio commentato per gli ambienti senza Redis, con questo comando:

```yaml
command: ["sh", "-c", "exec redis-server --requirepass \"$$REDIS_PASSWORD\" --appendonly yes --maxmemory-policy noeviction"]
```

**Attivare l'AOF su un'istanza che ha già dei dati:** prima `CONFIG SET appendonly yes` da `redis-cli`, poi attendere `aof_last_bgrewrite_status:ok` in `INFO persistence`, copiare la cartella dei dati e solo dopo aggiungere `--appendonly yes` al comando del container e ricrearlo. Riavviare direttamente con l'opzione fa partire Redis da un AOF vuoto.

**Backup:** la cartella dei dati di Redis va salvata insieme al database, protetta e tenuta separata. Procedura di copia e ripristino nel runbook del repository applicativo.

## Consenso dei client

Tutti i client chiedono il consenso esplicito, `test-spa` compreso. Quando un client chiede l'accesso e l'utente non ha ancora consentito, `/connect/authorize` lo manda alla pagina `/consent` della SPA di login, con la richiesta da riprendere. La pagina mostra il client e gli scope richiesti. «Consenti» memorizza il consenso per utente, client e scope; «Nega» rimanda il client con `error=access_denied` e non memorizza nulla. Un consenso già dato non viene chiesto di nuovo, a meno che la richiesta non chieda scope in più: il consenso parziale non vale per gli scope nuovi, e il token contiene solo gli scope richiesti in quella richiesta.

Il consenso è un'autorizzazione di OpenIddict, quindi non ha tabelle proprie. La decisione accetta solo scope standard o registrati, e solo client e redirect URI registrati. All'avvio il seed porta a `Explicit` il consenso anche dei client già presenti: `test-spa` nel database di sviluppo diventa `Explicit` al prossimo avvio. Il seed cambia solo quel campo; redirect, scope, permessi e secret dei client esistenti restano quelli del database. Un consenso già dato si revoca dalla pagina `/authorized-apps` della SPA di login (#492): elenca le applicazioni autorizzate dell'utente (`GET /api/v1/account/authorized-apps`) e «Revoca» (`DELETE /api/v1/account/authorized-apps/{id}`) cancella quel consenso, così alla prossima richiesta il client chiede di nuovo il consenso; il consenso di un altro utente risponde 404.

## Email, dati e cancellazione dell'account

Nella pagina `/account` della SPA di login l'utente cambia l'email, scarica i propri dati in JSON e cancella l'account (ADR 0017). Le tre azioni chiedono la ri-autenticazione recente e hanno un limite per utente, con lo stesso valore di `App:AuthRequestsPerMinute`.

- **Cambio email** (`POST /api/v1/account/email`): il link va al nuovo indirizzo e vale un'ora; la risposta è la stessa anche se l'indirizzo è di un altro account. La conferma (`POST /api/v1/auth/confirm-email-change`, dalla pagina `/confirm-email-change`) cambia email e nome utente, chiude sessioni, token e dispositivi ricordati e avvisa il vecchio indirizzo.
- **Esportazione** (`GET /api/v1/account/export`): profilo, ruoli, passkey, sessioni, applicazioni autorizzate, dispositivi ricordati e righe del registro di audit dell'utente, senza hash, chiavi o dati di altre persone.
- **Cancellazione** (`DELETE /api/v1/account`, con l'email digitata): immediata, compreso il file dell'avatar. Restano fino alla scadenza le righe di audit, i log e i backup. L'ultimo amministratore non può cancellarsi (`409`).

Un access token già emesso resta valido nelle applicazioni collegate fino alla scadenza (1 ora).

## Ri-autenticazione chiesta dal client e logout (ADR 0013)

`/connect/authorize` rispetta i parametri con cui un client protegge un'azione:

- **`prompt=login` e `max_age`:** forzano un nuovo accesso con secondo fattore. `max_age` si considera superato se l'accesso è più vecchio del valore, se il valore non è un numero o è negativo, o se l'ora dell'accesso non è nota. La richiesta resta in un cookie `__Host-` protetto con Data Protection, valido 10 minuti e cancellato quando il codice viene emesso, così il ritorno dalla pagina di accesso non crea un ciclo. Mentre la richiesta è in corso il ricordo del dispositivo non salta il TOTP. Anche il primo setup del secondo fattore (TOTP o passkey) vale come accesso con secondo fattore: un utente nuovo non deve accedere due volte.
- **`auth_time`:** l'id_token e i token rinnovati riportano l'ora del vero accesso (resta uguale con il refresh).
- **`prompt=none`:** il client riceve `login_required` o `consent_required` invece di una pagina.
- **`prompt=consent`:** riporta sempre alla pagina `/consent`, anche con un consenso già dato; dopo «Consenti» il ritorno non ripropone il consenso.

**Logout (`/connect/logout`, GET e POST):** la sessione si chiude direttamente solo se la richiesta porta un `id_token_hint` valido (verificato da OpenIddict) dello stesso utente della sessione; in quel caso si revoca anche la riga in `UserSessions` (#505). Altrimenti non si chiude nulla e il browser va alla pagina `/logout` della SPA di login (Esci / Resta connesso): confermando, la SPA chiude la sessione con la chiamata protetta da antiforgery e riprende la richiesta. Così un sito terzo non può disconnettere l'utente con un link o un form (CSRF). Senza sessione la risposta OIDC parte subito. Il `post_logout_redirect_uri` deve essere registrato per il client.

## Logout verso le applicazioni collegate (ADR 0019)

Quando una sessione si chiude (logout, revoca, cambio o reset della password, cambio dei ruoli, modifica dei fattori, blocco, cancellazione) l'IdP avvisa le applicazioni a cui quella sessione ha fatto accedere (OIDC Back-Channel Logout 1.0). La sola scadenza non genera avvisi. Il cambio dei ruoli chiude tutte le sessioni dell'utente; l'attivazione del TOTP o della prima passkey chiude le altre e lascia quella in uso.

- **Client:** il campo `BackChannelLogoutUri` (console, API admin o `Seed:Clients:N:BackChannelLogoutUri`) accetta solo `https`, senza frammento né credenziali.
- **Cosa riceve:** una `POST` con il campo `logout_token`, un JWT `logout+jwt` con `iss`, `aud`, `sub`, `sid`, `events`, valido 2 minuti. L'applicazione verifica firma e claim, chiude la sessione con quel `sid` e risponde `200` o `204`.
- **Tentativi:** con errori di rete, `408`, `429` o `5xx` l'IdP ritenta fino a 24 ore.
- **Destinazioni:** loopback, link-local e metadati sono sempre rifiutati. Un indirizzo privato è ammesso solo se il nome host è in `App:BackChannelLogout:AllowedPrivateHosts` (con Docker, `BACKCHANNEL_PRIVATE_HOST`).
- **Pulizia:** ogni notte alle 04:30 un job elimina gli avvisi consegnati da più di 7 giorni e quelli abbandonati da più di 90.
- **Migrazioni:** `AddSessionClients`, `AddLogoutNotifications` e `AddLogoutIssuer`, da applicare prima dell'aggiornamento alla 0.10.0.

Un access token già emesso resta valido fino alla scadenza (1 ora) nelle API che non controllano il `sid`.

## Accesso con provider esterni (ADR 0020)

Il provider sostituisce solo la password: poi valgono secondo fattore, blocco, email confermata e scadenza della password. Entra solo un'identità collegata dal titolare dalla pagina `/account`; non si creano account e non si collega per email. Un account senza secondo fattore è rifiutato.

I provider si configurano da `.env` e senza client id sono spenti:

| Variabile | Contenuto |
|---|---|
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | client registrato presso Google |
| `MICROSOFT_CLIENT_ID`, `MICROSOFT_CLIENT_SECRET`, `MICROSOFT_TENANT` | client Microsoft; tenant vuoto = `common` |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | client registrato presso GitHub |
| `OIDC_PROVIDER_NAME`, `OIDC_PROVIDER_ISSUER`, `OIDC_PROVIDER_CLIENT_ID`, `OIDC_PROVIDER_CLIENT_SECRET` | un provider OpenID Connect generico, con issuer `https` |

Presso il provider si registra come indirizzo di ritorno `<PUBLIC_API_BASE_URL>/signin-external/<google|microsoft|github|nome>`.

## Origini della SPA

La sezione `Spa:AllowedOrigins` elenca le origini della console. Solo queste origini ricevono il CORS con credenziali, e solo verso di loro il login può tornare con `returnUrl`. In `appsettings.json` la lista è vuota; in `appsettings.Development.json` contiene `http://localhost:4200` e `https://localhost:4200`, per `npm run start:https` (la console è su HTTPS). In produzione va impostata con un'origine esatta, per esempio `https://<host-console>`.

## Permessi

I permessi sono righe della tabella dei permessi, non più un elenco fisso nel codice. All'avvio il seed inserisce i permessi di sistema mancanti, che non si cancellano. Un permesso personalizzato si crea dalla console o dalle API admin, con un nome nella forma `area.azione` (per esempio `reports.export`). Il nome è fisso: per cambiarlo si cancella e si ricrea. La cancellazione è possibile solo se nessun ruolo lo usa. Il ruolo `admin` riceve tutti i permessi.

Un endpoint protetto dal nome di un permesso funziona anche per permessi creati dopo l'avvio, senza modificare il codice.

## Autenticazione a due fattori

Il secondo fattore è obbligatorio per tutti gli utenti, anche per l'amministratore di bootstrap e per gli utenti creati dalle API (ADR 0009). Può essere il codice TOTP di un'app di autenticazione o una passkey (ADR 0014): ne basta uno.

- **Primo accesso senza MFA:** dopo una password corretta non si ottiene una sessione. Nella pagina `/setup` della SPA di login si sceglie tra app di autenticazione e passkey: con l'app la pagina mostra la chiave da inserire e chiede il codice. Il passaggio è protetto da un cookie di setup a vita breve, che vale solo per la configurazione dell'MFA.
- **Attivazione completata:** con un codice o una passkey validi l'accesso è completato e vengono generati i codici di recupero, da conservare per il caso in cui il dispositivo non sia disponibile.
- **Login successivi:** dopo la password il login propone i metodi dell'account: codice TOTP, passkey o codice di recupero.
- **Ricordo del dispositivo (#371):** con la casella «Ricorda questo dispositivo per 7 giorni» il browser non chiede più il secondo fattore per sette giorni dalla creazione del ricordo. È l'unica eccezione alla regola «obbligatorio per tutti»; il ricordo non si crea con un codice di recupero. Ogni utente ha al massimo tre dispositivi ricordati (il quarto sostituisce il più vecchio), revocabili singolarmente o tutti insieme nella pagina `/trusted-devices`. Il ricordo non vale per le azioni sensibili, che restano soggette alla ri-autenticazione, e il cambio o il reset della password lo revocano.
- **Reimpostazione da amministratore:** un amministratore può reimpostare il secondo fattore di un utente dalle API admin; al login successivo l'utente torna alla configurazione.
- **Chiave a riposo:** la chiave dell'autenticatore è cifrata nel database con ASP.NET Data Protection. Le chiavi create prima di questa versione si cifrano una volta sola con il comando `--encrypt-totp-keys` (vedi «Prima configurazione» in `avvio.md`).
- **Riuso del codice:** un codice già accettato non vale una seconda volta per 90 secondi. Un codice usato per attivare l'MFA non entra al primo accesso nella stessa finestra: serve il codice successivo, che cambia ogni 30 secondi. Identity accetta i codici da due step prima a due step dopo, quindi gli altri codici di quella finestra restano accettabili una volta ciascuno (ADR 0009).

Gli account esistenti senza MFA vedono la configurazione al prossimo login con password corretta.

### Passkey

La passkey (impronta, volto o PIN del dispositivo) è un secondo fattore: la password resta il primo passo. È richiesta la verifica dell'utente sul dispositivo.

- **Gestione:** nella pagina `/mfa` della SPA di login si aggiungono e si rimuovono le passkey, al massimo 10 per utente. Aggiunta e rimozione richiedono la conferma recente della sessione. La console di amministrazione non le gestisce.
- **Ultimo fattore:** non si può rimuovere. La rimozione di una passkey chiude le altre sessioni e i dispositivi ricordati.
- **Conferma delle azioni sensibili:** si può usare la passkey al posto del codice TOTP, sempre insieme alla password, anche nella console.
- **Ricordo del dispositivo:** il login con passkey non lo crea e non lo usa.
- **Dominio:** `Passkeys:RelyingPartyId` (`PASSKEY_RELYING_PARTY_ID` in Docker) è il dominio comune a console e login, senza schema né porta; in sviluppo è `localhost`. È obbligatorio: fuori da sviluppo, se manca, l'API non parte. Cambiarlo invalida tutte le passkey. Le origini ammesse sono quelle di `Spa:AllowedOrigins`.
- **Stato temporaneo e HTTPS:** lo stato di registrazione e accesso sta in Redis per al massimo 5 minuti (in memoria solo in sviluppo). Serve HTTPS con un certificato che il browser considera valido.
- **Migrazioni:** `AddPasskeys` e `AddAuthenticatorEnabled`.
- **Eventi nei log:** `PasskeyRegistered`, `PasskeyRemoved`, `PasskeyLoginSucceeded` e `PasskeyAssertionFailed`, senza chiavi né challenge.

Le API: `/api/v1/auth/mfa-setup/passkey` (primo accesso), `/api/v1/auth/passkey` (accesso), `/api/v1/account/passkeys` (gestione) e `/api/v1/session/reauthenticate` (conferma); le opzioni di ogni operazione si chiedono al percorso `.../options` corrispondente.

### Passkey persa o rubata

L'utente accede con un altro fattore (un'altra passkey, il codice dell'app o un codice di recupero) e la rimuove da `/mfa`. Se non ha altri modi di accedere, un amministratore azzera il secondo fattore dalla console. Poi si controllano nei log gli eventi delle passkey di quell'utente. La procedura completa è nel runbook del repository applicativo.

## Eventi di sicurezza nei log

L'API scrive gli eventi di sicurezza nei log strutturati in JSON, su stdout e nei file giornalieri, con la categoria `PersonalIdp.Security` (proprietà `SourceContext`). Non ci sono notifiche automatiche né contatori nel codice: il controllo è a mano, una volta a settimana, sui log.

| Evento | Quando | Livello | Contenuto |
|---|---|---|---|
| `AuthLoginFailed` | password errata, account bloccato o errore al login con la password | Warning | id utente (`unknown` per un'email sconosciuta), IP del client, esito |
| `AuthSecondFactorFailed` | codice dell'app o codice di recupero errato, o account bloccato, al secondo passo del login (per le passkey c'è `PasskeyAssertionFailed`) | Warning | metodo (`authenticator`, `recoveryCode`), id utente, IP, esito |
| `AuthLockout` | l'account passa a bloccato dopo troppi tentativi | Warning | id utente |
| `RefreshTokenReuse` | un refresh token già usato viene presentato di nuovo, oltre i 30 secondi di tolleranza per le richieste concorrenti; la richiesta è rifiutata, si revocano token e autorizzazione: il client ripete il flusso e può servire un nuovo consenso | Warning | id utente, client, IP |
| `AccessDenied` | una risposta `403` (azione non consentita o ri-autenticazione richiesta) | Warning | id utente (`anonymous` senza sessione), percorso, IP |
| `RoleChanged` | un amministratore imposta i ruoli di un utente | Information | id dell'utente, ruoli risultanti, id dell'amministratore, IP |
| `RateLimited` | richiesta oltre il limite per IP | Warning | percorso, IP |
| `EmailChangeRequested` | l'utente chiede di cambiare email | Information | id utente, IP |
| `EmailChanged` | il cambio email è confermato | Warning | id utente, IP |
| `AccountDeleted` | l'utente cancella il proprio account | Warning | id utente, IP |
| `DataExported` | l'utente scarica i propri dati | Information | id utente, IP |
| `BackChannelLogoutRejected` | l'indirizzo di logout di un client punta a una destinazione vietata | Warning | client, id utente |
| `BackChannelLogoutAbandoned` | un avviso di logout non è stato consegnato e non si ritenta più | Warning | client, id utente, tentativi |

Nei messaggi non compaiono mai password, codici, token né email. Il blocco registrato da `AuthLockout` non ha l'IP: lo scrive il servizio di account, che non conosce la richiesta.

Soglie approvate per il controllo settimanale (da verificare sui log, non sono allarmi automatici):

- più di 10 `AuthLoginFailed` per uno stesso utente in 10 minuti;
- più di 50 risposte `403` o `RateLimited` da uno stesso IP in 5 minuti;
- più di 3 `AuthLockout` per uno stesso utente in un'ora.

Le query si fanno sul testo del messaggio, per esempio con `docker logs` e `grep` (con Docker, vedi la sezione Docker), o con il filtro dello strumento di log che si usa.

Limiti noti: `AccessDenied` registra anche i `403` della ri-autenticazione, che sono già seguiti dall'evento `ReauthFailed` per le password sbagliate. `RefreshTokenReuse` riconosce il rifiuto dal codice di errore di OpenIddict: un test del repository applicativo segnala se un aggiornamento lo cambia.

## Registro attività (audit)

Le 21 rotte admin che scrivono (client, ruoli, permessi, scope, utenti e sicurezza utente) registrano due righe in `AuditEntries`: `attempted` prima dell'azione e l'esito (`succeeded` o `rejected`) dopo, con attore, bersaglio, azione e indirizzo IP. Se la prima riga non si può scrivere l'azione non parte e la risposta è `500` (fail closed). Per un nuovo utente il bersaglio è l'id, mai l'email. Le richieste rifiutate prima del gestore (401, 403 del permesso, antiforgery) non si registrano: sono già eventi di sicurezza nei log.

Il registro è in sola aggiunta: un trigger di PostgreSQL rifiuta `UPDATE`, `TRUNCATE` e la cancellazione di righe più recenti di 90 giorni. Protegge da un bug o da una query sbagliata, non da chi può disattivare il trigger. Un job notturno (`AuditRetentionCleanup`, alle 04:00 ora del server) elimina le righe oltre i 90 giorni. Le righe non hanno chiavi esterne: la cancellazione di un account non le toglie prima della scadenza.

Si consulta dalla console, pagina «Registro attività», o con `GET /api/v1/admin/audit` (filtri su attore, azione, tipo e id del bersaglio e intervallo di date; massimo 100 righe per pagina). Serve il permesso `audit.read`, che ha il ruolo `admin`; la risposta ha `Cache-Control: no-store`.

## Localizzazione dei messaggi

Il backend non invia testi ai client: invia chiavi, per esempio `ERROR_USER_NOT_FOUND` o `ERROR_IDENTITY_PASSWORD_TOO_SHORT`. I testi stanno nella tabella dei testi tradotti, con le lingue `it` ed `en`. All'avvio il seed allinea il catalogo al database: l'operazione è idempotente, quindi dopo una modifica al catalogo basta riavviare l'applicazione.

Le pagine traducono i messaggi con la lingua del profilo dell'utente. I visitatori anonimi scelgono IT o EN con il selettore sopra le pagine anonime della SPA di login (accesso, registrazione, reset, configurazione MFA, errore); la scelta resta nel browser (localStorage, chiave `personalidp.language`), senza cookie. Con una sessione aperta la SPA di login e la console applicano la lingua del profilo. Nella console i pulsanti IT/EN dell'intestazione la salvano anche nel profilo, con `PUT /api/v1/profile/locale` (valori `it` ed `en`), senza chiedere di nuovo l'accesso; se il salvataggio fallisce, la lingua scelta resta a video fino al ricaricamento.

Anche le email seguono la lingua del profilo del destinatario: il client cerca l'utente per indirizzo e usa la sua lingua. Un indirizzo che non corrisponde a un utente riceve l'italiano, la lingua di default.

Endpoint pubblico:

- `GET /api/v1/localization/dictionary?lang=it`: restituisce tutte le chiavi della lingua, con `ETag`. Con `If-None-Match` uguale risponde `304`. Una lingua non supportata risponde `400` con `ERROR_LOCALE_NOT_SUPPORTED`.

La migrazione `AddLocalization` va applicata prima di usare la localizzazione.

## Registrazione pubblica

`App:RegistrationEnabled` (predefinito `true`) attiva o disattiva la registrazione pubblica (#495). Con `false` `POST /api/v1/auth/register` risponde 404 e la SPA di login nasconde il link «Registrati», leggendo lo stato da `GET /api/v1/auth/options`.

## Reset dell'MFA e sessioni di un utente (console admin)

Dalla pagina Utenti della console un amministratore può (#493):

- **Azzerare il secondo fattore** (`POST /api/v1/admin/users/{id}/reset-mfa`, permesso `users.manage`): disattiva il TOTP, rimuove le passkey, rigenera la chiave, cancella i codici di recupero, revoca i dispositivi ricordati, le sessioni e i token OpenIddict dell'utente, che riconfigura l'MFA al prossimo accesso (l'MFA resta obbligatorio). Un amministratore non può azzerare il proprio fattore (409).
- **Vedere e revocare le sessioni** dell'utente (`GET`/`DELETE /api/v1/admin/users/{id}/sessions`, permesso `users.read` per l'elenco e `users.manage` per revocare una sessione o tutte).

Le azioni che modificano richiedono il token antiforgery e una ri-autenticazione recente dell'amministratore (password e codice TOTP o passkey, entro 5 minuti): la console mostra un dialogo e ripete la richiesta. Un access token già emesso resta valido fino alla scadenza (1 ora). Gli eventi `MfaResetByAdmin` e `SessionRevokedByAdmin` finiscono nei log di sicurezza. La procedura di emergenza è nel runbook del repository applicativo.
