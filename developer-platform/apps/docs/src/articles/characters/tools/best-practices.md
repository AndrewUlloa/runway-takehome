---
title: Best practices
summary: Writing effective descriptions, parameter schemas, and prompting tips for reliable tool calls.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/client-tools: Fire-and-forget tools that drive your UI — modals, navigation, and Page Actions.
  - /characters/tools/server-tools: Tools executed on your server whose results feed back into the conversation.
---

Tips for writing reliable tool definitions, staying within limits, and debugging when things go wrong.

## Writing effective descriptions

The `description` field on both tools and parameters is how the model decides **when** to invoke a tool and **what arguments** to pass. Vague descriptions lead to missed or incorrect invocations.

```ts Be specific about when the tool should be used:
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

```ts Be specific about parameter formats:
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

### Use personality to guide invocation

Your Character's `personality` field can include instructions about when and how to use tools. This is especially useful when the Character has multiple tools and you want predictable behavior:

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

## Parameter schema reference

Tools accept a `parameters` array where each entry describes one argument. Six types are supported:

### Basic types

| Type | Description | Example value |
| - | - | - |
| `string` | Text value | `"ORD-12345"` |
| `integer` | Whole number | `42` |
| `number` | Decimal number | `3.14` |
| `boolean` | True/false | `true` |

Each parameter requires a `type`, `name`, and `description`. Set `required: false` to make a parameter optional (defaults to `true`). See the [API reference](/api) for the full schema.

### String with enum

String parameters can include an `enum` to restrict values:

```ts TypeScript
{
  type: 'string',
  name: 'priority',
  description: 'Urgency level for the support ticket',
  enum: ['low', 'medium', 'high', 'critical'],
}
```

### Array

Array parameters specify the type of each element:

```ts TypeScript
{
  type: 'array',
  name: 'tags',
  description: 'Keywords to tag the support ticket with',
  items: { type: 'string' },
}
```

Array items can be `string`, `integer`, `number`, or `boolean`.

### Object

Object parameters define nested properties — each one follows the same schema as a top-level parameter:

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

### Complete example

Here's a tool with a mix of parameter types:

::sample session-with-ticket-tool
