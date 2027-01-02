---
title: Novità
sidebar_position: 7
---

# Novità

## 2.0.0 — non ancora pubblicata

- Base su .NET 10 e sui pacchetti `TinyAppEngine` correnti.
- Progetto API rinominato in `<Nome>.Api` e rotte sotto `/api/v1/`.
- CORS con elenco di origini e OpenAPI attiva solo su richiesta.
- Nuove opzioni, tra cui `--repository` e `--idempotency`, CRUD di esempio, test e xUnit 4.
- Pipeline dei middleware ordinata, con header di sicurezza, correlation ID e sezione `Middleware`. Il rate limiter viene dopo l'autenticazione.
- Con `--auth jwt --sample` gli endpoint dei prodotti richiedono un token.
- Rimossi `--framework`, `GET /api/v1/products/paged`, `ProductRepository` e `CustomFailureReasons`.
