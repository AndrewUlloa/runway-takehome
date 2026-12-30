---
title: Cycle de vie d’une tâche
summary: Une tâche correspond à une génération. Vous la lancez, vous attendez pendant qu’elle s’exécute, puis vous récupérez le résultat.
type: concept
updated: 2026-12-30
related:
  - /assets/outputs: Enregistrez les fichiers avant l’expiration des liens
  - /errors/task-failures: Trouvez un code d’échec et la marche à suivre
  - /usage/tiers: Combien de tâches peuvent s’exécuter à la fois
---

## États d’une tâche {#task-states}

L’API renvoie aussitôt un ID de tâche.

::sample created-task

Le champ `status` passe ensuite par ces états et se termine par l’un des trois résultats.

```states
# En attente
PENDING: En file d’attente
THROTTLED: Au-delà de votre limite
# En cours
RUNNING: Création du résultat
# Terminée
SUCCEEDED: Prête à télécharger
FAILED: Consultez le code d’échec
CANCELLED: Vous l’avez arrêtée
```

::sample pending-task

## Suivre une tâche {#check-on-a-task}

Les SDK s’en chargent pour vous. Si vous appelez l’API directement, interrogez la tâche toutes les cinq secondes au plus vite, avec un court délai aléatoire.

::sample get-task

## Arrêter une tâche {#stop-a-task}

Supprimez une tâche en attente ou en cours pour l’annuler. Supprimer une tâche terminée efface son résultat.

::sample delete-task

Quand votre code cesse d’attendre, la tâche ne s’arrête pas. Annulez-la si vous n’avez plus besoin du résultat.

## Que faire ensuite {#what-to-do-next}

| | |
| --- | --- |
| `THROTTLED` | Vous avez atteint le nombre de tâches simultanées de votre palier. La tâche démarrera d’elle-même : ne la renvoyez pas. |
| `FAILED` | Lisez `failureCode`. Il indique s’il faut réessayer. |
| `CANCELLED` | Vous avez arrêté la tâche. Il n’y a rien à télécharger. |

## À mettre en pratique {#use-it-in-a-guide}

```cards
[Partir d’une image](/guides/video): Envoyez une image fixe et attendez le clip. {start-from-an-image}
[Choisir un modèle](/guides/choose-a-model): Comparez le prix, la durée et les entrées. {choose-a-model}
[Passer en production](/guides/go-live): Surveillez les tâches une fois que de vraies personnes les utilisent. {go-live}
```
