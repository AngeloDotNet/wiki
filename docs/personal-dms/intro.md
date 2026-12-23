---
title: Introduzione
sidebar_position: 1
---

# Personal DMS

Personal DMS è un sistema di gestione documentale per uso interno, pensato per il desktop: archiviazione, versioni, permessi, ricerca e workflow. Non prevede firma digitale né conservazione a norma.

> Progetto in fase di avvio: le funzioni sui documenti **non ci sono ancora**.

## Cosa c'è oggi

- Lo scheletro della soluzione .NET 10, con build e test.
- Il contesto del database.
- L'accesso tramite OpenID Connect (login, logout, sessione corrente).
- Le convenzioni comuni dell'API: errori, paginazione, limiti, OpenAPI, avvio sicuro.
- La base dell'applicazione Angular: accesso, tema chiaro e scuro, italiano e inglese.

## Cosa è previsto

- Caricamento, download, spostamento e cestino dei documenti.
- Cartelle, tipi documentali, metadati e tag.
- Versioni immutabili, check-in/check-out e ripristino.
- Utenti, gruppi, ruoli e permessi per cartella e documento.
- Ricerca per metadati e testo completo, anteprima dei documenti.
- Registro di audit in sola aggiunta.
- In seguito: OCR, condivisione, notifiche, workflow e retention.

## Tecnologie

.NET 10 (Minimal API, EF Core), Angular 22 con Angular Material, PostgreSQL, archivio dei file compatibile S3, provider di identità OpenID Connect, Docker Compose.

## Pagine

- [Avvio e configurazione](avvio.md)
- [Sviluppo](sviluppo.md)
