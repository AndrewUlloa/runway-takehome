---
outdated: true
title: Versions de l’API
summary: Chaque requête désigne une version par sa date. La vôtre reste la même tant que vous n’en changez pas.
type: reference
updated: 2026-12-30
related:
  - /api-details/versions/2024-11-06: Ce qui a changé dans la version actuelle
  - /api-details/sdks: Les SDK envoient la version pour vous
---

## Indiquer la version {#name-the-version}

Envoyez `X-Runway-Version: 2024-11-06` avec chaque requête. Les SDK le font pour vous.

Le `/v1/` présent dans chaque adresse n’est pas la version. Il reste le même quand une nouvelle version sort.

## Quand une nouvelle version sort {#when-a-new-version-comes-out}

Les nouveaux modèles, points de terminaison et champs facultatifs rejoignent la version actuelle. Vous en profitez sans rien changer.

Une nouvelle date n’apparaît que si un changement peut casser votre code, par exemple :

- un champ change de nom
- un champ prend un autre type de valeur
- une fonction est supprimée

## Durée de vie d’une version {#how-long-a-version-lasts}

Une ancienne version fonctionne encore quatre mois après la sortie de la suivante. Ensuite, les requêtes qui la désignent peuvent être refusées.

## Passer à une nouvelle version {#move-to-a-new-version}

1. Lisez ce qui a changé.
2. Installez la nouvelle version majeure du SDK. Ses types signalent les lignes à modifier.
3. Testez la nouvelle version en préproduction, puis déployez.
