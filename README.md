![Documentazione: wiki unificata in un unico sito Docusaurus](static/img/readme-banner.svg)

# Documentazione

**Undici wiki in un unico sito Docusaurus: applicazioni, servizi, librerie e strumenti.**

![Built with Docusaurus](https://img.shields.io/badge/Built%20with-Docusaurus%203-3ECC5F)
![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)

---

## Le wiki

| Wiki | Cartella in `docs/` | Di cosa parla |
|---|---|---|
| Claude Code Kit | `claude-config/` | Regole, plugin e template per [Claude Code](https://claude.com/claude-code) |
| Sagre & Eventi | `sagreeventi/` | Applicazione [SagreEventi](https://github.com/AngeloDotNet/SagreEventi) |
| License Manager | `license-management/` | Gestione delle licenze delle web app SaaS |
| PersonalIdp | `personal-idp/` | Identity provider basato su OpenIddict |
| Blazor UI | `blazor-ui/` | Componenti Blazor [fe-blazor-components](https://github.com/AngeloDotNet/fe-blazor-components) |
| Angular UI | `angular-ui/` | Componenti Angular [frontend-components](https://github.com/AngeloDotNet/frontend-components) |
| AppEngine | `appengine/` | Librerie .NET [AppEngine](https://github.com/AngeloDotNet/appengine) |
| Registro Servizi | `registro-servizi/` | Applicazione [RegistroServizi](https://github.com/AngeloDotNet/RegistroServizi) |
| Personal DMS | `personal-dms/` | Sistema di gestione documentale |
| EFCore Generic Repository | `efcore-generic-repository/` | Libreria [EFCore-GenericRepository](https://github.com/AngeloDotNet/EFCore-GenericRepository) |
| MinimalApi Template | `minimalapi-template/` | Template [MinimalApi.Template](https://github.com/AngeloDotNet/MinimalApi.Template) |

---

## Avvio rapido

Serve Node.js 20 o superiore.

```bash
npm ci --ignore-scripts   # installa le dipendenze
npm start                 # server di sviluppo con ricaricamento a caldo
```

---

## Approfondimenti

- [Sviluppo](guida/sviluppo.md): tecnologie, struttura, comandi e come aggiungere una pagina.
- [Docker e sicurezza](guida/docker.md): immagine di produzione e scelte di sicurezza.
- [Versionamento e CI](guida/versionamento.md): numero di versione, tag e workflow GitHub Actions.
- [Changelog](CHANGELOG.md): registro delle modifiche.

---

## Licenza

Distribuito con licenza MIT. Vedi il file [LICENSE](LICENSE).

Copyright © 2026 Angelo Pirola.
