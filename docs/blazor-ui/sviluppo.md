---
title: Sviluppo in locale
sidebar_position: 6
---

# Sviluppo in locale

## Requisiti

SDK .NET 10.0.405, esattamente questa versione (vedi `global.json`): due pacchetti del lock file dipendono dall'SDK. Per aggiornarlo si cambia `global.json`, si rigenerano i lock file con `dotnet restore --force-evaluate` e si committano insieme.

## Comandi

| Azione | Comando |
|---|---|
| Restore | `dotnet restore --locked-mode` |
| Build | `dotnet build` |
| Test | `dotnet test` |
| Formattazione | `dotnet format --verify-no-changes --no-restore` |
| Audit dei pacchetti | `dotnet list package --vulnerable --include-transitive` |

La build tratta gli avvisi come errori. Le versioni dei pacchetti sono in `Directory.Packages.props` e i file `packages.lock.json` vanno committati.

## Struttura

```
src/AngeloDotNet.Blazor.Ui/           libreria
samples/Gallery/, Gallery.Client/     app galleria
tests/AngeloDotNet.Blazor.Ui.Tests/   test (xUnit v3, bUnit)
tests/Gallery.E2E/                    test nel browser (Playwright)
docs/images/                          immagini del README
.github/                              pipeline e aggiornamento delle dipendenze
```

## Test nel browser

I test in `tests/Gallery.E2E` avviano da soli la galleria. Dopo la prima build, e a ogni aggiornamento di Playwright, si installano i browser (lo script può rimuovere le versioni precedenti non più usate):

```
pwsh tests/Gallery.E2E/bin/Debug/net10.0/playwright.ps1 install chromium firefox webkit
```

Il motore si sceglie con la variabile d'ambiente `BROWSER` (`chromium`, predefinito, `firefox` o `webkit`). `dotnet test` sull'intera soluzione esegue anche questi test, quindi richiede almeno Chromium.

Per i soli test unitari, senza browser:

```
dotnet test --project tests/AngeloDotNet.Blazor.Ui.Tests
```

La suite completa nel browser si esegue alla fine di ogni fase.

## Integrazione continua

I file sono in `.github/`.

| Workflow | Quando | Cosa esegue |
|---|---|---|
| `ci.yml` | a ogni pull request verso `develop` o `main`, oppure a mano | prove dei controlli sul tag, restore con lock file, build `Release`, test unitari, formattazione, pacchetti vulnerabili, licenze, ricerca di segreti in tutta la storia (gitleaks) |
| `publish.yml` | al push di un tag `X.Y.Z` | pubblicazione dei pacchetti (vedi sotto) |
| `browser.yml` | solo a mano | test nel browser con Chromium, Firefox e WebKit |

L'avvio manuale di un workflow è disponibile su GitHub solo quando il file è presente sul branch predefinito.
Gli stessi controlli sui pacchetti si eseguono in locale con:

```
pwsh .github/scripts/check-vulnerabilities.ps1
dotnet tool restore
dotnet nuget-license --input AngeloDotNet.Blazor.Ui.slnx --include-transitive --allowed-license-types .github/allowed-licenses.json
```

`dotnet list package --vulnerable` termina con successo anche quando trova vulnerabilità: per questo la CI usa lo script. Le licenze ammesse sono in `.github/allowed-licenses.json`.

Dependabot (`.github/dependabot.yml`) propone ogni settimana verso `develop` gli aggiornamenti di pacchetti NuGet e GitHub Actions, dopo 7 giorni dalla pubblicazione di una versione. Gli aggiornamenti di sicurezza non aspettano e vanno sul branch predefinito. La versione di gitleaks e il suo checksum, in `ci.yml`, si aggiornano a mano.

## Pubblicazione

I pacchetti si pubblicano solo da CI. Nel repository servono due secret:

| Secret | Contenuto |
|---|---|
| `NUGET_SOURCE_URL` | indirizzo del feed, per esempio `https://feed.example.com/v3/index.json`; è ammesso anche `http`, con chiave e pacchetti in chiaro |
| `NUGET_API_KEY` | chiave con diritto di pubblicazione |

La versione è `<Version>` in `Directory.Build.props`, uguale per i due pacchetti. Dopo il merge su `main` si crea sul commit di merge un tag annotato con lo stesso numero, senza prefisso, e se ne fa il push.

Il workflow ha tre job:

1. controlli sul tag, build, test unitari, audit, licenze, pacchetti e SBOM in formato CycloneDX;
2. push dei pacchetti sul feed: è l'unico job che vede i due secret;
3. release di GitHub con pacchetti e SBOM allegati.

Il tag è rifiutato se non ha il formato `X.Y.Z`, se è diverso dalla versione o se il commit non è su `main`. Una versione già presente sul feed viene saltata; il feed deve rifiutarne la sovrascrittura. Se fallisce solo il terzo job, si rilancia quello.

## Galleria

L'app per vedere e provare la libreria. La modalità si sceglie all'avvio con il profilo; l'indirizzo è `http://localhost:5080`.

```
dotnet run --project samples/Gallery --launch-profile Server
dotnet run --project samples/Gallery --launch-profile WebAssembly
dotnet run --project samples/Gallery --launch-profile Auto
```

Il profilo imposta `Gallery:RenderMode` (`Server`, `WebAssembly` o `Auto`; se assente vale `Server`). Un valore diverso ferma l'avvio. In Auto il primo accesso è eseguito sul server e, scaricati i file, quelli successivi usano WebAssembly.
