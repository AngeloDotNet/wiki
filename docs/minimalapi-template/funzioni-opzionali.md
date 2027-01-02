---
title: Funzioni opzionali
sidebar_position: 5
---

# Funzioni opzionali

## Autenticazione JWT (`--auth jwt`)

Aggiunge l'autenticazione JWT Bearer e l'endpoint `GET /api/v1/secure/me`. I token si emettono dal tuo endpoint di login con `IJwtBearerService.CreateTokenAsync`. In `appsettings.Development.json` c'è una chiave generata per il solo sviluppo locale.

---

## CRUD di esempio (`--sample`)

Entità `Product` con endpoint paginati sotto `/api/v1/products`, forniti da `TinyAppEngine.EFCore`, con validazione, audit, soft delete e migrazione iniziale. Con `--auth jwt` tutti gli endpoint, letture comprese, richiedono un token.

Il test completo del CRUD richiede un SQL Server, indicato con la variabile `TEST_SQL_CONNECTION`; senza viene saltato.

---

## Rate limiting (`--rate-limit`)

Limita le richieste per utente autenticato o per indirizzo del client. Gli health check sono esclusi.

---

## OpenTelemetry (`--otel`)

Tracce e metriche di ASP.NET Core, `HttpClient` e runtime, esportate con OTLP solo quando `OTEL_EXPORTER_OTLP_ENDPOINT` è impostata.

---

## Redis (`--redis`)

| Endpoint | Cache |
|---|---|
| `GET /api/v1/cache/data` | `HybridCache`: memoria, poi Redis |
| `GET /api/v1/cache/output` | Output caching dell'intera risposta |

Entrambe scadono dopo 30 secondi.

---

## Repository e unit of work (`--repository`)

Registra `IUnitOfWork` per il `DbContext`; con `--sample` anche il repository di `Product`, i cui endpoint restano sul `DbContext`. Il repository non salva mai: dopo le modifiche si chiama `SaveChangesAsync` della unit of work.

Il template usa `NoTracking`: un'entità letta senza tracking va passata a `Update` prima di salvare. Per le transazioni si usa `ExecuteInTransactionAsync`.

---

## Idempotenza (`--idempotency`, con `--auth jwt`)

Una scrittura ripetuta con la stessa intestazione `Idempotency-Key` viene eseguita una volta sola. Senza `--auth jwt` l'opzione non aggiunge nulla. Il token deve contenere il claim `NameIdentifier` con l'id stabile dell'utente, altrimenti la richiesta con la chiave risponde 500.

Le chiavi stanno in memoria, per una sola istanza. Con `--redis` stanno su Redis, che richiede una password; se Redis non risponde la richiesta riceve 503 e non viene eseguita.

---

## Log su SQL Server (`--sql-logs`)

Serilog scrive anche nella tabella `Logs` del database indicato da `ConnectionStrings:LogsConnection`.

> Insieme a `--docker` il log su SQL può non funzionare al primo avvio: [issue #20](https://github.com/AngeloDotNet/MinimalApi.Template/issues/20).

---

## Container (`--docker`)

Crea un file `.env` con `SA_PASSWORD` (e `REDIS_PASSWORD` con `--idempotency --redis`), poi `docker compose up --build`: l'API risponde su `http://localhost:8080`. Il file compose serve allo sviluppo locale, non alla produzione.
