---
title: Feedback
sidebar_position: 3
---

# Feedback

> Componenti in fase di sviluppo. Il tooltip richiede un contenuto focusabile.

## `UiMessage`

Namespace `AngeloDotNet.Blazor.Ui.Feedback`; `UiSeverity` sta in `AngeloDotNet.Blazor.Ui`.

```razor
<UiMessage Severity="UiSeverity.Warning" Title="Connessione lenta">
    L'operazione può richiedere tempo.
</UiMessage>
```

| Parametro | Default | Effetto |
|---|---|---|
| `Severity` | `Info` | `Info`, `Success`, `Warning`, `Error`: icona, colore e ruolo |
| `Title` | nessuno | titolo breve, mostrato prima del contenuto |
| `ChildContent` | | testo del messaggio |

Errori e avvisi hanno ruolo `alert` e si annunciano subito; informazioni e successi hanno ruolo `status`.

La gravità è detta a parole («Errore:», «Avviso:», «Informazione:», «Successo:») e non è affidata al solo colore o all'icona. Il nome della gravità, come gli altri testi della libreria, si sostituisce con `IUiTextProvider` (chiavi `Message_Severity_Info`, `Message_Severity_Success`, `Message_Severity_Warning`, `Message_Severity_Error`).

## `UiSkeleton`

Segnaposto di caricamento, al posto del contenuto che arriverà.

```razor
<UiSkeleton Shape="UiSkeletonShape.Line" Lines="3" />
<UiSkeleton Shape="UiSkeletonShape.Block" />
<UiSkeleton Shape="UiSkeletonShape.Circle" />
```

| Parametro | Default | Effetto |
|---|---|---|
| `Shape` | `Line` | `Line` (righe, l'ultima più corta), `Block` (rettangolo), `Circle` (cerchio, per un avatar) |
| `Lines` | `3` | numero di righe, solo con `Line`; il minimo è 1 |

Il contenitore ha ruolo `status` e nome «Caricamento in corso», annunciato ai lettori di schermo; le forme sono nascoste. Il segnaposto pulsa lentamente, ma con la preferenza di sistema «riduci movimento» resta fermo. Il nome «Caricamento in corso» si sostituisce con `IUiTextProvider` (chiave `Skeleton_Loading`).

## `UiProgressBar`

Barra di avanzamento lineare, con valore o indeterminata.

```razor
<UiProgressBar Value="40" Label="Caricamento del file" />
<UiProgressBar Indeterminate="true" Label="Attesa del server" />
```

| Parametro | Default | Effetto |
|---|---|---|
| `Value` | `0` | avanzamento da 0 a 100; i valori fuori intervallo si portano al minimo o al massimo |
| `Indeterminate` | `false` | segmento che scorre, senza valori: quanto manca non è noto |
| `Label` | testo della libreria («Avanzamento») | nome accessibile della barra |

## `UiProgressCircular`

Indicatore circolare, con gli stessi parametri di `UiProgressBar`.

```razor
<UiProgressCircular Value="75" Label="Elaborazione" />
<UiProgressCircular Indeterminate="true" Label="Attesa" />
```

Entrambi hanno ruolo `progressbar`, con `aria-valuemin`, `aria-valuemax` e `aria-valuenow`; con l'avanzamento indeterminato i valori non sono esposti. Con la preferenza di sistema «riduci movimento» l'indeterminato non scorre né gira: resta fermo come segno di attesa. Il testo predefinito «Avanzamento» si sostituisce con `IUiTextProvider` (chiave `Progress_Label`).

## Notifiche: `IUiNotificationService` e `UiNotificationHost`

Le notifiche sono messaggi brevi che non stanno nella pagina. Si mostrano con `UiNotificationHost`, da mettere una volta nel layout dell'applicazione; la posizione sullo schermo la decide il CSS dell'applicazione.

```razor
<UiNotificationHost />
```

```csharp
@inject IUiNotificationService Notifier

Notifier.Show("Il salvataggio non è riuscito.", UiSeverity.Error);
Notifier.Show("Salvato.", UiSeverity.Success, TimeSpan.FromSeconds(5));
```

| Parte | Effetto |
|---|---|
| `Show(message, severity, duration)` | mostra una notifica e restituisce il suo identificativo; `duration` è facoltativa e positiva |
| `Dismiss(id)` | chiude una notifica; un identificativo sconosciuto non fa nulla |
| `Notifications`, `Changed` | elenco delle notifiche visibili ed evento di cambio |

Senza durata la notifica resta finché l'utente non la chiude: nessuna notifica sparisce prima che qualcuno l'abbia letta. Con una durata si chiude da sola allo scadere. Ogni notifica è un messaggio con il ruolo di `UiMessage` (`alert` per errori e avvisi, `status` per le altre) e un pulsante di chiusura con nome «Chiudi notifica», sostituibile con la chiave `Notification_Close`. Il testo è mostrato come testo semplice, mai come markup.

Il servizio è registrato con `AddAngeloUi`; un'implementazione dell'applicazione ha la precedenza.

## Conferma: `IUiConfirmService` e `UiConfirmHost`

Una richiesta di conferma sospende il codice finché l'utente non risponde. Il componente `UiConfirmHost` mostra la finestra; va messo nel layout o in una pagina, e richiede `UiProviders` nel layout, come le finestre di MudBlazor.

```csharp
@inject IUiConfirmService Confirmer

bool confirmed = await Confirmer.ConfirmAsync("Vuoi eliminare questo elemento?", "Eliminazione");
```

| Parametro | Default | Effetto |
|---|---|---|
| `message` | obbligatorio | domanda da mostrare; non può essere vuota |
| `title` | nessuno | titolo della finestra |
| `confirmText` | «Conferma» | testo del pulsante di conferma |
| `cancelText` | «Annulla» | testo del pulsante di annullamento |
| `cancellationToken` | nessuno | annulla la richiesta; l'attesa termina con `OperationCanceledException` |

Il risultato è `true` solo se l'utente conferma; annullare, chiudere con Esc o annullare la richiesta dà `false` (o l'eccezione, se la richiesta viene annullata dal chiamante). Le richieste si mostrano una alla volta, nell'ordine di arrivo. Il focus entra nella finestra e torna al pulsante che l'ha aperta alla chiusura.

Il gestore di un pulsante non deve attendere la conferma: `UiButton` lo terrebbe in caricamento per tutta la finestra. Si avvia la richiesta senza attenderla e si aggiorna la pagina alla risposta, come nella galleria. I testi predefiniti si sostituiscono con le chiavi `Confirm_Confirm` e `Confirm_Cancel`.

## `UiTooltip`

Testo di aiuto che compare al passaggio del mouse e al focus, e si chiude con Esc.

```razor
<UiTooltip Text="Salva le modifiche sul server">
    <UiButton>Salva</UiButton>
</UiTooltip>
```

Il contenuto deve essere focusabile, altrimenti il testo non è raggiungibile da tastiera. Il testo resta nel DOM con ruolo `tooltip`. Il testo è collegato con `aria-describedby` al `UiButton` che contiene: il lettore di schermo lo annuncia insieme al pulsante. Un elemento HTML nativo come figlio non riceve il collegamento: per questo il tooltip si usa con i pulsanti della libreria (issue #32).

## `UiBadge`

Contatore sopra un contenuto.

```razor
<UiBadge Value="3"><span>Messaggi</span></UiBadge>
<UiBadge Value="120" Max="99"><span>Attività</span></UiBadge>
```

Zero e valori assenti non si mostrano, salvo `ShowZero`. Oltre `Max` il contatore mostra il massimo seguito da «+».
