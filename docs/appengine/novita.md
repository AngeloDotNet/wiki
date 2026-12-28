---
title: Novità
sidebar_position: 4
---

# Novità

Riepilogo per versione. Il dettaglio di ogni intervento è nel [CHANGELOG su GitHub](https://github.com/AngeloDotNet/AppEngine/blob/main/CHANGELOG.md).

## Non ancora rilasciato

### Cache

Nuovi pacchetti [`TinyAppEngine.Caching`](pacchetti/caching.md) (cache in memoria, `HybridCache`, chiavi per tenant e utente) e [`TinyAppEngine.Caching.Redis`](pacchetti/caching-redis.md) (livello distribuito e backplane).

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

`AddClientTimeZone()` in [Localization](pacchetti/localization.md).

## 3.0.0

- **Aggiunto:** pacchetti `Auth`, `Logging.Serilog`, `EFCore.Repositories` e `EFCore.UnitOfWork`; esposizione configurabile di OpenAPI; CRUD paginato, filtri `WhereActive` e `ForTenant`, filtro facoltativo per la cancellazione logica; `UserId` e `IsAuthenticated` nell'utente corrente.
- **Modificato (richiede interventi):** `TinyAppEngine` 2.0 diventa un metapacchetto e `Tools` 3.0 contiene solo gli schemi di sicurezza OpenAPI; JWT, repository, unit of work ed enricher Serilog cambiano pacchetto; il repository non salva mai. L'elenco completo è nella [guida di migrazione](https://github.com/AngeloDotNet/AppEngine/blob/main/docs/migrazione-v2.md).
- **Corretto:** il soft delete conserva i dati collegati; il versionamento applica la sua configurazione; date e stringhe non dipendono dalla cultura corrente.
- **Sicurezza:** il middleware HTTP accetta solo l'algoritmo JWT configurato, con limiti sul token; l'autenticazione di Swagger rifiuta gli header malformati; lo `User-Agent` nei log è sanificato.

## 2.1.0

Nuovo pacchetto `OpenApi`, con namespace spostati da `AppEngine.Tools`.

## 2.0.0

Nuovi pacchetti `Results`, `Errors`, `Localization` e `Serialization`; `EFCore` restituisce `PaginatedList<T>` e la validazione risponde `422`.
