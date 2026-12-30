---
outdated: true
title: Configurer un routeur
summary: Donnez un ID au routeur, choisissez ses modèles, fixez un objectif et le coût maximal d’une génération.
type: guide
updated: 2026-12-30
related:
  - /model-routers/generating: Utiliser le routeur
  - /guides/pricing: Le coût de chaque modèle
  - /usage/organizations-and-roles: Qui peut créer des routeurs
---

## Le créer {#create-it}

1. Dans le portail développeur, ouvrez **Model Routers** et choisissez **New config**.
2. Saisissez un ID de configuration, par exemple `preview-fast`. Votre code l’utilise, et vous ne pourrez plus le changer.
3. Saisissez un nom lisible. La description est facultative.
4. Enregistrez-le. Les réglages ci-dessous ont tous une valeur par défaut, vous pourrez les modifier plus tard.

## Choisir les modèles {#choose-the-models}

Un nouveau routeur peut utiliser tous les modèles, y compris ceux qui sortiront plus tard.

| Comparer | Liste d’autorisation | Liste d’exclusion |
| --- | --- | --- |
| Ce qui peut être utilisé | Seulement les modèles de la liste | Tout sauf les modèles de la liste |
| Nouveaux modèles | Exclus tant que vous ne les ajoutez pas | S’ajoutent d’eux-mêmes |
| Idéal pour | Un ensemble fixe que vous avez testé | Écarter un ou deux modèles |

Une même liste peut contenir des modèles de vidéo, d’image et d’audio. Le routeur ne regarde que le type demandé.

## Choisir un objectif {#pick-one-goal}

| | |
| --- | --- |
| Cost | Le modèle adapté le moins cher |
| Latency | Le modèle adapté le plus rapide |
| Quality | Le meilleur modèle adapté |

## Fixer une limite de prix {#set-a-price-limit}

Fixez le nombre maximal de crédits par génération. La vidéo, l’image et l’audio ont chacun leur limite. Un champ vide signifie sans limite.

Un modèle qui dépasserait la limite est écarté avant le choix. S’il n’en reste aucun, la requête échoue avec l’erreur [aucun modèle adapté](/model-routers/generating#no-eligible-model), et rien n’est facturé.

> [!NOTE] Une limite n’est pas un objectif
> La limite est un arrêt ferme. L’objectif Cost décide seulement quel modèle l’emporte parmi ceux qui la respectent.

## Le modifier ou le supprimer {#change-or-delete-it}

- **Une modification** s’applique aux requêtes envoyées ensuite. Celles déjà envoyées gardent les anciens réglages.
- **La suppression** est définitive, et toutes les applications qui envoient l’ID échouent aussitôt. Si vous ne savez pas qui utilise un routeur, cessez d’abord de l’utiliser et supprimez-le plus tard.

Vous pouvez aussi gérer les routeurs depuis votre code, avec `/v1/routers`.
