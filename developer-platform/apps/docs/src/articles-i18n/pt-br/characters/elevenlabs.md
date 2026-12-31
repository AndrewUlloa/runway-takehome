---
title: ElevenLabs Agents
summary: Use o Runway Characters como camada visual do seu agente da ElevenLabs. Você controla STT, LLM e TTS na ElevenLabs, e a Runway renderiza o vídeo do personagem com sincronização labial.
type: guide
updated: 2026-12-30
related:
  - /characters/livekit: Use um agente do LiveKit
  - /characters/create-your-own: Crie o personagem primeiro
---

Use o Runway Characters com um [agente da ElevenLabs](https://elevenlabs.io/docs/eleven-agents/overview) quando você já tiver um e quiser que um personagem personalizado o represente. A ElevenLabs cuida do reconhecimento de fala, do raciocínio e da conversão de texto em fala; a Runway sincroniza os lábios do personagem com esse áudio via WebRTC e não executa um modelo de conversa próprio na sessão.

## Antes de começar {#before-you-start}

Você vai precisar de:

* Uma [chave de API da Runway](/console/keys)
* Um **personagem personalizado** que pertença à sua chave de API e esteja pronto para uso
* Uma [chave de API da ElevenLabs](https://elevenlabs.io/app/settings/api-keys) com permissão de leitura do ElevenAgents
* Um [agente da ElevenLabs](https://elevenlabs.io/app/agents/agents) com **Advanced → User input audio format → PCM 16000Hz**

Defina estas variáveis de ambiente no servidor (veja o [exemplo em Next.js](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs) para um `.env.example` completo):

::sample settings-for-the-characters-integrations--elevenlabs-env

> [!NOTE] Somente no servidor
> Mantenha o segredo da API da Runway e a chave da ElevenLabs no servidor. O navegador usa apenas o SDK do Characters para WebRTC: sem SDK da ElevenLabs, e a URL WebSocket assinada nunca chega ao cliente.

## Guia {#guide}

### 1. Instale o SDK do Characters {#1-install-the-characters-sdk}

::sample install-the-characters-packages--elevenlabs

Auxiliares de servidor como `createElevenLabsSession` ficam em `@runwayml/avatars/api`. O pacote React também os reexporta por conveniência, mas a sua rota de API deve importar do pacote principal.

### 2. Crie uma rota no servidor {#2-create-a-server-route}

`createElevenLabsSession`, de `@runwayml/avatars/api`, obtém uma [URL assinada da ElevenLabs](https://elevenlabs.io/docs/eleven-agents/customization/authentication), cria uma sessão da Runway com `integration: { type: "elevenlabs", signedUrl }`, consulta até `READY` e retorna `sessionId`, `sessionKey`, `avatarId` e `baseUrl` para o `AvatarCall`.

::sample use-an-elevenlabs-agent-as-the-voice--app-api-avatar-connect-route-ts

Também é exportado de `@runwayml/avatars-react/api`, caso você dependa apenas do pacote React.

> [!NOTE] Restrições na criação da sessão
> Use um `avatarId` personalizado que a sua chave possa acessar. Não passe `personality`, `startScript` nem `tools`: o agente da ElevenLabs controla a configuração da conversa.

Sem o SDK, execute as mesmas três etapas manualmente: obtenha a URL assinada, crie a sessão e consulte até ficar pronta. Veja os padrões do ciclo de vida da sessão em [Como criar a sua integração](/characters/integration).

### 3. Conecte a partir do cliente {#3-connect-from-the-client}

Passe o JSON da sua rota de conexão para `AvatarCall`:

::sample use-an-elevenlabs-agent-as-the-voice--components-conversation-tsx

`createElevenLabsSession` devolve `avatarId` e `baseUrl` para que você possa encaminhar a resposta do servidor sem recriar esses campos.

### 4. Teste {#4-test-it}

Acione a rota de conexão e confirme que o vídeo do personagem aparece enquanto o agente da ElevenLabs responde. O áudio do microfone segue Runway → worker → ElevenLabs; na volta, o áudio do agente conduz a sincronização labial.

App completo e funcional: [exemplo Next.js + ElevenLabs](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs).

## Encerre as sessões sem demora {#end-sessions-promptly}

A Runway cobra as sessões de personagens em tempo real enquanto o worker do personagem está ativo. Encerre as chamadas com `onEnd` do `AvatarCall` e trate os erros na rota de conexão para não deixar sessões em execução.

## Solução de problemas {#troubleshooting}

| Sintoma | Correção |
| - | - |
| `404 Could not find Avatar` | Use um ID de personagem da mesma chave de API (veja [Avatares personalizados](/characters/create-your-own)) |
| `401` ou chave de API inativa | Verifique a sua chave de API da Runway no [portal do desenvolvedor](/console/keys) |
| Sessão parada em `NOT_READY` | Tente de novo; confirme que a integração da ElevenLabs está implantada no seu ambiente |
| Agente mudo / sem áudio | Defina o formato de entrada **PCM 16000Hz** no agente da ElevenLabs |
| `personality… cannot be used with integration` | Remova `personality`, `startScript` e `tools` da solicitação de criação da sessão |
| Falha na URL assinada da ElevenLabs | Verifique `xi-api-key`, o ID do agente e a permissão de leitura do ElevenAgents |

Veja em [Solução de problemas](/characters/troubleshooting) como depurar o SDK do Characters em geral.

## Saiba mais {#learn-more}

- [Exemplo Next.js + ElevenLabs](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs): app completo e funcional com createElevenLabsSession e AvatarCall.
- [Autenticação de agentes da ElevenLabs](https://elevenlabs.io/docs/eleven-agents/customization/authentication): URLs assinadas e tratamento de chaves de API no servidor para agentes da ElevenLabs.
- [LiveKit Agents](/characters/livekit): use o seu próprio agente com o LiveKit em vez da ElevenLabs.
- [Como criar a sua integração](/characters/integration): sessões padrão gerenciadas pela Runway e padrões de UI personalizada em React.
