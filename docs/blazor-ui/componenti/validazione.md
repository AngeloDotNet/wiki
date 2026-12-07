---
title: Validazione
sidebar_position: 5
---

# Validazione

> Pacchetto facoltativo `AngeloDotNet.Blazor.Ui.FluentValidation`. Il pacchetto non è ancora stato pubblicato: per ora si usa con un riferimento al progetto. Il collegamento ai campi della libreria è descritto in [Form](form.md).

## 1. Registrare i nomi dei campi

```csharp
builder.Services.AddAngeloUiFluentValidation();
```

Il nome di ogni campo nei messaggi di FluentValidation è quello dell'attributo `Display` della proprietà. Senza attributo il messaggio usa il nome della proprietà.

L'impostazione è globale al processo: vale per tutti i validatori dell'applicazione. Si può sostituire dopo la registrazione.

## 2. Modello e regole

Il nome visualizzato può venire da una risorsa, così cambia con la cultura corrente. La risorsa è una proprietà statica di un tipo dell'applicazione, che restituisce il testo dal proprio file `.resx`:

```csharp
public static class FieldNames
{
    public static string Email => /* testo della risorsa, nella cultura corrente */;
}

public sealed class Registration
{
    [Display(ResourceType = typeof(FieldNames), Name = nameof(FieldNames.Email))]
    public string? Email { get; set; }
}

public sealed class RegistrationValidator : AbstractValidator<Registration>
{
    public RegistrationValidator() => RuleFor(registration => registration.Email).NotEmpty().EmailAddress();
}
```

## 3. Collegare il validatore al form

```csharp
_context = new EditContext(_registration);
_subscription = _context.EnableUiFluentValidation(new RegistrationValidator());
```

```razor
<EditForm EditContext="_context" OnSubmit="Submit" FormName="registration">
    <UiInputText @bind-Value="_registration.Email" Label="Posta elettronica" />
    <UiButton Type="UiButtonType.Submit">Registrati</UiButton>
</EditForm>
```

Il validatore lavora così:

- all'invio valida tutti i campi;
- quando un campo cambia valida solo quel campo;
- gli errori vanno al `ValidationMessageStore` del form, che i campi della libreria leggono: il messaggio compare dopo l'uscita dal campo o dopo l'invio.

Rilasciare `_subscription` (per esempio in `Dispose`) toglie i collegamenti e gli errori.

## 4. Limiti

- Le regole devono essere sincrone. Una regola asincrona fa lanciare a FluentValidation `AsyncValidatorInvokedSynchronouslyException`: il form non si valida in silenzio.
- Un campo annidato (per esempio `Indirizzo.Via`) è collegato all'oggetto che lo contiene. Un percorso con indice (per esempio `Elementi[0].Nome`) non corrisponde a un campo: l'errore resta nel form e compare nella lista degli errori, non sotto il campo.
- I messaggi seguono la cultura corrente: italiano e inglese sono coperti dai test del pacchetto.
- Verificato con la galleria in Interactive Server e WebAssembly, in Chromium. Trimming in WebAssembly non provato.
