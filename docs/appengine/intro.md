---
title: Introduzione
sidebar_position: 1
---

# AppEngine

AppEngine è un insieme di librerie per costruire Web API con ASP.NET Core: estensioni, registrazione degli endpoint minimal API, accesso ai dati con Entity Framework Core, OpenAPI e autenticazione, cache, controlli di salute, identificativo di richiesta, idempotenza, serializzazione JSON, localizzazione, gestione delle eccezioni, validazione, permessi e licenze. Si distribuisce come pacchetti NuGet con prefisso `TinyAppEngine`, per .NET 10.

Il codice è su [GitHub](https://github.com/AngeloDotNet/AppEngine), con licenza MIT.

## Pacchetti

`TinyAppEngine` è il metapacchetto: oltre alle proprie estensioni porta con sé gli undici pacchetti segnati «sì». Gli altri si aggiungono quando servono; ogni pacchetto si può installare anche da solo.

### Web API

| Pacchetto | Contenuto | Nel metapacchetto |
|---|---|---|
| [`TinyAppEngine`](pacchetti/web-api/tinyappengine.md) | Metapacchetto, estensioni e registrazione degli endpoint | è lui |
| [`TinyAppEngine.OpenApi`](pacchetti/web-api/openapi.md) | Documento OpenAPI per ogni versione, Scalar, Swagger UI, versioning | sì |
| [`TinyAppEngine.Validations`](pacchetti/web-api/validations.md) | Validazione delle richieste con FluentValidation | sì |
| [`TinyAppEngine.Errors`](pacchetti/web-api/errors.md) | Gestione delle eccezioni e ProblemDetails | sì |
| [`TinyAppEngine.Results`](pacchetti/web-api/results.md) | Risultati delle operazioni e ProblemDetails con chiavi di traduzione | sì |
| [`TinyAppEngine.Results.Abstractions`](pacchetti/web-api/results-abstractions.md) | `Result` e `PaginatedList` senza dipendenze, anche per il dominio | sì |
| [`TinyAppEngine.Serialization`](pacchetti/web-api/serialization.md) | Convertitori JSON e opzioni HTTP | sì |
| [`TinyAppEngine.Localization`](pacchetti/web-api/localization.md) | Localizzazione e fuso orario del client | sì |

### Sicurezza e accesso

| Pacchetto | Contenuto | Nel metapacchetto |
|---|---|---|
| [`TinyAppEngine.Auth`](pacchetti/sicurezza/auth.md) | Autenticazione JWT Bearer da configurazione | sì |
| [`TinyAppEngine.Auth.Identity`](pacchetti/sicurezza/auth-identity.md) | Login con ASP.NET Core Identity e JWT | no |
| [`TinyAppEngine.Auth.Keycloak`](pacchetti/sicurezza/auth-keycloak.md) | Access token di un realm Keycloak | no |
| [`TinyAppEngine.Licensing`](pacchetti/sicurezza/licensing.md) | Licenze di aziende e utenti: piani, posti e quote | no |
| [`TinyAppEngine.Permissions`](pacchetti/sicurezza/permissions.md) | Permessi su database per ruoli e utenti | no |
| [`TinyAppEngine.Security`](pacchetti/sicurezza/security.md) | Header di sicurezza e rate limiting | sì |
| [`TinyAppEngine.Tools`](pacchetti/sicurezza/tools.md) | Schemi di sicurezza OpenAPI: autenticazione semplice e Keycloak | sì |

### Accesso ai dati

| Pacchetto | Contenuto | Nel metapacchetto |
|---|---|---|
| [`TinyAppEngine.EFCore`](pacchetti/dati/efcore.md) | Entità base, auditing, soft delete, filtri, multi-tenancy, CRUD generico | sì |
| [`TinyAppEngine.EFCore.Repositories`](pacchetti/dati/efcore-repositories.md) | Repository che non salva mai, paginazione ordinata con allow-list | no |
| [`TinyAppEngine.EFCore.UnitOfWork`](pacchetti/dati/efcore-unitofwork.md) | Unit of work con transazioni esplicite | no |

### Cache, log e diagnostica

| Pacchetto | Contenuto | Nel metapacchetto |
|---|---|---|
| [`TinyAppEngine.Caching`](pacchetti/cache-log/caching.md) | Cache in memoria con FusionCache | no |
| [`TinyAppEngine.Caching.Redis`](pacchetti/cache-log/caching-redis.md) | Redis come livello distribuito e backplane della cache, controllo di salute | no |
| [`TinyAppEngine.Logging.Serilog`](pacchetti/cache-log/logging-serilog.md) | Arricchimento dei log Serilog con i dati HTTP | no |
| [`TinyAppEngine.HealthChecks`](pacchetti/cache-log/healthchecks.md) | Endpoint di liveness e readiness, controllo del database | no |
| [`TinyAppEngine.CorrelationId`](pacchetti/cache-log/correlationid.md) | Identificativo di richiesta in risposta e nei log | no |
| [`TinyAppEngine.Idempotency`](pacchetti/cache-log/idempotency.md) | Una sola esecuzione per le richieste ripetute con `Idempotency-Key` | no |
| [`TinyAppEngine.Idempotency.Redis`](pacchetti/cache-log/idempotency-redis.md) | Chiavi di idempotenza su Redis, condivise tra più istanze | no |

## Pagine

- [Installazione](installazione.md): feed NuGet e pacchetti.
- [Novità](novita.md): cosa cambia tra le versioni.
- [Sviluppo](sviluppo.md): struttura del repository, build e test.
