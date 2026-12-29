---
title: Concorrenza e transazioni
sidebar_position: 6
---

# Concorrenza e transazioni

## Unit of work

```csharp
public class TransferService(IRepository<Account, int> accounts, IUnitOfWork unitOfWork)
{
    public Task TransferAsync(Account from, Account to, CancellationToken ct)
        => unitOfWork.ExecuteInTransactionAsync(async token =>
        {
            await accounts.UpdateAsync(from, token);
            await accounts.UpdateAsync(to, token);
        }, ct);
}
```

`ExecuteInTransactionAsync` rispetta la strategia di esecuzione del provider, conferma se l'azione termina e annulla se solleva un'eccezione. Sono disponibili anche `BeginTransactionAsync` e `SaveChangesAsync`.

Se il provider ritenta sugli errori transitori (`EnableRetryOnFailure`), l'intera azione viene rieseguita con il change tracker vuoto. Le entità vanno quindi lette **dentro** l'azione, e le modifiche in sospeso vanno salvate o scartate prima della chiamata, altrimenti viene sollevata `InvalidOperationException`.

## Concorrenza ottimistica

Le entità `IConcurrencyAware` hanno un `byte[] RowVersion`; in `OnModelCreating` si chiama `ApplyConcurrencyTokens()`. Una modifica su dati superati solleva `DbUpdateConcurrencyException`, che il repository non avvolge.

SQL Server genera il valore da sé. Con provider senza row version nativa (SQLite, in memoria) deve cambiarlo l'applicazione, un trigger o un intercettore.

## Blocco pessimistico

`GetByIdForUpdateAsync` legge l'entità e ne blocca la riga fino alla fine della transazione:

```csharp
await unitOfWork.ExecuteInTransactionAsync(async ct =>
{
    var account = await accounts.GetByIdForUpdateAsync(id, ct);
    account!.Balance -= amount;

    await accounts.UpdateAsync(account, ct);
}, cancellationToken);
```

| Condizione | Esito |
|---|---|
| Nessuna transazione attiva | `InvalidOperationException` |
| Provider senza blocco di riga (SQLite, in memoria) | `NotSupportedException` |
| Chiave su più colonne | non supportata |

SQL Server usa `UPDLOCK, ROWLOCK`; PostgreSQL e MySQL usano `FOR UPDATE`. I test di integrazione coprono solo SQL Server. Le transazioni con blocco vanno tenute brevi, per limitare attese e deadlock.

Un'entità già tracciata dal contesto viene riletta con i valori bloccati, salvo che abbia modifiche in sospeso, che vengono conservate.
