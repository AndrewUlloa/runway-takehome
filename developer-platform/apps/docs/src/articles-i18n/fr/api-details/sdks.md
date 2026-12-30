---
outdated: true
title: SDKs
summary: Les SDK officiels pour Python et Node.js envoient les en-têtes, relancent les erreurs et attendent les résultats.
type: reference
updated: 2026-12-30
related:
  - /guides/using-the-api: Les étapes derrière chaque requête
  - /errors/errors: Quelles erreurs les SDK relancent
  - /guides/task-lifecycle: Ce que signifie chaque statut de tâche
---

## Installer {#install}

| | |
| --- | --- |
| Python | 3.9 ou version ultérieure. Avec les annotations de type. |
| Node.js | Types TypeScript inclus. Fonctionne avec npm, yarn et pnpm. |
| Ligne de commande | Pour les tests et les scripts, sur macOS, Windows et Linux |

::sample install--python

::sample install--typescript-and-javascript

::sample install--command-line-homebrew

::sample install--command-line-npm

Il n’existe pas de SDK officiel pour Go, Java, PHP, Ruby ou d’autres langages. Les exemples de cette documentation montrent alors la requête HTTP. Pour du HTTP simple en Python, installez `httpx`.

::sample install--python-httpx

## Enregistrer votre clé {#save-your-key}

Ces commandes demandent votre clé sans l’afficher et l’enregistrent dans un fichier `.env` que Git ignore.

::sample save-your-api-key--macos-and-linux

::sample save-your-api-key--windows

L’outil en ligne de commande peut vous connecter, puis afficher votre compte et vos crédits.

::sample save-your-api-key--command-line

::sample check-your-sign-in-and-credits--command-line

## Lancer un exemple {#run-a-sample}

Enregistrez un exemple de n’importe quelle page sous le nom `image`, avec l’extension de votre langage, dans le même dossier que `.env`. Lancez-le ensuite.

::sample run-a-sample--python

::sample run-a-sample--typescript

::sample run-a-sample--javascript

::sample run-a-sample--go

::sample run-a-sample--java

::sample run-a-sample--php

::sample run-a-sample--ruby

::sample run-a-sample--curl

## Trouver une méthode {#find-a-method}

Chaque point de terminaison a une méthode du même nom. Python utilise `snake_case` et Node `camelCase`.

| Point de terminaison | Python | Node.js |
| --- | --- | --- |
| `POST /v1/text_to_image` | `client.text_to_image.create` | `client.textToImage.create` |
| `POST /v1/image_to_video` | `client.image_to_video.create` | `client.imageToVideo.create` |
| `POST /v1/text_to_video` | `client.text_to_video.create` | `client.textToVideo.create` |
| `POST /v1/character_performance` | `client.character_performance.create` | `client.characterPerformance.create` |

Un nouveau modèle peut fonctionner dans l’API avant que le SDK connaisse son nom. Python permet d’envoyer un champ manquant dans `extra_body`.

## Attendre un résultat {#wait-for-a-result}

Créer une tâche renvoie aussitôt son ID. Ajoutez la méthode d’attente pour obtenir plutôt la tâche terminée.

::sample wait-for-output

Si la tâche échoue, la méthode lève `TaskFailedError`, avec la tâche dans `task_details` ou `taskDetails`.

## Fixer une durée limite {#set-a-time-limit}

La méthode attend jusqu’à 30 minutes. Une limite plus courte convient mieux à une requête web.

::sample limit-the-wait

Une fois le temps écoulé, Python lève `TaskTimeoutError` et Node `TaskTimedOutError`. Avec `None` ou `null`, l’attente est sans fin, ce qui peut bloquer votre serveur quand Runway est très sollicité.

> [!WARNING] La tâche continue
> Une durée limite ou une connexion fermée arrête l’attente, pas la tâche. [Annulez la tâche](/guides/task-lifecycle#stop-a-task) si vous n’en avez plus besoin.

## Attendre dans une autre requête {#wait-in-another-request}

Enregistrez l’ID à la création de la tâche. Vous pourrez l’attendre plus tard, ou depuis un autre serveur.

::sample store-the-id

::sample wait-from-id

Pour vérifier une seule fois sans attendre, interrogez la tâche.

::sample read-task

## Attendre dans un serveur web {#wait-inside-a-web-server}

Cessez d’attendre quand le visiteur s’en va. Ces exemples passent un `AbortSignal` à la méthode d’attente.

::sample wait-in-a-web-server--server-express-ts

::sample wait-in-a-web-server--server-koa-ts

::sample wait-in-a-web-server--server-socketio-ts
