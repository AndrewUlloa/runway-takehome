---
title: Gérer les limites
summary: Une tâche THROTTLED démarre d’elle-même. Une erreur 429 signifie qu’il faut attendre avant d’en envoyer d’autres.
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: Les chiffres de chaque palier
  - /guides/task-lifecycle: Ce que signifie chaque statut de tâche
  - /errors/errors: Comment réessayer
---

## Quelle limite avez-vous atteinte ? {#which-limit-did-you-reach}

| Ce que vous voyez | Limite | Que faire |
| --- | --- | --- |
| Une tâche au statut `THROTTLED` | Tâches simultanées | Rien. Elle démarre quand une autre se termine. |
| `429` à la création d’une tâche | Générations sur 24 heures | Attendez ou passez à un palier supérieur |
| Vous ne pouvez plus acheter de crédits | Dépenses sur 30 jours | Attendez ou passez à un palier supérieur |

## Trop de tâches à la fois {#too-many-tasks-at-once}

Vous pouvez envoyer toutes vos requêtes ensemble. Runway garde celles en trop et les lance à peu près dans leur ordre d’arrivée. Inutile de gérer votre propre file d’attente, et il n’y a pas de limite de requêtes par minute.

Par exemple, vous envoyez 200 vidéos et votre palier en exécute cinq à la fois. Si chacune prend 15 secondes, les 200 sont terminées en dix minutes.

Présentez une tâche limitée comme étant en attente. Si vous la renvoyez, vous payez deux fois.

## Trop de générations en une journée {#too-many-in-a-day}

La limite quotidienne porte sur les dernières 24 heures, pas sur un jour calendaire. Chaque génération cesse de compter 24 heures après sa création : la place se libère donc peu à peu.

Les SDK relancent d’eux-mêmes un `429` à quelques reprises. S’il revient sans cesse, mettez le travail en pause et réessayez plus tard.

## Obtenir plus de marge {#get-more-room}

Votre [palier](/usage/tiers) augmente tout seul à mesure que vous achetez des crédits. S’il vous faut plus que le palier le plus élevé, ou un nombre garanti de tâches simultanées, demandez une exception sur votre page d’utilisation.
