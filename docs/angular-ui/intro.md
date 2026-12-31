---
title: Introduzione
sidebar_position: 1
---

# Angular UI

`@angelodotnet/ui` è una libreria Angular di componenti astratti, costruiti su PrimeNG. L'applicazione usa solo i componenti `ui-*` e i servizi della libreria, senza importare PrimeNG. Il codice è nel repository [frontend-components](https://github.com/AngeloDotNet/frontend-components).

:::info[Versione]
La versione corrente è la 0.3.0: le API possono ancora cambiare.
:::

## Funzionalità

- **Azioni e form:** pulsante, campi di testo e numerici, password, scelte, date, suggerimenti, selezione di file.
- **Feedback:** messaggi, skeleton, avanzamento, notifiche, richieste di conferma.
- **Dati:** tabella (dati locali o dal server, export CSV), vista lista o griglia, albero, paginatore.
- **Overlay, navigazione e layout:** dialog, drawer, menu, breadcrumb, tab, stepper, card, intestazione, struttura dell'applicazione.
- **Componenti compositi:** form da schema tipizzato, barra di ricerca, stato vuoto, conferma con motivo.

## Stack

| Elemento | Scelta |
|---|---|
| Framework | Angular 21: componenti standalone, signal, `OnPush`, senza NgModule |
| Libreria UI | PrimeNG 21 (MIT), tema Aura |
| Selettori | prefisso `ui-` |
| Documentazione visiva | [Storybook online](https://angelodotnet.github.io/frontend-components/) |
| Distribuzione | pacchetto npm su GitHub Packages |

I testi predefiniti dei componenti sono in italiano.

## Dove continuare

- [Installazione e configurazione](installazione.md): registro npm, `provideUi()`, tema.
- [Azioni](componenti/azioni.md): `ui-button`.
- [Form](componenti/form.md): campi di testo, scelte, date, file.
- [Validazione](componenti/validazione.md): errori dei form e messaggi.
- [Feedback](componenti/feedback.md): messaggi, avanzamento, notifiche, conferme.
- [Dati](componenti/dati.md): tabella, paginatore, vista lista o griglia, albero.
- [Overlay](componenti/overlay.md): dialog e drawer.
- [Navigazione](componenti/navigazione.md): menu, breadcrumb, tab, stepper.
- [Layout](componenti/layout.md): card, intestazione, struttura dell'applicazione.
- [Componenti compositi](componenti/compositi.md): form da schema, ricerca, stato vuoto, conferma con motivo.
- [Sviluppo in locale](sviluppo.md): comandi, Storybook, versioni e pubblicazione.
