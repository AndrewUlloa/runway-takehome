---
title: Utilisation et performances
summary: Voyez ce que vous dépensez, à quelle fréquence les tâches échouent et si vous approchez de vos limites.
type: guide
updated: 2026-12-30
related:
  - /usage/request-tags: Répartir l’utilisation par équipe ou par client
  - /usage/tiers: Ce que signifie chaque limite
  - /errors/task-failures: Chercher un code d’échec
---

## Vérifier votre solde et vos limites {#check-your-balance-and-limits}

Cette requête renvoie vos crédits, vos limites pour chaque modèle et ce que vous avez utilisé aujourd’hui.

::sample get-organization

## Voir ce que vous avez dépensé {#see-what-you-spent}

Cette requête renvoie les crédits par modèle et par jour, sur 90 jours au plus à la fois. Les données sont mises à jour toutes les heures : la dernière heure peut donc manquer.

::sample query-usage

`startDate` est inclus, `beforeDate` ne l’est pas. Les deux sont en UTC.

## Suivre quatre chiffres {#watch-four-numbers}

| | |
| --- | --- |
| Tâches en échec | Comptez-les par `failureCode`. Une hausse des codes `SAFETY` met votre compte en danger. |
| Tâches en attente | Un nombre constant signifie qu’il vous faut un [palier supérieur](/usage/tiers). |
| Temps d’exécution | Mesurez de l’envoi de la requête à `SUCCEEDED`, pour chaque modèle. Surveillez les 5 % les plus lents, pas seulement la moyenne. |
| Coût d’un résultat | Divisez les crédits dépensés par les résultats gardés. Les nouveaux essais et les prises rejetées comptent. |

Enregistrez l’ID de la tâche, le modèle, les étiquettes et les heures de chaque requête. Vous pourrez alors répondre à la plupart des questions sans rappeler l’API.

## Aller plus vite {#make-it-faster}

- Envoyez de nombreuses tâches à la fois. Runway [les démarre dans l’ordre](/guides/limits).
- Utilisez des liens HTTPS plutôt que des URI de données, pour alléger la requête elle-même.
- Utilisez une version plus rapide d’un modèle pour les brouillons, puis la version complète pour le rendu final.
