---
title: Politique de gestion des versions de l’API
summary: Découvrez la gestion des versions de l’API sur Runway Dev : compatibilité des versions, calendrier d’abandon et gestion des mises à jour de l’API dans vos applications.
type: reference
updated: 2026-12-30
related:
  - /api-details/versions/2024-11-06: Ce qui a changé dans la version actuelle
  - /api-details/sdks: Les SDK envoient la version pour vous
---

L’API utilise l’en-tête de requête HTTP `X-Runway-Version` pour indiquer la version à utiliser. Il s’agit d’une date, comme `2024-11-06`. Lorsque vous créez une intégration, définir cet en-tête modifie le comportement par défaut de notre API.

## Quand un nouveau numéro de version est-il créé ? {#when-is-a-new-version-number-created}

Nous ajoutons les nouvelles fonctionnalités à la dernière version existante de l’API tant que cela peut se faire de façon rétrocompatible. Vous en profitez automatiquement, sans modifier votre intégration.

Une nouvelle version n’est créée que lorsque nous apportons à l’API des changements non rétrocompatibles. Voici quelques exemples de changements pouvant entraîner une nouvelle version :

* **Le type d’un paramètre d’entrée change.** Par exemple, un paramètre qui était une chaîne représentant une URL devient un objet contenant plus d’informations sur la ressource référencée par cette URL.
* **Le nom d’un paramètre d’entrée change.** Par exemple, nous pouvons restructurer une API pour mieux refléter de nouvelles techniques ou les contraintes des modèles. Une entrée qui était un booléen activant une fonctionnalité peut devenir un objet permettant une configuration plus poussée.
* **Une fonctionnalité est supprimée.** Si nous abandonnons une fonctionnalité, nous créons une nouvelle version de l’API qui la supprime.

## Prise en charge des versions {#version-support}

Nous prenons en charge les anciennes versions de l’API pendant quatre mois après la création d’une nouvelle version. Passé ce délai, les requêtes utilisant une ancienne version peuvent être rejetées.

### Gérer les versions {#managing-versions}

Nous vous recommandons vivement d’utiliser l’un des [SDK Runway Dev](/api-details/sdks) officiels. Nous publions une nouvelle version majeure de chaque SDK à la sortie d’une nouvelle version de l’API. Avec [TypeScript](https://www.typescriptlang.org/) ou un vérificateur de types Python comme [MyPy](https://www.mypy-lang.org/), vous repérez facilement les parties de votre intégration à mettre à jour.

## URL `/v1` {#v1-urls}

Nos URL contiennent `/v1/`, mais cela ne sert pas à gérer les versions de l’API. Nous l’incluons pour pouvoir proposer à l’avenir de nouvelles fonctionnalités en parallèle de nos points de terminaison `/v1/`.
