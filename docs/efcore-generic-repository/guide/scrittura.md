---
title: Scrittura
sidebar_position: 3
---

# Scrittura

Con `AutoSave` attivo (predefinito) ogni metodo salva subito.

| Metodo | Comportamento |
|---|---|
| `CreateAsync`, `CreateRangeAsync` | aggiunge; i valori generati dal database sono disponibili sull'istanza |
| `UpdateAsync`, `UpdateRangeAsync` | marca come modificate tutte le proprietà scalari |
| `AddOrUpdateAsync` | upsert: `true` se ha creato, `false` se ha aggiornato |
| `DeleteAsync`, `DeleteByIdAsync`, `DeleteRangeAsync` | cancella, in modo logico se l'entità è `ISoftDelete` |
| `HardDeleteAsync`, `HardDeleteByIdAsync` | cancella sempre fisicamente |
| `RestoreAsync` | ripristina un'entità cancellata in modo logico |

I metodi `Range` salvano una sola volta per tutto l'insieme.

`DeleteByIdAsync`, `HardDeleteByIdAsync` e `RestoreAsync` non caricano la riga, salvo quando `AutoSave` è disattivato, l'entità ha un token di concorrenza o filtri globali oltre al soft delete, oppure la chiave ha il valore predefinito. Se nessuna riga visibile ha quella chiave sollevano `DbUpdateConcurrencyException`.

:::note[Entità tracciate]
Le entità create restano tracciate: modificare nello stesso contesto un'altra istanza con la stessa chiave genera un errore. Si riusa l'istanza tracciata, o si svuota il change tracker.
:::

## Operazioni in massa

Eseguono una sola istruzione SQL e non passano dal change tracker, da `SaveChanges` né da `AutoSave`:

```csharp
await repository.ExecuteUpdateAsync(p => p.Age < 18, s => s.SetProperty(p => p.IsMinor, true));
await repository.ExecuteDeleteAsync(p => p.Age > 120);
```

Per le entità `ISoftDelete`, `ExecuteDeleteAsync` marca le righe come cancellate con un `UPDATE`.
