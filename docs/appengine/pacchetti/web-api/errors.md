---
title: Errors
sidebar_position: 4
slug: /pacchetti/errors
---

# TinyAppEngine.Errors

Gestione delle eccezioni e risposte ProblemDetails per ASP.NET Core. Fa parte di [AppEngine](https://github.com/AngeloDotNet/appengine).

## Funzionalità

- `AddDefaultExceptionHandler()`: trasforma le eccezioni non gestite in ProblemDetails con stato `500` (o quello di `BadHttpRequestException`) e le registra nei log.
- `AddDefaultProblemDetails()`: completa tipo, titolo, istanza, `traceId` e `requestId`.
- Tipo, messaggio, eccezione interna e stack trace compaiono nella risposta solo in Development.
- Una richiesta annullata dal client risponde `499` e non è registrata come errore.

## Installazione

Serve il **.NET 10 SDK**. Il feed è descritto in [Installazione](../../installazione.md).

```shell
dotnet add package TinyAppEngine.Errors
```

## Uso

```csharp
using AppEngine.Errors;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDefaultProblemDetails();
builder.Services.AddDefaultExceptionHandler();

var app = builder.Build();

app.UseExceptionHandler();
app.UseStatusCodePages();
app.MapGet("/boom", string () => throw new InvalidOperationException("dettaglio interno"));

app.Run();
```

In produzione `/boom` risponde `500` senza il messaggio dell'eccezione; il `traceId` permette di ritrovarlo nei log.

## Sicurezza

- In Development la risposta mostra tipo, messaggio, eccezione interna e stack trace. In produzione `ASPNETCORE_ENVIRONMENT` non deve essere `Development`.
- Fuori da Development il messaggio dell'eccezione non esce mai: il `traceId` della risposta permette di ritrovare l'errore nei log.

## Compatibilità

- **Framework:** .NET 10 (`net10.0`), ASP.NET Core 10.
- **Dipendenze:** nessuna oltre al framework.
- **Pacchetti AppEngine:** nessuno.
