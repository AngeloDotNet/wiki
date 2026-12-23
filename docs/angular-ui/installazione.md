---
title: Installazione e configurazione
sidebar_position: 2
---

# Installazione e configurazione

## Registro npm

Il pacchetto è su GitHub Packages. Nel progetto che lo usa, il file `.npmrc` indirizza lo scope:

```ini
@angelodotnet:registry=https://npm.pkg.github.com
```

Per installare serve un token con il permesso `read:packages`. Il token va tenuto fuori dal repository.

## Pacchetti

```bash
npm install @angelodotnet/ui@0.3.0 primeng @primeuix/themes @angular/cdk
```

Le peer dependency sono `@angular/common`, `@angular/core`, `@angular/forms` e `@angular/cdk` (21), `primeng` (21) e `@primeuix/themes` (2).

## Configurazione

`provideUi()` si chiama una sola volta in `app.config.ts`:

```ts
import { ApplicationConfig } from '@angular/core';
import { provideUi } from '@angelodotnet/ui';

export const appConfig: ApplicationConfig = {
  providers: [provideUi()]
};
```

Configura il tema Aura di PrimeNG, le animazioni, l'effetto ripple e i servizi usati da notifiche, conferme e dialog.

Le notifiche e le conferme richiedono anche il loro contenitore, una sola volta nel layout: vedi [Feedback](componenti/feedback.md).

## Tema scuro

Il tema scuro si attiva quando un elemento antenato, di norma `<html>`, ha la classe `app-dark`. La libreria non salva la preferenza dell'utente: aggiungere e togliere la classe è compito dell'applicazione.

```ts
document.documentElement.classList.toggle('app-dark');
```

La libreria non imposta un font: eredita quello dell'applicazione.

## Icone

Gli input `icon` accettano classi di icone, per esempio `pi pi-inbox` (PrimeIcons). Le icone di PrimeIcons non sono tra le dipendenze del pacchetto: per usarle l'applicazione installa `primeicons` e ne carica il foglio di stile.

## Primo esempio

```ts
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { UiButton, UiInputText } from '@angelodotnet/ui';

@Component({
  selector: 'app-example',
  imports: [ReactiveFormsModule, UiInputText, UiButton],
  template: `
    <ui-input-text label="Email" type="email" [formControl]="email" />
    <ui-button label="Salva" (pressed)="save()" />
  `
})
export class ExampleComponent {
  readonly email = new FormControl('', { nonNullable: true });

  save(): void {
    console.log(this.email.value);
  }
}
```
