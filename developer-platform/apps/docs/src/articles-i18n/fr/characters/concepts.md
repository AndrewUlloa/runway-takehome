---
title: Concepts clés
summary: Comprenez les concepts clés de Runway Characters : avatars, sessions, configuration de la voix et architecture en temps réel. Consultez les transcriptions dans le portail développeur ou récupérez-les avec l’API des conversations.
type: concept
updated: 2026-12-30
related:
  - /characters/create-your-own: Créer un avatar
  - /characters/integration: Lancer une session depuis votre application
  - /characters/documents: Lui donner des connaissances
---

## Avatars et sessions {#avatars-and-sessions}

Pour développer avec l’API Characters, il est essentiel de bien distinguer les avatars des sessions.

Les **avatars** sont des personnalités persistantes, avec une apparence, une voix et un caractère définis. Définissez votre avatar avec une seule image de référence : tous les styles visuels conviennent, de l’humain photoréaliste à la mascotte animée ou au personnage de marque stylisé. Configurez la voix, la personnalité, la base de connaissances et les actions conversationnelles.

Les **sessions** sont des connexions WebRTC en direct pour converser en temps réel. Chaque session relie un utilisateur à un avatar pour une seule interaction. Une session dure 5 minutes au maximum.

## Cycle de vie d’une session {#session-lifecycle}

Une session passe par une série d’états définis :

```text Cycle de vie d’une session
                    ┌───────────┐
         ┌──────────┤ NOT_READY ├──────────┐
         │          └─────┬─────┘          │
         │                │                │
         ▼                ▼                ▼
     CANCELLED          READY           FAILED
                       ┌──┴──┐
                       │     │
                       ▼     ▼
                    RUNNING FAILED
                    ┌──┴──┐
                    │     │
                    ▼     ▼
                COMPLETED CANCELLED
```

| Statut | Description |
| - | - |
| `NOT_READY` | La session est en cours de préparation. Interrogez l’API jusqu’à ce qu’elle soit prête. |
| `READY` | La session est prête pour la connexion. La `sessionKey` est disponible. |
| `RUNNING` | La connexion WebRTC est active. La conversation est en cours. |
| `COMPLETED` | La session s’est terminée normalement à la fin de la conversation. |
| `FAILED` | La session a rencontré une erreur. Consultez le champ `failure` pour en savoir plus. |
| `CANCELLED` | La session a été explicitement annulée avant la fin. |

> [!NOTE] Récupération unique
> Les identifiants de session ne peuvent être récupérés qu’une fois. Si la connexion WebRTC échoue ensuite, vous devez créer une nouvelle session.

## Créer un personnage {#creating-a-character}

### Portail développeur {#developer-portal}

Le [portail développeur](/console/keys) offre une interface visuelle pour gérer les personnages :

1. Ouvrez l’onglet **Characters**
2. Cliquez sur **Create a Character**
3. Définissez votre personnage avec une seule image de référence
4. Configurez la voix, la personnalité, la base de connaissances et les actions conversationnelles
5. Prévisualisez et testez avant de déployer

Le portail permet aussi d’écouter les voix disponibles et d’accéder aux enregistrements des sessions.

> [!NOTE] Portail = API
> Tout ce que vous voyez dans le portail développeur est possible avec l’API. Le portail repose sur la même API publique que celle dont vous disposez.

### API {#api}

Créez et gérez des avatars par programmation pour des flux automatisés ou la génération dynamique d’avatars :

::sample support-avatar

Consultez la [référence de l’API](/api) pour la liste complète des points de terminaison de gestion des avatars.

## Personnalisation par appel {#per-call-overrides}

La `personality` et le `startScript` définis sur un avatar sont des **valeurs par défaut**. À la création d’une session, vous pouvez remplacer l’un ou l’autre pour adapter la conversation à un interlocuteur, sans modifier l’avatar lui-même.

Si vous omettez ces champs, les valeurs de l’avatar sont utilisées comme avant. La rétrocompatibilité avec les intégrations existantes est totale.

C’est utile pour transmettre à chaque appel un contexte dynamique propre à l’utilisateur. Par exemple, un même avatar de support peut saluer chaque interlocuteur par son nom et s’adapter aux détails de son compte :

::sample session-with-overrides

| Champ | Type | Description |
| - | - | - |
| `personality` | chaîne (facultatif) | Remplace le prompt système de l’avatar pour cette session. 10 000 caractères maximum. |
| `startScript` | chaîne (facultatif) | Remplace le message d’ouverture de l’avatar pour cette session. 2000 caractères maximum. |

> [!NOTE] Temps de préparation
> Les sessions créées avec une `personality` ou un `startScript` de remplacement peuvent mettre un peu plus de temps à atteindre l’état `READY` que celles qui utilisent les valeurs par défaut. Tenez-en compte dans votre logique d’interrogation.

## Conseils pour l’image de référence {#reference-image-guidelines}

Générez des avatars expressifs à partir d’une seule image, sans aucun ajustement de modèle. Pour de meilleurs résultats :

* **Tous les styles visuels conviennent** : humains photoréalistes, mascottes animées, personnages de marque stylisés
* Utilisez des images de haute qualité, bien éclairées
* Veillez à ce que le visage soit bien visible et centré
* Évitez les images avec plusieurs personnes ou des éléments gênants
* Format recommandé : 1088×704

## Configuration de la voix {#voice-configuration}

Configurez la voix de votre avatar avec les voix prédéfinies. Les avatars offrent toute l’expressivité d’une conversation, avec une élocution naturelle et la synchronisation labiale. Voici quelques exemples :

| ID de la voix | Nom | Style |
| - | - | - |
| `clara` | Clara | Douce, avenante |
| `victoria` | Victoria | Ferme, professionnelle |
| `vincent` | Vincent | Érudite, assurée |

```ts Node
voice: {
  type: 'runway-live-preset',
  presetId: 'clara',
}
```

```python Python
voice={
  'type': 'runway-live-preset',
  'preset_id': 'clara',
}
```

Écoutez toutes les voix disponibles dans le [portail développeur](/console/keys). Vous pouvez aussi [concevoir une voix personnalisée à partir d’un prompt textuel ou en cloner une à partir d’un échantillon audio](/characters/custom-voice).

## Transcriptions et enregistrements des conversations {#conversation-transcripts-and-recordings}

Une fois la conversation terminée, consultez la **transcription** dans le [portail développeur](/console/keys) en ouvrant votre personnage et en parcourant les conversations passées.

Si vous avez créé l’appel avec `POST /v1/realtime_sessions`, l’ID de session renvoyé est aussi l’ID de conversation à utiliser ensuite avec l’API des conversations. Autrement dit, le `sessionId` de la création devient le `conversationId` pour récupérer la transcription et l’enregistrement.

Pour récupérer ou exporter des transcriptions par programmation, appelez les points de terminaison des conversations de l’API publique (la structure des réponses et des exemples de SDK figurent dans la [référence de l’API](/api)) :

```text HTTP
GET /v1/avatars/{id}/conversations
GET /v1/avatars/{id}/conversations/{conversationId}
```

Le point de terminaison de liste permet de parcourir les sessions passées d’un personnage. Celui du détail d’une conversation renvoie la `transcript` complète et, si elle est disponible, une `recordingUrl` pour télécharger l’enregistrement.

::sample conversation-transcript

La `recordingUrl` est temporaire. Si elle a expiré, récupérez à nouveau la conversation pour obtenir une nouvelle URL de téléchargement.
