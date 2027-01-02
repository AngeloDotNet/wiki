---
title: Configurazione
sidebar_position: 4
---

# Configurazione

Le impostazioni sono in `appsettings.json`. Si sovrascrivono con gli User Secrets (Development) o con variabili d'ambiente, usando `__` come separatore di sezione. I segreti non vanno mai nel repository.

| Chiave | A cosa serve | Quando |
|---|---|---|
| `ConnectionStrings:SqlConnection` | Database dell'applicazione (obbligatoria) | sempre |
| `AppSettings:ApiVersions` | Versioni dell'API pubblicate | sempre |
| `AppSettings:ApiDocumentationTool` | `None`, `SwaggerUI` o `Scalar` | sempre |
| `ApiDocumentation:Enabled` | Espone OpenAPI e interfaccia di documentazione; solo in Development | sempre |
| `Cors:AllowedOrigins` | Origini del browser ammesse; vuoto significa nessuna | sempre |
| `ForwardedHeaders:KnownProxies`, `KnownNetworks` | Reverse proxy di cui si accettano i forwarded headers | sempre |
| `Database:ApplyMigrationsOnStartup` | Applica le migrazioni all'avvio | sempre |
| `HealthChecks` | Percorsi, timeout del controllo sul database, API key facoltativa per la readiness | sempre |
| `JwtSettings:JwtBearer:SecurityKey` | Chiave di firma, almeno 32 caratteri | `--auth jwt` |
| `RateLimiting:AnonymousPermitLimit`, `AuthenticatedPermitLimit`, `Window` | Richieste per finestra | `--rate-limit` |
| `ConnectionStrings:Redis` | Server Redis | `--redis` |
| `Redis:Host`, `Port`, `Password`, `UseTls` | Redis per le chiavi di idempotenza; password obbligatoria, ripetuta anche in `ConnectionStrings:Redis` | `--idempotency --redis` |
| `Idempotency:KeyPrefix` | Prefisso delle chiavi su Redis, uno per applicazione | `--idempotency --redis` |
| `ConnectionStrings:LogsConnection` | Database dei log, già esistente | `--sql-logs` |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | Collector OTLP; senza, non si esporta nulla | `--otel` |

---

## Middleware

Sempre attivi: header di sicurezza, correlation ID (`X-Correlation-Id`, anche nei log) e problem details per le risposte di errore senza corpo. Gli altri si accendono e spengono dalla sezione `Middleware`; una chiave sconosciuta ferma l'avvio.

| Chiave | Predefinito | Note |
|---|---|---|
| `Hsts` | attivo | Mai in Development |
| `HttpsRedirection` | attivo | |
| `ResponseCompression` | attivo | |
| `StaticFiles` | spento | File in `wwwroot` |
| `CookiePolicy` | spento | Cookie `HttpOnly`, `Secure`, `SameSite=Lax` |
| `Session` | spento | In memoria, per una sola istanza, salvo cache distribuita registrata |
| `Antiforgery` | spento | Per gli endpoint che ricevono form |
| `ResponseCaching` | spento | Segue le intestazioni `Cache-Control` |

Con più istanze, sessione e antiforgery richiedono anche chiavi Data Protection condivise.
