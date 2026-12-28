---
title: Auth
sidebar_position: 1
---

# TinyAppEngine.Auth

:::warning[Non ancora rilasciato]

Questa pagina descrive la versione 2.0, **non ancora pubblicata** sul feed. Rispetto alla 1.0 pubblicata: il namespace `AppEngine.Auth.JwtBearer.Interfaces` diventa `AppEngine.Auth.Interfaces`; il namespace `AppEngine.Auth.JwtBearer.Settings` diventa `AppEngine.Auth.Options`; le classi non pensate per essere estese sono `sealed` (`JwtBearerService` resta estensibile).

:::

Autenticazione JWT Bearer per ASP.NET Core, configurata da `appsettings.json`: creazione, validazione e rinnovo dei token. Fa parte di [AppEngine](https://github.com/AngeloDotNet/appengine).

## Cosa fa

- Registra lo schema JWT Bearer dalla sezione di configurazione indicata.
- Valida firma, `exp` e, quando configurati, `iss` e `aud`; accetta solo l'algoritmo configurato (mai `none`).
- Fornisce `IJwtBearerService` per creare, validare e rinnovare i token.
- Fornisce `ClaimExtensions` per leggere i claim in modo tipizzato.

## Installazione

```bash
dotnet add package TinyAppEngine.Auth
```

## Configurazione

```json
{
  "JwtSettings": {
    "JwtBearer": {
      "SchemeName": "Bearer",
      "Algorithm": "HS256",
      "SecurityKey": "CHANGE-ME-placeholder-not-a-real-key",
      "Issuers": [ "https://auth.example.test" ],
      "Audiences": [ "api.example.test" ],
      "ExpirationTime": "00:15:00",
      "ClockSkew": "00:05:00",
      "MaxTokenSizeBytes": 8192,
      "MaxClaims": 64
    }
  }
}
```

- `SecurityKey` è un segnaposto: il valore reale arriva da una variabile d'ambiente (`JwtSettings__JwtBearer__SecurityKey`), mai dal repository.
- `ClockSkew` ha come default 5 minuti, la tolleranza di ASP.NET Core.
- `Issuers` e `Audiences`, se presenti, sono verificati; se assenti non lo sono.
- `MaxTokenSizeBytes` (default 8192) e `MaxClaims` (default 64) limitano la dimensione e il numero di claim di un token. Valgono sia per le richieste HTTP sia per `IJwtBearerService`: un token oltre il limite è rifiutato prima della verifica della firma.
- Con un algoritmo HMAC la chiave deve avere una lunghezza minima in byte: 32 per `HS256` (default), 48 per `HS384`, 64 per `HS512`.
- Le impostazioni si validano all'avvio: una chiave mancante o troppo corta per l'algoritmo, un `ClockSkew` negativo o un limite non positivo impediscono di avviare l'applicazione.

## Uso

```csharp
using AppEngine.Auth;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSimpleAuthentication(builder.Configuration, "JwtSettings");

var app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/status", () => TypedResults.NoContent()).RequireAuthorization();

app.Run();
```

Con questo esempio `/status` risponde `401` senza un token valido.

## Struttura

| Cartella | Contenuto |
|---|---|
| `Interfaces/` | `IJwtBearerService` |
| `JwtBearer/` | `JwtBearerService`, `JwtBearerValidationResult` |
| `Options/` | `JwtBearerSettings` e il suo validatore |
| `Abstractions/` | `ClaimExtensions` |
| radice | `SimpleAuthenticationExtensions` (registrazione) |

Il pacchetto `TinyAppEngine.Tools` dipende da questo pacchetto per gli schemi di sicurezza di OpenAPI.

## Compatibilità

- **Framework:** .NET 10 (`net10.0`), ASP.NET Core 10.
- **Dipendenze:** `Microsoft.AspNetCore.Authentication.JwtBearer` 10.0.16 e `Microsoft.Bcl.Cryptography` 10.0.16, versioni fissate in `Directory.Packages.props`.
- **Pacchetti AppEngine:** nessuno. È usato da `TinyAppEngine.Tools`.

## Sicurezza

- La chiave di firma è un segreto: va in una variabile d'ambiente o nei User Secrets, mai nel repository. Chi la conosce può firmare token accettati dall'applicazione, quindi va sostituita se esposta.
- Un token senza firma (`alg: none`) non è mai accettato.
- Il middleware HTTP accetta solo l'algoritmo configurato: un token firmato con un altro algoritmo HMAC, anche se la chiave è la stessa, è rifiutato con 401.
- Un token oltre `MaxTokenSizeBytes` o con più di `MaxClaims` claim viene rifiutato prima della verifica della firma.
- Una configurazione non valida (chiave mancante o troppo corta, `ClockSkew` negativo, limiti non positivi) blocca l'avvio: l'applicazione non parte con impostazioni deboli.
