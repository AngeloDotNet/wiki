---
title: Avvio e configurazione
sidebar_position: 2
---

# Avvio e configurazione

Servono il .NET SDK 10 e un SQL Server (livello di compatibilità 160).

```bash
dotnet run --project src/RegistroServizi.Web
```

All'avvio l'applicazione applica le migrazioni mancanti e crea i ruoli, l'utente amministratore e i dati iniziali.

## Configurazione

I valori riservati vanno in `appsettings.local.json` (accanto ad `appsettings.json`, escluso da git) o in variabili d'ambiente.

| Sezione | A cosa serve |
|---|---|
| `ConnectionStrings:SqlServerConnection` | Connessione al database |
| `AdminUserOptions` | `Username`, `Email` e `Password` dell'utente amministratore creato all'avvio, con i ruoli `Admin` e `Manager` |
| `AssociazioneOptions` | Nome e sigla dell'associazione |
| `ApplicazioneOptions` | Nome, versione e fuso orario mostrati dall'applicazione |
| `Identity` | Conferma dell'account, blocco dopo i tentativi falliti, lunghezza minima della password |
| `PermissionsTable` | Ruoli ammessi ad aggiungere, modificare ed eliminare, per area |
| `DataGridOptions`, `DataGridColumnWidths` | Aspetto delle tabelle |
| `Localization` | Cultura predefinita (`it-IT`) |

I ruoli sono `Admin`, `Manager` e `Operator`.
