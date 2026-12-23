---
title: Avvio e configurazione
sidebar_position: 2
---

# Avvio e configurazione

Servono il .NET SDK 10, Node 24, un database PostgreSQL con le migrazioni applicate e un provider di identità OpenID Connect con un client confidenziale.

## Avvio in sviluppo

```bash
dotnet run --project src/Personal.Dms.Api
```

Da `src/Personal.Dms.Web`:

```bash
npm ci --ignore-scripts
npm start
```

## Configurazione

Nessun valore reale sta nel repository: in sviluppo i segreti vanno negli User Secrets, in produzione in variabili d'ambiente. L'elenco completo, con valori finti, è in `deploy/.env.example`. Se manca un valore obbligatorio l'API non parte e il messaggio nomina la variabile.

| Gruppo | A cosa serve |
|---|---|
| `ConnectionStrings__*` | Connessioni al database, con utenti separati per l'applicazione e per le migrazioni |
| `Oidc__*` | Indirizzo del provider di identità, client e segreto |
| `AuthSession__*` | Durata della sessione |
| `RateLimit__*` | Limiti di richieste |
| `Pagination__*` | Paginazione degli elenchi |
| `App__PublicBaseUrl`, `AllowedHosts` | Indirizzo pubblico e host ammessi |

## Accesso

L'API fa da BFF (backend for frontend): il browser riceve solo un cookie di sessione, mai un token. Gli endpoint sono `/auth/login`, `/auth/logout` e `/auth/me`.
