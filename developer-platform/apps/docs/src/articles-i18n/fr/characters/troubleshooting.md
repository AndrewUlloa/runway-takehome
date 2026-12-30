---
outdated: true
title: Résoudre les problèmes de Characters
summary: Découvrez pourquoi un appel ne démarre pas, ou pourquoi il n’y a ni son ni image.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/reference#when-a-tool-doesnt-work: Quand un outil ne s’exécute pas
  - /errors/errors: La signification de chaque statut HTTP
  - /errors/task-failures: La signification de chaque code d’échec
---

## Partir de ce que vous voyez {#start-with-what-you-see}

| | |
| --- | --- |
| L’appel ne se connecte jamais | Vérifiez d’abord votre route serveur. Sa réponse contient la raison. |
| `401` | La clé est incorrecte ou désactivée. Vérifiez-la dans [Clés API](/console/keys). |
| Cela a marché une fois, puis plus | Créez une nouvelle session pour chaque appel. Les informations d’une session ne servent qu’une fois. |
| Le navigateur ne demande ni la caméra ni l’écran | Utilisez `https` ou `localhost`. Les navigateurs ne les proposent nulle part ailleurs. |
| Le personnage ne voit ni la caméra ni l’écran | Vérifiez sa voix. Cela ne fonctionne pas avec une [voix personnalisée](/characters/custom-voice). |
| L’appel se termine trop tôt | Il a atteint `maxDuration`, soit 5 minutes si vous ne le changez pas. |

## Voir l’erreur {#see-the-error}

Ajoutez `onError` à l’appel. La dernière version de ce fichier le montre :

::sample choose-what-the-call-shows--components-calls-tsx

## Suivre l’état de l’appel {#watch-the-calls-state}

Placez ceci dans l’appel pendant vos tests, et retirez-le avant la mise en production.

::sample choose-what-the-call-shows--components-debuginfo-tsx

## Essayer l’appel le plus simple {#try-the-smallest-call}

Lancez l’un des [exemples d’applications](/characters/quickstart#run-the-sample-app) avec la même clé. S’il fonctionne, comparez-le à votre code. Sinon, vérifiez la clé, vos crédits et le navigateur.

## Demander de l’aide {#ask-for-help}

Joignez ces informations à votre question, sans votre clé :

- Le navigateur et sa version
- La version de `@runwayml/avatars-react` ou de `@runwayml/avatars`
- L’erreur affichée dans la console du navigateur
- L’ID de la session
- Ce que vous avez fait juste avant

Signalez un problème lié aux paquets [sur GitHub](https://github.com/runwayml/avatars-sdk-react). Pour votre compte, contactez [l’assistance Runway](https://help.runwayml.com/hc/en-us/requests/new).
