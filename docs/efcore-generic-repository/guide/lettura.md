---
title: Lettura
sidebar_position: 1
---

# Lettura

Le letture sono senza tracking. `GetAllAsync`, `FirstOrDefaultAsync`, `GetByIdAsync` (nella forma con `includes`) e le paginazioni accettano `asTracking: true`.

```csharp
public class PeopleService(IRepository<Person, int> repository)
{
    public Task<IReadOnlyList<Person>> GetAdultsAsync(CancellationToken ct)
        => repository.GetAllAsync(
            filter: p => p.Age >= 18,
            orderBy: p => p.Name,
            thenBy: p => p.Id,
            cancellationToken: ct);
}
```

L'ordinamento secondario (`thenBy`, `thenByAscending`) richiede `orderBy`, altrimenti viene sollevata `ArgumentException`.

## Metodi

| Metodo | Risultato |
|---|---|
| `GetAllAsync` | lista in sola lettura, con `includes`, `filter` e ordinamento facoltativi |
| `GetByIdAsync` | entità o `null`; la seconda forma accetta `includes` |
| `GetByIdsAsync` | entità con le chiavi indicate, in una sola query; le chiavi inesistenti sono ignorate |
| `FirstOrDefaultAsync` | prima entità che rispetta il filtro |
| `ExistsAsync` | `true` se la chiave esiste |
| `AnyAsync`, `CountAsync` | esistenza e conteggio con filtro |
| `GetProjectedAsync` | proiezione: legge solo le colonne usate |
| `StreamAllAsync` | un'entità alla volta; la connessione resta aperta fino alla fine dell'enumerazione |

```csharp
var names = await repository.GetProjectedAsync(p => p.Name, filter: p => p.Age >= 18);

await foreach (var person in repository.StreamAllAsync(orderBy: p => p.Id))
{
    // elaborazione
}
```
