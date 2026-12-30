---
outdated: true
title: Guide de démarrage Characters
summary: Lancez un exemple d’application sur votre ordinateur et démarrez un appel vidéo avec un personnage.
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: Utiliser votre propre personnage
  - /characters/integration: Ajouter un appel à une application existante
---

## Avant de commencer {#before-you-start}

Il vous faut [Node.js](https://nodejs.org) 18 ou version ultérieure, un navigateur avec un micro, et ces deux éléments :

1. [Une clé API](/console/keys). Copiez-la à sa création, car vous ne pourrez plus la voir.
2. [Des crédits](/console/billing). Un appel coûte 0,02 $ au départ, puis 0,02 $ toutes les 6 secondes.

## Lancer l’exemple d’application {#run-the-sample-app}

::sample start-from-a-characters-template--next-js

Avant la dernière ligne, copiez `.env.example` vers `.env` et collez-y votre clé. N’ajoutez pas ce fichier à Git.

Vous n’utilisez pas React ? Partez plutôt de celui-ci :

::sample start-from-a-characters-template--without-react

## Lancer un appel {#start-a-call}

1. Ouvrez `http://localhost:3000`.
2. Choisissez **Mina**.
3. Autorisez le micro dans le navigateur, puis dites bonjour.

Mina répond à voix haute, en vidéo. Terminez l’appel quand vous avez fini, car il est facturé tant qu’il est ouvert.

## Si l’appel ne démarre pas {#if-the-call-doesnt-start}

| | |
| --- | --- |
| La clé est refusée | Copiez à nouveau la clé entière et vérifiez qu’elle est toujours active dans [Clés API](/console/keys). |
| Il n’y a pas de crédits | Ajoutez-en dans [Facturation](/console/billing), puis réessayez. |
| Il n’y a pas de son | Vérifiez que le navigateur peut utiliser votre micro. |

D’autres réponses se trouvent dans [Résoudre les problèmes de Characters](/characters/troubleshooting).
