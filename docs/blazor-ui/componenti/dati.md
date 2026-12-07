---
title: Dati
sidebar_position: 6
---

# Dati

> Componenti in fase di sviluppo. Tabella, paginatore, elenco e albero; l'export CSV è incluso nella tabella.

## `UiPaginator`

Sposta le pagine e sceglie quante righe mostrare. Le pagine partono da 1. Il componente non cambia i parametri: si lega con `@bind-PageNumber` e `@bind-PageSize`.

```razor
<UiPaginator @bind-PageNumber="_page" @bind-PageSize="_size" TotalCount="_totale" />
```

| Parametro | Default | Effetto |
|---|---|---|
| `PageNumber` | `1` | pagina corrente |
| `PageSize` | `10` | righe per pagina |
| `PageSizeOptions` | `10, 25, 50` | dimensioni proposte |
| `TotalCount` | obbligatorio | righe totali |

Cambiare la dimensione riporta alla prima pagina. Un numero di pagina fuori dai limiti è mostrato sull'ultima pagina.

## `UiTable<TItem>` e `UiTableColumn<TItem>`

Tabella con colonne dichiarate come figli. Lavora su dati locali (`Items`) oppure dal server (`ServerData`).

```razor
<UiTable Items="_persone" PageSize="5" SelectionMode="UiSelectionMode.Multiple" @bind-SelectedItems="_scelte" Exportable="true">
    <UiTableColumn Header="Persona" Value="p => p.Nome" Sortable="true" />
    <UiTableColumn Header="Età" Value="p => p.Eta" Sortable="true" />
</UiTable>
```

Ogni colonna ha un'intestazione e, facoltativamente:

- `Value`: il valore della colonna. Serve a filtrare, ordinare e esportare i dati locali.
- `Template`: il contenuto della cella. Senza template la cella mostra il `Value` come testo.
- `Sortable` e `SortBy`: la colonna ordina la tabella. `SortBy` è il nome mandato al server (senza valore si usa l'intestazione).

### Filtro, ordinamento e pagine

Il filtro cerca il testo in tutte le colonne che hanno un `Value`, ignorando maiuscole e minuscole. Si applica dopo 300 ms dall'ultimo tasto. L'ordinamento passa per crescente, decrescente e nessun ordinamento. Con dati locali l'ordinamento lavora su copie: i dati dell'applicazione non cambiano mai.

### Dati dal server

```razor
<UiTable ServerData="CaricaAsync" ServerExport="EsportaAsync" Exportable="true" PageSize="10">
```

`ServerData` riceve una `UiTableRequest` (pagina, dimensione, ordinamento, filtro) e il `CancellationToken`, e restituisce una `UiPage<TItem>` con righe, totale, pagina e dimensione. Una richiesta più recente annulla quella precedente, e una risposta superata non sostituisce quella nuova.

### Selezione

- `None`: nessuna selezione.
- `One`: una riga per volta, scelta con un clic.
- `Multiple`: una casella per riga, più una casella per la pagina. Le righe selezionate restano selezionate cambiando pagina.

La selezione è una lista di righe (`SelectedItems`, da legare con `@bind-SelectedItems`). Le righe si confrontano con l'uguaglianza del tipo: per le classi conta il riferimento, per i record il valore.

### Esportazione CSV

Con `Exportable="true"` compare il pulsante «Esporta CSV». L'esportazione contiene tutte le righe che corrispondono al filtro, in tutte le pagine, ordinate come la tabella, con le colonne che hanno un `Value`.

- Separatore: `CsvSeparator`, di default il punto e virgola.
- Nome del file: `ExportFileName`, di default `export.csv`.
- Formato: UTF-8 con BOM, fine riga CRLF, celle tra virgolette quando contengono il separatore, virgolette o un a capo. Numeri e date con la cultura invariante (il punto come separatore decimale).
- Protezione dalla formula injection: una cella che inizia con `=`, `+`, `-`, `@`, tab o ritorno a capo è preceduta da un apostrofo. Anche un numero negativo come `-2` riceve l'apostrofo.

Con dati dal server il pulsante compare solo se c'è anche `ServerExport`: la funzione riceve una richiesta con pagina 1, dimensione `int.MaxValue` e il filtro e l'ordinamento correnti, e restituisce tutte le righe.

## `UiDataView<TItem>`

Elenco di righe impaginato, con un template per riga. Lavora solo su dati locali: per dati dal server si usa la tabella.

```razor
<UiDataView Items="_persone" PageSize="4">
    <ItemTemplate Context="persona">
        <strong>@persona.Nome</strong> @persona.Citta
    </ItemTemplate>
</UiDataView>
```

## `UiTree<TItem>`

Albero di elementi gerarchici, con una voce selezionata alla volta. I figli di ogni elemento vengono da `ChildrenSelector`, che restituisce `null` o una lista vuota per una foglia.

```razor
<UiTree Items="_reparti" ChildrenSelector="r => r.Sottoreparti" @bind-SelectedItem="_reparto">
    <ItemTemplate Context="reparto">@reparto.Nome</ItemTemplate>
</UiTree>
```

Senza `ItemTemplate` ogni voce mostra il testo di `ToString()`. Per i record questo include anche i figli: conviene sempre un template.

Le voci chiuse restano nel contenuto della pagina, dentro un contenitore con la classe `invisible` di MudBlazor.

## Limiti

- Un'intestazione ordinabile con dati locali richiede `Value`: senza valore la tabella lo segnala con un'eccezione.
- `UiTableColumn` va usato solo dentro un `UiTable`.
- Il filtro sui dati dal server è quello dell'applicazione: la libreria manda il testo, non filtra.
- Verificato con la galleria in Interactive Server e WebAssembly: i test della sezione «Dati» passano in Chromium, Firefox e WebKit.
