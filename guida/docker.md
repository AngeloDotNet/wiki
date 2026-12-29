# Docker e sicurezza

[← README](../README.md)

---

## Immagine

Il `Dockerfile` esegue due stadi:

1. **build**: `npm ci`, poi `npm run build` e `node scripts/generate-csp.mjs`, che scrive `.generated/csp.conf` con gli hash SHA-256 degli script inline.
2. **runtime**: copia la configurazione nginx, lo snippet CSP e il contenuto di `build/` in un'immagine `nginxinc/nginx-unprivileged`, eseguita come utente non root sulla porta 8080.

```bash
docker build -t wiki-docs .
docker run --rm -p 8080:8080 wiki-docs
```

Il sito è poi disponibile su `http://localhost:8080`. HTTPS e HSTS non sono gestiti dal container: devono essere forniti dal reverse proxy che lo espone.

Sul server il container si avvia con l'immagine pubblicata su Docker Hub (`image:` nel `docker-compose.yml`), senza build locale.

---

## Note di sicurezza

- Il container non contiene segreti né file `.env`: entrambi sono esclusi da `.dockerignore`.
- Il repository e il sito sono pubblici: il link "Modifica questa pagina" è stato tolto, la data di ultimo aggiornamento resta.
- Gli asset con hash nel nome sono serviti con cache di un anno; le pagine HTML con `no-cache`, così una nuova release è visibile subito.
- Lo stile richiede `'unsafe-inline'` nella CSP, perché React imposta attributi `style`; gli script inline sono invece ammessi solo tramite hash.
- I blocchi di codice con `reference` scaricano il codice da `raw.githubusercontent.com` nel browser del visitatore: la CSP consente solo quell'host in `connect-src`. Chi visita il sito contatta quindi GitHub quando apre una pagina con questi blocchi.
