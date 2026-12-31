---
title: Ferramentas de servidor
summary: Chamadas de ferramentas no servidor cujos valores de retorno voltam para a conversa, para que o personagem fale com base em dados reais.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/client-tools: Quando só a página precisa mudar
  - /characters/tools/reference: Limites e soluções
---

Conecte o personagem a dados e sistemas externos. As ferramentas de servidor permitem buscar dados atualizados, chamar APIs e consultar bancos de dados, e os resultados voltam para a conversa para que ele fale com base em informações reais.

Ao contrário das [ferramentas de cliente](/characters/tools/client-tools), as de servidor devolvem resultados ao LLM. Use-as quando precisar de autenticação no servidor, consultas a banco de dados ou qualquer dado que influencie o que o personagem dirá em seguida.

## Guia {#guide}

### 1. Declare as ferramentas ao criar a sessão {#1-declare-tools-at-session-creation}

No servidor, declare ferramentas `backend_rpc` ao criar a sessão:

::sample session-with-tools

### 2. Configure o handler de RPC {#2-set-up-the-rpc-handler}

Conecte o handler de RPC com [`@runwayml/avatars-node-rpc`](https://github.com/runwayml/avatars-node-rpc). Passe a chave de API e o ID da sessão: o pacote chama `/connect_backend` e entra na sala automaticamente:

::sample answer-a-character-s-server-tools--server-tools-ts

Se você já chamou `/connect_backend`, passe as credenciais obtidas:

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

### 3. Teste {#3-test-it}

Inicie uma conversa e pergunte algo como "Qual é o status do meu pedido 12345?" O handler será executado, e o personagem responderá com os dados retornados: "O seu pedido foi enviado! Ele deve chegar até 7 de maio."

Veja a lista completa de opções do handler no [README de `@runwayml/avatars-node-rpc`](https://github.com/runwayml/avatars-node-rpc#api).

## Tempo limite {#timeout}

As ferramentas de servidor aceitam um campo `timeoutSeconds`, que controla quanto tempo o personagem espera pela resposta do handler.

| Configuração | Valor |
| - | - |
| Padrão | **4 segundos** |
| Mínimo | 1 segundo |
| Máximo | 8 segundos |

Se o handler não responder dentro do tempo limite, a chamada é tratada como falha e o personagem continua a conversa sem o resultado.

Escolha um tempo limite que cubra a latência esperada do handler, com uma pequena folga. Se o backend precisar chamar APIs externas, considere aumentar o valor padrão:

::sample session-with-weather-tool

## Tratamento de erros {#error-handling}

Se um handler **lançar um erro**, a mensagem é enviada de volta ao worker para que o modelo reconheça a falha em vez de ficar parado até o tempo limite:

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

Outros pontos importantes:

* **Um handler por sessão** — a API permite uma única conexão RPC de backend por sessão. Uma segunda chamada a `/connect_backend` será rejeitada.
* **Desconexões** — se o handler se desconectar no meio da sessão, as chamadas RPC pendentes expiram. Use o callback `onDisconnected` para detectar isso.

## Como combinar com eventos de cliente {#combining-with-client-events}

Você pode usar ferramentas de servidor e [ferramentas de cliente](/characters/tools/client-tools) na mesma sessão. Declare os dois tipos no array `tools`:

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

No cliente, inscreva-se nos eventos de cliente como de costume. No servidor, conecte o handler de RPC das ferramentas de backend.

## Próximos passos {#next-steps}

- [Ferramentas de cliente](/characters/tools/client-tools): ferramentas sem retorno que controlam a UI — modais, navegação e ações de página.
- [Boas práticas](/characters/tools/best-practices): esquemas de parâmetros, limites e dicas de prompt para chamadas de ferramentas confiáveis.
- [Exemplo: clima via RPC](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-rpc-weather): assistente de clima com ferramentas de RPC do backend.
- [Referência do SDK](https://github.com/runwayml/avatars-node-rpc): documentação completa do handler de RPC para Node.
