---
title: Overlay
sidebar_position: 8
---

# Overlay

> Componenti in fase di sviluppo.

Namespace `AngeloDotNet.Blazor.Ui.Overlay`. Richiedono `UiProviders`.

## `IUiDialogService`

Apre un componente dell'applicazione in una finestra di dialogo e ne restituisce il risultato.

```razor
@inject IUiDialogService Dialogs

<UiButton OnClick="Open">Nuovo nome</UiButton>

@code {
    private void Open() => _ = AskAsync();

    private async Task AskAsync()
    {
        var dialog = await Dialogs.ShowAsync<NameDialog, string>("Nuovo nome");
        var result = await dialog.Result;
        if (!result.Canceled) { /* result.Value */ }
        StateHasChanged();
    }
}
```

Il gestore del pulsante non attende il risultato: `UiButton` resta disabilitato finché il gestore non termina, e il focus non potrebbe tornargli alla chiusura.

Il componente mostrato chiude la finestra con il parametro a cascata:

```razor
<UiDialogContent>
    <ChildContent>...</ChildContent>
    <Footer>
        <UiButton Variant="UiVariant.Ghost" OnClick="() => Dialog.Cancel()">Annulla</UiButton>
        <UiButton OnClick="() => Dialog.Close(name)">Salva</UiButton>
    </Footer>
</UiDialogContent>

@code {
    [CascadingParameter]
    private UiDialogContext<string> Dialog { get; set; } = default!;
}
```

Il tipo del risultato del contesto deve essere lo stesso indicato in `ShowAsync`, altrimenti il parametro resta nullo.

| Opzione (`UiDialogOptions`) | Default | Effetto |
|---|---|---|
| `Size` | `Medium` | larghezza massima |
| `CloseOnEscape` | `true` | Esc annulla |
| `CloseOnBackdrop` | `true` | il clic sullo sfondo annulla |
| `ShowCloseButton` | `true` | pulsante di chiusura |

`UiDialogRef.Result` si completa sempre: `Canceled` è vero con annullo, Esc, sfondo, pulsante di chiusura, `Cancel()` o cambio pagina.

## `UiDrawer`

Pannello laterale sovrapposto alla pagina. Il focus resta nel pannello e torna al controllo di partenza.

```razor
<UiDrawer @bind-Open="open" Title="Filtri">
    <ChildContent>...</ChildContent>
    <Footer><UiButton OnClick="() => open = false">Fatto</UiButton></Footer>
</UiDrawer>
```

| Parametro | Default | Effetto |
|---|---|---|
| `Open`, `OpenChanged` | `false` | stato, con `@bind-Open` |
| `Title` | obbligatorio | titolo e nome accessibile |
| `Position` | `Right` | `Left` o `Right` |
| `ChildContent`, `Footer` | nessuno | contenuto e piè |

**Limite:** il pannello sparisce pochi millisecondi prima che l'applicazione riceva `OpenChanged`. Un clic in quell'intervallo non lo riapre; riguarda soprattutto i test automatici, che devono attendere lo stato dell'applicazione.
