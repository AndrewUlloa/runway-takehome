---
outdated: true
title: LiveKit Agents
summary: Gardez votre agent LiveKit. Runway ajoute un visage qui prononce ses mots.
type: guide
updated: 2026-12-30
related:
  - /characters/elevenlabs: Utiliser plutôt un agent ElevenLabs
  - /characters/integration: Laisser Runway mener la conversation
---

## Qui fait quoi {#who-does-what}

```states
# Votre agent
Écoute: Transforme la parole en texte
Réfléchit: Décide quoi dire
Parle: Produit le son
# Runway
Montre: Dessine le personnage, au rythme du son
```

Votre agent choisit les mots et la voix : la personnalité et la voix réglées sur le personnage Runway ne servent donc pas.

## Avant de commencer {#before-you-start}

Il vous faut une [clé API Runway](/console/keys), un projet ou un serveur [LiveKit](https://cloud.livekit.io), et une clé pour le modèle qu’utilise votre agent. L’exemple utilise Google Gemini.

## Installer le plugin {#install-the-plugin}

Pour Python :

::sample install-the-characters-packages--livekit-python

Pour Node.js :

::sample install-the-characters-packages--livekit-node-js

Placez ensuite ceci dans votre fichier `.env` :

::sample settings-for-the-characters-integrations--livekit-env

## Ajouter le personnage {#add-the-character}

En Python :

::sample use-a-character-in-a-livekit-agent--agent-worker-py

En Node.js :

::sample use-a-character-in-a-livekit-agent--agent-worker-ts

Pour utiliser votre propre personnage, envoyez `avatar_id` en Python ou `avatarId` en Node.js à la place du préréglage.

Essayez-le dans l’[Agents Playground](https://docs.livekit.io/agents/start/playground/) de LiveKit. La vidéo du personnage doit apparaître à côté du son de votre agent.

## Prévenir quand il ne peut pas démarrer {#tell-people-when-it-cant-start}

Le personnage peut ne pas rejoindre l’appel, par exemple si vous n’avez plus de crédits. Les deux exemples interceptent cette erreur. Envoyez aussi un message à votre page à ce moment-là, pour que personne n’attende une vidéo qui ne viendra pas.

## Terminer la session {#end-the-session}

Vous payez tant que le personnage est dans la salle. Le plugin l’arrête quand votre agent se ferme normalement, veillez donc à ce que cela arrive quand une personne part.

Réglez aussi `max_duration` en Python ou `maxDuration` en Node.js. Si votre agent s’arrête brusquement, la session se termine à cette limite.

Le [guide du plugin](https://docs.livekit.io/agents/models/avatar/plugins/runway/) de LiveKit présente tous les réglages.
