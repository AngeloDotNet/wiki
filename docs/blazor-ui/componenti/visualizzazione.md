---
title: Visualizzazione
sidebar_position: 4
---

# Visualizzazione

> Componenti in fase di sviluppo.

Namespace `AngeloDotNet.Blazor.Ui.Display`.

## `UiChip`

Etichetta compatta, con icona facoltativa e, se chiudibile, un pulsante per rimuoverla.

```razor
<UiChip Icon="@Icons.Material.Filled.Label" Closable="true" OnClose="() => RemoveTag(tag)">@tag</UiChip>
```

| Parametro | Default | Effetto |
|---|---|---|
| `Icon` | nessuna | icona facoltativa, nome di `Icons.Material` |
| `Closable` | `false` | mostra il pulsante di rimozione |
| `OnClose` | nessuno | segnala che l'utente chiede di rimuovere l'etichetta; la rimozione è dell'applicazione |
| `CloseLabel` | generico | nome accessibile del pulsante di rimozione, da completare con il contenuto (per esempio la data) quando i chip sono più d'uno |

Il pulsante di rimozione è raggiungibile da tastiera e ha nome «Rimuovi», sostituibile con la chiave `Chip_Remove`.

## `UiAvatar`

Avatar circolare: un'immagine, oppure le iniziali del nome.

```razor
<UiAvatar Name="Ada Lovelace" />
<UiAvatar Name="Grace Hopper" Src="https://example.com/grace.png" />
```

| Parametro | Default | Effetto |
|---|---|---|
| `Name` | obbligatorio | nome della persona: è l'etichetta accessibile e, senza immagine, dà le iniziali (prima e ultima parola) |
| `Src` | nessuna | immagine facoltativa |

L'immagine è accettata solo se `http`, `https` o un percorso che parte dalla radice dell'applicazione (`/img/ada.png`). Gli altri indirizzi, per esempio `javascript:`, `data:` o `//host`, si scartano e compaiono le iniziali. Un'immagine che non si carica non ha un ripiego: senza JavaScript il componente non lo rileva.
