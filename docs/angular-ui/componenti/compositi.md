---
title: Componenti compositi
sidebar_position: 9
---

# Componenti compositi

## `ui-form-builder`

Genera un form da uno schema tipizzato (`UiFieldSchema`).

```ts
readonly fields: UiFieldSchema[] = [
  { type: 'text', key: 'name', label: 'Nome', required: true },
  { type: 'select', key: 'role', label: 'Ruolo', options: this.roles }
];
```

```html
<ui-form-builder [fields]="fields" (submitted)="save($event)">
  <ui-button label="Salva" type="submit" />
</ui-form-builder>
```

- **Tipi di campo:** `text`, `textarea`, `number`, `password`, `checkbox`, `toggle`, `select`, `radio`, `multiselect`, `datepicker`.
- **Comuni a tutti:** `key` (unica), `label`, `hint`, `required`, `disabled`, `initial`, `validators`. Per `checkbox` e `toggle`, `required` richiede il valore `true`.
- **Propri del tipo:** `text` ha `inputType` (`text` di default, `email`, `url`, `tel`, `password`, `search`), `placeholder` e `autocomplete`; `textarea` ha `placeholder` e `rows`; `number` ha `min`, `max`, `step` e `placeholder`; `password` ha `placeholder` e `showStrength`.
- **Invio:** `submitted` è emesso solo se il form è valido; altrimenti compaiono gli errori.
- **Stato:** `form()` dà il `FormGroup`; `submit()` e `reset()` si possono chiamare da codice.

Lo schema va tenuto in una proprietà stabile o in un `computed`: se `fields` cambia, il form è ricreato e i valori si azzerano.

## `ui-search-bar`

Campo di ricerca con la lente. Emette `queryChange` dopo 300 ms di pausa; il filtro è dell'applicazione. `clear()` svuota il campo ed emette una ricerca vuota.

```html
<ui-search-bar placeholder="Cerca un evento" (queryChange)="query.set($event)" />
```

Input: `placeholder` («Cerca...»), `label`.

## `ui-empty-state`

Messaggio per un elenco senza dati: `title` (obbligatorio), `description`, `icon`; le azioni si proiettano.

```html
<ui-empty-state title="Nessun evento" description="Crea il primo evento.">
  <ui-button label="Crea" (pressed)="create()" />
</ui-empty-state>
```

## `ConfirmReasonService`

Conferma con un campo per il motivo. Non richiede contenitori nel layout.

```ts
const result = await this.confirmReason.ask({
  message: 'Eliminare l\'evento?',
  danger: true,
  reasonRequired: true
});
if (result.confirmed) {
  this.remove(result.reason);
}
```

Opzioni: `message`, `header` («Conferma»), `acceptLabel` («Conferma»), `rejectLabel` («Annulla»), `danger`, `reasonLabel` («Motivo»), `reasonRequired`. Il motivo è `undefined` se vuoto.
