---
outdated: true
title: Recipes
summary: Un seul appel pour une publicité finie, une image de produit ou une vidéo à plusieurs plans. Runway s’est déjà chargé des étapes intermédiaires.
type: concept
updated: 2026-12-30
related:
  - /recipes/reference-media: Préparer des photos et des vidéos adaptées
  - /guides/pricing#recipes: Le coût de chaque recette
  - /workflows: Créer plutôt vos propres étapes
---

## Choisir une recette {#choose-a-recipe}

```cards
[Product Ad](/recipes/product-ad): Des photos d’un produit deviennent une courte publicité vidéo.
[Product Swap](/recipes/product-swap): Placez un nouveau produit dans une vidéo que vous avez déjà.
[Product UGC](/recipes/product-ugc): Une personne présente votre produit, comme dans une publication sur les réseaux sociaux.
[Product Campaign Image](/recipes/product-campaign-image): Une photo de produit devient quatre images de campagne.
[Multi-Shot Video](/recipes/multi-shot-video): Une histoire, découpée en plusieurs plans.
[Marketing Stock Image](/recipes/marketing-stock-image): Un brief devient des images pour une campagne.
[Ad Localization](/recipes/ad-localization): La même publicité, avec son texte dans une autre langue.
```

## Fonctionnement d’une recette {#how-a-recipe-works}

Vous envoyez des photos ou un prompt. Runway choisit les modèles, écrit leurs prompts et assemble les résultats. Vous obtenez [une seule tâche](/guides/task-lifecycle), comme pour toute autre génération, et vous récupérez le résultat de la même façon.

## Une recette est-elle le bon choix ? {#is-a-recipe-the-right-choice}

| Ce que vous voulez | À utiliser |
| --- | --- |
| Un résultat que produit l’une de ces recettes | Une recette |
| Maîtriser le modèle et chaque réglage | Un [modèle](/guides/models) |
| Vos propres étapes, en un seul appel | Un [workflow](/workflows) |
| Une génération, avec un modèle choisi pour vous | Un [Model Router](/model-routers) |

## Choisir une version {#pick-a-version}

Chaque requête indique une `version`. Une date, comme `2026-06`, garde la recette identique jusqu’à ce que vous la changiez. `unsafe-latest` passe seul à chaque nouvelle version, et les résultats peuvent changer sans prévenir. En production, utilisez une date.
