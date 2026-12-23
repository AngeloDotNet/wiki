---
title: Introduzione
sidebar_position: 1
---

# Blazor UI

`AngeloDotNet.Blazor.Ui` è una libreria Blazor di componenti astratti, con MudBlazor come libreria UI di partenza. Il codice è nel repository [fe-blazor-components](https://github.com/AngeloDotNet/fe-blazor-components).

:::info Prima versione
La prima versione pubblicata è la 0.1.1: le API possono ancora cambiare.
:::

## Obiettivo

Le applicazioni che usano la libreria lavorano solo con componenti `Ui*` e servizi propri, con API semantiche. Le API pubbliche non espongono tipi MudBlazor. Unica eccezione nella versione 1: le icone, passate come `string` con `Icons.Material.*`.

## Funzionalità

- **Azioni e form:** pulsanti, campi di input, scelte, date e ore, selezione di file, validazione tramite `EditForm`.
- **Feedback:** messaggi, skeleton, avanzamento, notifiche, richieste di conferma.
- **Dati:** tabella (dati locali o dal server, export CSV), vista lista o griglia, albero, paginatore.
- **Overlay, navigazione e layout:** dialog, drawer, menu, breadcrumb, tab, stepper, card, struttura dell'applicazione.
- **Componenti compositi:** form builder tipizzato, barra di ricerca, stato vuoto, conferma con motivo.
- **Trasversali:** tema chiaro, scuro o di sistema; testi in italiano (default) e inglese, sostituibili dall'applicazione.

## Stack

| Elemento | Scelta |
|---|---|
| Framework | .NET 10, Blazor (Interactive Server, WebAssembly e Auto) |
| Libreria UI | MudBlazor |
| Browser | versioni correnti di Chrome, Edge, Firefox e Safari, desktop e mobile |
| Test | xUnit v3, bUnit, Playwright per .NET |
| Distribuzione | pacchetti NuGet su un feed self-hosted |

I pacchetti sono `AngeloDotNet.Blazor.Ui` e, facoltativo, `AngeloDotNet.Blazor.Ui.FluentValidation`.

## Avvio rapido

Per provare la libreria si avvia la galleria (serve l'SDK .NET 10.0.405, vedi `global.json`):

```
dotnet run --project samples/Gallery --launch-profile Server
```

Poi si apre `http://localhost:5080`.

![La galleria avviata in modalità Server: titolo e pulsanti Sistema, Chiaro e Scuro per scegliere il tema](/img/blazor-ui-galleria.png)

*La galleria permette di provare il tema e, nella pagina «Componenti», quelli realizzati finora.*

## Dove continuare

- [Installazione e configurazione](installazione.md): servizi, file statici, `UiProviders`.
- [Tema](tema.md): opzioni, colori, preferenza dell'utente.
- [Azioni](componenti/azioni.md): `UiButton`.
- [Form](componenti/form.md): campi di testo, scelte, date e ore, file.
- [Validazione](componenti/validazione.md): FluentValidation nel pacchetto facoltativo.
- [Feedback](componenti/feedback.md): messaggi, avanzamento, notifiche, conferme.
- [Visualizzazione](componenti/visualizzazione.md): `UiChip`, `UiAvatar`.
- [Dati](componenti/dati.md): tabella, paginatore, vista lista o griglia, albero.
- [Layout](componenti/layout.md): card, intestazione, struttura dell'applicazione.
- [Overlay](componenti/overlay.md): dialog e drawer.
- [Navigazione](componenti/navigazione.md): menu, breadcrumb, tab, stepper.
- [Componenti compositi](componenti/compositi.md): `UiEmptyState`, `UiSearchBar`, conferma con motivo, form da schema.
- [Lingue e testi](localizzazione.md): italiano, inglese, sostituzione dei testi.
- [Sviluppo in locale](sviluppo.md): comandi, struttura del progetto, galleria.
