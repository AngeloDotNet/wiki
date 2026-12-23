---
title: Validazione
sidebar_position: 3
---

# Validazione

La validazione è quella dei reactive form di Angular. Un campo mostra l'errore quando il controllo è **non valido e toccato**, e non è disabilitato. Chiamando `markAllAsTouched()` al salvataggio compaiono tutti gli errori.

## Messaggi predefiniti

| Errore | Messaggio |
|---|---|
| `required` | Campo obbligatorio |
| `email` | Indirizzo email non valido |
| `minlength` | Inserire almeno N caratteri |
| `maxlength` | Inserire al massimo N caratteri |
| `min` | Il valore deve essere almeno N |
| `max` | Il valore deve essere al massimo N |
| `pattern` | Formato non valido |

Si mostra il primo errore che ha un messaggio. Un errore di un validatore proprio senza messaggio non produce testo.

## Sostituire o aggiungere messaggi

Il token `UI_VALIDATION_MESSAGES` sostituisce l'intera mappa: per tenere i predefiniti si parte da `DEFAULT_VALIDATION_MESSAGES`.

```ts
import { DEFAULT_VALIDATION_MESSAGES, UI_VALIDATION_MESSAGES } from '@angelodotnet/ui';

export const validationMessages = {
  provide: UI_VALIDATION_MESSAGES,
  useValue: {
    ...DEFAULT_VALIDATION_MESSAGES,
    codiceFiscale: () => 'Codice fiscale non valido'
  }
};
```

La validazione nel browser non sostituisce quella del server.
