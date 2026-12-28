---
title: Introduzione
sidebar_position: 1
---

# AppEngine

AppEngine è un insieme di librerie per costruire Web API con ASP.NET Core: estensioni, registrazione degli endpoint minimal API, accesso ai dati con Entity Framework Core, OpenAPI e autenticazione, cache, serializzazione JSON, localizzazione, gestione delle eccezioni e validazione. Si distribuisce come pacchetti NuGet con prefisso `TinyAppEngine`, per .NET 10.

Il codice è su [GitHub](https://github.com/AngeloDotNet/AppEngine), con licenza MIT.

:::warning[Parti non ancora rilasciate]

Queste pagine descrivono anche codice **non ancora pubblicato** sul feed: la cache e le prossime versioni maggiori di diversi pacchetti. L'ultimo rilascio è la 3.0.0. Ogni pagina interessata lo dice in testa; il riepilogo è in [Novità](novita.md).

:::

## Pacchetti

| Pacchetto | Contenuto | Nel metapacchetto |
|---|---|---|
| [`TinyAppEngine`](pacchetti/tinyappengine.md) | Metapacchetto, estensioni e registrazione degli endpoint | è lui |
| [`TinyAppEngine.Auth`](pacchetti/auth.md) | Autenticazione JWT Bearer | sì |
| [`TinyAppEngine.EFCore`](pacchetti/efcore.md) | Entità base, auditing, soft delete, filtri, CRUD generico | sì |
| [`TinyAppEngine.EFCore.Repositories`](pacchetti/efcore-repositories.md) | Repository che non salva mai, paginazione ordinata | no |
| [`TinyAppEngine.EFCore.UnitOfWork`](pacchetti/efcore-unitofwork.md) | Unit of work con transazioni esplicite | no |
| [`TinyAppEngine.OpenApi`](pacchetti/openapi.md) | Documento OpenAPI, Scalar, Swagger UI, versioning | sì |
| [`TinyAppEngine.Tools`](pacchetti/tools.md) | Schemi di sicurezza OpenAPI | sì |
| [`TinyAppEngine.Serialization`](pacchetti/serialization.md) | Convertitori JSON e opzioni HTTP | sì |
| [`TinyAppEngine.Localization`](pacchetti/localization.md) | Localizzazione e fuso orario del client | sì |
| [`TinyAppEngine.Errors`](pacchetti/errors.md) | Gestione delle eccezioni e `ProblemDetails` | sì |
| [`TinyAppEngine.Results`](pacchetti/results.md) | Risultati delle operazioni come risposte HTTP | sì |
| [`TinyAppEngine.Validations`](pacchetti/validations.md) | Validazione con FluentValidation | sì |
| [`TinyAppEngine.Logging.Serilog`](pacchetti/logging-serilog.md) | Arricchimento dei log Serilog | no |
| [`TinyAppEngine.Caching`](pacchetti/caching.md) | Cache in memoria con FusionCache (non pubblicato) | no |
| [`TinyAppEngine.Caching.Redis`](pacchetti/caching-redis.md) | Livello distribuito e backplane Redis (non pubblicato) | no |

## Pagine

- [Installazione](installazione.md): feed NuGet e pacchetti.
- [Novità](novita.md): cosa cambia tra le versioni.
- [Sviluppo](sviluppo.md): struttura del repository, build e test.
