---
title: Layout
sidebar_position: 8
---

# Layout

## `ui-card`

Riquadro con `header` e `subheader` facoltativi; il contenuto va dentro il componente.

## `ui-page-header`

Intestazione di pagina: `title` (obbligatorio), `subtitle` e azioni proiettate.

```html
<ui-page-header title="Eventi" subtitle="Tutti gli eventi">
  <ui-button label="Nuovo" (pressed)="create()" />
</ui-page-header>
```

## `ui-app-shell`

Struttura dell'applicazione con intestazione, barra laterale e contenuto.

```html
<ui-app-shell [showSidebar]="true">
  <header uiShellHeader>La mia applicazione</header>
  <nav uiShellSidebar><ui-menu [items]="items" /></nav>
  <router-outlet />
</ui-app-shell>
```

La barra laterale è larga `16rem`. Per cambiarla:

```css
ui-app-shell {
  --ui-app-shell-sidebar-width: 20rem;
}
```
