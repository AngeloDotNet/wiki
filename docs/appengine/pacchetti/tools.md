---
title: Tools
sidebar_position: 6
---

# TinyAppEngine.Tools

:::warning[Non ancora rilasciato]

Questa pagina descrive la versione 4.0, **non ancora pubblicata** sul feed. Rispetto alla 3.0 pubblicata: il namespace `AppEngine.Tools.Settings` diventa `AppEngine.Tools.Options`; le classi non pensate per essere estese sono `sealed`.

:::

Schemi di sicurezza per il documento OpenAPI di Web API ASP.NET Core: autenticazione semplice e Keycloak. Fa parte di [AppEngine](https://github.com/AngeloDotNet/appengine).

## Funzionalità

- Schema di autenticazione semplice nel documento OpenAPI (`AddSimpleAuthentication` su `OpenApiOptions`).
- Schema OAuth2 di Keycloak nel documento OpenAPI (`AddKeyCloakAuthentication` su `OpenApiOptions`).

I pacchetti correlati:

- Il JWT Bearer (configurazione, validazione e token) sta in [TinyAppEngine.Auth](auth.md).
- Documento OpenAPI, Scalar, Swagger UI e versionamento stanno in [TinyAppEngine.OpenApi](openapi.md).
- Risultati, convertitori JSON, localizzazione ed eccezioni stanno nei pacchetti [Results](results.md), [Serialization](serialization.md), [Localization](localization.md) ed [Errors](errors.md).

## Installazione

Serve il **.NET 10 SDK**. Il feed è descritto in [Installazione](../installazione.md).

```shell
dotnet add package TinyAppEngine.Tools
```

## Uso

```csharp
using AppEngine.Auth;
using AppEngine.OpenApi.DependencyInjection;
using AppEngine.OpenApi.Options;
using AppEngine.Tools.DependencyInjection;
using AppEngine.Tools.Options;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddProblemDetails();
builder.Services.AddSimpleAuthentication(builder.Configuration, "JwtSettings");
builder.Services.AddVersioningApi(["v1"], builder.Configuration, new OpenApiOptionSettings(), [], new KeyCloakSettings());

var app = builder.Build();

app.UseExceptionHandler();
app.UseStatusCodePages();
app.UseAuthentication();
app.UseAuthorization();

// Il documento segue la chiave OpenApi:Exposure (Development di default, vedi TinyAppEngine.OpenApi).
app.MapOpenApiExposure();
app.MapToolScalar(new ScalarSettings { Title = "La mia API" });

app.MapGet("/status", () => TypedResults.NoContent());

app.Run();
```

In questo esempio `/status` risponde `204`. `AddVersioningApi` con `OpenApiOptionSettings` e `KeyCloakSettings` aggiunge al documento OpenAPI gli schemi di autenticazione scelti: il resto della configurazione OpenAPI è descritto nel [README di OpenApi](openapi.md).

## Schemi di autenticazione

Lo schema si attiva da `OpenApiOptionSettings`:

| Impostazione | Effetto |
|---|---|
| `AddSimpleAuthentication` | Aggiunge lo schema di autenticazione semplice, letto dalla sezione `SimpleAuthenticationSectionName` (default `JwtSettings`) |
| `AddKeyCloakAuthentication` | Aggiunge lo schema OAuth2 di Keycloak, con i valori di `KeyCloakSettings` |

`KeyCloakSettings.AddOpenApiKeyCloakSettings` legge la sezione `Keycloak`: per una chiave mancante resta il valore predefinito (`Name` = `OAuth2`, indirizzo e realm vuoti, nessuno scope).

Lo schema descrive il documento: non valida i token. La validazione è in [TinyAppEngine.Auth](auth.md).

:::info

Esporre OpenAPI, Scalar e Swagger UI solo in Development, come nell'esempio.

:::

## Compatibilità

- **Framework:** .NET 10 (`net10.0`), ASP.NET Core 10.
- **Pacchetti AppEngine:** `TinyAppEngine.Auth` e `TinyAppEngine.OpenApi`, installati insieme a questo pacchetto.
- **Dipendenze:** quelle dei due pacchetti sopra, nelle versioni fissate in `Directory.Packages.props`.

## Sicurezza

- Gli schemi descrivono l'autenticazione nel documento OpenAPI: non proteggono gli endpoint e non validano i token. La protezione è `RequireAuthorization()` con la validazione JWT del pacchetto Auth.
- Il documento descrive tutta l'API: va esposto solo in Development, come negli esempi.
