---
title: Progetto generato
sidebar_position: 3
---

# Progetto generato

```text
Shop/
├── Shop.Api/                 Host, endpoint, configurazione
├── Shop.BusinessLayer/       Logica e validatori, indipendenti da HTTP
├── Shop.DataAccessLayer/     DbContext, entità, migrazioni
├── Shop.Tests/               Test di integrazione
├── Directory.Build.props     Impostazioni di build comuni
├── Directory.Packages.props  Versioni dei pacchetti
└── global.json               SDK richiesto
```

Le dipendenze vanno in una sola direzione: `Api` → `BusinessLayer` → `DataAccessLayer`.

---

## Endpoint di base

| Endpoint | Descrizione |
|---|---|
| `GET /api/v1/test/hello` | Messaggio di saluto |
| `GET /api/v1/test/datetime` | Ora corrente, nel fuso dell'header facoltativo `x-time-zone` |
| `GET /health/live` | Il processo è attivo |
| `GET /health/ready` | Le dipendenze sono raggiungibili |
| `GET /openapi/v1.json` | Documento OpenAPI (in Development) |

---

## Aggiungere endpoint

Implementa `IEndpointRouteHandlerBuilder` nel progetto `Api`: viene scoperto all'avvio. Gli errori si restituiscono come `Result` e si convertono con `result.ToApiResponse(HttpContext)`.

> Come contenuto di `Result<T>` usa un tipo riferimento: con un tipo valore un risultato fallito risponde con il valore predefinito invece dei problem details.

---

## Migrazioni e test

```shell
dotnet tool install --global dotnet-ef
dotnet ef migrations add <Nome> -p Shop.DataAccessLayer -s Shop.Api
dotnet ef database update -p Shop.DataAccessLayer -s Shop.Api
dotnet test
```
