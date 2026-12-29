---
title: Sviluppo
sidebar_position: 4
---

# Sviluppo

```shell
git clone https://github.com/AngeloDotNet/EFCore-GenericRepository.git
cd EFCore-GenericRepository
dotnet build -c Release
```

## Struttura

| Percorso | Contenuto |
|---|---|
| `src/ClassLibrary.EFCore/` | la libreria |
| `tests/ClassLibrary.EFCore.Tests/` | test unitari (in memoria e SQLite) |
| `tests/ClassLibrary.EFCore.IntegrationTests/` | test su un SQL Server vero |

## Test

```shell
dotnet run --project tests/ClassLibrary.EFCore.Tests
dotnet run --project tests/ClassLibrary.EFCore.IntegrationTests
```

I test di integrazione creano e cancellano un database con nome univoco, quindi l'utente deve averne il permesso. La stringa di connessione si indica, in ordine di precedenza, con:

- la variabile d'ambiente `EFCORE_TESTS_SQLSERVER` (in CI, un secret con lo stesso nome);
- il file `appsettings.IntegrationTests.json`, ignorato da Git, copiato dall'esempio `appsettings.IntegrationTests.json.example`.

Senza stringa di connessione i test di integrazione vengono saltati.

## CI e pubblicazione

- `ci.yml`: build e test sulle pull request e sui push ai branch diversi da `main`.
- `dotnet.yml`: a ogni push su `main` che tocca la libreria esegue i test, pubblica il pacchetto sul feed NuGet privato e crea il rilascio su GitHub. La versione è calcolata da Nerdbank.GitVersioning.
