---
title: Outils serveur
summary: Des appels d’outils côté serveur dont les valeurs de retour alimentent la conversation, pour que le personnage s’appuie sur des données réelles.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/client-tools: Quand seule la page doit changer
  - /characters/tools/reference: Limites et solutions
---

Connectez votre personnage à des données et systèmes externes. Les outils serveur lui permettent de récupérer des données en direct, d’appeler des API et d’interroger des bases de données ; les résultats alimentent la conversation pour qu’il s’appuie sur des informations réelles.

Contrairement aux [outils client](/characters/tools/client-tools), les outils serveur renvoient leurs résultats au LLM. Utilisez-les pour une authentification côté serveur, des recherches en base de données ou toute donnée qui influence ce que dit ensuite le personnage.

## Guide {#guide}

### 1. Déclarer les outils à la création de la session {#1-declare-tools-at-session-creation}

Sur votre serveur, déclarez les outils `backend_rpc` lors de la création de la session :

::sample session-with-tools

### 2. Configurer le gestionnaire RPC {#2-set-up-the-rpc-handler}

Connectez le gestionnaire RPC avec [`@runwayml/avatars-node-rpc`](https://github.com/runwayml/avatars-node-rpc). Transmettez votre clé API et l’ID de session : le package appelle `/connect_backend` et rejoint le salon automatiquement :

::sample answer-a-character-s-server-tools--server-tools-ts

Si vous avez déjà appelé `/connect_backend` vous-même, transmettez plutôt les identifiants obtenus :

```ts TypeScript
const handler = await createRpcHandler({
  credentials: {
    url: 'wss://livekit.example.com',
    token: '<jwt>',
    roomName: '<room-name>',
  },
  tools: {
    check_order_status: async (args) => {
      const order = await db.orders.find(String(args.order_id));
      return { status: order.status, eta: order.eta };
    },
  },
});
```

### 3. Tester {#3-test-it}

Lancez une conversation et demandez par exemple « Où en est ma commande 12345 ? ». Votre gestionnaire se déclenche et le personnage répond avec les données renvoyées : « Votre commande a été expédiée ! Elle devrait arriver d’ici le 7 mai. »

Consultez le [README de `@runwayml/avatars-node-rpc`](https://github.com/runwayml/avatars-node-rpc#api) pour la liste complète des options.

## Délai d’expiration {#timeout}

Les outils serveur acceptent un champ `timeoutSeconds`, qui définit la durée pendant laquelle le personnage attend la réponse de votre gestionnaire.

| Réglage | Valeur |
| - | - |
| Par défaut | **4 secondes** |
| Minimum | 1 seconde |
| Maximum | 8 secondes |

Si votre gestionnaire ne répond pas à temps, l’appel est considéré comme échoué et le personnage poursuit la conversation sans le résultat.

Choisissez un délai qui couvre la latence prévue de votre gestionnaire, avec une petite marge. Si votre backend appelle des API externes, envisagez de dépasser la valeur par défaut :

::sample session-with-weather-tool

## Gestion des erreurs {#error-handling}

Si un gestionnaire d’outil **lève une erreur**, le message est renvoyé au worker : le modèle peut ainsi signaler l’échec au lieu d’attendre l’expiration du délai.

```ts TypeScript
tools: {
  check_order_status: async (args) => {
    const order = await db.orders.find(String(args.order_id));
    if (!order) {
      throw new Error('Order not found');
    }
    return { status: order.status, eta: order.eta };
  },
},
```

Autres points à connaître :

* **Un gestionnaire par session** — l’API impose une seule connexion RPC backend par session. Un second appel à `/connect_backend` est refusé.
* **Gestion des déconnexions** — si le gestionnaire se déconnecte en cours de session, les appels RPC en attente expirent. Utilisez le callback `onDisconnected` pour le détecter.

## Combiner avec les événements client {#combining-with-client-events}

Vous pouvez utiliser des outils serveur et des [outils client](/characters/tools/client-tools) dans la même session. Déclarez les deux types dans le tableau `tools` :

```ts TypeScript
import { openModalTool } from '@/lib/tools';

await client.realtimeSessions.create({
  model: 'gwm1_avatars',
  avatar: { type: 'custom', avatarId },
  tools: [
    openModalTool,
    {
      type: 'backend_rpc',
      name: 'check_order_status',
      description: 'Look up a customer order',
      parameters: [
        { type: 'string', name: 'order_id', description: 'The order ID' },
      ],
    },
  ],
});
```

Côté client, abonnez-vous aux événements client comme d’habitude. Côté serveur, connectez le gestionnaire RPC pour les outils backend.

## Étapes suivantes {#next-steps}

- [Outils client](/characters/tools/client-tools) : outils sans retour qui pilotent votre interface — fenêtres modales, navigation et actions de page.
- [Bonnes pratiques](/characters/tools/best-practices) : schémas de paramètres, limites et conseils de prompt pour des appels d’outils fiables.
- [Exemple : météo en RPC](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-rpc-weather) : un assistant météo utilisant des outils RPC backend.
- [Référence du SDK](https://github.com/runwayml/avatars-node-rpc) : documentation complète du gestionnaire RPC pour Node.
