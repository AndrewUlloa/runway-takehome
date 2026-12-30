---
outdated: true
title: Lancer un workflow
summary: Envoyez l’ID d’une version avec vos entrées, attendez la fin de l’exécution, puis vérifiez chaque sortie.
type: guide
updated: 2026-12-30
related:
  - /workflows/publishing: Obtenir l’ID
  - /errors/task-failures: Chercher le code d’échec d’un nœud
  - /assets/outputs: Enregistrer les fichiers
---

## Trouver les ID de vos entrées {#find-your-input-ids}

Votre requête désigne chaque entrée par l’ID de son nœud. Copiez-les depuis la page de la version dans le portail développeur, ou lisez-les avec `GET /v1/workflows/{id}`. Une entrée ressemble à ceci :

::sample workflow-input-node

Ici, l’ID du nœud est la valeur de `id`, et la clé à envoyer est `prompt`. D’autres nœuds utilisent `image`, `video` ou `audio`.

## Lancer une exécution {#start-a-run}

::sample run-workflow-guide

| Type | Ce qu’il faut envoyer |
| --- | --- |
| Texte | `type` vaut `primitive`, et le texte va dans `value` |
| Image, vidéo ou audio | `type` vaut `image`, `video` ou `audio`, et le lien va dans `uri` |

Une entrée que vous omettez utilise la valeur enregistrée dans le workflow.

> [!WARNING] Un ID incorrect ne renvoie aucune erreur
> Si un ID ou une clé ne correspond à aucune entrée, l’exécution utilise la valeur enregistrée et continue. Vérifiez vos ID si un résultat ignore ce que vous avez envoyé.

## Attendre la fin {#wait-for-it}

Interrogez `/v1/workflow_invocations/{id}` toutes les cinq secondes, avec l’ID reçu. `/v1/tasks/{id}` ne trouve pas les exécutions.

| Statut | Ce qu’il signifie |
| --- | --- |
| `PENDING` | En attente de démarrage |
| `THROTTLED` | En attente d’une place libre. Vous n’avez rien à faire. |
| `RUNNING` | En cours. `progress` va de 0 à 1. |
| `SUCCEEDED` | Tous les nœuds qui pouvaient s’exécuter ont terminé. Certains ont peut-être échoué. |
| `FAILED` | Toute l’exécution s’est arrêtée. Lisez `failure` et `failureCode`. |

Les SDK cessent d’attendre après dix minutes, alors que l’exécution continue. L’exemple attend plus longtemps, car plusieurs étapes vidéo peuvent dépasser cette durée.

## Vérifier chaque sortie {#check-every-output}

Une exécution peut réussir alors que l’un de ses nœuds a échoué. Les nœuds qui en dépendent sont alors ignorés.

::sample workflow-partial-run

- `nodeErrors` liste les nœuds en échec, mais pas ceux qui ont été ignorés.
- `output` contient les fichiers, classés par nœud. Vérifiez que tous les nœuds attendus y sont.

Les liens fonctionnent 24 à 48 heures, alors [enregistrez les fichiers](/assets/outputs). Interrogez à nouveau l’exécution pour obtenir de nouveaux liens.

## Le coût d’une exécution {#what-a-run-costs}

Vous payez chaque nœud exécuté, à son prix normal, avec vos crédits de développeur. Le workflow lui-même est gratuit. Quand tous les nœuds ont terminé, `cost.credits` indique le total. Ajoutez des [étiquettes de requête](/usage/request-tags) pour voir le coût par client ou par équipe.

## Arrêter une exécution {#stop-a-run}

Envoyez `DELETE /v1/tasks/{id}` avec l’ID de l’exécution. Aucun nouveau nœud ne démarre, mais vous payez quand même ceux qui ont déjà commencé. Ensuite, interroger l’exécution renvoie `404`.

## Si une requête échoue {#if-a-request-fails}

| Vous recevez | Pourquoi |
| --- | --- |
| `404` au lancement d’une exécution | La version a été supprimée, ou elle appartient à un autre projet |
| `400` au lancement d’une exécution | Un fichier est illisible ou [trop volumineux](/assets/inputs), ou un nœud utilise un modèle qui n’existe plus. Modifiez le nœud dans l’application et publiez à nouveau. |
| `404` quand vous interrogez une exécution | Elle a été arrêtée ou supprimée, ou n’a jamais existé |
