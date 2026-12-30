---
title: Référence
summary: Limites, historique des appels d’outils avec l’API Conversations et dépannage.
type: reference
updated: 2026-12-30
related:
  - /characters/tools/best-practices: Écrire des outils qui fonctionnent à chaque fois
  - /characters/troubleshooting: Corriger l’appel lui-même
---

## Limites {#limits}

| Ressource | Limite |
| - | - |
| Outils par session | 20 |
| Paramètres par outil | 20 |
| Longueur du nom d’un outil | De 1 à 64 caractères |
| Format du nom d’un outil | `^[a-zA-Z_][a-zA-Z0-9_]*$` |
| Noms des outils | Doivent être uniques dans une session |
| Longueur de la description | De 1 à 1024 caractères |
| Valeurs d’enum par paramètre de type chaîne | 20 |
| Longueur d’une valeur d’enum | 64 caractères |
| Propriétés imbriquées par objet | 20 |
| Délai d’expiration du RPC backend | De 1 à 8 secondes (4 par défaut) |
| Gestionnaires RPC backend par session | 1 |

## Lire l’historique des appels d’outils {#reading-tool-call-history}

Une fois la session terminée, vous pouvez relire l’historique des appels d’outils avec l’[API Conversations](/api/list-conversations).

Le point de terminaison de liste inclut un indicateur `hasTools` pour chaque conversation :

::sample conversation-list

Le point de terminaison de détail inclut la transcription complète, avec les appels d’outils et leurs résultats :

```bash Terminal
curl https://api.dev.runwayml.com/v1/avatar_conversations/conv_123 \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

La réponse comprend :

* **`tools`** — les outils configurés pour la session (type, nom, description)
* **`transcript`** — chaque entrée peut inclure :
  * `toolCalls` — appels d’outils lors des tours de l’assistant : `{ id, name, arguments }`
  * `toolResults` — résultats renvoyés : `{ id, name, result, error, durationMs }`
  * `content` — peut valoir `null` pour les tours où le personnage a utilisé un outil sans parler

Exemple d’entrée de transcription avec un appel d’outil :

::sample tool-call-history

## Dépannage {#troubleshooting}

### L’outil n’est pas appelé {#tool-not-being-invoked}

Précisez le déclencheur dans la description (« lorsque l’utilisateur demande... »). Vous pouvez aussi indiquer dans le champ `personality` du personnage quand utiliser chaque outil.

### Le RPC backend expire {#backend-rpc-timing-out}

Le délai par défaut est de 4 secondes. Augmentez `timeoutSeconds` (8 au maximum) si votre gestionnaire appelle des API externes. S’il est toujours plus long, envisagez un préchargement ou une mise en cache.

### Le gestionnaire backend ne se connecte pas {#backend-handler-not-connecting}

Vérifiez que `RUNWAYML_API_SECRET` est correctement défini. La session doit être à l’état `READY` ou `RUNNING` pour que le gestionnaire puisse se connecter. Un seul gestionnaire backend peut se connecter par session.

### Les événements d’outils client n’arrivent pas {#client-tool-events-not-arriving}

Vérifiez que vous vous abonnez à l’intérieur d’un composant `AvatarCall`, `AvatarProvider` ou `AvatarSession`. Cherchez d’éventuelles erreurs de canal de données WebRTC dans la console du navigateur.

### Arguments inattendus {#unexpected-arguments}

Utilisez la validation Standard Schema (Zod) avec `clientTool` pour détecter les arguments mal formés à l’exécution. Pour le RPC backend, validez `args` dans votre gestionnaire et levez des erreurs explicites.
