---
outdated: true
title: Passer en production
summary: Vérifiez vos limites, vos erreurs, vos clés et votre stockage avant l’arrivée de vrais utilisateurs.
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: Les limites de chaque palier
  - /usage/autobilling: Ne manquez jamais de crédits
  - /errors/errors: Quelles erreurs relancer
---

## Avant le lancement {#before-launch}

- [Passez à un palier supérieur](/usage/tiers) pour couvrir votre journée la plus chargée. Il augmente à mesure que vous achetez des crédits.
- [Activez le rechargement automatique](/usage/autobilling) pour que votre solde n’atteigne jamais zéro.
- Utilisez une clé pour la production, une pour la préproduction et une par développeur.
- Enregistrez chaque fichier dans [votre propre stockage](/assets/outputs).

## Tester ce qui peut mal tourner {#test-what-can-go-wrong}

- Envoyez un fichier trop volumineux et un autre au mauvais format. Votre application doit expliquer l’erreur `400`.
- Simulez une réponse `429` et une réponse `503`. Votre application doit attendre, puis [réessayer](/errors/errors).
- Lancez plus de tâches que votre limite. Les tâches `THROTTLED` doivent apparaître en attente, pas en échec.
- Envoyez un prompt qui sera bloqué. Votre application doit en demander un autre, sans réessayer.

## Protéger votre clé {#keep-your-key-safe}

Chargez la clé depuis un gestionnaire de secrets ou une variable d’environnement. Cette commande cherche des clés dans votre dépôt :

::sample find-a-leaked-key--git

Si vous en trouvez une, désactivez-la dans [Clés API](/console/keys) et créez-en une autre. Faites de même pour toute clé qui a été partagée.

## Surveiller après le lancement {#watch-it-after-launch}

| | |
| --- | --- |
| Erreurs | La part des requêtes qui échouent. Examinez toute hausse des `429`. |
| Requêtes | Combien vous en envoyez par jour, par rapport à votre palier. |
| Tâches en attente | Un nombre constant signifie qu’il vous faut un palier supérieur. |
| Crédits | Répartissez-les avec les [étiquettes de requête](/usage/request-tags) pour voir quelle équipe ou quel client les utilise. |

Consultez l’adresse e-mail utilisée à l’inscription. Runway y écrit quand un paiement échoue.

## Éviter une suspension {#avoid-a-suspension}

Des requêtes bloquées à répétition peuvent entraîner la suspension de votre compte. Si des personnes saisissent leurs propres prompts, [vérifiez-les](/api-details/moderation) avant de les transmettre.
