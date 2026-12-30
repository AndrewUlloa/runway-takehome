---
outdated: true
title: Ferramentas de servidor
summary: Deixe um personagem consultar algo no seu servidor e falar sobre a resposta.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/client-tools: Quando só a página precisa mudar
  - /characters/tools/reference: Limites e soluções
---

## Envie a ferramenta com a sessão {#send-the-tool-with-the-session}

::sample session-with-tools

## Responda no seu servidor {#answer-on-your-server}

Instale `@runwayml/avatars-node-rpc`. Ele entra na chamada e roda sua função sempre que o personagem usa a ferramenta.

```sh Terminal
npm install @runwayml/avatars-node-rpc
```

::sample answer-a-character-s-server-tools--server-tools-ts

Inicie-o quando a sessão estiver `READY` ou `RUNNING`. Depois comece uma chamada e pergunte onde está um pedido. O personagem diz o que sua função retornou.

> [!WARNING] Verifique o que pedem a você
> Os valores vêm de uma conversa, então trate-os como qualquer entrada externa. Verifique se a pessoa pode ver o pedido antes de retorná-lo.

## Defina o limite de tempo {#set-the-time-limit}

O personagem espera 4 segundos por uma resposta. Você pode definir `timeoutSeconds` de 1 a 8.

::sample session-with-weather-tool

Se sua função demorar mais, a chamada continua sem a resposta. Para consultas lentas, busque os dados antes da chamada ou guarde uma cópia.

## Quando algo dá errado {#when-something-goes-wrong}

| | |
| --- | --- |
| Sua função gera um erro | O personagem ouve a mensagem, então escreva uma que ele possa repetir a uma pessoa |
| Seu servidor sai da chamada | As ferramentas param de responder e o tempo delas acaba. `onDisconnected` avisa você. |
| Um segundo servidor tenta entrar | Ele é recusado. Cada sessão aceita um. |

## Use também ferramentas de cliente {#use-client-tools-too}

Coloque os dois tipos na mesma lista `tools`. Escute as ferramentas de cliente no navegador e responda às de servidor aqui. A última versão [deste arquivo](/characters/tools/client-tools#send-them-with-the-session) mostra como.
