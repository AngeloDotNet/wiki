---
title: Navigazione
sidebar_position: 7
---

# Navigazione

La libreria non dipende dal router: la navigazione la fa l'applicazione.

## Voci di menu

`UiMenuItem` ha i campi facoltativi `label`, `icon`, `disabled`, `separator`, `items` e `command`.

```ts
readonly items: UiMenuItem[] = [
  { label: 'Eventi', command: () => void this.router.navigate(['/events']) }
];
```

## `ui-menu`

Menu verticale. Input: `items`, `ariaLabel`. Una voce di primo livello con `items` è l'intestazione di un gruppo; le voci figlie sono cliccabili.

## `ui-breadcrumb`

Input: `items` e `home`. L'output `itemClick` restituisce la voce cliccata.

## `ui-tabs`

```html
<ui-tabs [tabs]="tabs" [(value)]="current">
  <ng-template uiTabContent="data">Dati</ng-template>
  <ng-template uiTabContent="history">Storico</ng-template>
</ui-tabs>
```

Ogni scheda (`UiTab`) ha `value`, `label` e, facoltativi, `icon` e `disabled`. `scrollable` rende scorrevole l'elenco. Si importano `UiTabs` e `UiTabContentDirective`.

## `ui-stepper`

```html
<ui-stepper [steps]="steps" [(value)]="step" [linear]="true">
  <ng-template uiStepContent="1">Primo passo</ng-template>
  <ng-template uiStepContent="2">Secondo passo</ng-template>
</ui-stepper>
```

Ogni passo (`UiStep`) ha `value` (da 1), `label` e, facoltativo, `disabled`. I pulsanti Avanti e Indietro sono dell'applicazione, che cambia `value`. Con `linear` i passi successivi non si raggiungono dall'intestazione. Si importano `UiStepper` e `UiStepContentDirective`.
