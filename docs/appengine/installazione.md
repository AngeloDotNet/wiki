---
title: Installazione e uso
sidebar_position: 2
---

# Installazione e uso

Serve il .NET SDK 10.

## Feed NuGet

I pacchetti stanno su un feed NuGet privato: va aggiunto al `nuget.config` dell'applicazione.

```xml
<packageSources>
  <add key="pacchetti" value="https://nuget.example.org/v3/index.json" />
</packageSources>
```

```bash
dotnet add package TinyAppEngine
dotnet add package TinyAppEngine.EFCore
dotnet add package TinyAppEngine.Tools
dotnet add package TinyAppEngine.Validations
```

Si installano solo i pacchetti che servono.

## Endpoint Minimal API

Una classe che implementa `IEndpointRouteHandlerBuilder` dichiara i suoi endpoint; `MapEndpointsFromAssemblyContaining<T>()` li registra tutti.

```csharp
app.MapEndpointsFromAssemblyContaining<Program>();
```

## Persistenza

```csharp
builder.Services.AddInterceptors();
builder.Services.AddPersistenceUoW<Cliente, Guid, AppDbContext>();
```

`AddPersistence` registra il solo repository; `AddPersistenceUoW` anche l'unit of work. `AddInterceptors` registra gli interceptor di audit e cancellazione logica e il servizio dell'utente corrente. `MapCrudEndpoints` crea gli endpoint CRUD di un'entità.

Le entità partono da `BaseEntity<TKey>`, `BaseAuditable<TKey>` (aggiunge i dati di audit) o `BaseSoftDelete<TKey>` (aggiunge la cancellazione logica).

## Validazione

```csharp
builder.Services.AddValidatorsFromAssembly<CreaClienteValidator>();

app.MapPost("/clienti", Crea).WithValidation<CreaCliente>();
```

## Strumenti per le API

`TinyAppEngine.Tools` offre, tra le altre, queste registrazioni: `AddVersioningApi`, `AddDefaultProblemDetails`, `AddDefaultExceptionHandler`, `AddOperationResult`, `AddRequestLocalization` e `AddSimpleAuthentication`.

L'autenticazione JWT si configura nella sezione passata a `AddSimpleAuthentication`, sotto `JwtBearer`: `SchemeName`, `SecurityKey`, `Algorithm`, `NameClaimType`, `RoleClaimType`, `Issuers`, `Audiences`. La chiave è un segreto: va in User Secrets o in variabili d'ambiente, mai nel repository.
