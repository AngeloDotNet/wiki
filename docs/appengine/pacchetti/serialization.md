---
title: Serialization
sidebar_position: 7
---

# TinyAppEngine.Serialization

:::warning[Non ancora rilasciato]

Questa pagina descrive la versione 2.0, **non ancora pubblicata** sul feed. Rispetto alla 1.0 pubblicata: le classi non pensate per essere estese sono `sealed`.

:::

Convertitori `System.Text.Json` e opzioni JSON per ASP.NET Core. Fa parte di [AppEngine](https://github.com/AngeloDotNet/appengine).

## Funzionalità

- `AddHttpJsonOptions()`: omette i valori predefiniti, scrive gli enum come stringhe e le date in UTC.
- `UtcDateTimeConverter`, `ShortDateConverter`, `TimeSpanTicksConverter`, `StringTrimmingConverter`.
- Le date si scrivono sempre nel calendario gregoriano, indipendentemente dalla cultura della richiesta.
- Un valore non valido produce `JsonException`, quindi le minimal API rispondono `400`.

## Installazione

Serve il **.NET 10 SDK**. Il feed è descritto in [Installazione](../installazione.md).

```shell
dotnet add package TinyAppEngine.Serialization
```

## Uso

```csharp
using System.Text.Json;
using AppEngine.Serialization;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddHttpJsonOptions();

var app = builder.Build();

var options = new JsonSerializerOptions { Converters = { new ShortDateConverter(), new StringTrimmingConverter() } };
app.MapGet("/today", () => Results.Json(DateTime.Today, options));

app.Run();
```

:::note

`AddHttpJsonOptions()` imposta `JavaScriptEncoder.UnsafeRelaxedJsonEscaping`: il JSON non va inserito direttamente in una pagina HTML.

:::

## Compatibilità

- **Framework:** .NET 10 (`net10.0`), ASP.NET Core 10; usa `System.Text.Json` del framework.
- **Dipendenze:** nessuna oltre al framework.
- **Pacchetti AppEngine:** nessuno.

## Sicurezza

- `AddHttpJsonOptions()` imposta `UnsafeRelaxedJsonEscaping`: il JSON non va inserito in una pagina HTML senza codifica (vedi la nota sopra).
- I convertitori non sostituiscono la validazione: un valore ben formato va comunque validato, per esempio con `TinyAppEngine.Validations`.
