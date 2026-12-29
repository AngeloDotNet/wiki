---
title: Installazione
sidebar_position: 2
---

# Installazione

Serve l'SDK di .NET 10.

## Feed NuGet

Dalla versione 1.1 il pacchetto sta su un feed NuGet privato, da aggiungere una volta. L'indirizzo qui sotto è un segnaposto; quello da usare è nel [README del repository](https://github.com/AngeloDotNet/EFCore-GenericRepository#readme).

```shell
dotnet nuget add source https://nuget.example.org/v3/index.json --name pacchetti
dotnet add package NET10Library.EFCore
```

## Entità

Ogni entità implementa `IEntity<TKey>` e ha un costruttore senza parametri.

```csharp
using ClassLibrary.EFCore.Interfaces;

public class Person : IEntity<int>
{
    public int Id { get; set; }
    public string Name { get; set; } = null!;
    public int Age { get; set; }
}
```

## Registrazione

Una sola chiamata registra il `DbContext`, `IRepository<,>` e `IUnitOfWork`:

```csharp
using ClassLibrary.EFCore.DependencyInjection;

builder.Services.AddGenericRepository<MyDbContext>(options => options.UseSqlServer(connectionString));
```

Se il `DbContext` è già registrato con `AddDbContext`, si usa la forma senza opzioni del provider. Repository e unit of work condividono la stessa istanza del contesto nello scope.

```csharp
builder.Services.AddGenericRepository<MyDbContext>(configure: options =>
{
    options.AutoSave = false;
});
```

## Opzioni

| Opzione | Predefinito | Effetto |
|---|---|---|
| `AutoSave` | `true` | Le scritture salvano subito. Con `false` si salva con `IUnitOfWork.SaveChangesAsync`. |
| `SoftDeleteEnabled` | `true` | Le entità `ISoftDelete` vengono marcate come cancellate. Con `false` ogni cancellazione è fisica. |

## Chiavi composte

Non sono supportate: `IEntity<TKey>` ha un solo `Id`. Con un'entità a chiave composta non si possono usare i metodi che lavorano per chiave (`GetByIdAsync`, `ExistsAsync`, `DeleteByIdAsync`, `AddOrUpdateAsync` e simili) né l'ordinamento predefinito della paginazione: di solito conviene usare direttamente il `DbContext`.

## Passaggio dalla 1.0

- `AddRepositoryRegistration<TDbContext>()` è obsoleto: va sostituito con `AddGenericRepository<TDbContext>()`.
- `IRepository<TEntity, TKey>` ha molti membri nuovi: chi lo implementa a mano (per esempio un fake scritto per i test) deve aggiungerli.
- Le entità create o modificate non vengono più staccate dal contesto dopo il salvataggio.
- Le eccezioni di EF Core (`DbUpdateException`, `DbUpdateConcurrencyException`) arrivano al chiamante come sono, senza essere avvolte in `InvalidOperationException`.
