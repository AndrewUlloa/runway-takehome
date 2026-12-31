---
title: Server tools
summary: Server-side tool calls whose return values feed back into the conversation, letting the Character speak from real data.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/client-tools: When only the page has to change
  - /characters/tools/reference: Limits and fixes
---

Connect your Character to external data and systems. Server tools let the Character fetch live data, call APIs, and query databases — with results that feed back into the conversation so it can speak from real information.

Unlike [client tools](/characters/tools/client-tools), server tools return results to the LLM. Use them when you need server-side auth, database lookups, or any data that shapes what the Character says next.

## Guide

### 1. Declare tools at session creation

On your server, declare `backend_rpc` tools when creating the Session:

::sample session-with-tools

### 2. Set up the RPC handler

Connect the RPC handler using [`@runwayml/avatars-node-rpc`](https://github.com/runwayml/avatars-node-rpc). Pass your API key and session ID — the package calls `/connect_backend` and joins the room automatically:

::sample answer-a-character-s-server-tools--server-tools-ts

If you've already called `/connect_backend` yourself, pass pre-fetched credentials instead:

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

### 3. Test it

Start a conversation and ask something like "What's the status of my order 12345?" Your handler should fire, and the Character will respond with the returned data: "Your order has shipped! It should arrive by May 7th."

For the full list of handler options, see the [`@runwayml/avatars-node-rpc` README](https://github.com/runwayml/avatars-node-rpc#api).

## Timeout

Server tools accept a `timeoutSeconds` field that controls how long the Character waits for your handler to respond.

| Setting | Value |
| - | - |
| Default | **4 seconds** |
| Minimum | 1 second |
| Maximum | 8 seconds |

If your handler doesn't respond within the timeout, the tool call is treated as failed and the Character continues the conversation without the result.

Choose a timeout that covers your expected handler latency with a small buffer. If your backend needs to make external API calls, consider increasing from the default:

::sample session-with-weather-tool

## Error handling

If a tool handler **throws an error**, the error message is sent back to the worker so the model can acknowledge the failure instead of hanging until timeout:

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

Other things to know:

* **One handler per session** — the API enforces a single backend RPC connection per Session. Attempting a second `/connect_backend` call will be rejected.
* **Disconnect handling** — if the handler disconnects mid-session, pending RPC calls will time out. Use the `onDisconnected` callback to detect this.

## Combining with client events

You can use both server tools and [client tools](/characters/tools/client-tools) in the same Session. Declare both tool types in the `tools` array:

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

On the client, subscribe to client events as usual. On the server, connect the RPC handler for the backend tools.

## Next steps

- [Client tools](/characters/tools/client-tools): Fire-and-forget tools that drive your UI — modals, navigation, and Page Actions.
- [Best practices](/characters/tools/best-practices): Parameter schemas, limits, and prompting tips for reliable tool calls.
- [Example: RPC weather](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-rpc-weather): Weather assistant using backend RPC tools.
- [SDK reference](https://github.com/runwayml/avatars-node-rpc): Complete documentation for the Node RPC handler.
