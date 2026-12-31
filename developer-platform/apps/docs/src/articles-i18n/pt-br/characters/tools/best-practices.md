---
title: Boas práticas
summary: Descrições eficazes, esquemas de parâmetros e dicas de prompt para chamadas de ferramentas confiáveis.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/client-tools: Ferramentas sem retorno que controlam a UI: modais, navegação e ações de página.
  - /characters/tools/server-tools: Ferramentas executadas no seu servidor cujos resultados voltam para a conversa.
---

Dicas para escrever definições de ferramentas confiáveis, respeitar os limites e depurar problemas.

## Como escrever descrições eficazes {#writing-effective-descriptions}

É pelo campo `description` das ferramentas e dos parâmetros que o modelo decide **quando** chamar uma ferramenta e **quais argumentos** passar. Descrições vagas levam a chamadas perdidas ou incorretas.

```ts Seja específico sobre quando usar a ferramenta:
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

```ts Seja específico sobre o formato dos parâmetros:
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

### Use a personalidade para orientar as chamadas {#use-personality-to-guide-invocation}

O campo `personality` do personagem pode incluir instruções sobre quando e como usar as ferramentas. Isso é especialmente útil quando há várias ferramentas e você quer um comportamento previsível:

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

## Referência do esquema de parâmetros {#parameter-schema-reference}

As ferramentas aceitam um array `parameters` em que cada item descreve um argumento. Há seis tipos disponíveis:

### Tipos básicos {#basic-types}

| Tipo | Descrição | Valor de exemplo |
| - | - | - |
| `string` | Valor de texto | `"ORD-12345"` |
| `integer` | Número inteiro | `42` |
| `number` | Número decimal | `3.14` |
| `boolean` | Verdadeiro/falso | `true` |

Cada parâmetro exige `type`, `name` e `description`. Defina `required: false` para torná-lo opcional (o padrão é `true`). Veja o esquema completo na [referência da API](/api).

### String com enum {#string-with-enum}

Parâmetros de string podem incluir um `enum` para restringir os valores:

```ts TypeScript
{
  type: 'string',
  name: 'priority',
  description: 'Urgency level for the support ticket',
  enum: ['low', 'medium', 'high', 'critical'],
}
```

### Array {#array}

Parâmetros de array especificam o tipo de cada elemento:

```ts TypeScript
{
  type: 'array',
  name: 'tags',
  description: 'Keywords to tag the support ticket with',
  items: { type: 'string' },
}
```

Os itens do array podem ser `string`, `integer`, `number` ou `boolean`.

### Objeto {#object}

Parâmetros de objeto definem propriedades aninhadas, cada uma com o mesmo esquema de um parâmetro de nível superior:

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

### Exemplo completo {#complete-example}

Veja uma ferramenta que combina vários tipos de parâmetros:

::sample session-with-ticket-tool
