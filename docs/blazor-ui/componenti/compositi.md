---
title: Componenti compositi
sidebar_position: 10
---

# Componenti compositi

> Componenti in fase di sviluppo.

Namespace `AngeloDotNet.Blazor.Ui.Composite`.

## `UiEmptyState`

Stato vuoto di un elenco o di una pagina: icona, titolo, descrizione e azioni. Le parti non indicate non compaiono.

```razor
<UiEmptyState Title="Nessun ordine" Description="Gli ordini che crei compaiono qui."
              Icon="@Icons.Material.Filled.Inbox">
    <Actions><UiButton>Crea un ordine</UiButton></Actions>
</UiEmptyState>
```

| Parametro | Default | Effetto |
|---|---|---|
| `Title` | obbligatorio | titolo |
| `Description` | nessuna | spiegazione sotto il titolo |
| `Icon` | nessuna | icona decorativa, ignorata dai lettori di schermo |
| `HeadingLevel` | `3` | livello del titolo, da 1 a 6 |
| `Actions` | nessuna | comandi proposti all'utente |

## `UiSearchBar`

Campo di ricerca. La ricerca parte 300 ms dopo l'ultimo tasto, subito con Invio o quando il testo viene cancellato. La esegue l'applicazione.

```razor
<UiSearchBar Placeholder="Numero o cliente" OnSearch="SearchAsync" />

@code {
    private async Task SearchAsync(UiSearchRequest request) =>
        _orders = await Orders.FindAsync(request.Text, request.CancellationToken);
}
```

| Parametro | Default | Effetto |
|---|---|---|
| `Value`, `ValueChanged` | vuoto | testo cercato, con `@bind-Value` |
| `OnSearch` | nessuno | riceve testo e segnale di annullamento; una ricerca più recente annulla la precedente |
| `Label` | «Cerca» | etichetta del campo |
| `Placeholder` | nessuno | testo di esempio |
| `Disabled` | `false` | disabilita il campo |

## `IUiConfirmReasonService`

Chiede conferma di un'operazione insieme al motivo. Richiede `UiProviders`. Il motivo è obbligatorio, i soli spazi non valgono e il risultato arriva senza spazi ai bordi; `null` significa che l'utente ha annullato (pulsante o Esc). Il clic fuori dalla finestra non la chiude.

```razor
@inject IUiConfirmReasonService ConfirmReason

<UiButton Variant="UiVariant.Danger" AutoLoading="false" OnClick="CancelOrderAsync">Annulla l'ordine</UiButton>

@code {
    private async Task CancelOrderAsync()
    {
        string? reason = await ConfirmReason.ConfirmAsync("Annullare l'ordine?");
        if (reason is not null)
        {
            // annullamento con il motivo
        }
    }
}
```

`ConfirmAsync` accetta anche `title`, `reasonLabel`, `confirmText`, `cancelText` e un `CancellationToken`.

> Se il pulsante attende la finestra, va indicato `AutoLoading="false"`: un pulsante in caricamento è disabilitato e alla chiusura non può riprendere il focus. Vale anche per le altre finestre.

## `UiFormFields`

Genera i campi di un form da uno schema sul modello. Il form, il validatore, i pulsanti e l'invio restano dell'applicazione.

```razor
<EditForm Model="_order" OnValidSubmit="SaveAsync">
    <DataAnnotationsValidator />
    <UiFormFields Model="_order" Schema="_schema" />
    <UiButton Type="UiButtonType.Submit">Salva</UiButton>
</EditForm>

@code {
    private readonly Order _order = new();

    private readonly UiFormSchema<Order> _schema = new UiFormSchema<Order>()
        .Text(m => m.Name, "Nome", settings: new UiFieldSettings { Required = true })
        .Number(m => m.Quantity, "Quantità", min: 1, max: 10)
        .Date(m => m.Day, "Giorno");
}
```

Ogni campo indica una proprietà scrivibile, anche annidata, dello stesso tipo del campo; altrimenti lo schema genera un'eccezione.

| Metodo | Tipo della proprietà |
|---|---|
| `Text`, `TextArea`, `Password`, `Masked`, `Color` | `string?` |
| `Number` | numerico, anche annullabile |
| `Checkbox`, `Toggle` | `bool` |
| `Select`, `Radio`, `Autocomplete` | il tipo del valore delle voci |
| `MultiSelect` | `IReadOnlyList<TValue>` |
| `Date` | `DateOnly?` |
| `DateRange` | `UiDateRange?` |
| `MultiDate` | `IReadOnlyList<DateOnly>` |
| `Time` | `TimeOnly?` |
| `Slider` | `double` |
| `File` | `IReadOnlyList<IBrowserFile>` |

`UiFieldSettings` porta aiuto, obbligatorietà, disabilitazione, sola lettura, dimensione e classe CSS.

> I limiti del campo `File` sono un aiuto per l'utente: tipo, dimensione e contenuto dei file vanno controllati di nuovo sul server.
