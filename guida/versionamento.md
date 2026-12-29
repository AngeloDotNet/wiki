# Versionamento e CI

[← README](../README.md)

---

## Numero di versione

Il progetto usa numeri `x.y.z`, scritti in `VERSION` e mostrati nel footer del sito. Li aggiorna il workflow GitHub Actions a ogni push su `main`, con lo script `scripts/bump-version.mjs`.

Il bump legge solo la prima riga del messaggio dell'ultimo commit su `main`:

- le PR verso `develop` sono unite con squash, quindi vale il titolo della PR;
- le PR verso `main` sono unite con merge commit, quindi vale l'oggetto del merge, da scrivere in [Conventional Commits](https://www.conventionalcommits.org/) (`feat(...): ...`);
- con un oggetto `merge: ...` o `Merge pull request ...` la versione non cambia.

| Tipo di commit | Effetto sulla versione |
|---|---|
| `feat:` | incrementa `y` (minor) |
| `fix:`, `perf:` | incrementa `z` (patch) |
| `tipo!:` oppure `BREAKING CHANGE:` nel corpo | incrementa `x` (major) |
| altri tipi (`docs:`, `chore:`, ecc.) | nessun cambio |

Il workflow calcola la nuova versione prima del build, così il footer dell'immagine mostra già il numero nuovo. A build riuscito aggiorna `VERSION`, `package.json` e `package-lock.json` con un commit `chore(version): x.y.z` su `main`. Quel push usa `GITHUB_TOKEN`, quindi non riavvia il workflow. Su `develop` la versione si allinea con il merge di `main`.

Per calcolare il cambio senza scrivere nulla:

```bash
node scripts/bump-version.mjs --dry-run --message "feat: esempio"
```

---

## Versione dal tag di rilascio

Il footer mostra la versione di rilascio quando c'è. Con il tag `X.Y.Z` (senza `v`) la CI passa `APP_VERSION=X.Y.Z` al build dell'immagine e `docusaurus.config.ts` la usa al posto di `VERSION`.

- Nelle build senza tag (push su `main`, sviluppo locale, pull request) vale `VERSION`.
- Un `APP_VERSION` che non sia esattamente `X.Y.Z` viene scartato.
- In locale: `APP_VERSION=1.2.3 npm run build`.

---

## Workflow GitHub Actions

Il workflow `.github/workflows/build-push.yml` si attiva su push e pull request verso `main` e sui tag `X.Y.Z`:

- installa le dipendenze, esegue `npm run typecheck` e costruisce l'immagine Docker;
- le pull request costruiscono l'immagine ma **non** la pubblicano;
- su `main` pubblica l'immagine su Docker Hub con i tag `latest` e lo SHA del commit (richiede i segreti `DOCKERHUB_USERNAME` e `DOCKERHUB_TOKEN`);
- su `main` calcola e registra la nuova versione; il job ha `contents: write` solo per questo commit;
- sul tag `X.Y.Z` l'immagine riceve anche il tag `X.Y.Z` e il footer mostra quella versione.
