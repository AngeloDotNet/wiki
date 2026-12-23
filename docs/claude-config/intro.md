---
sidebar_position: 1
sidebar_label: Introduzione
---

# Template di progetto per Claude Code

Repository di partenza per i nuovi progetti sviluppati con [Claude Code](https://claude.com/claude-code).

Contiene le regole di sviluppo (stack .NET + Angular, git flow, sicurezza, Docker come modulo opzionale) già organizzate nel formato che Claude Code carica da solo, più un `CLAUDE.md` da compilare per il progetto.

Le regole sono in italiano; i commenti di codice sono in italiano per default, mentre identificatori e messaggi di commit sono in inglese.

## Documentazione

| Documento | Contenuto |
|---|---|
| [Come si usa, nei dettagli](uso.md) | Quale caso è il tuo (progetto nuovo, esistente senza regole, esistente con regole), il template come cartella a parte, il comando `/kit:regole`, moduli da tenere per tipo di progetto |
| [Plugin `kit`](plugin.md) | Controlli personali, negli script (blocchi, avvisi e promemoria su comandi, segreti, pattern vietati, piano, regole aggiornate, sito di documentazione) e sedici comandi `/kit:...`: installazione, aggiornamento, migrazione |
| [Cosa contiene](contenuto.md) | Struttura del repository, moduli delle regole, cartella `_template/` e plugin |
| [Come funziona](funzionamento.md) | Caricamento delle regole, deroghe, cosa chiede Claude e cosa fa da solo |
| [Manutenzione](manutenzione.md) | Verifiche periodiche, risoluzione dei problemi, punti aperti, aggiornamento del template |

## Come si usa, in breve

Le regole non si "installano": si **copiano nel progetto** e Claude Code le legge da solo.

Servono sempre due cose, che Claude prepara per te se glielo chiedi:

1. la cartella `.claude/rules/` con i moduli scelti (almeno `core.md`, che contiene le regole minime di Git in §5c);
2. un `CLAUDE.md` nella root del progetto, compilato con le scelte di quel progetto (database, architettura, ecc.).

Non devi fare altro che aprire Claude Code nella cartella del progetto e scrivere una frase (qui sotto indicata).

A ogni modifica Claude segue un [ciclo di lavoro](funzionamento.md): ragiona, pianifica, esegue e controlla. Ti fa le domande **una alla volta**, apre il piano come issue su GitHub (per i lavori sostanziosi, non per le modifiche piccole) e va avanti **un passo per volta**, con il tuo ok a ogni passo. I problemi che trova lavorando li apre come issue, senza interrompere il lavoro. Con `/kit:avvia-progetto` una sola conferma vale per tutto l'avvio, e con il profilo `mini` il piano di avvio resta in chat.

| Situazione | Cosa scrivere a Claude |
|---|---|
| Progetto nuovo | *"Avvia un nuovo progetto"* |
| Progetto già avviato, tutte le regole | *"Applica le regole in `<percorso del template>` a questo progetto esistente"* |
| Progetto già avviato, dopo aver copiato le regole con `/kit:regole` | *"Applica le regole di questo progetto"* (senza percorso) |
| Progetto già avviato, solo branch e commit | *"Integra solo le regole Git in questo progetto, con le regole in `<percorso del template>`"* |
| Aggiungere un modulo più avanti | *"Aggiungi il modulo `<nome>`"* o il comando `/kit:regole` |
| Allineare il progetto al template aggiornato | *"Riallinea le regole"* o il comando `/kit:regole` |

Per i casi particolari vedi [Come si usa, nei dettagli](uso.md).

Claude non fa mai `git init`. Push e tag li esegue solo con il tuo via; PR e rilasci passano da `gh` solo se la GitHub CLI è dichiarata installata nel `CLAUDE.md` (vedi [Integrazione GitHub](plugin.md#integrazione-github)). I commit sono locali e Claude li crea da solo, sul branch di lavoro che crea senza chiedere conferma; si ferma a chiedere solo nei casi anomali (possibile segreto, build o test rossi, file con modifiche per commit diversi). Il [plugin `kit`](plugin.md) rende tecnici molti di questi divieti (comandi, segreti, pattern vietati) e la regola della domanda unica; le pratiche che richiedono giudizio arrivano come avvisi. Si installa una volta per macchina:

```
claude plugin marketplace add AngeloDotNet/claude-config
claude plugin install kit@claude-config
```
