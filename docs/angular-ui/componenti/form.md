---
title: Form
sidebar_position: 2
---

# Form

I campi implementano `ControlValueAccessor`: si usano con `formControl`, `formControlName` o `ngModel`.

## Input comuni

| Input | Significato | Default |
|---|---|---|
| `label` | etichetta | nessuna |
| `hint` | testo di aiuto, sostituito dall'errore quando c'è | nessuno |
| `size` | `sm`, `md`, `lg` | `md` |
| `inputId` | id del controllo, collegato all'etichetta | generato |

`size` non ha effetto su `ui-checkbox`, `ui-radio-group` e `ui-file-upload`.

Gli errori sono descritti in [Validazione](validazione.md).

## Testo e numeri

| Componente | Valore | Input propri |
|---|---|---|
| `ui-input-text` | `string` | `type` (`text`, `email`, `url`, `tel`, `password`, `search`), `placeholder`, `autocomplete` |
| `ui-textarea` | `string` | `placeholder`, `rows` (3), `autoResize` |
| `ui-input-number` | `number` | `min`, `max`, `step`, `showButtons`, `prefix`, `suffix`, `placeholder` |
| `ui-password` | `string` | `placeholder`, `showStrength`, `autocomplete` (`current-password`) |

## Scelte

Le opzioni di select e radio hanno il tipo `UiOption`: `label`, `value` e, facoltativo, `disabled`.

| Componente | Valore | Input propri |
|---|---|---|
| `ui-checkbox` | `boolean` | nessuno |
| `ui-toggle-switch` | `boolean` | nessuno |
| `ui-radio-group` | il `value` scelto | `options` |
| `ui-select` | il `value` scelto | `options`, `placeholder`, `showClear` |
| `ui-multi-select` | array di `value` | `options`, `placeholder`, `filter`, `display` (`comma` o `chip`), `maxSelectedLabels` (3), `showClear` |

```ts
readonly roles: UiOption[] = [
  { label: 'Amministratore', value: 'admin' },
  { label: 'Editore', value: 'editor' }
];
```

```html
<ui-select label="Ruolo" [options]="roles" formControlName="role" />
```

## Suggerimenti: `ui-autocomplete`

Il valore è l'oggetto scelto da `suggestions`. Il filtro è dell'applicazione: il componente emette `queryChange` con il testo digitato e l'applicazione aggiorna l'elenco.

Input: `suggestions`, `optionLabel` (`label`), `placeholder`, `minQueryLength` (1), `forceSelection` (`true`), `dropdown`.

```html
<ui-autocomplete label="Città" optionLabel="name" [suggestions]="cities()" (queryChange)="search($event)" formControlName="city" />
```

## Date: `ui-datepicker`

Il valore è `Date`, oppure `Date[]` con `selectionMode` `multiple` o `range`.

Input: `placeholder`, `selectionMode` (`single`), `dateFormat` (`dd/mm/yy`), `showIcon` (`true`), `showClear`, `showTime`, `minDate`, `maxDate`.

## File: `ui-file-upload`

Il valore è l'elenco dei `File` scelti. La libreria **non carica i file**: l'applicazione li legge dal form e li invia.

Input: `accept`, `multiple`, `maxFileSize`, `fileLimit`, `chooseLabel` («Scegli file»).

:::caution
I limiti impostati nel browser non sono un controllo di sicurezza: tipo e dimensione vanno verificati anche dal server.
:::

## `ui-form-field`

Contenitore con etichetta, aiuto ed errore, per costruire campi propri con lo stesso aspetto. Input: `label`, `labelFor`, `hint`, `error`.

```html
<ui-form-field label="Codice" labelFor="code" hint="Sei cifre">
  <input id="code" />
</ui-form-field>
```
