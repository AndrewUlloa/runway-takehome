---
title: ElevenLabs Agents
summary: Utilisez Runway Characters comme couche visuelle de votre agent ElevenLabs. Vous gérez la STT, le LLM et la TTS dans ElevenLabs ; Runway produit la vidéo du personnage avec synchronisation labiale.
type: guide
updated: 2026-12-30
related:
  - /characters/livekit: Utiliser plutôt un agent LiveKit
  - /characters/create-your-own: Créer d’abord le personnage
---

Utilisez Runway Characters avec un [agent ElevenLabs](https://elevenlabs.io/docs/eleven-agents/overview) si vous en avez déjà un et souhaitez lui donner les traits d’un personnage sur mesure. ElevenLabs gère la reconnaissance vocale, le raisonnement et la synthèse vocale ; Runway synchronise les lèvres du personnage sur cet audio par WebRTC, sans exécuter son propre modèle de conversation.

## Avant de commencer {#before-you-start}

Il vous faut :

* Une [clé API Runway](/console/keys)
* Un **personnage sur mesure** appartenant à votre clé API et prêt à l’emploi
* Une [clé API ElevenLabs](https://elevenlabs.io/app/settings/api-keys) avec l’autorisation de lecture ElevenAgents
* Un [agent ElevenLabs](https://elevenlabs.io/app/agents/agents) réglé sur **Advanced → User input audio format → PCM 16000Hz**

Définissez ces variables d’environnement côté serveur (consultez l’[exemple Next.js](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs) pour un `.env.example` complet) :

::sample settings-for-the-characters-integrations--elevenlabs-env

> [!NOTE] Côté serveur uniquement
> Conservez votre secret d’API Runway et votre clé API ElevenLabs sur le serveur. Le navigateur n’utilise que le SDK Characters pour WebRTC : pas de SDK ElevenLabs, et l’URL WebSocket signée n’est jamais transmise au client.

## Guide {#guide}

### 1. Installer le SDK Characters {#1-install-the-characters-sdk}

::sample install-the-characters-packages--elevenlabs

Les fonctions auxiliaires côté serveur comme `createElevenLabsSession` se trouvent dans `@runwayml/avatars/api`. Le package React les réexporte par commodité, mais votre route API doit les importer depuis le package principal.

### 2. Créer une route serveur {#2-create-a-server-route}

`createElevenLabsSession`, dans `@runwayml/avatars/api`, récupère une [URL signée ElevenLabs](https://elevenlabs.io/docs/eleven-agents/customization/authentication), crée une session Runway avec `integration: { type: "elevenlabs", signedUrl }`, interroge l’API jusqu’à `READY`, puis renvoie `sessionId`, `sessionKey`, `avatarId` et `baseUrl` pour `AvatarCall`.

::sample use-an-elevenlabs-agent-as-the-voice--app-api-avatar-connect-route-ts

Également exporté par `@runwayml/avatars-react/api` si vous ne dépendez que du package React.

> [!NOTE] Contraintes à la création de session
> Utilisez un `avatarId` personnalisé accessible à votre clé. Ne transmettez ni `personality`, ni `startScript`, ni `tools` : l’agent ElevenLabs gère la configuration de la conversation.

Sans le SDK, effectuez ces trois étapes vous-même : récupérez l’URL signée, créez la session, interrogez l’API jusqu’à ce qu’elle soit prête. Consultez [Créer votre intégration](/characters/integration) pour le cycle de vie des sessions.

### 3. Se connecter depuis le client {#3-connect-from-the-client}

Transmettez à `AvatarCall` le JSON de votre route de connexion :

::sample use-an-elevenlabs-agent-as-the-voice--components-conversation-tsx

`createElevenLabsSession` renvoie `avatarId` et `baseUrl` tels quels : vous pouvez transmettre la réponse du serveur sans reconstruire ces champs.

### 4. Tester {#4-test-it}

Déclenchez votre route de connexion, puis vérifiez que la vidéo du personnage s’affiche pendant que votre agent ElevenLabs répond. L’audio du micro suit le chemin Runway → worker → ElevenLabs ; au retour, l’audio de l’agent pilote la synchronisation labiale.

Application complète et fonctionnelle : [exemple Next.js + ElevenLabs](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs).

## Terminer rapidement les sessions {#end-sessions-promptly}

Runway facture les sessions de personnage en temps réel tant que le worker du personnage est actif. Terminez les appels avec `onEnd` de `AvatarCall` et gérez les erreurs dans votre route de connexion pour ne pas laisser de sessions ouvertes.

## Dépannage {#troubleshooting}

| Symptôme | Solution |
| - | - |
| `404 Could not find Avatar` | Utilisez un ID de personnage lié à la même clé API (voir [Avatars personnalisés](/characters/create-your-own)) |
| `401` ou clé API inactive | Vérifiez votre clé API Runway dans le [portail développeur](/console/keys) |
| Session bloquée à `NOT_READY` | Réessayez ; vérifiez que l’intégration ElevenLabs est déployée dans votre environnement |
| Agent muet / pas d’audio | Réglez le format d’entrée de l’agent ElevenLabs sur **PCM 16000Hz** |
| `personality… cannot be used with integration` | Retirez `personality`, `startScript` et `tools` de la requête de création de session |
| Échec de l’URL signée ElevenLabs | Vérifiez `xi-api-key`, l’ID de l’agent et l’autorisation de lecture ElevenAgents |

Consultez [Dépannage](/characters/troubleshooting) pour le débogage général du SDK Characters.

## En savoir plus {#learn-more}

- [Exemple Next.js + ElevenLabs](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs) : application complète avec createElevenLabsSession et AvatarCall.
- [Authentification des agents ElevenLabs](https://elevenlabs.io/docs/eleven-agents/customization/authentication) : URL signées et gestion des clés API côté serveur pour les agents ElevenLabs.
- [LiveKit Agents](/characters/livekit) : utilisez votre propre agent avec LiveKit plutôt qu’avec ElevenLabs.
- [Créer votre intégration](/characters/integration) : sessions par défaut gérées par Runway et modèles d’interface React personnalisée.
