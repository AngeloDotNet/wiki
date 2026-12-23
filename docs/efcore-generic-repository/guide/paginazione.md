---
title: Paginazione e query
sidebar_position: 2
---

# Paginazione e query

## Paginazione

```csharp
PaginatedResult<Person> page = await repository.GetPagedAsync(pageNumber: 2, pageSize: 20, orderBy: p => p.Name);
```

`GetPagedAsync` e `GetAllPagingAsync` sono lo stesso metodo con due nomi. Senza `orderBy` i risultati sono ordinati per `Id`, così le pagine sono stabili. Numero e dimensione della pagina partono da 1: valori inferiori sollevano `ArgumentOutOfRangeException`.

`PaginatedResult<T>` espone `Items`, `CurrentPage`, `PageSize`, `TotalItems`, `TotalPages`, `HasPreviousPage`, `HasNextPage` e il metodo `Map` per convertire gli elementi:

```csharp
PaginatedResult<PersonDto> dtoPage = page.Map(p => new PersonDto(p.Id, p.Name));
```

## Query personalizzate

`Query()` restituisce un `IQueryable<T>` differito, con i filtri globali applicati (per esempio il soft delete):

```csharp
var names = await repository.Query().Where(p => p.Age >= 18).Select(p => p.Name).ToListAsync();
```

## Estensioni su IQueryable

Nel namespace `ClassLibrary.EFCore.Extensions`, utilizzabili su qualsiasi `IQueryable<T>`:

```csharp
var page = await dbContext.People
    .WhereIf(!string.IsNullOrEmpty(search), p => p.Name.Contains(search!))
    .OrderBy(p => p.Name)
    .ToPaginatedResultAsync(pageNumber: 1, pageSize: 20);
```

`ToPaginatedResultAsync` non aggiunge ordinamenti: va applicato prima.
