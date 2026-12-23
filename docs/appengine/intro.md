---
title: Introduzione
sidebar_position: 1
---

# AppEngine

AppEngine è un insieme di librerie per applicazioni web .NET: estensioni, routing per le Minimal API, persistenza con EF Core, validazione e strumenti per le API. Si distribuisce come pacchetti NuGet con prefisso `TinyAppEngine`, per .NET 10.

Il codice è su [GitHub](https://github.com/AngeloDotNet/AppEngine), con licenza MIT.

> Documentazione di base: descrive i pacchetti e i punti di ingresso principali. Il dettaglio di ogni area arriverà in seguito.

## Pacchetti

| Pacchetto | Contenuto |
|---|---|
| `TinyAppEngine` | Estensioni (collezioni, date, stringhe, enum, `Guid`), registrazione degli endpoint Minimal API, arricchimento dei log Serilog |
| `TinyAppEngine.EFCore` | Entità di base, repository e unit of work, interceptor per audit e cancellazione logica, endpoint CRUD generici |
| `TinyAppEngine.Tools` | Versionamento e documentazione OpenAPI (Swagger UI, Scalar), autenticazione JWT, `ProblemDetails`, gestione delle eccezioni, `OperationResult`, localizzazione, fuso orario, convertitori JSON |
| `TinyAppEngine.Validations` | Validazione con FluentValidation per le Minimal API |

## Pagine

- [Installazione e uso](installazione.md): feed NuGet e registrazioni principali.
- [Sviluppo](sviluppo.md): struttura del repository, build e test.
