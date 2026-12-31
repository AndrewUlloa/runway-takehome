---
title: Bonnes pratiques
summary: Rédiger des descriptions efficaces, définir les schémas de paramètres et formuler les prompts pour des appels d’outils fiables.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/client-tools: Outils sans retour qui pilotent votre interface : fenêtres modales, navigation et actions de page.
  - /characters/tools/server-tools: Outils exécutés sur votre serveur, dont les résultats alimentent la conversation.
---

Conseils pour écrire des définitions d’outils fiables, respecter les limites et déboguer en cas de problème.

## Rédiger des descriptions efficaces {#writing-effective-descriptions}

Le champ `description` des outils et des paramètres permet au modèle de décider **quand** appeler un outil et **quels arguments** transmettre. Des descriptions vagues entraînent des appels manqués ou incorrects.

```ts Précisez quand utiliser l’outil :
// ✅ Good — the model knows exactly when to call this
{
  name: 'check_order_status',
  description: 'Look up a customer order by ID when the user asks about delivery, tracking, or order updates. Returns the current status and estimated arrival date.',
}

// ❌ Bad — too vague for reliable invocation
{
  name: 'check_order_status',
  description: 'Checks orders',
}
```

```ts Précisez le format des paramètres :
// ✅ Good — tells the model what to extract from conversation
{
  type: 'string',
  name: 'order_id',
  description: 'The order ID mentioned by the user, typically in the format ORD-12345',
}

// ❌ Bad — leaves the model guessing
{
  type: 'string',
  name: 'id',
  description: 'The ID',
}
```

### Guider les appels avec la personnalité {#use-personality-to-guide-invocation}

Le champ `personality` de votre personnage peut contenir des instructions sur le moment et la façon d’utiliser les outils. C’est particulièrement utile lorsqu’il dispose de plusieurs outils et que vous voulez un comportement prévisible :

```ts TypeScript
await client.realtimeSessions.create({
  model: 'gwm1_avatars',
  avatar: { type: 'custom', avatarId },
  personality: `You are a helpful shopping assistant.

When the user asks about an order, use check_order_status to look up the details before answering.
When the user asks about products, use search_catalog to find relevant items.
Always confirm the order ID before looking it up.`,
  tools: [/* ... */],
});
```

## Référence des schémas de paramètres {#parameter-schema-reference}

Les outils acceptent un tableau `parameters` dont chaque entrée décrit un argument. Six types sont pris en charge :

### Types de base {#basic-types}

| Type | Description | Exemple de valeur |
| - | - | - |
| `string` | Valeur textuelle | `"ORD-12345"` |
| `integer` | Nombre entier | `42` |
| `number` | Nombre décimal | `3.14` |
| `boolean` | Vrai/faux | `true` |

Chaque paramètre exige `type`, `name` et `description`. Définissez `required: false` pour le rendre facultatif (`true` par défaut). Consultez la [référence de l’API](/api) pour le schéma complet.

### Chaîne avec enum {#string-with-enum}

Les paramètres de type chaîne peuvent inclure un `enum` pour restreindre les valeurs :

```ts TypeScript
{
  type: 'string',
  name: 'priority',
  description: 'Urgency level for the support ticket',
  enum: ['low', 'medium', 'high', 'critical'],
}
```

### Tableau {#array}

Les paramètres de type tableau précisent le type de chaque élément :

```ts TypeScript
{
  type: 'array',
  name: 'tags',
  description: 'Keywords to tag the support ticket with',
  items: { type: 'string' },
}
```

Les éléments d’un tableau peuvent être de type `string`, `integer`, `number` ou `boolean`.

### Objet {#object}

Les paramètres de type objet définissent des propriétés imbriquées, chacune suivant le même schéma qu’un paramètre de premier niveau :

```ts TypeScript
{
  type: 'object',
  name: 'address',
  description: 'Shipping address for the order',
  properties: [
    { type: 'string', name: 'street', description: 'Street address' },
    { type: 'string', name: 'city', description: 'City name' },
    { type: 'string', name: 'zip', description: 'ZIP or postal code' },
  ],
}
```

### Exemple complet {#complete-example}

Voici un outil combinant plusieurs types de paramètres :

::sample session-with-ticket-tool
