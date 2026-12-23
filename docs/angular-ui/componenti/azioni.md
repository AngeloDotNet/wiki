---
title: Azioni
sidebar_position: 1
---

# Azioni

## `ui-button`

```html
<ui-button label="Salva" (pressed)="save()" />
<ui-button label="Elimina" variant="danger" [loading]="deleting()" (pressed)="remove()" />
```

| Input | Valori | Default |
|---|---|---|
| `label` | testo | nessuno |
| `icon` | classe dell'icona | nessuna |
| `iconPos` | `left`, `right` | `left` |
| `variant` | `primary`, `secondary`, `danger`, `ghost` | `primary` |
| `size` | `sm`, `md`, `lg` | `md` |
| `type` | `button`, `submit`, `reset` | `button` |
| `loading` | booleano | `false` |
| `disabled` | booleano | `false` |
| `fluid` | booleano: occupa tutta la larghezza | `false` |

L'output `pressed` è emesso al clic quando il pulsante non è disabilitato né in caricamento.
