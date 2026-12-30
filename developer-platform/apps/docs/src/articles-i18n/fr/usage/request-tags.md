---
outdated: true
title: Étiquettes de requête
summary: Étiquetez vos requêtes avec un en-tête, puis répartissez vos crédits par équipe, environnement ou campagne.
type: guide
updated: 2026-12-30
related:
  - /guides/usage-and-performance: Quoi d’autre surveiller
  - /usage/workspace-reporting: Suivre plutôt l’application Runway
---

## Étiqueter une requête {#tag-a-request}

Ajoutez `X-Runway-Tags` avec 10 étiquettes au plus, séparées par des virgules. Une étiquette est un mot, comme `campaign-q4`, ou une clé et une valeur, comme `team:growth`.

::sample tag-a-request

Pour étiqueter tout ce qu’envoie votre application, définissez l’en-tête une fois à la création du client. Utilisez `default_headers` en Python ou `defaultHeaders` en Node. L’en-tête d’une requête le remplace : répétez donc les étiquettes à garder.

> [!WARNING] Pas de données personnelles
> Les étiquettes apparaissent dans les rapports. N’y mettez ni nom, ni adresse e-mail, ni rien d’autre qui identifie une personne.

## Règles des étiquettes {#rules-for-tags}

| | |
| --- | --- |
| Caractères | Lettres, chiffres et `_` `-` `.` `/` `:` |
| Longueur | 64 par étiquette, 1 024 pour l’en-tête |
| Majuscules | Ignorées. Runway enregistre les étiquettes en minuscules. |
| Clé et valeur | Séparées au premier deux-points : `region:us:west` a donc la valeur `us:west` |

Une étiquette qui enfreint une règle renvoie un `400`, et rien n’est généré.

Les étiquettes fonctionnent avec les appels de modèles, les Model Routers, les Recipes, les sessions et vidéos Characters, les voix et les Workflows. Étiquetez un Workflow une fois, et chaque génération de son exécution reçoit l’étiquette.

## Répartir votre utilisation {#split-your-usage}

Demandez l’utilisation avec `tags` pour filtrer et `groupBy` pour répartir. Cet exemple garde la production, puis la répartit par équipe.

::sample usage-by-tag

::sample usage-by-tag-response

Les crédits dont l’étiquette est `null` n’avaient pas d’étiquette `team`. Un montant peut être négatif quand Runway a rendu plus que ce que vous avez dépensé ce jour-là.

- **`tags`** garde les requêtes qui ont toutes les étiquettes indiquées.
- **`groupBy: "tag"`** donne un total par étiquette. Une requête à trois étiquettes compte trois fois : n’additionnez donc pas les totaux.
- **`groupBy: "tag:team"`** compte chaque requête une fois, selon son étiquette `team`.

La réponse couvre jusqu’à 90 jours et est mise à jour toutes les heures.

## Sans code {#without-code}

La page d’utilisation du portail développeur filtre par clé, modèle et étiquette, et exporte ce que vous voyez en CSV.
