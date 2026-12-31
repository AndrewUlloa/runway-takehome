---
title: Créer votre intégration
summary: Découvrez comment intégrer les avatars Runway à votre application avec une gestion des sessions côté serveur et des composants React.
type: guide
updated: 2026-12-30
related:
  - /characters/screens: Montrer une caméra ou un écran au personnage
  - /characters/tools: Laisser le personnage agir
  - /characters/troubleshooting: Corriger un appel qui ne fonctionne pas
---

Ce guide explique comment créer une intégration complète d’avatar avec le App Router de Next.js. Les mêmes principes s’appliquent aux autres frameworks React.

> [!NOTE] Protégez votre clé API
> Votre `RUNWAYML_API_SECRET` ne doit jamais être exposé au client. Créez toujours les sessions côté serveur. Si votre clé est compromise, renouvelez-la immédiatement dans le [portail développeur](/console/keys).

## Vue d’ensemble de l’architecture {#architecture-overview}

Les sessions d’avatar nécessitent un composant serveur pour protéger votre clé API. Le client ne voit jamais votre secret d’API Runway.

```text Architecture
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│     Client      │         │   Your Server   │         │   Runway API    │
│  (React App)    │         │   (Next.js)     │         │                 │
└────────┬────────┘         └────────┬────────┘         └────────┬────────┘
         │                           │                           │
         │  1. Request Session       │                           │
         │  POST /api/avatar/session │                           │
         │ ─────────────────────────►│                           │
         │                           │                           │
         │                           │  2. Create Session        │
         │                           │  POST /v1/realtime_sessions
         │                           │ ─────────────────────────►│
         │                           │                           │
         │                           │  3. Poll until ready      │
         │                           │  GET /v1/realtime_sessions/:id
         │                           │ ─────────────────────────►│
         │                           │                           │
         │                           │  4. Consume credentials   │
         │                           │  POST /v1/realtime_sessions/:id/consume
         │                           │ ─────────────────────────►│
         │                           │                           │
         │  5. Return credentials    │◄───────────────────────── │
         │◄───────────────────────── │                           │
         │                           │                           │
         │  6. WebRTC connection     │                           │
         │ ─────────────────────────────────────────────────────►│
         │                           │                           │
```

## Installation {#installation}

Installez le SDK serveur de Runway et le client React :

::sample install-the-characters-packages--react

`@runwayml/avatars-react` inclut automatiquement le cœur indépendant de tout framework (`@runwayml/avatars`).

## Configuration du serveur {#server-setup}

Créez une route API qui gère la création des sessions. Ce point de terminaison reçoit un ID d’avatar du client, crée une session auprès de Runway, interroge l’API jusqu’à ce qu’elle soit prête, récupère les identifiants et les renvoie au client.

Le client peut aussi transmettre les champs facultatifs `personality` et `startScript` pour [remplacer les valeurs par défaut de l’avatar](/characters/concepts#per-call-overrides) dans cette session, par exemple pour ajouter le nom de l’interlocuteur.

::sample add-a-character-to-a-next-js-app--app-api-avatar-session-route-ts

> [!NOTE] Enregistrer l’ID de session
> Le `sessionId` renvoyé par `client.realtimeSessions.create()` est aussi le `conversationId` de cet appel. Enregistrez-le avec vos propres données d’appel si vous voulez récupérer plus tard `transcript` ou `recordingUrl` depuis `GET /v1/avatars/{id}/conversations/{conversationId}`.

Définissez votre clé API comme variable d’environnement :

```bash .env.local
# .env.local
RUNWAYML_API_SECRET=your_api_key_here
```

## Intégration côté client {#client-integration}

### Simple : AvatarCall {#simple-avatarcall}

Le plus simple pour ajouter un avatar est d’utiliser le composant `AvatarCall`. Il gère la connexion WebRTC et affiche une interface par défaut.

::sample add-a-character-to-a-next-js-app--app-page-tsx

Pour utiliser un avatar personnalisé créé dans le portail développeur, remplacez `"customer-service"` par l’ID de votre avatar.

### Webcam et partage d’écran {#webcam-and-screen-sharing}

Pendant un appel, l’avatar peut utiliser **votre webcam** et/ou **votre écran** comme contexte visuel, par exemple pour une démonstration, des diapositives ou un objet montré à l’image. Activez cette option avec [`@runwayml/avatars-react`](https://github.com/runwayml/avatars-sdk-react/blob/main/README.md) ; la webcam et le partage d’écran font partie de la **même session en temps réel** que l’audio (l’appel WebRTC habituel).

> [!NOTE] Voix personnalisée
> Les avatars personnalisés dotés d’une **voix personnalisée** ne prennent pas en charge la webcam ni le partage d’écran.

Exemple minimal avec la barre de contrôle par défaut et le partage d’écran activé :

::sample add-a-character-to-a-next-js-app--app-screen-share-page-tsx

### Entièrement personnalisé : les hooks {#fully-custom-hooks}

Pour maîtriser entièrement l’interface, utilisez `AvatarSession` avec des hooks. Cet exemple crée une interface personnalisée avec `useAvatarSession` pour l’état de la session et `useLocalMedia` pour les commandes du micro et de la webcam :

::sample add-a-character-to-a-next-js-app--components-customavatarui-tsx

Pour d’autres composants, hooks et exemples, dont la section complète **Webcam & Screen Sharing**, consultez le [README du SDK React](https://github.com/runwayml/avatars-sdk-react/blob/main/README.md). Pour les **outils client** (appels d’outils d’interface) et les **outils serveur** (outils côté serveur avec valeur de retour), consultez [Appel d’outils](/characters/tools).

## Navigateurs pris en charge {#browser-support}

Le SDK Avatars utilise WebRTC pour la communication en temps réel :

| Navigateur | Version minimale |
| - | - |
| Chrome | 74+ |
| Firefox | 78+ |
| Safari | 14.1+ |
| Edge | 79+ |

Les utilisateurs doivent autoriser l’accès au micro lorsqu’ils y sont invités. L’accès à la webcam est requis si leur vidéo est activée.

### Vous n’utilisez pas React ? {#not-using-react}

La plupart des équipes utilisent **`@runwayml/avatars-react`** (ci-dessus). Avec Svelte, Vue ou du HTML simple, utilisez **`@runwayml/avatars`** : le même déroulement de session que dans ce guide ([configuration du serveur](#server-setup)), sans React.

::sample install-the-characters-packages--without-react

#### Démarrage rapide {#quick-start}

Votre route serveur reste la même. Dans le navigateur, `streamTo` effectue l’appel de récupération, rejoint le salon LiveKit et rattache la vidéo de l’avatar à un élément :

::sample add-a-character-without-react--main-ts

Utilisez **`connect({ credentials })`** pour obtenir d’abord une session sans interface, puis **`session.streamTo(element)`** une fois la cible vidéo disponible.

#### Exemples {#examples}

* [vanilla-js](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/vanilla-js) — une seule page HTML + Express
* [sveltekit](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/sveltekit) — `streamTo` dans un composant Svelte

Détail complet de l’API : [README de `@runwayml/avatars`](https://github.com/runwayml/avatars-sdk-react/tree/main/packages/core).
