---
title: Sviluppo
sidebar_position: 5
---

# Sviluppo

## Struttura

```text
src/
  AppEngine/              pacchetto TinyAppEngine
  AppEngine.EFCore/       pacchetto TinyAppEngine.EFCore
  AppEngine.Auth/         pacchetto TinyAppEngine.Auth
  AppEngine.OpenApi/      pacchetto TinyAppEngine.OpenApi
  AppEngine.Tools/        pacchetto TinyAppEngine.Tools
  AppEngine.Serialization/ pacchetto TinyAppEngine.Serialization
  AppEngine.Localization/ pacchetto TinyAppEngine.Localization
  AppEngine.Errors/       pacchetto TinyAppEngine.Errors
  AppEngine.Results/      pacchetto TinyAppEngine.Results
  AppEngine.EFCore.Repositories/  pacchetto TinyAppEngine.EFCore.Repositories
  AppEngine.EFCore.UnitOfWork/    pacchetto TinyAppEngine.EFCore.UnitOfWork
  AppEngine.Logging.Serilog/      pacchetto TinyAppEngine.Logging.Serilog
  AppEngine.Caching/              pacchetto TinyAppEngine.Caching
  AppEngine.Caching.Redis/        pacchetto TinyAppEngine.Caching.Redis
  AppEngine.Validations/  pacchetto TinyAppEngine.Validations
tests/                    progetti di test
```

## Build e test

```bash
dotnet build AppEngine.slnx
dotnet test AppEngine.slnx
```

Le versioni delle dipendenze stanno solo in `Directory.Packages.props`, con i file `packages.lock.json` committati; `global.json` fissa l'SDK.

## Versioni

La versione dei pacchetti è calcolata da Nerdbank.GitVersioning a partire dal file `version.json` di ciascun pacchetto; `main` è il ramo delle versioni pubbliche.
