---
title: Introduzione
sidebar_position: 1
---

# Identity Provider

Identity Provider è un identity provider personale: gestisce l'accesso degli utenti e rilascia i token alle applicazioni che lo usano. Nasce come sostituto di Keycloak ed è costruito su OpenIddict 7.10 e ASP.NET Core Identity, su .NET 10 con PostgreSQL.

Le applicazioni si collegano come client OpenID Connect: fanno login con il codice di autorizzazione e PKCE, ricevono i token e leggono i dati dell'utente da userinfo. Gli amministratori gestiscono client, scope, utenti, ruoli e permessi dalla console di amministrazione, che usa le stesse API admin.

## Cosa fa

- **Login OpenID Connect** con code flow, PKCE, refresh token e discovery (`/.well-known/openid-configuration`).
- **Ri-autenticazione chiesta dal client** (`prompt=login`, `max_age`, `prompt=consent`, `auth_time`) e logout OIDC con pagina di conferma contro il CSRF.
- **Logout verso le applicazioni collegate** (OIDC Back-Channel Logout): alla chiusura di una sessione le applicazioni con un indirizzo di logout ricevono un avviso firmato.
- **Accesso con provider esterni** (Google, Microsoft, GitHub o un provider OpenID Connect) per gli account già esistenti, che il titolare collega dal proprio profilo; il secondo fattore resta richiesto.
- **Autenticazione a due fattori** con codice TOTP o passkey (WebAuthn), codici di recupero, ricordo del dispositivo per sette giorni e claim `amr` nei token.
- **Registrazione pubblica** disattivabile (`App:RegistrationEnabled`) e pagina delle **applicazioni autorizzate** per revocare i consensi dati.
- **Profilo utente** (nome, cognome, lingua, tema) con i claim nei token e in userinfo, e immagine del profilo (avatar JPEG, PNG o WebP fino a 2 MB).
- **Scadenza della password** configurabile, con cambio obbligatorio al login.
- **Messaggi localizzati** in italiano e inglese, serviti da un endpoint dedicato.
- **Permessi gestiti nel database**: i ruoli concedono permessi granulari, che si possono creare, descrivere e cancellare; i permessi di sistema restano fissi.
- **API admin** per client, scope, utenti, ruoli e permessi, con revoca immediata dell'accesso. Tutte le rotte `/api` sono sotto `/api/v1` (dalla versione 0.7.0, senza alias per le vecchie).
- **Registro attività** in sola aggiunta delle azioni amministrative che scrivono, consultabile dalla console con il permesso `audit.read` e conservato 90 giorni.
- **Console di amministrazione** (SPA Angular in `src/PersonalIdp.AdminUI/`): mostra le sezioni in base ai permessi dell'utente e usa la sessione a cookie del login. Da lì si può anche azzerare l'MFA di un utente e gestirne le sessioni.
- **Area account**: cambio email con conferma, esportazione dei propri dati in JSON e cancellazione dell'account.
- **Posta di conferma e recupero** inviata tramite SMTP in background.

:::info[Stato di sviluppo]
Il progetto è in sviluppo. Le funzioni descritte qui sono quelle già presenti nel repository; lo stato di avanzamento è nel changelog del repository applicativo.
:::

## Dove continuare

- [Avvio](avvio.md): requisiti, prima configurazione e primo accesso.
- [Configurazione](configurazione.md): secrets, SMTP, MFA, password e localizzazione.
- [Architettura](architettura.md): struttura della soluzione e decisioni principali.
- [Test](test.md): test unitari, di integrazione ed end-to-end.
