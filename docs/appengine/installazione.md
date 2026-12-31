---
title: Installazione
sidebar_position: 2
---

# Installazione

Serve il .NET SDK 10.

## Feed NuGet

I pacchetti stanno su un feed NuGet privato, da aggiungere al file `nuget.config` della soluzione. L'indirizzo qui sotto è un segnaposto. Il `packageSourceMapping` limita il feed ai soli pacchetti `TinyAppEngine*`.

```xml
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <packageSources>
    <add key="nuget.org" value="https://api.nuget.org/v3/index.json" />
    <add key="pacchetti" value="https://nuget.example.org/v3/index.json" />
  </packageSources>
  <packageSourceMapping>
    <packageSource key="nuget.org">
      <package pattern="*" />
    </packageSource>
    <packageSource key="pacchetti">
      <package pattern="TinyAppEngine*" />
    </packageSource>
  </packageSourceMapping>
</configuration>
```

## Pacchetti

Con il metapacchetto si installa l'insieme principale:

```shell
dotnet add package TinyAppEngine
```

Ogni pacchetto si può installare anche da solo, per esempio:

```shell
dotnet add package TinyAppEngine.Auth
```

Non sono nel metapacchetto `Auth.Identity`, `Auth.Keycloak`, `Licensing`, `Permissions`, `EFCore.Repositories`, `EFCore.UnitOfWork`, `Logging.Serilog`, `Caching`, `Caching.Redis`, `HealthChecks`, `CorrelationId`, `Idempotency` e `Idempotency.Redis`. L'uso e la configurazione sono nella pagina di ciascun [pacchetto](intro.md#pacchetti).
