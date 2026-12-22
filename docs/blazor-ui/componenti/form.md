---
title: Form
sidebar_position: 2
---

# Form

> Componenti in fase di sviluppo. Gli errori compaiono secondo la regola descritta in «Errori e accessibilità».

## `UiInputText`

Namespace `AngeloDotNet.Blazor.Ui.Forms`.

```razor
<EditForm Model="_contact" OnValidSubmit="SendAsync">
    <DataAnnotationsValidator />
    <UiInputText @bind-Value="_contact.Email" Label="Email" InputType="UiInputTextType.Email" Required="true" />
    <UiButton Type="UiButtonType.Submit">Invia</UiButton>
</EditForm>
```

Il campo funziona anche fuori da un `EditForm`, senza validazione. In entrambi i casi serve `@bind-Value`, oppure `Value`, `ValueChanged` e `ValueExpression`.

| Parametro | Default | Effetto |
|---|---|---|
| `Label` | obbligatorio | etichetta collegata al campo |
| `Hint` | nessuno | aiuto sotto il campo, sostituito dall'errore quando presente |
| `Size` | `Medium` | `Small` ha spazi ridotti, `Large` testo più grande |
| `Disabled`, `ReadOnly` | `false` | campo disabilitato o di sola lettura |
| `Required` | `false` | indica il campo come obbligatorio, a video e ai lettori di schermo; **non aggiunge controlli** |
| `Placeholder` | nessuno | testo di esempio; non sostituisce l'etichetta |
| `MaxLength` | nessun limite | caratteri digitabili; non sostituisce la validazione |
| `InputType` | `Text` | `Text`, `Email`, `Telephone`, `Url` |
| `UpdateOn` | `Change` | `Change`: all'uscita dal campo o con Invio; `Input`: a ogni modifica del testo |

Per `placeholder`, `required`, `readonly`, `maxlength` e `type` si usano i parametri qui sopra: il controllo sottostante riscrive gli attributi HTML con lo stesso nome.

Gli altri attributi, per esempio `id`, `autocomplete` o `data-*`, arrivano sull'elemento del campo. `class` va sul contenitore e `style` sul riquadro.

## Errori e accessibilità

Dentro un form i messaggi di validazione del campo compaiono sotto il campo, uniti se sono più d'uno. Il campo riceve `aria-invalid` e l'errore è collegato con `aria-describedby`, come l'aiuto. Senza `id` ne viene generato uno univoco.

Quando compare l'errore:
- dopo l'uscita dal campo, solo se il campo è stato modificato;
- su tutti i campi dopo un tentativo di invio, anche se non sono stati modificati.

Con `OnValidSubmit` il form valida da solo. Con un gestore d'invio proprio (`OnSubmit`) l'applicazione chiama `EditContext.Validate()` all'inizio del gestore: senza questa chiamata gli errori dei campi non modificati non compaiono.

## `UiTextarea`

Testo su più righe. Accetta gli stessi parametri di `UiInputText`, esclusi `InputType`, più `Rows` (righe visibili, predefinito `3`). L'altezza è fissa: il campo non cresce con il testo.

```razor
<UiTextarea @bind-Value="_note" Label="Note" Rows="4" MaxLength="200" />
```

## `UiInputNumber<TValue>`

Campo numerico generico: `int`, `decimal`, `double` e i loro equivalenti annullabili, per esempio `int?`.

```razor
<UiInputNumber @bind-Value="_quantity" Label="Quantità" Min="1" Max="10" />
```

| Parametro | Default | Effetto |
|---|---|---|
| `Label` | obbligatorio | etichetta collegata al campo |
| `Min`, `Max` | nessuno | limiti passati al controllo; non sostituiscono la validazione |
| `UpdateOn` | `Change` | come per `UiInputText` |
| `Placeholder`, `Hint`, `Size`, `Disabled`, `ReadOnly`, `Required` | come per `UiInputText` | |

Il valore si legge e si scrive con il punto decimale, come richiede il controllo numerico del browser, indipendentemente dalla lingua. Un testo che non è un numero dà l'errore «Numero non valido» (in inglese «Not a valid number»), che si può sostituire con `IUiTextProvider` (chiave `Converter_InvalidNumber`). Un campo vuoto è valido solo se il tipo lo ammette (`int?` sì, `int` no).

## `UiPassword`

Campo della password. Il testo è nascosto; un pulsante lo mostra e lo nasconde, e l'etichetta del pulsante dice l'azione che compie. Accetta `Label`, `Hint`, `Placeholder`, `UpdateOn`, `Size`, `Disabled`, `ReadOnly` e `Required`.

```razor
<UiPassword @bind-Value="_password" Label="Password" Hint="Almeno 8 caratteri" ShowStrength="true" />
```

| Parametro | Default | Effetto |
|---|---|---|
| `ShowStrength` | `false` | mostra il livello della password al posto dell'aiuto |

Il livello è calcolato con una regola semplice, senza dipendenze: lunghezza e varietà di maiuscole, minuscole, cifre e simboli, su quattro livelli (Debole, Discreta, Buona, Forte). Non riconosce parole comuni o sequenze prevedibili.

L'indicatore segue il valore del campo: si aggiorna all'uscita dal campo con `UpdateOn="Change"` (predefinito), oppure a ogni tasto con `UpdateOn="Input"`. Il testo del pulsante e del livello si sostituisce con `IUiTextProvider` (chiavi `Password_Show`, `Password_Hide`, `Password_Strength`, `Password_Strength_Weak`, `Password_Strength_Fair`, `Password_Strength_Good`, `Password_Strength_Strong`).

## `UiCheckbox`

Casella di spunta con l'etichetta accanto. Va legata con `@bind-Value` a un `bool`.

```razor
<UiCheckbox @bind-Value="_terms" Label="Accetto i termini" Hint="Serve per inviare il modulo" Size="UiSize.Large" />
```

| Parametro | Default | Effetto |
|---|---|---|
| `Label` | obbligatorio | testo accanto alla casella, collegato con l'etichetta |
| `Hint` | nessuno | aiuto collegato alla casella con `aria-describedby`; l'errore lo sostituisce |
| `Size` | `Medium` | dimensione della casella |
| `Required` | `false` | `required` nativo e asterisco nascosto ai lettori |
| `ReadOnly` | `false` | il valore resta visibile e non si cambia; un checkbox non ha `readonly`, quindi la casella è disabilitata |

## `UiToggleSwitch`

Interruttore acceso e spento, legato con `@bind-Value` a un `bool`. Ha ruolo `switch`, così lo stato è annunciato come interruttore. Ha gli stessi parametri di `UiCheckbox`.

## `UiRadioGroup<TValue>`

Gruppo di opzioni a scelta singola, in un `fieldset` con la sua `legend`.

```razor
<UiRadioGroup @bind-Value="_choice" Label="Risposta" Options="_answers" Hint="Scegli una sola opzione" />
```

`Options` è un elenco di `UiOption<TValue>` (valore ed etichetta). Ogni opzione ha un proprio id, quindi due opzioni con la stessa etichetta restano due scelte distinte. Il messaggio di scelta non valida si sostituisce con la chiave `Converter_InvalidChoice`.

## `UiSelect<TValue>`

Menu a discesa nativo, legato con `@bind-Value`. Il browser gestisce tastiera e lettori di schermo.

```razor
<UiSelect @bind-Value="_country" Label="Paese" Options="_countries" Placeholder="Scegli un paese" />
```

`Options` è un elenco di `UiOption<TValue>`. `Placeholder` aggiunge una prima opzione vuota, selezionata quando nessuna opzione corrisponde al valore; scegliendola il valore torna `default`.

## `UiMultiSelect<TValue>`

Selezione multipla nativa: con Ctrl o Maiusc si scelgono più voci, anche dalla tastiera. Il valore è un `IReadOnlyList<TValue>`, legabile con `@bind-Value` a una lista di sola lettura. `VisibleRows` (predefinito 4, minimo 2) indica quante voci mostrare senza scorrere.

## `UiAutocomplete<TValue>`

Campo di ricerca con elenco. Il controllo è MudBlazor, incapsulato; la ricerca è dell'applicazione.

```razor
<UiAutocomplete @bind-Value="_city" Label="Città" Search="SearchCitiesAsync" />

private Task<IReadOnlyList<UiOption<string>>> SearchCitiesAsync(string text, CancellationToken token) { ... }
```

| Parametro | Default | Effetto |
|---|---|---|
| `Search` | obbligatorio | ricerca per il testo digitato; riceve un `CancellationToken` annullato alla digitazione successiva |
| `RequireSelection` | `true` | il valore cambia solo scegliendo una voce; con `false` svuotare il testo azzera il valore |
| `InitialOption` | nessuna | voce del valore iniziale: serve per mostrarne il testo, perché l'etichetta non si ricava dal solo valore |

## `UiFileUpload`

Selezione di file: la libreria non li legge né li carica. Quello lo fa l'applicazione con i file ricevuti in `FilesChanged`.

```razor
<UiFileUpload Label="Allegati" Accept=".pdf" MaxFiles="2" MaxFileSize="1048576" FilesChanged="OnFilesChanged" />
```

| Parametro | Default | Effetto |
|---|---|---|
| `Accept` | nessuno | tipi ammessi, come l'attributo `accept`: è un suggerimento al browser |
| `MaxFiles` | `1` | numero massimo di file per scelta; oltre il limite nessun file è accettato |
| `MaxFileSize` | 5 MB | dimensione massima di ciascun file, in byte |
| `Error` | | messaggio di errore mostrato al posto dell'aiuto |
| `FilesChanged` | nessuno | riceve i file accettati dopo ogni scelta |

Con file rifiutati compare un messaggio (chiave `Upload_Rejected`) e vengono accettati solo quelli entro i limiti. Il nome dei file è mostrato come testo.

## `UiDatePicker`

Data singola, con calendario. Il valore è una `DateOnly?`, legabile con `@bind-Value`. Il controllo è MudBlazor, incapsulato: il tipo `DateTime` del calendario non esce dalla libreria.

```razor
<UiDatePicker @bind-Value="_birth" Label="Data di nascita" Hint="Formato libero" />
```

Vuoto (`null`) quando nessun giorno è scelto. Con `Required`, `Disabled` e `ReadOnly` valgono come negli altri campi.

## `UiDateRangePicker`

Intervallo di date, con inizio e fine. Il valore è un `UiDateRange?`, record della libreria con `Start` e `End` (`DateOnly?` ciascuno): l'intervallo può avere solo l'inizio. Il controllo non impedisce una fine prima dell'inizio: la verifica resta all'applicazione.

```razor
<UiDateRangePicker @bind-Value="_stay" Label="Soggiorno" />
```

## `UiMultiDatePicker`

Più date, per esempio giorni di chiusura o di presenza. Il valore è un `IReadOnlyList<DateOnly>`, legabile con `@bind-Value` a una lista di sola lettura. Il calendario aggiunge una data alla volta; ogni data scelta compare come chip con il pulsante per rimuoverla.

```razor
<UiMultiDatePicker @bind-Value="_days" Label="Giorni" Hint="Aggiungi una data alla volta" />
```

Regole del valore:

- le date sono ordinate e senza duplicati: scegliere due volte la stessa data non la aggiunge di nuovo;
- rimuovere un chip toglie la data dalla lista;
- il pulsante di rimozione ha un nome accessibile che include la data (per esempio «Rimuovi» seguito dal giorno), così più chip restano distinguibili.

Non esiste un selettore MudBlazor per le date multiple: la selezione è composta sopra il calendario singolo.

## `UiTimePicker`

Ora del giorno, con quadrante. Il valore è una `TimeOnly?`, legabile con `@bind-Value`. Il controllo è MudBlazor, incapsulato; il tipo `TimeSpan` del quadrante non esce dalla libreria.

```razor
<UiTimePicker @bind-Value="_start" Label="Inizio" />
```

Le quattro voci hanno la stessa resa degli altri campi: etichetta collegata, aiuto o errore sotto il campo, testo ostile mostrato come testo.

## `UiMaskedInput`

Campo con maschera: il modello dice quali caratteri accettare nelle posizioni. Il controllo è MudBlazor, incapsulato; il valore è solo ciò che l'utente digita, senza i caratteri fissi.

```razor
<UiMaskedInput @bind-Value="_code" Label="Codice" Mask="###-####" Hint="Tre cifre, un trattino, quattro cifre" />
```

| Carattere del modello | Accetta |
|---|---|
| `#` | una cifra |
| `A` | una lettera |
| altri | carattere fisso, mostrato nel campo e non incluso nel valore |

Con il modello `###-####` e il testo `123-4567` il valore è `1234567`. Se l'applicazione imposta un valore, il campo lo mostra con i caratteri fissi. Un valore che non rispetta il modello non viene corretto: la validazione resta all'applicazione.

Il valore si aggiorna all'uscita dal campo, non a ogni tasto. Durante la digitazione il campo non rifiuta i caratteri non ammessi: all'uscita dal campo si tolgono e il testo si riformatta. Con digitazione veloce su Interactive Server, a pagina interattiva, il valore resta corretto.

**Limite noto (issue #36):** su Interactive Server i tasti digitati nel campo con maschera prima che la pagina sia diventata interattiva possono andare persi. Un campo di testo semplice non ha questo problema. Il caso non è stato riprodotto in WebAssembly.

## `UiSlider`

Cursore per un valore numerico. È nativo: si sposta con le frecce, con il mouse e con i lettori di schermo; il valore corrente è mostrato accanto.

```razor
<UiSlider @bind-Value="_volume" Label="Volume" Min="0" Max="10" Step="1" />
```

| Parametro | Default | Effetto |
|---|---|---|
| `Min` | `0` | valore minimo |
| `Max` | `100` | valore massimo |
| `Step` | `1` | passo di spostamento |

Il valore cambia mentre il cursore si sposta, non solo al rilascio. `ReadOnly` lo disabilita, lasciando visibile il valore.

## `UiColorPicker`

Selettore di colore nativo. Il valore è una stringa `#rrggbb` in minuscolo, senza canale alfa.

```razor
<UiColorPicker @bind-Value="_color" Label="Colore" Hint="Scegli un colore dalla tavolozza" />
```

L'applicazione deve impostare un valore in formato `#rrggbb` (per esempio `#336699`): un valore diverso, come `red`, non viene corretto e il selettore mostra il nero. Un valore non valido inviato dal browser viene rifiutato. Il selettore mostra la tavolozza del browser, quindi l'aspetto dipende dal browser.
