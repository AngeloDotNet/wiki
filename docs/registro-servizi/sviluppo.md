---
title: Sviluppo
sidebar_position: 3
---

# Sviluppo

## Struttura

| Progetto | Contenuto |
|---|---|
| `RegistroServizi.Domain` | Entità e tipi del dominio |
| `RegistroServizi.Application` | Servizi, DTO e mappature |
| `RegistroServizi.Data` | `DbContext`, configurazioni, migrazioni e dati iniziali |
| `RegistroServizi.Web` | Applicazione Blazor: pagine, componenti e accesso |

## Build

```bash
dotnet build RegistroServizi.slnx
```

Non ci sono ancora progetti di test.

## Migrazioni

```bash
dotnet ef migrations add <Nome> --project src/RegistroServizi.Data --startup-project src/RegistroServizi.Web
```

## Controlli automatici

GitHub Actions esegue l'analisi CodeQL e il linter.
