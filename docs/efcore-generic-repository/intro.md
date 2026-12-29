---
title: Introduzione
sidebar_position: 1
---

# EFCore Generic Repository

Libreria .NET 10 con un repository generico e una unit of work per Entity Framework Core: evita di riscrivere in ogni progetto lo stesso codice di CRUD, interrogazione e paginazione. Il codice è nel repository [EFCore-GenericRepository](https://github.com/AngeloDotNet/EFCore-GenericRepository), il pacchetto è `NET10Library.EFCore`, con licenza MIT.

:::info[Versione]
Queste pagine descrivono la serie **1.1**, pubblicata su un feed NuGet privato (vedi [Installazione](installazione.md)). Su nuget.org ci sono solo le versioni 1.0 precedenti, che non contengono tutte le funzioni descritte qui.
:::

## Funzionalità

| Area | Cosa offre | Pagina |
|---|---|---|
| Lettura | ricerca per chiave, filtri, ordinamenti, proiezioni, streaming | [Lettura](guide/lettura.md) |
| Paginazione e query | pagine con metadati, `Query()`, estensioni su `IQueryable` | [Paginazione e query](guide/paginazione.md) |
| Scrittura | creazione, modifica, upsert, operazioni a blocchi e in massa | [Scrittura](guide/scrittura.md) |
| Specification | query riusabili, attivabili a richiesta | [Specification](guide/specification.md) |
| Audit e soft delete | campi di creazione e modifica, cancellazione logica | [Audit e soft delete](guide/audit-soft-delete.md) |
| Concorrenza e transazioni | row version, blocco di riga, unit of work | [Concorrenza e transazioni](guide/concorrenza-transazioni.md) |

## Stack

| Elemento | Scelta |
|---|---|
| Target | `net10.0` |
| ORM | Entity Framework Core 10 |
| Versionamento | Nerdbank.GitVersioning |
| Test | xUnit v3 |
