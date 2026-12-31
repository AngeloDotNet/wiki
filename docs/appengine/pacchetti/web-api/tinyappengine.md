---
title: TinyAppEngine
sidebar_position: 1
slug: /pacchetti/tinyappengine
---

# TinyAppEngine

`TinyAppEngine` è il metapacchetto: oltre alle proprie estensioni porta con sé [`Auth`](../sicurezza/auth.md), [`EFCore`](../dati/efcore.md), [`Errors`](errors.md), [`Localization`](localization.md), [`OpenApi`](openapi.md), [`Results`](results.md), [`Results.Abstractions`](results-abstractions.md), [`Security`](../sicurezza/security.md), [`Serialization`](serialization.md), [`Tools`](../sicurezza/tools.md) e [`Validations`](validations.md). Restano fuori, da aggiungere quando servono, `Auth.Identity`, `Auth.Keycloak`, `Licensing`, `Permissions`, `EFCore.Repositories`, `EFCore.UnitOfWork`, `Logging.Serilog`, `Caching`, `Caching.Redis`, `HealthChecks`, `CorrelationId`, `Idempotency` e `Idempotency.Redis`.

```shell
dotnet add package TinyAppEngine
```

## Endpoint minimal API

Ogni gruppo di endpoint implementa `IEndpointRouteHandlerBuilder`; la registrazione avviene con una sola chiamata.

```csharp
using AppEngine.Interfaces;
using AppEngine.Routing;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapEndpoints(); // tutte le classi dell'assembly chiamante
app.Run();

public sealed class PingEndpoints : IEndpointRouteHandlerBuilder
{
    public static void MapEndpoints(IEndpointRouteBuilder endpoints)
        => endpoints.MapGet("/ping", () => TypedResults.Ok("pong"))
            .ProducesDefaultProblem(StatusCodes.Status500InternalServerError);
}
```

## Estensioni

```csharp
using AppEngine.Enums;
using AppEngine.Extensions;

var id = Guid.Empty.GetValueOrCreateNew(GuidVersion.Version7);
var inRange = 5.IsBetween(1, 10);                          // true
var names = new[] { "Anna", "Luca" };
var filtered = names.WhereIf(true, n => n.StartsWith('A')); // Anna
var hasItems = names.HasItems();                            // true
```

Sono disponibili estensioni per stringhe, date e orari, enum, GUID, collezioni e valori confrontabili. `FirstCharToUpper` non dipende dalla cultura corrente.

`ForEach` ed `ForEachAsync` restituiscono gli elementi su cui hanno eseguito l'azione: la collezione di partenza, oppure una lista quando la sequenza è differita. In questo secondo caso tutti gli elementi letti restano in memoria: per una sequenza molto lunga o senza fine usare un normale `foreach`.

## Nomi

Con `TinyAppEngine` installato, nel codice scritto in un namespace `AppEngine.*` il nome `Results` indica il namespace `AppEngine.Results`; per `Results` di ASP.NET Core si usa il nome completo `Microsoft.AspNetCore.Http.Results` (o `TypedResults`).
