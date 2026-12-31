---
title: Système de modération des contenus
summary: Découvrez la modération des contenus appliquée par Runway aux requêtes API : règles de sécurité, politiques de modération et bonnes pratiques pour un usage responsable de l’IA.
type: policy
updated: 2026-12-30
related:
  - /errors/task-failures: Chercher un code SAFETY
  - /policies/warnings-and-appeals: Que faire après une suspension
  - /policies/usage-rules: Les règles propres à chaque modèle
---

Runway prend très au sérieux la sécurité de sa plateforme. Certaines requêtes API seront donc modérées.

Si votre compte envoie trop de requêtes qui sont modérées, nous le suspendrons. Au besoin, ajoutez une modération avant d’appeler l’API pour éviter la suspension.

## Approche en matière de confiance et de sécurité {#approach-to-trust-safety}

Consultez dans notre centre d’aide [notre approche en matière de confiance et de sécurité](https://help.runwayml.com/hc/en-us/articles/17944787368595-Runway-s-approach-to-trust-safety).

### Catégories de contenus modérés {#moderated-content-categories}

Consultez dans notre centre d’aide la [FAQ sur la modération des contenus](https://help.runwayml.com/hc/en-us/articles/21745792516371-Why-is-my-input-getting-content-moderated-and-what-types-of-content-are-blocked).

### Types de contenus modérés {#moderated-content-types}

La modération de Runway évalue tous les éléments de votre requête. Celle-ci peut donc être modérée en raison d’une infraction dans l’image ou dans le prompt textuel.

## Conséquences de la modération {#moderation-implications}

### Approche de modération recommandée {#recommended-moderation-approach}

Nous vous recommandons de passer en revue [les catégories que nous bloquons](https://help.runwayml.com/hc/en-us/articles/21745792516371-Why-is-my-input-getting-content-moderated-and-what-types-of-content-are-blocked) afin de déterminer si vous devez mettre en place une modération et, si oui, de quel type.

Chaque appel à l’API utilise par défaut le niveau de modération `auto`. Pour être moins strict sur les générations où figurent des personnalités publiques reconnaissables, ajoutez l’objet `contentModeration` à vos requêtes de génération d’images ou de vidéos. Consultez la [référence de l’API](/api/image-to-video) pour en savoir plus.

### Coût des générations modérées {#cost-of-moderated-generations}

Les générations modérées coûtent le même nombre de crédits que les générations réussies.

### Suspension de compte {#account-suspension}

Si votre compte envoie trop de requêtes modérées, nous le suspendrons. Vous pouvez [faire appel de la suspension ici](https://help.runwayml.com/hc/en-us/articles/21667383978003-How-can-I-appeal-my-account-s-suspension). Écrivez bien depuis l’adresse e-mail associée à votre connexion au portail développeur.

## Réponses de l’API en cas de modération {#moderation-api-responses}

Si une requête a été modérée, la réponse d’état de la tâche contient `"status":"FAILED"`.

Les champs `"failure"` et `"failureCode"` donnent plus de détails sur la modération.
