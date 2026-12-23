---
title: Feedback
sidebar_position: 4
---

# Feedback

## `ui-message`

Messaggio nella pagina. Il testo è il contenuto del componente.

```html
<ui-message severity="warn" [closable]="true">Controlla i dati inseriti.</ui-message>
```

Input: `severity` (`info`, `success`, `warn`, `error`; default `info`), `closable`, `icon`.

## `ui-skeleton`

Segnaposto di caricamento. Input: `shape` (`rectangle` o `circle`), `animation` (`wave` o `none`), `width` (`100%`), `height` (`1rem`).

## `ui-progress-bar`

Input: `value` (da 0 a 100), `showValue` (`true`), `mode` (`determinate` o `indeterminate`).

## Notifiche

`<ui-toaster />` si monta una sola volta nel layout; `position` accetta `top-left`, `top-center`, `top-right` (default), `bottom-left`, `bottom-center` e `bottom-right`. Le notifiche si inviano con `NotificationService`:

```ts
private readonly notifications = inject(NotificationService);

this.notifications.success('Salvato', 'I dati sono stati salvati.');
```

Metodi: `success`, `info`, `warn`, `error` (titolo e, facoltativo, dettaglio) e `clear`.

## Conferme

`<ui-confirm-dialog />` si monta una sola volta. `ConfirmService.ask()` risolve `true` se l'utente conferma, `false` negli altri casi, compresa la chiusura con X o Esc.

```ts
const confirmed = await this.confirm.ask({
  message: 'Eliminare l\'elemento?',
  acceptLabel: 'Elimina',
  danger: true
});
```

| Opzione | Default |
|---|---|
| `message` | obbligatoria |
| `header` | «Conferma» |
| `acceptLabel` | «Sì» |
| `rejectLabel` | «No» |
| `danger` | `false` |

Per chiedere anche un motivo vedi [Componenti compositi](compositi.md).
