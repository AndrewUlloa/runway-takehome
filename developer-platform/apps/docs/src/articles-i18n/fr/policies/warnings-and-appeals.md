---
title: Avertissements et recours
summary: Runway peut suspendre un compte immédiatement. Trouvez la cause, puis demandez un réexamen par e-mail.
type: policy
updated: 2026-12-30
related:
  - /api-details/moderation: Éviter les requêtes bloquées
  - /errors/task-failures: Chercher un code SAFETY
---

## La règle {#the-rule}

Trop de requêtes bloquées entraînent une suspension. Les conditions de Runway l’autorisent à agir immédiatement et sans préavis : ne comptez pas sur un avertissement.

## Les étapes {#the-steps}

> [!NOTE] Proposition
> Runway ne publie pas encore ces étapes. Elles montrent comment il pourrait vous signaler un problème avant une suspension.

| | |
| --- | --- |
| Signalement | Quelques requêtes ont été bloquées. Vous voyez lesquelles, et rien ne change. |
| Avertissement | Cela continue. Vous voyez ce qu’il faut corriger. |
| Modèle restreint | Vous ne pouvez plus utiliser un modèle. Les autres fonctionnent toujours. |
| Suspension | Toutes les clés cessent de fonctionner |

Un préjudice grave peut mener directement à une suspension.

## Repérer un problème tôt {#notice-a-problem-early}

- Comptez les tâches qui échouent avec un code commençant par `SAFETY`, par clé et par utilisateur.
- Créez une alerte en cas de hausse soudaine.
- Consultez les messages de l’adresse e-mail utilisée à l’inscription.

Avec un compte suspendu, toutes les clés renvoient aussi un `401`.

## Demander un réexamen {#ask-for-a-review}

Avec les étapes proposées, vous pourriez aussi contester un avertissement ou un modèle restreint, pas seulement une suspension.

1. Trouvez les requêtes bloquées, avec les ID de leurs tâches et leurs heures.
2. Déterminez d’où elles viennent, et arrêtez la cause.
3. Suivez les [étapes de recours](https://help.runwayml.com/hc/en-us/articles/21667383978003-How-can-I-appeal-my-account-s-suspension) de Runway. Écrivez depuis l’adresse e-mail avec laquelle vous vous connectez.
4. Dites ce qui s’est passé, ce que vous avez changé et comment vous éviterez que cela se reproduise.

> [!WARNING] Ce qu’implique un refus
> Si le réexamen est refusé, Runway résilie l’offre sans remboursement. Vous ne pouvez plus utiliser vos crédits restants, et vous perdez le compte et ses fichiers. Gardez des copies de vos résultats dans votre propre stockage.
