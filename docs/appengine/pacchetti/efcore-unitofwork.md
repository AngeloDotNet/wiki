---
title: EFCore.UnitOfWork
sidebar_position: 4
---

# TinyAppEngine.EFCore.UnitOfWork

:::warning[Non ancora rilasciato]

Questa pagina descrive la versione 3.0, **non ancora pubblicata** sul feed. Rispetto alla 2.0 pubblicata: le classi non pensate per essere estese sono `sealed`.

:::

Unit of work **facoltativa** e sottile sopra il `DbContext` di Entity Framework Core, con transazioni esplicite. Fa parte di [AppEngine](https://github.com/AngeloDotNet/appengine).

## Installazione

Serve il **.NET 10 SDK**. Il feed è descritto in [Installazione](../installazione.md).

```shell
dotnet add package TinyAppEngine.EFCore.UnitOfWork
```

## Uso

```csharp
using AppEngine.EFCore.UnitOfWork.DependencyInjection;
using AppEngine.EFCore.UnitOfWork.Interfaces;

builder.Services.AddUnitOfWork<AppDbContext>();

await unitOfWork.BeginTransactionAsync(ct);

repository.Add(order);                      // nessun salvataggio
await unitOfWork.SaveChangesAsync(ct);      // tutte le scritture in un colpo solo

await unitOfWork.CommitTransactionAsync(ct);
```

## Da sapere

- **Un solo contesto:** chiamare `AddUnitOfWork` per un secondo `DbContext` produce `InvalidOperationException`.
- **Transazione:** una `SaveChangesAsync` è già atomica. La transazione esplicita serve solo per più salvataggi. Con una strategia di riesecuzione (`EnableRetryOnFailure`) va racchiusa in `CreateExecutionStrategy`.
