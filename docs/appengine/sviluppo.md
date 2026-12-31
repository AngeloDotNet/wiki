---
title: Sviluppo
sidebar_position: 5
---

# Sviluppo

## Struttura

In `AppEngine.slnx` i progetti di `src/` sono divisi in due cartelle di soluzione: `metapackage` (il metapacchetto e ciò che porta con sé) e `optional`. Su disco stanno tutti in `src/`.

```text
src/
├── AppEngine/                 # TinyAppEngine
├── AppEngine.Auth/            # TinyAppEngine.Auth
├── AppEngine.Auth.Identity/   # TinyAppEngine.Auth.Identity (opzionale)
├── AppEngine.Auth.Keycloak/   # TinyAppEngine.Auth.Keycloak (opzionale)
├── AppEngine.Permissions/     # TinyAppEngine.Permissions (opzionale)
├── AppEngine.Licensing/       # TinyAppEngine.Licensing (opzionale)
├── AppEngine.Caching/         # TinyAppEngine.Caching (opzionale)
├── AppEngine.Caching.Redis/   # TinyAppEngine.Caching.Redis (opzionale)
├── AppEngine.EFCore/          # TinyAppEngine.EFCore
├── AppEngine.EFCore.Repositories/  # TinyAppEngine.EFCore.Repositories (opzionale)
├── AppEngine.EFCore.UnitOfWork/    # TinyAppEngine.EFCore.UnitOfWork (opzionale)
├── AppEngine.Errors/          # TinyAppEngine.Errors
├── AppEngine.CorrelationId/   # TinyAppEngine.CorrelationId (opzionale)
├── AppEngine.HealthChecks/    # TinyAppEngine.HealthChecks (opzionale)
├── AppEngine.Idempotency/     # TinyAppEngine.Idempotency (opzionale)
├── AppEngine.Idempotency.Redis/ # TinyAppEngine.Idempotency.Redis (opzionale)
├── AppEngine.Security/        # TinyAppEngine.Security
├── AppEngine.Localization/    # TinyAppEngine.Localization
├── AppEngine.Logging.Serilog/ # TinyAppEngine.Logging.Serilog (opzionale)
├── AppEngine.OpenApi/         # TinyAppEngine.OpenApi
├── AppEngine.Results/         # TinyAppEngine.Results
├── AppEngine.Results.Abstractions/  # TinyAppEngine.Results.Abstractions
├── AppEngine.Serialization/   # TinyAppEngine.Serialization
├── AppEngine.Tools/           # TinyAppEngine.Tools
└── AppEngine.Validations/     # TinyAppEngine.Validations
tests/                      # un progetto di test per ogni libreria, più test di integrazione e di architettura
AppEngine.slnx
Directory.Packages.props    # versioni dei pacchetti NuGet
global.json                 # versione dell'SDK
```

## Dipendenze

I pacchetti NuGet usati, con autore e licenza, sono elencati nel [documento Dipendenze su GitHub](https://github.com/AngeloDotNet/appengine/blob/main/docs/dipendenze.md).

## Build e test

```bash
dotnet build AppEngine.slnx
dotnet test AppEngine.slnx
```

Le versioni delle dipendenze stanno solo in `Directory.Packages.props`, con i file `packages.lock.json` committati; `global.json` fissa l'SDK.

## Versioni

La versione dei pacchetti è calcolata da Nerdbank.GitVersioning a partire dal file `version.json` di ciascun pacchetto; `main` è il ramo delle versioni pubbliche.
