---
title: Installazione e configurazione
sidebar_position: 2
---

# Installazione e configurazione

> La prima versione pubblicata è la 0.1.1: le API possono ancora cambiare. La [galleria](sviluppo.md#galleria) è una Blazor Web App con interattività su tutta l'applicazione. L'interattività per singola pagina (Server) e il WebAssembly autonomo sono stati provati a mano, in Chromium, con applicazioni di prova: non hanno test automatici.

## Installare il pacchetto

Serve un'applicazione `net10.0`. I pacchetti stanno su un feed NuGet privato: l'applicazione lo dichiara nel proprio `NuGet.config`, con la mappatura delle fonti, così i pacchetti della libreria arrivano solo da lì. L'indirizzo qui sotto è un segnaposto.

```xml
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <packageSources>
    <clear />
    <add key="nuget.org" value="https://api.nuget.org/v3/index.json" />
    <add key="privato" value="https://feed.example.com/v3/index.json" />
  </packageSources>
  <packageSourceMapping>
    <packageSource key="nuget.org">
      <package pattern="*" />
    </packageSource>
    <packageSource key="privato">
      <package pattern="AngeloDotNet.*" />
    </packageSource>
  </packageSourceMapping>
</configuration>
```

Con un feed in `http` la fonte va dichiarata con `allowInsecureConnections="true"`, altrimenti il restore si ferma; pacchetti ed eventuali credenziali viaggiano in chiaro.

Se il feed richiede credenziali, si registrano nella configurazione NuGet dell'utente o della CI, non nel file del repository.

```
dotnet add package AngeloDotNet.Blazor.Ui
```

## 1. Registrare i servizi

```csharp
builder.Services.AddAngeloUi();
```

In una Blazor Web App con WebAssembly o Auto la registrazione va fatta sia nel progetto server sia in quello client.

Le opzioni si impostano nella stessa chiamata (vedi [Tema](tema.md)):

```csharp
builder.Services.AddAngeloUi(options => options.Theme.BorderRadius = 10);
```

Un valore non valido ferma l'avvio.

## 2. Includere i file statici

### Blazor Web App

Nella pagina ospite (`App.razor`):

```razor
<head>
    <UiStyles />
</head>
<body>
    ...
    <UiScripts />
</body>
```

### WebAssembly autonomo

In `wwwroot/index.html` i componenti qui sopra non si possono usare. I file si indicano a mano: i fogli di stile nell'`head`, in quest'ordine, e lo script prima di quello di Blazor.

```html
<head>
    <link rel="stylesheet" href="_content/MudBlazor/MudBlazor.min.css" />
    <link rel="stylesheet" href="_content/AngeloDotNet.Blazor.Ui/ui.css" />
    <link rel="stylesheet" href="NomeApplicazione.styles.css" />
</head>
<body>
    ...
    <script src="_content/MudBlazor/MudBlazor.min.js"></script>
    <!-- qui lo script di Blazor del progetto -->
</body>
```

L'ultimo foglio, con il nome del progetto al posto di `NomeApplicazione`, porta gli stili isolati dei componenti. Il template lo lascia commentato: senza, diversi componenti perdono l'impaginazione. Nella Blazor Web App è già incluso dal template.

## 3. Inserire i provider

`<UiProviders />` applica il tema e ospita popover, dialog e notifiche. Va inserito **una sola volta, in un contesto interattivo**.

Con l'interattività su tutta l'applicazione, e nel WebAssembly autonomo, basta il layout:

```razor
@inherits LayoutComponentBase

<UiProviders />

@Body
```

Con l'interattività per singola pagina il layout è statico: si assegna il render mode al componente.

```razor
<UiProviders @rendermode="InteractiveServer" />
```

Il tema vale anche sulle pagine statiche. Questa configurazione è stata provata solo con `InteractiveServer`.

## 4. Validazione (facoltativa)

Il pacchetto `AngeloDotNet.Blazor.Ui.FluentValidation` collega FluentValidation ai form e mostra i nomi dei campi presi dall'attributo `Display`. Si registra con `AddAngeloUiFluentValidation()`: vedi [Validazione](componenti/validazione.md).
