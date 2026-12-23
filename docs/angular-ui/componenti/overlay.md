---
title: Overlay
sidebar_position: 6
---

# Overlay

## `ui-dialog`

Finestra modale con il contenuto nel componente; `visible` è a due vie.

```html
<ui-dialog header="Dettagli" [(visible)]="open">
  <p>Contenuto</p>
</ui-dialog>
```

| Input | Default |
|---|---|
| `header` | nessuno |
| `visible` | `false` |
| `modal`, `closable`, `closeOnEscape` | `true` |
| `dismissableMask`, `draggable` | `false` |
| `width` | `30rem` |

## `DialogService`

Apre un componente in un dialog e restituisce il risultato come Promise. Non serve un contenitore nel layout.

```ts
private readonly dialogs = inject(DialogService);

const ref = this.dialogs.open<EditComponent, Result>(EditComponent, {
  header: 'Modifica',
  inputValues: { id: 42 }
});
const result = await ref.result;
```

Opzioni: `header`, `width` (`30rem`), `inputValues` (valori degli input del componente), `closeOnEscape` (`true`), `dismissableMask` (`false`). `result` vale `undefined` se il dialog è chiuso senza un valore. Per chiudere si usa `ref.close(valore)`; al componente aperto si può passare un callback in `inputValues`.

## `ui-drawer`

Pannello che scorre da un lato; `visible` è a due vie.

```html
<ui-drawer header="Filtri" position="left" [(visible)]="filtersOpen">…</ui-drawer>
```

Input: `header`, `visible`, `position` (`left`, `right`, `top`, `bottom`, `full`; default `right`), `modal`, `closeOnEscape`, `showCloseIcon` (tutti `true`).
