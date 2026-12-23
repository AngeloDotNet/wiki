---
title: Specification
sidebar_position: 4
---

# Specification

Sono facoltative: senza attivarle non viene registrato nulla e `IRepository` non ha membri dedicati.

```csharp
builder.Services.AddGenericRepository<MyDbContext>(options => options.UseSqlServer(connectionString));
builder.Services.AddSpecificationSupport();
```

Si inietta poi `ISpecificationRepository<TEntity, TKey>`, che estende `IRepository<TEntity, TKey>`.

## Definizione

```csharp
using ClassLibrary.EFCore.Specifications;

public class ActiveAdultsSpecification : Specification<Person>
{
    public ActiveAdultsSpecification(int page, int size)
    {
        Where(p => p.IsActive);
        Where(p => p.Age >= 18);
        AddInclude(q => q.Include(p => p.Address));
        OrderBy(p => p.Name);
        ThenByDescending(p => p.Id);
        Paginate(page, size);
    }
}
```

I filtri si sommano in AND. Sono disponibili anche `EnableTracking()`, `EnableSplitQuery()` (solo provider relazionali) e `DisableQueryFilters()`.

## Uso

| Metodo | Cosa considera |
|---|---|
| `GetAllAsync(spec)` | tutto, paginazione compresa |
| `FirstOrDefaultAsync(spec)` | ignora la paginazione |
| `CountAsync(spec)`, `AnyAsync(spec)` | solo i filtri |
| `GetPagedAsync(spec)` | richiede `Paginate(...)`, altrimenti `InvalidOperationException` |

Le specification paginate senza ordinamento sono ordinate per `Id`.
