---
title: Sviluppo del template
sidebar_position: 6
---

# Sviluppo del template

Il contenuto è in `content/MinimalApiTemplate`. Il codice opzionale è racchiuso in blocchi `#if (UseXxx)`, guidati dai simboli di `.template.config/template.json`: le modifiche si verificano su un progetto generato.

```shell
dotnet pack MinimalApi.Template.csproj -c Release -o ./out
dotnet new install ./out/MinimalApi.Template.<versione>.nupkg
dotnet new minimalapi -n Demo -o ../Demo --sample
cd ../Demo
dotnet build -warnaserror
dotnet test
```

Il workflow `ci` ripete questi passi per ogni opzione e per tutte insieme. Il workflow `publish` pubblica il pacchetto quando si invia il tag della versione.
