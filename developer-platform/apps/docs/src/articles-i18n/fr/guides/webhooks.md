---
title: Webhooks
summary: L’API Runway n’envoie pas encore de webhooks. Interrogez plutôt la tâche, ou envoyez le vôtre quand elle se termine.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: Ce que signifie chaque statut de tâche
  - /api-details/sdks: Attendre un résultat avec une seule méthode
---

## Ce que vous pouvez faire aujourd’hui {#what-you-can-do-today}

Aucun réglage ne permet d’indiquer une adresse de webhook sur une tâche ou un projet. Pour savoir qu’une tâche est terminée, interrogez-la.

- **Dans un script,** utilisez la méthode d’attente du [SDK](/api-details/sdks). Elle s’en charge pour vous.
- **Dans une application,** enregistrez l’ID de la tâche, répondez à l’utilisateur et laissez une tâche de fond l’interroger.

::sample wait-from-id

## Envoyer le vôtre {#send-your-own}

Un petit worker donne au reste de votre système le même résultat qu’un webhook :

1. Enregistrez l’ID de la tâche à sa création.
2. Toutes les cinq secondes au plus vite, interrogez les tâches qui ne sont pas terminées.
3. Quand l’une se termine, téléchargez le fichier, puis appelez votre propre adresse avec l’ID et le statut.
4. Marquez-la comme envoyée, pour qu’un redémarrage ne l’envoie pas deux fois.

Donnez au worker sa propre liste de tâches ouvertes plutôt qu’un minuteur pour chacune. Il résiste ainsi à un redémarrage.

## Si vous utilisez Characters {#if-you-use-characters}

Un [outil serveur](/characters/tools/server-tools) permet à un personnage d’appeler votre serveur pendant une session en direct. C’est une autre fonction, qui ne signale rien sur les tâches.
