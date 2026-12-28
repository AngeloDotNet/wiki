---
title: TinyAppEngine
sidebar_position: 0
---

# TinyAppEngine

:::warning[Non ancora rilasciato]

Questa pagina descrive la versione 3.0, **non ancora pubblicata** sul feed. Rispetto alla 2.0 pubblicata: porta le nuove versioni maggiori dei pacchetti che include e `IEndpointRouteHandlerBuilder` passa dal namespace `AppEngine.Routing` ad `AppEngine.Interfaces`.

:::

`TinyAppEngine` è il metapacchetto: oltre alle proprie estensioni porta con sé [`Auth`](auth.md), [`EFCore`](efcore.md), [`Errors`](errors.md), [`Localization`](localization.md), [`OpenApi`](openapi.md), [`Results`](results.md), [`Serialization`](serialization.md), [`Tools`](tools.md) e [`Validations`](validations.md). Restano fuori, da aggiungere quando servono, `EFCore.Repositories`, `EFCore.UnitOfWork`, `Logging.Serilog`, `Caching` e `Caching.Redis`.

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

## Nomi

Con `TinyAppEngine` installato, nel codice scritto in un namespace `AppEngine.*` il nome `Results` indica il namespace `AppEngine.Results`; per `Results` di ASP.NET Core si usa il nome completo `Microsoft.AspNetCore.Http.Results` (o `TypedResults`).
