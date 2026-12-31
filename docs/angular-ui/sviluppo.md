---
title: Sviluppo in locale
sidebar_position: 3
---

# Sviluppo in locale

Servono Node 24 e npm. Il workspace contiene solo la libreria (`projects/ui`) e la configurazione di Storybook: non c'è un'applicazione di esempio.

## Comandi

```bash
npm ci --ignore-scripts
npm run storybook        # documentazione visiva su http://localhost:6006
npx ng test ui --watch=false
npx ng lint ui
npx ng build ui          # output in dist/ui
npm run build-storybook  # output in storybook-static
```

## Regole della libreria

- Componenti standalone, `OnPush`, signal per input e output, senza NgModule.
- Selettori con prefisso `ui-`; template e stili in file separati.
- Ogni componente ha test e story ed è esportato da `projects/ui/src/public-api.ts`.
- L'applicazione che usa la libreria non deve importare PrimeNG.

## Flusso di lavoro

I branch `feature/` e `bugfix/` partono da `develop` e arrivano con una pull request. `main` riceve solo i rilasci. I dettagli sono in [CONTRIBUTING.md](https://github.com/AngeloDotNet/frontend-components/blob/main/CONTRIBUTING.md).

## Versioni e pubblicazione

1. Ogni modifica alla libreria porta un changeset (`npm run changeset`).
2. Il workflow `release.yml`, su `develop`, apre la pull request di versione, che aggiorna il numero e il changelog.
3. Il workflow `publish.yml` pubblica su GitHub Packages quando si pusha un tag `X.Y.Z`, senza `v`, uguale alla versione in `projects/ui/package.json`.
4. Il workflow `pages.yml` ripubblica lo [Storybook online](https://angelodotnet.github.io/frontend-components/) a ogni push su `main`.
