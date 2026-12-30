---
title: LiveKit Agents
summary: Utilisez Runway Characters comme couche visuelle de votre propre agent LiveKit. Vous gérez la chaîne conversationnelle (STT, LLM, TTS) et Runway fournit la vidéo de l’avatar avec synchronisation labiale.
type: guide
updated: 2026-12-30
related:
  - /characters/elevenlabs: Utiliser plutôt un agent ElevenLabs
  - /characters/integration: Laisser Runway mener la conversation
---

Associez Runway Characters à [LiveKit Agents](https://docs.livekit.io/agents/) pour créer des expériences conversationnelles entièrement sur mesure, en maîtrisant toute la chaîne. Votre agent gère la reconnaissance vocale, le modèle de langage et la synthèse vocale. Runway fournit la couche visuelle : de l’audio en entrée, la vidéo de l’avatar en sortie.

## Avant de commencer {#before-you-start}

Il vous faut :

* Une [clé API Runway](/console/keys)
* Un projet [LiveKit Cloud](https://cloud.livekit.io) (ou un serveur LiveKit auto-hébergé)
* Une [clé API Google Gemini](https://ai.google.dev/gemini-api/docs/api-key) (ou un autre fournisseur de LLM/TTS)
* Un ID d’avatar prédéfini (par exemple `cat-character`) ou l’ID d’un avatar personnalisé du [portail développeur](/console/keys)

## Guide {#guide}

### 1. Installer le plugin {#1-install-the-plugin}

::sample install-the-characters-packages--livekit-python

::sample install-the-characters-packages--livekit-node-js

Définissez les valeurs suivantes dans votre fichier `.env` :

::sample settings-for-the-characters-integrations--livekit-env

### 2. Ajouter AvatarSession à votre agent {#2-add-avatarsession-to-your-agent}

::sample use-a-character-in-a-livekit-agent--agent-worker-py

::sample use-a-character-in-a-livekit-agent--agent-worker-ts

Utilisez `avatar_id` / `avatarId` au lieu de `preset_id` / `presetId` pour un personnage sur mesure du [portail développeur](/console/keys).

> [!NOTE] Remarque
> La TTS de l’agent détermine ce que dit l’avatar : la voix et la personnalité configurées sur le personnage Runway sont donc ignorées. Runway reçoit l’audio déjà synthétisé et y synchronise les lèvres du personnage.

Consultez le [guide du plugin Runway de LiveKit](https://docs.livekit.io/agents/models/avatar/plugins/runway/) pour la liste complète des paramètres d’`AvatarSession`.

### 3. Tester {#3-test-it}

Ouvrez le [LiveKit Agents Playground](https://docs.livekit.io/agents/start/playground/) pour prévisualiser votre agent sans créer de frontend. Lancez une conversation et vérifiez que la piste vidéo de l’avatar apparaît avec l’audio de votre agent.

## Terminer rapidement les sessions {#end-sessions-promptly}

Runway facture les sessions de personnage en temps réel tant que le worker d’avatar de Runway est actif. Le plugin annule la session en temps réel lors de l’arrêt normal du job LiveKit : veillez donc à ce que l’arrêt de votre agent s’exécute quand l’utilisateur part, quand l’agent se déconnecte ou quand votre application met fin à la conversation.

Définissez `max_duration` / `maxDuration` (en secondes) dans le constructeur d’`AvatarSession` pour limiter la durée de la session. Si le job est tué avant le nettoyage, la session Runway peut continuer jusqu’à cette limite.

## Gérer les erreurs de démarrage {#handle-startup-errors}

`AvatarSession.start()` peut échouer avant que le personnage ne rejoigne le salon LiveKit, par exemple si le projet Runway manque de crédits ou si la requête de session n’est pas valide. Interceptez ces erreurs dans votre agent et envoyez un message applicatif à votre frontend, pour que l’utilisateur n’attende pas indéfiniment la piste vidéo de l’avatar.

```python Python
try:
    await avatar.start(session, room=ctx.room)
except Exception as exc:
    print(f"failed to start Runway avatar: {exc}")
    raise
```

```ts Node
try {
  await avatar.start(session, ctx.room);
} catch (error) {
  console.error('failed to start Runway avatar', error);
  throw error;
}
```

## En savoir plus {#learn-more}

- [Guide du plugin Runway de LiveKit](https://docs.livekit.io/agents/models/avatar/plugins/runway/) : le guide d’intégration de LiveKit pour le plugin Runway Characters.
- [Documentation de LiveKit Agents](https://docs.livekit.io/agents/) : référence complète du framework LiveKit Agents (modèles, plugins, gestion des salons et déploiement).
- [Agents Playground](https://docs.livekit.io/agents/start/playground/) : testez votre agent dans le navigateur sans créer de frontend.
- [Source du plugin Python](https://github.com/livekit/agents/tree/main/livekit-plugins/livekit-plugins-runway) : livekit-plugins-runway dans le monorepo livekit/agents.
- [Source du plugin Node](https://github.com/livekit/agents-js/tree/main/plugins/runway) : @livekit/agents-plugin-runway dans le monorepo livekit/agents-js.
- [ElevenLabs Agents](/characters/elevenlabs) : utilisez votre propre agent ElevenLabs au lieu d’un agent LiveKit.
