---
title: Navigazione
sidebar_position: 9
---

# Navigazione

> Componenti in fase di sviluppo.

Namespace `AngeloDotNet.Blazor.Ui.Navigation`.

La libreria non naviga da sé: una voce con `Href` è un collegamento vero, una voce senza esegue `OnClick`.

## `UiMenuItem`

| Proprietà | Default | Effetto |
|---|---|---|
| `Text` | obbligatorio | testo della voce |
| `Href` | nessuno | indirizzo del collegamento |
| `OnClick` | nessuna | azione alla scelta |
| `Icon` | nessuna | icona (`Icons.Material.*`) |
| `Disabled` | `false` | voce non selezionabile |
| `Children` | vuoto | voci del sottomenu |

Sono ammessi indirizzi `http`, `https` e percorsi dell'applicazione. Con altri indirizzi (per esempio `javascript:`, `mailto:` o `//sito`) la voce non diventa un collegamento.

## `UiMenu`

Menu a discesa aperto da un pulsante.

```razor
<UiMenu Text="Azioni" Items="_items" />
```

| Parametro | Default | Effetto |
|---|---|---|
| `Items` | obbligatorio | le voci |
| `Text` | nessuno | testo del pulsante |
| `Icon` | nessuna | icona del pulsante |
| `AriaLabel` | nessuno | nome accessibile, obbligatorio con la sola icona |
| `Disabled` | `false` | disabilita il menu |

Da tastiera: Invio apre il menu, le frecce scorrono le voci e aprono i sottomenu, Esc chiude.

## `UiContextMenu`

Area con un menu che si apre col tasto destro, col tasto Menu o con Maiusc+F10. Alla chiusura il focus torna all'area.

```razor
<UiContextMenu Label="Azioni sul file" Items="_items">
    <p>rapporto.pdf</p>
</UiContextMenu>
```

| Parametro | Default | Effetto |
|---|---|---|
| `Items` | obbligatorio | le voci |
| `Label` | obbligatorio | nome accessibile dell'area e del menu |
| `ChildContent` | nessuno | contenuto su cui si apre il menu |

## `UiBreadcrumb`

Percorso di navigazione: l'ultima voce è la pagina corrente e non è cliccabile.

```razor
<UiBreadcrumb Items="_path" />
```

| Parametro | Default | Effetto |
|---|---|---|
| `Items` | obbligatorio | le voci, dalla radice alla pagina corrente |
| `AriaLabel` | testo della libreria | nome accessibile del percorso |

Ogni `UiBreadcrumbItem` ha `Text`, `Href`, `OnClick` e `Icon`, con le stesse regole sugli indirizzi delle voci di menu.

## `UiTabs` e `UiTab`

```razor
<UiTabs @bind-ActiveIndex="_tab">
    <UiTab Title="Dettagli">...</UiTab>
    <UiTab Title="Cronologia">...</UiTab>
</UiTabs>
```

| Componente | Parametro | Default | Effetto |
|---|---|---|---|
| `UiTabs` | `ActiveIndex` | `0` | scheda attiva, collegabile con `@bind-` |
| `UiTab` | `Title` | obbligatorio | titolo, mostrato come scritto |
| `UiTab` | `Icon` | nessuna | icona (`Icons.Material.*`) |
| `UiTab` | `Disabled` | `false` | scheda non selezionabile |

Il contenuto delle schede non attive resta nella pagina, nascosto.

## `UiStepper` e `UiStep`

Procedura a passi: si avanza uno alla volta e si può sempre tornare indietro.

```razor
<UiStepper CanAdvance="CheckAsync" OnCompleted="SaveAsync">
    <UiStep Title="Dati">...</UiStep>
    <UiStep Title="Conferma">...</UiStep>
</UiStepper>
```

| Parametro di `UiStepper` | Default | Effetto |
|---|---|---|
| `ActiveStep` | `0` | passo attivo, collegabile con `@bind-` |
| `AllowJump` | `false` | dalle intestazioni si va a qualsiasi passo, senza controlli |
| `CanAdvance` | nessuna | chiamata prima di avanzare; con `false` si resta sul passo |
| `OnCompleted` | nessuna | conferma dell'ultimo passo |
| `AriaLabel` | testo della libreria | nome accessibile dell'elenco dei passi |

`UiStep` ha `Title` (obbligatorio) e il contenuto. L'ordine dei passi è quello in cui compaiono la prima volta. Il contenuto dei passi non attivi resta nella pagina, nascosto.
