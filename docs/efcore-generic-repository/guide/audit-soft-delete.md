---
title: Audit e soft delete
sidebar_position: 5
---

# Audit e soft delete

## Audit

Le entità `IAuditable` hanno `CreatedAt`, `CreatedBy`, `UpdatedAt` e `UpdatedBy`, compilati al salvataggio in UTC. `UpdatedAt` resta `null` fino alla prima modifica.

```csharp
public class HttpUserProvider(IHttpContextAccessor accessor) : ICurrentUserProvider
{
    public string? GetCurrentUser() => accessor.HttpContext?.User.Identity?.Name;
}

builder.Services.AddScoped<ICurrentUserProvider, HttpUserProvider>();
builder.Services.AddAuditing();
builder.Services.AddDbContext<MyDbContext>((sp, options) => options.UseSqlServer(connectionString).UseAuditing(sp));
builder.Services.AddGenericRepository<MyDbContext>();
```

`ICurrentUserProvider` è facoltativo: senza, i campi utente restano `null`. Le operazioni in massa non passano dall'intercettore.

## Soft delete

Le entità `ISoftDelete` hanno `IsDeleted`, `DeletedAt` e `DeletedBy`. Per nascondere le righe cancellate si applica il filtro globale:

```csharp
using ClassLibrary.EFCore.Extensions;

protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    // configurazione del modello
    modelBuilder.ApplySoftDeleteQueryFilter();
}
```

```csharp
await repository.DeleteByIdAsync(id);       // cancellazione logica
await repository.RestoreAsync(id);          // ripristino
await repository.HardDeleteByIdAsync(id);   // cancellazione fisica

var everything = await repository.IncludingDeleted().GetAllAsync();
```

La cancellazione logica scrive solo le tre colonne dedicate. La applica **solo il repository**: un `Remove` fatto direttamente sul `DbContext` cancella la riga. Con l'opzione `SoftDeleteEnabled = false` ogni cancellazione è fisica.

## Altri filtri globali

`ApplySoftDeleteQueryFilter()` registra un filtro con nome, `SoftDelete`, e `IncludingDeleted()` ignora solo quello: gli altri filtri, per esempio l'isolamento per tenant, restano attivi.

- Un filtro senza nome già dichiarato sulla stessa entità viene conservato con il nome `Entity`.
- I filtri dichiarati dopo la chiamata devono avere un nome, perché EF Core non ammette insieme filtri con e senza nome.
- Un filtro proprio che nasconde le righe cancellate non viene ignorato da `IncludingDeleted()`.
- `DisableQueryFilters()` in una specification e `IgnoreQueryFilters()` senza argomenti ignorano **tutti** i filtri.
