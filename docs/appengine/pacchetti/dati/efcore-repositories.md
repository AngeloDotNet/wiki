---
title: EFCore.Repositories
sidebar_position: 2
slug: /pacchetti/efcore-repositories
---

# TinyAppEngine.EFCore.Repositories

Repository generico **facoltativo** per Entity Framework Core, da usare insieme a [`TinyAppEngine.EFCore`](../dati/efcore.md). Fa parte di [AppEngine](https://github.com/AngeloDotNet/appengine).

Il repository **non salva mai**: il salvataggio spetta al chiamante (`SaveChangesAsync` del `DbContext`) o alla unit of work.

## Funzionalità

- `IRepository<TEntity, TKey>`, registrato con `AddPersistence`;
- letture per chiave, elenco completo e conteggio;
- paginazione sempre ordinata, con l'elenco dei nomi di ordinamento ammessi;
- classe `Repository<TEntity, TKey, TDbContext>` estensibile per le query proprie.

## Installazione

Serve il **.NET 10 SDK**. Il feed è descritto in [Installazione](../../installazione.md).

```shell
dotnet add package TinyAppEngine.EFCore.Repositories
```

## Uso

```csharp
using AppEngine.EFCore.DependencyInjection;
using AppEngine.EFCore.Repositories.DependencyInjection;
using AppEngine.EFCore.Repositories.Interfaces;

builder.Services.AddPaging(); // facoltativo: pageSize massimo 100
builder.Services.AddPersistence<Product, Guid, AppDbContext>(sort => sort
    .Add("name", product => product.Name)          // il primo è l'ordinamento predefinito
    .Add("created", product => product.CreatedAt));

app.MapPost("/products", async (CreateProductDto dto, IRepository<Product, Guid> repository, AppDbContext db, CancellationToken ct) =>
{
    var product = new Product { Name = dto.Name };
    repository.Add(product);
    await db.SaveChangesAsync(ct);

    return Results.Created($"/products/{product.Id}", product.Id);
});

var page = await repository.GetPagedAsync(pageNumber: 1, pageSize: 20, sortBy: "name", descending: false, ct);
```

### Metodi

| Metodo di `IRepository<TEntity, TKey>` | Effetto |
|---|---|
| `GetByIdAsync`, `ExistsAsync` | Legge o verifica per chiave |
| `GetAllAsync`, `CountAsync` | Tutte le entità, o il loro numero |
| `GetPagedAsync(pageNumber, pageSize, sortBy, descending)` | Una pagina ordinata (`PaginatedList<TEntity>`) |
| `Add`, `AddRange`, `Update`, `UpdateRange`, `Delete`, `DeleteRange` | Registrano la modifica nel `DbContext`, senza salvare |
| `RemoveByIdAsync` | Cerca per chiave e segna per la cancellazione; `false` se non esiste |

Per aggiungere query proprie si deriva da `Repository<TEntity, TKey, TDbContext>`, che resta aperta all'estensione.

## Sicurezza

Il repository non applica autorizzazione, filtri per tenant o controlli di proprietà: vanno aggiunti dall'applicazione (rischio IDOR).

## Note e limiti

- **Ordinamento:** le pagine sono sempre ordinate. `sortBy` accetta solo i nomi registrati (senza distinzione tra maiuscole e minuscole); la chiave chiude l'ordinamento. Senza nomi registrati si ordina per chiave.
- **Errori:** `sortBy` sconosciuto produce `ArgumentException`; `pageNumber` o `pageSize` fuori limite `ArgumentOutOfRangeException`. L'applicazione decide come tradurli in risposta HTTP (di norma `400`).
- **Paginazione:** `pageNumber` parte da 1, sia nella chiamata sia nel risultato. Fino alla 2.x il risultato aveva `PageIndex`, da zero.
- **Cancellazione logica:** le letture includono i record cancellati, salvo `ApplySoftDeleteQueryFilter()` nel `DbContext`.

## Compatibilità

- **Framework:** .NET 10 (`net10.0`).
- **Dipendenze:** `Microsoft.EntityFrameworkCore`, con le versioni fissate in `Directory.Packages.props`.
- **Pacchetti AppEngine:** `TinyAppEngine.EFCore` e `TinyAppEngine.Results.Abstractions` (tipo `PaginatedList<T>`, namespace `AppEngine.Results`).
