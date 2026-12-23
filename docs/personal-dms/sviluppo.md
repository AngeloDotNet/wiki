---
title: Sviluppo
sidebar_position: 3
---

# Sviluppo

## Struttura

```text
src/                    API, worker, moduli e kernel condiviso
src/Personal.Dms.Web/   applicazione Angular
tests/                  test unitari, di integrazione e di architettura
deploy/                 Docker Compose
docs/                   analisi, decisioni di progetto, schema dell'API
```

## Backend

```bash
dotnet build Personal.Dms.sln
dotnet test Personal.Dms.sln
dotnet format --verify-no-changes --no-restore
```

I test di integrazione usano un database PostgreSQL reale e un provider di identità di sviluppo, configurati con gli User Secrets.

## Frontend

Da `src/Personal.Dms.Web`:

```bash
npm run lint
npm test
npm run build
npx playwright test
```

## Convenzioni

- Gli errori sono sempre `ProblemDetails`, con una chiave di traduzione `errorKey`.
- Gli elenchi sono paginati; valori di paginazione o di ordinamento non validi sono rifiutati con 400.
- Lo schema OpenAPI è salvato nel repository e un test ne controlla l'allineamento.
