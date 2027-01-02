---
title: Installazione e opzioni
sidebar_position: 2
---

# Installazione e opzioni

## Requisiti

- .NET 10 SDK
- SQL Server 2019 o successivo, per eseguire l'API su un database
- Accesso al feed NuGet privato che ospita il template e i pacchetti `TinyAppEngine`
- Docker, solo per l'opzione `--docker`

---

## Installazione

```shell
dotnet nuget add source <url-del-feed> --name Baget
dotnet new install MinimalApi.Template
```

L'indirizzo del feed è nel README del repository. Per aggiornare `dotnet new update`, per rimuovere `dotnet new uninstall MinimalApi.Template`.

---

## Primo progetto

```shell
dotnet new minimalapi -n Shop
cd Shop
dotnet user-secrets set "ConnectionStrings:SqlConnection" "<stringa di connessione>" --project Shop.Api
dotnet run --project Shop.Api
```

L'API risponde su `https://localhost:5001`.

---

## Opzioni

```shell
dotnet new minimalapi -n Shop --auth jwt --sample --otel --sql-version 2025
```

| Opzione | Valori | Default | Cosa aggiunge |
|---|---|---|---|
| `--auth` | `none`, `jwt` | `none` | Autenticazione JWT Bearer e un endpoint protetto |
| `--sample` | flag | spenta | CRUD `Product` di esempio con migrazione |
| `--rate-limit` | flag | spenta | Limite di richieste |
| `--otel` | flag | spenta | OpenTelemetry con export OTLP |
| `--redis` | flag | spenta | `HybridCache` e output caching su Redis |
| `--sql-logs` | flag | spenta | Log anche su SQL Server |
| `--repository` | flag | spenta | Repository generico e unit of work |
| `--idempotency` | flag | spenta | Una sola esecuzione delle scritture ripetute; richiede `--auth jwt` |
| `--docker` | flag | spenta | `Dockerfile` e `compose.yaml` |
| `--sql-version` | `2019`, `2022`, `2025` | `2022` | Compatibility level di EF Core |
