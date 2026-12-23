---
title: Dati
sidebar_position: 5
---

# Dati

## `ui-table`

Le colonne si dichiarano con `UiColumn`: `id`, `header` e, facoltativi, `field`, `sortable`, `width`, `align` (`left`, `center`, `right`) e `format`. Una colonna senza `field` usa un template `uiCell` con il suo `id`.

```ts
readonly columns: UiColumn<Event>[] = [
  { id: 'name', header: 'Nome', field: 'name', sortable: true },
  { id: 'actions', header: '' }
];
```

```html
<ui-table [columns]="columns" [value]="events()" dataKey="id" [paginator]="true">
  <ng-template uiCell="actions" let-row>
    <ui-button label="Apri" variant="ghost" (pressed)="open(row)" />
  </ng-template>
</ui-table>
```

Nell'applicazione vanno importati `UiTable` e `UiCellDirective`.

| Input | Default |
|---|---|
| `columns`, `value` | elenco vuoto |
| `paginator` | `false` |
| `rows` | 10 |
| `rowsPerPageOptions` | 10, 20, 50 |
| `selectionMode` | nessuna (`single` o `multiple`) |
| `selection` | a due vie |
| `globalFilter` | nessuno; filtra le colonne con `field` |
| `dataKey` | nessuno |
| `emptyMessage` | «Nessun dato disponibile» |
| `loading`, `stripedRows`, `showGridlines`, `exportable` | `false` |
| `size` | `md` |

La tabella lavora su una copia di `value`: l'ordinamento non modifica l'array dell'applicazione.

### Dati dal server

Con `[lazy]="true"` la tabella emette `lazyLoad` con `first`, `rows`, `sortField`, `sortOrder` e `globalFilter`; l'applicazione fornisce le righe e `totalRecords`.

### Export CSV

`exportable` mostra il pulsante di esportazione. Il file usa il separatore `;` e UTF-8 con BOM, per Excel in italiano, e contiene le colonne con `field` o `format`. Con i dati locali esporta tutte le righe filtrate e ordinate; in modalità lazy solo quelle ricevute, cioè la pagina corrente.

:::caution
I valori sono esportati come sono: un testo che inizia con `=`, `+`, `-` o `@` può essere letto come formula da un foglio di calcolo. Se i dati vengono dagli utenti, vanno neutralizzati prima, per esempio con `format`.
:::

## `ui-paginator`

Input: `first` (indice del primo record, da 0), `rows` (10), `totalRecords`, `rowsPerPageOptions`, `showCurrentPageReport`, `currentPageReportTemplate` («{first} - {last} di \{totalRecords\}»). L'output `pageChange` porta `first`, `rows`, `page` e `pageCount`.

## `ui-data-view`

Elenco o griglia. Ogni elemento si disegna con `<ng-template uiItem let-item>`; senza template si mostra il campo `labelField` (`name`).

```html
<ui-data-view [value]="events()" layout="grid" [paginator]="true">
  <ng-template uiItem let-item>
    <ui-card [header]="item.name" />
  </ng-template>
</ui-data-view>
```

Input: `value`, `layout` (`list` o `grid`), `paginator`, `rows` (10), `totalRecords`, `lazy`, `loading`, `emptyMessage`, `labelField`. In modalità lazy emette `lazyLoad`.

## `ui-tree`

I nodi hanno il tipo `UiTreeNode`: `key`, `label` e, facoltativi, `data`, `icon`, `children`, `leaf`, `expanded`.

Input: `value`, `selectionMode` (`single`, `multiple`, `checkbox`), `selection` (a due vie), `filter` (ricerca per etichetta), `loading`. Output: `nodeSelect`, `nodeExpand`, `nodeCollapse`.
