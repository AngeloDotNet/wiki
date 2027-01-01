---
title: Novità
sidebar_position: 4
---

# Novità

Riepilogo per versione. Il dettaglio di ogni intervento è nel [CHANGELOG su GitHub](https://github.com/AngeloDotNet/AppEngine/blob/main/CHANGELOG.md).

## Prossimo rilascio

### Aggiunte

- [`Results.Abstractions`](pacchetti/web-api/results-abstractions.md#motivi-personalizzati): motivi di errore personalizzati, con valori da 1000 in su.

## 6.1.0 — 31 dicembre 2026

Versioni sul feed: `HealthChecks` 1.0.4, `CorrelationId` 1.0.2, `Idempotency` 1.0.5, `Idempotency.Redis` 1.0.2, `EFCore` 5.0.4 e `Caching.Redis` 1.0.9. I pacchetti nuovi si installano a parte: il metapacchetto `TinyAppEngine` non cambia.

### Aggiunte

- Nuovo pacchetto [`HealthChecks`](pacchetti/cache-log/healthchecks.md) 1.0: endpoint di liveness e readiness e controllo del database.
- Nuovo pacchetto [`CorrelationId`](pacchetti/cache-log/correlationid.md) 1.0: identificativo di richiesta in risposta e nei log.
- Nuovo pacchetto [`Idempotency`](pacchetti/cache-log/idempotency.md) 1.0: una sola esecuzione per le richieste ripetute con `Idempotency-Key`.
- Nuovo pacchetto [`Idempotency.Redis`](pacchetti/cache-log/idempotency-redis.md) 1.0: chiavi di idempotenza condivise tra più istanze.
- [`Caching.Redis`](pacchetti/cache-log/caching-redis.md): controllo di salute del server.

### Correzioni

- [`EFCore`](pacchetti/dati/efcore.md): il `422` per una chiave rifiutata dal CRUD ha `errors` sul campo della chiave, come dichiarato in OpenAPI.

## 6.0.0 — 30 dicembre 2026

La libreria di Marco Minerva (`OperationResultTools`) è sostituita da tipi propri.

Versioni sul feed: `TinyAppEngine` 6.0.2, `Results.Abstractions` 1.0.2, `Results` 2.0.2, `Permissions` 2.0.2, `EFCore` 5.0.2, `EFCore.Repositories` 3.0.2 e `Licensing` 2.0.2.

### Aggiunte

- Nuovo pacchetto [`Results.Abstractions`](pacchetti/web-api/results-abstractions.md) 1.0: `Result` e `PaginatedList<T>` senza dipendenze.
- [`Results`](pacchetti/web-api/results.md): `ToActionResult` per i controller MVC.

### Modifiche che richiedono interventi

| Pacchetto | Versione | Cosa cambia |
|---|---|---|
| `TinyAppEngine` | 6.0 | Porta i nuovi tipi di risultato |
| `Results` | 2.0 | Converte i nuovi tipi; le opzioni diventano `ApiResultOptions` |
| `EFCore` e `EFCore.Repositories` | 5.0 e 3.0 | Le pagine hanno `pageNumber` (da 1) al posto di `pageIndex` |
| `Licensing` | 2.0 | `ILicenseAdminService` restituisce i nuovi `Result` |
| `Permissions` | 2.0 | Nuovi `Result`; le pagine hanno `pageNumber` (da 1) |

I dettagli sono nella [guida di migrazione](https://github.com/AngeloDotNet/AppEngine/blob/main/docs/migrazione-v2.md).

## 5.0.0 — 30 dicembre 2026

Il rilascio comprende anche quanto pubblicato il 29 dicembre, descritto più sotto.

### Aggiunte

- Nuovo pacchetto [`Licensing`](pacchetti/sicurezza/licensing.md) 1.0: licenze di aziende e utenti, posti e quote di consumo.
- [`Permissions`](pacchetti/sicurezza/permissions.md) 1.1: un database per tenant.
- [`EFCore`](pacchetti/dati/efcore.md) 4.1: blocco di una riga in aggiornamento su SQL Server e PostgreSQL (`FindForUpdateAsync`).

### Modifiche che richiedono interventi

| Pacchetto | Versione | Cosa cambia |
|---|---|---|
| `TinyAppEngine` | 5.0 | Rimosso `CollectionExtensions.ToListAsync`, che andava in conflitto con .NET 10 |
| `TinyAppEngine` | 5.0 | `DateTimeOffset.ToDateOnly()` restituisce la data scritta nel valore, non quella in UTC |
| `Serialization` | 3.0 | Una data senza offset è letta come UTC |
| `Serialization` | 3.0 | HTTP JSON omette solo i valori `null`: `0`, `false` e il primo valore di un enum ora compaiono |

I dettagli sono nella [guida di migrazione](https://github.com/AngeloDotNet/AppEngine/blob/main/docs/migrazione-v2.md).

### Correzioni e sicurezza

- CRUD generico: chiavi non indirizzabili rifiutate, duplicati con `409`, `Location` leggibile per ogni tipo di chiave.
- Schema OpenAPI, date di sunset, mappatura delle route, flag degli enum e sequenze differite.
- Percorsi SQLite relativi in `Permissions` e `Licensing`.
- Con SQL Server, `Permissions` e `Licensing` richiedono il nome del database nella stringa di connessione.

## Pubblicato il 29 dicembre 2026

Pacchetti pubblicati sul feed prima del rilascio 5.0.0, di cui fanno parte.

### Aggiunte

- Nuovi pacchetti [`Permissions`](pacchetti/sicurezza/permissions.md), [`Security`](pacchetti/sicurezza/security.md) (nel metapacchetto), [`Auth.Keycloak`](pacchetti/sicurezza/auth-keycloak.md) e [`Auth.Identity`](pacchetti/sicurezza/auth-identity.md).
- Multi-tenancy facoltativa in [`EFCore`](pacchetti/dati/efcore.md): tenant dal claim, filtro globale, interceptor sul salvataggio.
- Concorrenza ottimistica nel CRUD generico (`ETag`, `If-Match`, `412` e `409`).
- `ExecuteInTransactionAsync` nella [unit of work](pacchetti/dati/efcore-unitofwork.md), compatibile con la riesecuzione automatica.

### Modifiche che richiedono interventi

| Pacchetto | Versione | Cosa cambia |
|---|---|---|
| `TinyAppEngine` | 4.0 | Segue le nuove versioni dei pacchetti inclusi |
| `Auth` | 3.0 | `ExpirationTime` obbligatorio |
| `OpenApi` | 3.0 | Con l'autenticazione attiva le credenziali di Swagger sono obbligatorie |
| `Tools` | 5.0 | Segue `Auth` e `OpenApi` |
| `EFCore` | 4.0 | Chiavi composte o non coerenti nel CRUD fermano l'avvio |
| `EFCore.UnitOfWork` | 4.0 | Nuovo metodo nell'interfaccia |
| `Localization` | 3.0 | Solo identificativi IANA dei fusi orari |

I dettagli sono nella [guida di migrazione](https://github.com/AngeloDotNet/AppEngine/blob/main/docs/migrazione-v2.md).

### Correzioni e sicurezza

- CRUD generico: registrazione degli interceptor, intestazione `Location` nei gruppi di route, risposte `404` documentate.
- Una transazione fallita non resta più aperta.
- Scadenza del token obbligatoria; chiusi due aggiramenti della password di Swagger UI; ritorni a capo neutralizzati nel nome utente dei log.

## 4.0.0

### Cache

Nuovi pacchetti [`TinyAppEngine.Caching`](pacchetti/cache-log/caching.md) (cache in memoria, `HybridCache`, chiavi per tenant e utente) e [`TinyAppEngine.Caching.Redis`](pacchetti/cache-log/caching-redis.md) (livello distribuito e backplane).

### Modifiche che richiedono interventi nel codice

**Namespace cambiati:**

| Prima | Dopo |
|---|---|
| `AppEngine.Auth.JwtBearer.Interfaces` | `AppEngine.Auth.Interfaces` |
| `AppEngine.Auth.JwtBearer.Settings` | `AppEngine.Auth.Options` |
| `AppEngine.EFCore.Entities.Interfaces`, `AppEngine.EFCore.Services.Interfaces` | `AppEngine.EFCore.Interfaces` |
| `AppEngine.OpenApi.Settings` (classi di impostazioni) | `AppEngine.OpenApi.Options` |
| `AppEngine.Versioning.Options` (`ApiPoliciesSettings`) | `AppEngine.OpenApi.Options` |
| `AppEngine.Tools.Settings` | `AppEngine.Tools.Options` |
| `AppEngine.Validations.Validation` (solo `ValidationOptions`) | `AppEngine.Validations.Options` |
| `AppEngine.Routing` (solo `IEndpointRouteHandlerBuilder`) | `AppEngine.Interfaces` |

**Classi sigillate:** le classi pubbliche non pensate per essere estese diventano `sealed`. Restano estensibili `Repository` e `JwtBearerService`.

**Nuove versioni maggiori:** `TinyAppEngine` 3.0; `Auth` 2.0, `EFCore` 3.0, `EFCore.UnitOfWork` 3.0, `Localization` 2.0, `Logging.Serilog` 2.0, `OpenApi` 2.0, `Serialization` 2.0, `Tools` 4.0 e `Validations` 2.0.

### Aggiunte

`AddClientTimeZone()` in [Localization](pacchetti/web-api/localization.md).

## 3.0.0

- **Aggiunto:** pacchetti `Auth`, `Logging.Serilog`, `EFCore.Repositories` e `EFCore.UnitOfWork`; esposizione configurabile di OpenAPI; CRUD paginato, filtri `WhereActive` e `ForTenant`, filtro facoltativo per la cancellazione logica; `UserId` e `IsAuthenticated` nell'utente corrente.
- **Modificato (richiede interventi):** `TinyAppEngine` 2.0 diventa un metapacchetto e `Tools` 3.0 contiene solo gli schemi di sicurezza OpenAPI; JWT, repository, unit of work ed enricher Serilog cambiano pacchetto; il repository non salva mai. L'elenco completo è nella [guida di migrazione](https://github.com/AngeloDotNet/AppEngine/blob/main/docs/migrazione-v2.md).
- **Corretto:** il soft delete conserva i dati collegati; il versionamento applica la sua configurazione; date e stringhe non dipendono dalla cultura corrente.
- **Sicurezza:** il middleware HTTP accetta solo l'algoritmo JWT configurato, con limiti sul token; l'autenticazione di Swagger rifiuta gli header malformati; lo `User-Agent` nei log è sanificato.

## 2.1.0

Nuovo pacchetto `OpenApi`, con namespace spostati da `AppEngine.Tools`.

## 2.0.0

Nuovi pacchetti `Results`, `Errors`, `Localization` e `Serialization`; `EFCore` restituisce `PaginatedList<T>` e la validazione risponde `422`.
