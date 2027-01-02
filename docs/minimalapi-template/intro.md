---
title: Introduzione
sidebar_position: 1
---

# MinimalApi.Template

Template `dotnet new` che crea una Minimal API ASP.NET Core a livelli su .NET 10, con persistenza, log, versionamento, documentazione OpenAPI e test già collegati. Le funzioni opzionali si aggiungono solo se le chiedi.

> Queste pagine descrivono la versione **2.0.0**, non ancora pubblicata sul feed.

---

## Cosa include ogni progetto

| Area | Cosa trovi |
|---|---|
| Architettura | Progetti API, business layer, data access layer e test |
| Persistenza | Entity Framework Core 10 con SQL Server, nuovi tentativi sugli errori transitori |
| API | Minimal API scoperte automaticamente, versionamento nell'URL, problem details |
| Documentazione | OpenAPI con Swagger UI o Scalar, attiva per default solo in Development |
| Validazione | Filtri FluentValidation sugli endpoint |
| Osservabilità | Log Serilog, health check `/health/live` e `/health/ready` |
| Sicurezza | Header di sicurezza, HSTS e reindirizzamento a HTTPS, CORS con elenco di origini, forwarded headers solo dai proxy noti |
| Middleware | Pipeline ordinata con compressione e correlation ID; gli altri si accendono dalla configurazione |
| Qualità | Test di integrazione xUnit, versioni dei pacchetti centralizzate, audit NuGet |

---

## Da dove partire

- [Installazione e opzioni](installazione.md)
- [Progetto generato](progetto-generato.md)
- [Configurazione](configurazione.md)
- [Funzioni opzionali](funzioni-opzionali.md)
- [Sviluppo del template](sviluppo.md)
- [Novità](novita.md)

Il codice è nel repository [MinimalApi.Template](https://github.com/AngeloDotNet/MinimalApi.Template). Le librerie su cui si appoggia sono descritte nella wiki di AppEngine.
