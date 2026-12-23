---
title: Layout
sidebar_position: 7
---

# Layout

> Componenti in fase di sviluppo.

Namespace `AngeloDotNet.Blazor.Ui.Layout`.

## `UiCard`

Riquadro con intestazione, contenuto e piè di pagina. Le parti non indicate non compaiono.

```razor
<UiCard Title="Riepilogo ordine" Subtitle="Ordine di prova">
    <ChildContent>Tre articoli nel carrello.</ChildContent>
    <Footer><UiButton>Conferma ordine</UiButton></Footer>
</UiCard>
```

| Parametro | Default | Effetto |
|---|---|---|
| `Title`, `Subtitle` | nessuno | intestazione |
| `HeadingLevel` | `3` | livello del titolo, da 1 a 6 |
| `Actions` | nessuna | comandi accanto al titolo |
| `ChildContent` | nessuno | contenuto |
| `Footer` | nessuno | piè di pagina, allineato alla fine |

## `UiPageHeader`

Intestazione di pagina con il titolo principale (`h1`): ne va usata una sola per pagina.

| Parametro | Default | Effetto |
|---|---|---|
| `Title` | obbligatorio | titolo della pagina |
| `Subtitle` | nessuno | sottotitolo |
| `Actions` | nessuna | comandi accanto al titolo |

## `UiAccordion` e `UiAccordionItem`

Sezioni richiudibili. Il titolo è un pulsante, azionabile con Invio e Spazio. Il contenuto chiuso resta nella pagina, nascosto, quindi ciò che l'utente ha scritto non si perde.

```razor
<UiAccordion>
    <UiAccordionItem Title="Spedizione">Consegna in tre giorni.</UiAccordionItem>
    <UiAccordionItem Title="Pagamento">Pagamento alla consegna.</UiAccordionItem>
</UiAccordion>
```

| Componente | Parametro | Default | Effetto |
|---|---|---|---|
| `UiAccordion` | `Multiple` | `false` | con `false` aprendo una sezione si chiudono le altre |
| `UiAccordionItem` | `Title` | obbligatorio | testo del pulsante |
| `UiAccordionItem` | `Expanded`, `ExpandedChanged` | `false` | stato della sezione, con `@bind-Expanded` |
| `UiAccordionItem` | `Disabled` | `false` | la sezione non si apre né si chiude |
| `UiAccordionItem` | `HeadingLevel` | `3` | livello del titolo, da 1 a 6 |

`UiAccordionItem` si può usare anche da solo.

## `UiAppShell` e `UiSidebar`

Struttura dell'applicazione: barra in alto, sidebar richiudibile, contenuto (`main`) e piè di pagina. Di norma sta nel layout, dentro un contesto interattivo e insieme a `UiProviders`.

```razor
<UiProviders />

<UiAppShell Title="Gestionale">
    <Sidebar>
        <UiSidebar Items="_voci" />
    </Sidebar>
    <Actions><UiButton>Esci</UiButton></Actions>
    <ChildContent>@Body</ChildContent>
    <Footer>Versione di prova</Footer>
</UiAppShell>
```

Da 960 pixel in su la sidebar sta accanto al contenuto e il pulsante in alto la fa sparire o ricomparire. Sotto quella larghezza si apre sopra la pagina come pannello laterale: si chiude con Esc, con lo sfondo, alla scelta di una voce, al cambio di pagina e quando la finestra si allarga. Il contenuto di `Sidebar` è reso anche nel pannello: se contiene elementi con un `id`, mentre il pannello è aperto l'`id` risulta ripetuto.

| Componente | Parametro | Default | Effetto |
|---|---|---|---|
| `UiAppShell` | `Title` | obbligatorio | nome dell'applicazione, in alto e nel pannello |
| `UiAppShell` | `Sidebar` | nessuna | senza, non c'è né sidebar né pulsante |
| `UiAppShell` | `SidebarOpen`, `SidebarOpenChanged` | `true` | stato su schermo largo, con `@bind-SidebarOpen`; per ricordarlo provvede l'applicazione |
| `UiAppShell` | `SidebarWidth` | `256` | larghezza in pixel su schermo largo |
| `UiAppShell` | `Actions`, `ChildContent`, `Footer` | nessuno | comandi in alto, contenuto, piè di pagina |
| `UiSidebar` | `Items` | obbligatorio | voci `UiMenuItem`, le stesse dei [menu](./navigazione.md) |
| `UiSidebar` | `AriaLabel` | testo della libreria | nome accessibile della navigazione |

Le voci con un indirizzo ammesso sono collegamenti, le altre eseguono `OnClick`, quelle con `Children` sono gruppi richiudibili. È evidenziata una sola voce: quella che corrisponde alla pagina o, se non c'è, al suo antenato più vicino. La voce che porta alla radice vale solo per la radice.
