---
outdated: true
title: ElevenLabs Agents
summary: Gardez votre agent ElevenLabs. Runway ajoute un visage qui prononce ses mots.
type: guide
updated: 2026-12-30
related:
  - /characters/livekit: Utiliser plutôt un agent LiveKit
  - /characters/create-your-own: Créer d’abord le personnage
---

## Qui fait quoi {#who-does-what}

ElevenLabs écoute, décide quoi dire et produit le son. Runway dessine votre personnage en rythme. Le navigateur ne parle qu’à Runway.

## Avant de commencer {#before-you-start}

- [Une clé API Runway](/console/keys)
- [Votre propre personnage](/characters/create-your-own), dans le même projet que la clé
- Une clé API ElevenLabs autorisée à lire vos agents
- Un agent ElevenLabs dont l’audio d’entrée est réglé sur **PCM 16000Hz** sous **Advanced**

Placez ces valeurs sur votre serveur :

::sample settings-for-the-characters-integrations--elevenlabs-env

> [!WARNING] Gardez les deux clés sur le serveur
> Le navigateur n’a besoin d’aucune des deux.

## Installer les paquets {#install-the-packages}

::sample install-the-characters-packages--elevenlabs

## Ajouter la route serveur {#add-the-server-route}

`createElevenLabsSession` demande un lien signé à ElevenLabs, crée la session Runway et attend qu’elle soit prête.

::sample use-an-elevenlabs-agent-as-the-voice--app-api-avatar-connect-route-ts

N’envoyez pas `personality`, `startScript` ni `tools`. Votre agent ElevenLabs décide de tout cela, et la requête échoue si vous le faites.

## Afficher l’appel {#show-the-call}

Transmettez ce que la route a renvoyé à `AvatarCall` :

::sample use-an-elevenlabs-agent-as-the-voice--components-conversation-tsx

Lancez un appel et parlez. Votre agent répond, et les lèvres du personnage suivent.

Vous payez tant que le personnage est en ligne, terminez donc l’appel quand la personne part.

## Si cela ne fonctionne pas {#if-it-doesnt-work}

| | |
| --- | --- |
| `404`, l’avatar est introuvable | Le personnage et la clé appartiennent à des projets différents |
| `401` | Vérifiez votre clé dans [Clés API](/console/keys) |
| La session reste `NOT_READY` | Terminez-la et réessayez |
| Le personnage est muet | Réglez l’audio d’entrée de l’agent sur PCM 16000Hz |
| `personality` n’est pas utilisable | Retirez `personality`, `startScript` et `tools` de la requête |
| ElevenLabs refuse le lien | Vérifiez la clé ElevenLabs, l’ID de l’agent et l’autorisation de la clé |
