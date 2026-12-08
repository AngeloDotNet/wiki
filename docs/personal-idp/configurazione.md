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

Ogni accesso apre una sessione del browser, registrata nella tabella `UserSessions`. La pagina `/sessions` della SPA di login elenca le sessioni attive dell'utente, con l'etichetta del dispositivo (browser e sistema operativo, mai l'user-agent intero né l'indirizzo IP), e permette di revocarne una o tutte le altre. Chiudono le sessioni: il logout, la revoca manuale, il cambio password (chiude le altre sessioni e lascia aperta quella corrente), il reset password, il blocco e la cancellazione dell'utente. Una sessione revocata o scaduta rifiuta il cookie alla richiesta successiva. Revocare una sessione non tocca i token OpenIddict; il cambio e il reset della password li revocano. Ogni notte alle 03:00 (ora del server) un job elimina le sessioni scadute o revocate (issue #339). Alle 03:30 un altro job (`OpenIddictTokensCleanup`) revoca i token OpenIddict scaduti ancora validi ed elimina token e autorizzazioni non più validi; non ritenta in caso di errore, e gira in una sola istanza senza lock.

## Docker

Le variabili di produzione stanno in `.env`, copiato da `.env.example` nella radice del repository e mai committato. Nel compose i segreti sono solo segnaposto `${VAR}`.

- **Database e Redis:** `CONNECTION_STRING_DEFAULT` (PostgreSQL, con `SslMode=VerifyFull`) e `REDIS_CONNECTION_STRING` (Redis esistente sul server, con password e `abortConnect=False`). Fuori da sviluppo Redis è obbligatorio e serve a tre cose: le chiavi di ASP.NET Data Protection condivise tra le istanze (`PersonalIdp-DataProtection-Keys`), i contatori dei limiti sull'autenticazione (prefisso `PersonalIdp-ratelimit`; se Redis non risponde le richieste vengono rifiutate) e la cache del dizionario di localizzazione (FusionCache, con backplane Redis per invalidare le altre istanze).
- **Indirizzi pubblici:** `PUBLIC_API_BASE_URL`, `ADMIN_ORIGIN` e `LOGIN_ORIGIN`. Le ultime due sono le origini ammesse per il CORS con credenziali (`Spa:AllowedOrigins`).
- **Proxy e host:** `TRUSTED_PROXY_IP` è l'IP puntuale del reverse proxy dell'host; `ALLOWED_HOSTS` elenca gli host ammessi dall'API: fuori da sviluppo è obbligatorio, e vuoto o `*` impediscono l'avvio con un messaggio che nomina la variabile. Un certificato o la password mancanti fanno fallire l'avvio indicando la variabile del `.env` da impostare.
- **Certificati:** `CERTS_DIR` punta alla cartella sull'host con i file `SIGNING_CERT_FILE` e `ENCRYPTION_CERT_FILE`, letti in sola lettura con `CERTIFICATES_PASSWORD`. `CERTIFICATE_ALERT_EMAIL` riceve ogni giorno alle 08:00 un avviso se i certificati scadono entro 14 giorni, sono scaduti o non si leggono; vuoto disattiva l'avviso; un indirizzo non valido non viene inviato e produce un avviso nei log ogni giorno. L'avvio non si blocca per la scadenza.
- **Log:** l'API scrive su file nel volume `api-logs`, con la retention di 90 giorni del sink Serilog.
- **Avatar:** `Storage__AvatarPath` punta a `/app/avatars`, nel volume dedicato `api-avatars`: i file restano fuori dall'immagine e dalla webroot.
- **Immagini su Docker Hub:** il workflow `.github/workflows/build-push.yml` pubblica `personalidp-api`, `personalidp-adminui` e `personalidp-loginui` a ogni push su `main` e a ogni tag `X.Y.Z`, con i tag `latest`, lo SHA del commit e la versione. Usa i segreti del repository `DOCKERHUB_USERNAME` e `DOCKERHUB_TOKEN`.
- **Seed:** `SEED_ADMIN_EMAIL` e `SEED_ADMIN_PASSWORD` creano l'amministratore iniziale. I client di prova `test-spa` e `test-service` esistono solo in sviluppo (`appsettings.Development.json`, #401): in produzione il seed non li crea, e il secret di `test-service` sta in user-secrets.
- **Migrazioni:** `DATABASE_MIGRATE_ON_STARTUP` è `true` solo per il primo avvio su un database vuoto.

I limiti `*_MEM_LIMIT` e `*_CPUS` sono valori proposti, da confermare per il server.

## Consenso dei client

Tutti i client chiedono il consenso esplicito, `test-spa` compreso. Quando un client chiede l'accesso e l'utente non ha ancora consentito, `/connect/authorize` lo manda alla pagina `/consent` della SPA di login, con la richiesta da riprendere. La pagina mostra il client e gli scope richiesti. «Consenti» memorizza il consenso per utente, client e scope; «Nega» rimanda il client con `error=access_denied` e non memorizza nulla. Un consenso già dato non viene chiesto di nuovo, a meno che la richiesta non chieda scope in più: il consenso parziale non vale per gli scope nuovi, e il token contiene solo gli scope richiesti in quella richiesta.

Il consenso è un'autorizzazione di OpenIddict, quindi non ha tabelle proprie. La decisione accetta solo scope standard o registrati, e solo client e redirect URI registrati. All'avvio il seed porta a `Explicit` il consenso anche dei client già presenti: `test-spa` nel database di sviluppo diventa `Explicit` al prossimo avvio. Il seed cambia solo quel campo; redirect, scope, permessi e secret dei client esistenti restano quelli del database. Non c'è ancora una pagina per revocare un consenso già dato.

## Origini della SPA

La sezione `Spa:AllowedOrigins` elenca le origini della console. Solo queste origini ricevono il CORS con credenziali, e solo verso di loro il login può tornare con `returnUrl`. In `appsettings.json` la lista è vuota; in `appsettings.Development.json` contiene `http://localhost:4200` e `https://localhost:4200`, per `npm run start:https` (la console è su HTTPS). In produzione va impostata con un'origine esatta, per esempio `https://<host-console>`.

## Permessi

I permessi sono righe della tabella dei permessi, non più un elenco fisso nel codice. All'avvio il seed inserisce i permessi di sistema mancanti, che non si cancellano. Un permesso personalizzato si crea dalla console o dalle API admin, con un nome nella forma `area.azione` (per esempio `reports.export`). Il nome è fisso: per cambiarlo si cancella e si ricrea. La cancellazione è possibile solo se nessun ruolo lo usa. Il ruolo `admin` riceve tutti i permessi.

Un endpoint protetto dal nome di un permesso funziona anche per permessi creati dopo l'avvio, senza modificare il codice.

## Autenticazione a due fattori

Il secondo fattore (TOTP) è obbligatorio per tutti gli utenti, anche per l'amministratore di bootstrap e per gli utenti creati dalle API (ADR 0009).

- **Primo accesso senza MFA:** dopo una password corretta non si ottiene una sessione. La pagina `/setup` della SPA di login mostra la chiave da inserire nell'app di autenticazione e chiede il codice. Il passaggio è protetto da un cookie di setup a vita breve, che vale solo per la configurazione dell'MFA.
- **Attivazione completata:** con un codice valido l'accesso è completato e vengono generati i codici di recupero, da conservare per il caso in cui il dispositivo non sia disponibile.
- **Login successivi:** dopo la password il login chiede il codice TOTP o un codice di recupero.
- **Ricordo del dispositivo (#371):** con la casella «Ricorda questo dispositivo per 7 giorni» il browser non chiede più il secondo fattore per sette giorni dalla creazione del ricordo. È l'unica eccezione alla regola «obbligatorio per tutti»; il ricordo non si crea con un codice di recupero. Ogni utente ha al massimo tre dispositivi ricordati (il quarto sostituisce il più vecchio), revocabili singolarmente o tutti insieme nella pagina `/trusted-devices`. Il ricordo non vale per le azioni sensibili, che restano soggette alla ri-autenticazione, e il cambio o il reset della password lo revocano.
- **Reimpostazione da amministratore:** un amministratore può reimpostare il secondo fattore di un utente dalle API admin; al login successivo l'utente torna alla configurazione.
- **Chiave a riposo:** la chiave dell'autenticatore è cifrata nel database con ASP.NET Data Protection. Le chiavi create prima di questa versione si cifrano una volta sola con il comando `--encrypt-totp-keys` (vedi «Prima configurazione» in `avvio.md`).
- **Riuso del codice:** un codice già accettato non vale una seconda volta per 90 secondi. Un codice usato per attivare l'MFA non entra al primo accesso nella stessa finestra: serve il codice successivo, che cambia ogni 30 secondi. Identity accetta i codici da due step prima a due step dopo, quindi gli altri codici di quella finestra restano accettabili una volta ciascuno (ADR 0009).

Gli account esistenti senza MFA vedono la configurazione al prossimo login con password corretta.

## Eventi di sicurezza nei log

L'API scrive gli eventi di sicurezza nei log strutturati su stdout, con la categoria `PersonalIdp.Security` (#291). Non ci sono notifiche automatiche né contatori nel codice: il controllo è a mano, una volta a settimana, sui log.

| Evento | Quando | Livello | Contenuto |
|---|---|---|---|
| `AuthLoginFailed` | password errata, account bloccato o errore al login con la password | Warning | id utente (`unknown` per un'email sconosciuta), IP del client, esito |
| `AuthLockout` | l'account passa a bloccato dopo troppi tentativi | Warning | id utente |
| `AccessDenied` | una risposta `403` (azione non consentita o ri-autenticazione richiesta) | Warning | id utente (`anonymous` senza sessione), percorso, IP |
| `RoleChanged` | un amministratore imposta i ruoli di un utente | Information | id dell'utente, ruoli risultanti, id dell'amministratore, IP |
| `RateLimited` | richiesta oltre il limite per IP | Warning | percorso, IP |

Nei messaggi non compaiono mai password, codici, token né email. Il blocco registrato da `AuthLockout` non ha l'IP: lo scrive il servizio di account, che non conosce la richiesta.

Soglie approvate per il controllo settimanale (da verificare sui log, non sono allarmi automatici):

- più di 10 `AuthLoginFailed` per uno stesso utente in 10 minuti;
- più di 50 risposte `403` o `RateLimited` da uno stesso IP in 5 minuti;
- più di 3 `AuthLockout` per uno stesso utente in un'ora.

Le query si fanno sul testo del messaggio, per esempio con `docker logs` e `grep` (con Docker, vedi la sezione Docker), o con il filtro dello strumento di log che si usa.

Limiti noti: `AuthLoginFailed` copre solo la password; un codice del secondo fattore sbagliato non ha ancora un evento dedicato. `AccessDenied` registra anche i `403` della ri-autenticazione, che sono già seguiti dall'evento `ReauthFailed` per le password sbagliate. Il riuso di un refresh token già ruotato non ha un evento dedicato: OpenIddict 7.9 lo rifiuta, ma non espone un evento per registrarlo.

## Localizzazione dei messaggi

Il backend non invia testi ai client: invia chiavi, per esempio `ERROR_USER_NOT_FOUND` o `ERROR_IDENTITY_PASSWORD_TOO_SHORT`. I testi stanno nella tabella dei testi tradotti, con le lingue `it` ed `en`. All'avvio il seed allinea il catalogo al database: l'operazione è idempotente, quindi dopo una modifica al catalogo basta riavviare l'applicazione.

Le pagine traducono i messaggi con la lingua del profilo dell'utente. I visitatori anonimi scelgono IT o EN con il selettore sopra le pagine anonime della SPA di login (accesso, registrazione, reset, configurazione MFA, errore); la scelta resta nel browser (localStorage, chiave `personalidp.language`), senza cookie. La SPA di login non applica ancora la lingua del profilo salvata sul server.

Anche le email seguono la lingua del profilo del destinatario: il client cerca l'utente per indirizzo e usa la sua lingua. Un indirizzo che non corrisponde a un utente riceve l'italiano, la lingua di default.

Endpoint pubblico:

- `GET /api/localization/dictionary?lang=it`: restituisce tutte le chiavi della lingua, con `ETag`. Con `If-None-Match` uguale risponde `304`. Una lingua non supportata risponde `400` con `ERROR_LOCALE_NOT_SUPPORTED`.

La migrazione `AddLocalization` va applicata prima di usare la localizzazione.
