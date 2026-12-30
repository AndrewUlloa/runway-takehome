---
outdated: true
title: Caméra et écran
summary: Laissez un personnage voir la caméra ou l’écran de la personne, et parler de ce qui s’y trouve.
type: guide
updated: 2026-12-30
related:
  - /characters/integration: Configurer d’abord l’appel
  - /characters/troubleshooting: Quand le navigateur ne demande rien
---

## À quoi cela peut servir {#what-you-can-use-it-for}

Un personnage peut aider à utiliser une application, commenter un design, parcourir des diapositives avec quelqu’un ou jouer aux cartes sur une table.

> [!NOTE] Vérifiez d’abord la voix
> Cela fonctionne avec les voix prêtes à l’emploi. Un personnage doté d’une [voix personnalisée](/characters/custom-voice) ne voit ni caméra ni écran.

## Choisir ce que l’appel affiche {#choose-what-the-call-shows}

La caméra est active au début de l’appel, une fois que la personne l’a autorisée. Réglez `video` sur `false` pour la laisser coupée. Ajoutez `showScreenShare` pour proposer un bouton de partage d’écran.

::sample choose-what-the-call-shows--components-calls-tsx

| | |
| --- | --- |
| `AvatarVideo` | Le personnage |
| `UserVideo` | La caméra de la personne |
| `ScreenShareVideo` | L’écran partagé |
| `ControlBar` | Les boutons, avec un moyen rapide d’arrêter le partage |

## Demander l’écran avant l’appel {#ask-for-the-screen-before-the-call}

Les navigateurs demandent l’accord avant de partager un écran. Pour le faire en premier, récupérez l’écran vous-même et transmettez-le dans `initialScreenStream`.

::sample choose-what-the-call-shows--components-screensharecall-tsx

Si la personne refuse, le navigateur renvoie une erreur. Interceptez-la, et proposez l’appel sans l’écran.

## Ajouter vos propres boutons {#add-your-own-buttons}

`useLocalMedia` active ou coupe le micro, la caméra et l’écran depuis vos propres boutons. [Créer une intégration](/characters/integration#design-it-yourself) en donne un exemple.
