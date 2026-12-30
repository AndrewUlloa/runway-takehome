---
title: LiveKit Agents
summary: Use o Runway Characters como camada visual do seu próprio agente LiveKit. Você controla o pipeline de conversa (STT, LLM, TTS), e a Runway fornece o vídeo do avatar com sincronização labial.
type: guide
updated: 2026-12-30
related:
  - /characters/elevenlabs: Use um agente da ElevenLabs
  - /characters/integration: Deixe a Runway conduzir a conversa
---

Use o Runway Characters com o [LiveKit Agents](https://docs.livekit.io/agents/) para criar experiências de conversa totalmente personalizadas, controlando todo o pipeline. O seu agente cuida da conversão de fala em texto, do modelo de linguagem e da conversão de texto em fala. A Runway fornece a camada visual: entra áudio, sai vídeo do avatar.

## Antes de começar {#before-you-start}

Você vai precisar de:

* Uma [chave de API da Runway](/console/keys)
* Um projeto no [LiveKit Cloud](https://cloud.livekit.io) (ou um servidor LiveKit próprio)
* Uma [chave de API do Google Gemini](https://ai.google.dev/gemini-api/docs/api-key) (ou outro provedor de LLM/TTS)
* Um ID predefinido (por exemplo, `cat-character`) ou o ID de um avatar personalizado do [portal do desenvolvedor](/console/keys)

## Guia {#guide}

### 1. Instale o plugin {#1-install-the-plugin}

::sample install-the-characters-packages--livekit-python

::sample install-the-characters-packages--livekit-node-js

Defina o seguinte no seu arquivo `.env`:

::sample settings-for-the-characters-integrations--livekit-env

### 2. Adicione AvatarSession ao seu agente {#2-add-avatarsession-to-your-agent}

::sample use-a-character-in-a-livekit-agent--agent-worker-py

::sample use-a-character-in-a-livekit-agent--agent-worker-ts

Use `avatar_id` / `avatarId` em vez de `preset_id` / `presetId` para usar um personagem personalizado do [portal do desenvolvedor](/console/keys).

> [!NOTE] Observação
> O TTS do agente determina o que o avatar diz, então qualquer voz ou personalidade configurada no personagem da Runway é ignorada. A Runway recebe o áudio já sintetizado e sincroniza os lábios do personagem.

Veja a lista completa de parâmetros de `AvatarSession` no [guia do plugin da Runway para LiveKit](https://docs.livekit.io/agents/models/avatar/plugins/runway/).

### 3. Teste {#3-test-it}

Abra o [LiveKit Agents Playground](https://docs.livekit.io/agents/start/playground/) para testar o seu agente sem criar um frontend. Inicie uma conversa e verifique se a faixa de vídeo do avatar aparece junto com o áudio do agente.

## Encerre as sessões sem demora {#end-sessions-promptly}

A Runway cobra as sessões de personagens em tempo real enquanto o worker do avatar está ativo. O plugin cancela a sessão em tempo real durante o encerramento normal do job do LiveKit. Por isso, garanta que o encerramento do agente seja executado quando o usuário sair, o agente se desconectar ou o app terminar a conversa.

Defina `max_duration` / `maxDuration` (em segundos) no construtor de `AvatarSession` para limitar a duração da sessão. Se o job for encerrado à força antes da limpeza, a sessão da Runway pode continuar até esse limite.

## Trate os erros de inicialização {#handle-startup-errors}

`AvatarSession.start()` pode falhar antes de o personagem entrar na sala do LiveKit, por exemplo, se o projeto da Runway não tiver créditos suficientes ou se a solicitação de sessão for inválida. Capture os erros de inicialização no agente e envie uma mensagem ao frontend para que o usuário não espere indefinidamente pelo vídeo do avatar.

```python Python
try:
    await avatar.start(session, room=ctx.room)
except Exception as exc:
    print(f"failed to start Runway avatar: {exc}")
    raise
```

```ts Node
try {
  await avatar.start(session, ctx.room);
} catch (error) {
  console.error('failed to start Runway avatar', error);
  throw error;
}
```

## Saiba mais {#learn-more}

- [Guia do plugin da Runway para LiveKit](https://docs.livekit.io/agents/models/avatar/plugins/runway/): guia de integração do LiveKit para o plugin Runway Characters.
- [Documentação do LiveKit Agents](https://docs.livekit.io/agents/): referência completa do framework LiveKit Agents: modelos, plugins, gerenciamento de salas e implantação.
- [Agents Playground](https://docs.livekit.io/agents/start/playground/): teste o seu agente no navegador sem criar um frontend.
- [Código do plugin Python](https://github.com/livekit/agents/tree/main/livekit-plugins/livekit-plugins-runway): livekit-plugins-runway no monorepo livekit/agents.
- [Código do plugin Node](https://github.com/livekit/agents-js/tree/main/plugins/runway): @livekit/agents-plugin-runway no monorepo livekit/agents-js.
- [ElevenLabs Agents](/characters/elevenlabs): use o seu próprio agente da ElevenLabs em vez de um agente LiveKit.
