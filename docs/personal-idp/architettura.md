---
title: Architettura
sidebar_position: 4
---

# Architettura

PersonalIdp segue la Clean Architecture: le dipendenze vanno dall'esterno verso il dominio, e il dominio non dipende da nulla. Le regole di dipendenza sono verificate da test di architettura, quindi una dipendenza vietata fa fallire la suite di test.

## Livelli della soluzione

| Livello | Contenuto |
|---|---|
| **Domain** | Catalogo di permessi e ruoli, regole pure del profilo, voci di traduzione. Nessuna dipendenza. |
| **Application** | Interfacce dei casi d'uso, tipi della posta, richieste con validatori, costanti delle chiavi di errore. Dipende solo da Domain. |
| **Infrastructure** | Contesto EF Core, utente applicativo, migrazioni, opzioni validate all'avvio, seed dei client OpenIddict, traduzioni, posta con coda in memoria e invio SMTP. Dipende da Domain e Application. |
| **Api** | Host web: API minimal, endpoint OIDC, SPA di login servita alla radice, template delle email (Razor). È il punto di ingresso. |

## Console di amministrazione

La console è un'applicazione Angular in `src/PersonalIdp.AdminUI/`, fuori dalla soluzione .NET. Il client TypeScript si genera dallo schema OpenAPI versionato in `src/PersonalIdp.AdminUI/openapi/`, quindi le chiamate HTTP non si scrivono a mano. Lo schema è esposto solo in ambiente di sviluppo.

La console ha un tema chiaro e uno scuro, che si cambia dal pulsante in intestazione e resta memorizzato nel browser. Il colore primario è il blu `#2563EB` in entrambi i temi (contrasto 5,17:1 con il testo bianco, sopra la soglia AA di 4,5:1); la configurazione del preset PrimeNG è in `src/PersonalIdp.AdminUI/src/app/app.config.ts`. Spaziature e larghezza del contenuto seguono una scala unica, con il contenuto largo al massimo `max-w-7xl`.

La console non gestisce il login: lo fa la SPA di login (ADR 0010), e la console usa il cookie che ne deriva. La scelta è di servire la console su un host separato, sotto lo stesso dominio delle API, così il cookie resta valido; il dominio pubblico non è ancora definito.

## Decisioni di architettura

Le decisioni sono registrate come ADR nel repository applicativo, in `docs/adr/`:

- **0001**: Clean Architecture.
- **0002**: `OperationResult` come tipo di ritorno dei casi d'uso.
- **0003**: FluentValidation per le richieste.
- **0004**: OpenAPI attivo solo in ambiente di sviluppo.
- **0005**: endpoint in Minimal API, anche per il protocollo OIDC (server OIDC convertito dal controller il 2026-12-05).
- **0006**: pagine Razor nell'host (superata per login e account da 0010, per la configurazione MFA da 0011 e per le pagine di errore da 0011: nell'host non resta nessuna pagina Razor, il Razor serve solo per il template delle email).
- **0007**: test di integrazione su un database PostgreSQL dedicato.
- **0008**: CSP con `style-src 'unsafe-inline'` e server di test degli header della SPA.
- **0009**: MFA obbligatorio al login, con cookie di setup per il primo accesso.
- **0014**: passkey come secondo fattore, in alternativa al codice TOTP.

## Sicurezza

Le segnalazioni di vulnerabilità seguono il file `SECURITY.md` del repository applicativo. Le procedure di risposta agli incidenti sono nel runbook di sicurezza dello stesso repository.

Le sessioni del browser sono registrate nel database e possono essere revocate dall'utente. Il blocco, il reset e il cambio della password revocano anche i token OpenIddict, e chiudono le sessioni del browser. Il dettaglio è in Configurazione, sezione «Sessione della console».

Ogni risposta dell'host ha header di sicurezza: una CSP rigida (`default-src 'none'`, `frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer` e `Permissions-Policy` (camera, microphone, geolocation e payment disattivati). Fa eccezione la pagina `/connect/authorize` in `response_mode=form_post`: ha una CSP che ammette solo lo script di invio del form, con il suo hash. Le risposte con l'identità dell'utente hanno `Cache-Control: no-store`. La SPA di login ha una CSP sua, servita con la pagina.
