---
title: Sviluppo
sidebar_position: 3
---

# Sviluppo

## Struttura

```text
src/
  AppEngine/              pacchetto TinyAppEngine
  AppEngine.EFCore/       pacchetto TinyAppEngine.EFCore
  AppEngine.Tools/        pacchetto TinyAppEngine.Tools
  AppEngine.Validations/  pacchetto TinyAppEngine.Validations
tests/                    progetti di test
```

## Build e test

```bash
dotnet build AppEngine.slnx
dotnet test AppEngine.slnx
```

## Versioni

La versione dei pacchetti è calcolata da Nerdbank.GitVersioning a partire dal file `version.json` di ciascun pacchetto; `main` è il ramo delle versioni pubbliche.
