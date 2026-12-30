---
outdated: true
title: Model Routers
summary: Définissez vos règles une fois, puis laissez Runway choisir le modèle de chaque requête.
type: concept
updated: 2026-12-30
related:
  - /guides/models: Tous les modèles qu’un routeur peut choisir
  - /guides/choose-a-model: En choisir un vous-même
  - /recipes: Obtenir une publicité finie en un seul appel
---

## Ce que fait un routeur {#what-a-router-does}

Un routeur est un ensemble de règles enregistrées, avec un ID. Vous envoyez cet ID à la place d’un nom de modèle. Pour chaque requête, le routeur :

1. Écarte les modèles que vous n’autorisez pas, ceux qui ne peuvent pas répondre à la demande et ceux qui dépassent votre limite de prix.
2. Choisit parmi les autres, selon le coût le plus bas, l’attente la plus courte ou la meilleure qualité.
3. Exécute la requête, puis vous indique le modèle utilisé et son coût.

Un même routeur sert pour la vidéo, l’image et l’audio. Il n’ajoute aucun frais.

## Quand en utiliser un {#when-to-use-one}

| Utilisez un routeur si | Utilisez un modèle si |
| --- | --- |
| Le prix, la vitesse ou la qualité comptent plus que le modèle utilisé | Tous les résultats doivent venir du même modèle |
| Vous voulez les nouveaux modèles sans modifier votre code | Vous avez besoin d’un réglage qu’un seul modèle propose |
| Aucune requête ne doit dépasser un certain montant | Vous avez testé un modèle et il vous convient |

Beaucoup d’applications en ont deux : l’un privilégie la vitesse pour les aperçus, l’autre la qualité pour le fichier final.

## Premiers pas {#get-started}

```cards
[Configurer un routeur](/model-routers/configuration): Choisissez les modèles, l’objectif et une limite de prix.
[Générer avec un routeur](/model-routers/generating): Envoyez une requête et voyez quel modèle il a choisi.
```
