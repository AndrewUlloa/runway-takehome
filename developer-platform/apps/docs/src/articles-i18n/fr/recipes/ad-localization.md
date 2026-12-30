---
outdated: true
title: Ad Localization
summary: Traduisez le texte d’une publicité en image tout en gardant son design.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: Préparer votre publicité
  - /recipes/marketing-stock-image: Créer une nouvelle image
  - /guides/image: Modifier une image avec un prompt
---

```facts
Coût: 0,21 $
Résultat: Une image
Vous envoyez: Une publicité en image
Version: `2026-06`
```

::playground

## Ce que vous obtenez {#what-you-get}

La même publicité, avec ses mots dans la nouvelle langue. L’image et la mise en page ne changent pas.

> [!WARNING] Vérifiez le texte
> Demandez à une personne qui lit la langue de vérifier le texte avant de publier, surtout les prix et les mentions légales.

## Choisir vos entrées {#choose-your-inputs}

```fields
referenceImage | object | required | La publicité à traduire.
targetLanguage | string | required | Un code de langue, comme `ja`, `es`, `fr`, `de`, `ko`, `pt`, `ar`, `zh` ou `zh-Hant`. Écrivez `ja`, et non « Japanese ».
version | string | required | `2026-06` ou `unsafe-latest`.
```

## Lancer la recette {#run-it}

::sample ad-localization

Pour plusieurs langues, envoyez une requête par langue. Elles peuvent [s’exécuter en même temps](/guides/limits).

## Obtenir un meilleur résultat {#get-a-better-result}

- Utilisez la plus grande version de la publicité, avec un texte facile à lire.
- Des caractères simples et bien contrastés fonctionnent mieux qu’un lettrage décoratif.

## Ce que cela coûte {#what-it-costs}

Chaque langue donne une image, à 21 crédits, soit 0,21 $.
