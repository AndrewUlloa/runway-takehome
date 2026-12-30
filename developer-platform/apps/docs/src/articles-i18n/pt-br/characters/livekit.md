---
outdated: true
title: LiveKit Agents
summary: Mantenha seu agente do LiveKit. A Runway adiciona um rosto que fala as palavras dele.
type: guide
updated: 2026-12-30
related:
  - /characters/elevenlabs: Use um agente da ElevenLabs
  - /characters/integration: Deixe a Runway conduzir a conversa
---

## Quem faz o quê {#who-does-what}

```states
# Seu agente
Escuta: Transforma fala em texto
Pensa: Decide o que dizer
Fala: Cria o som
# Runway
Mostra: Desenha o personagem no ritmo do som
```

Seu agente escolhe as palavras e a voz, então a personalidade e a voz definidas no personagem da Runway não são usadas.

## Antes de começar {#before-you-start}

Você precisa de uma [chave de API da Runway](/console/keys), um projeto ou servidor do [LiveKit](https://cloud.livekit.io) e uma chave para o modelo que seu agente usa. O exemplo usa o Google Gemini.

## Instalar o plugin {#install-the-plugin}

Para Python:

::sample install-the-characters-packages--livekit-python

Para Node.js:

::sample install-the-characters-packages--livekit-node-js

Depois coloque isto no arquivo `.env`:

::sample settings-for-the-characters-integrations--livekit-env

## Adicione o personagem {#add-the-character}

Em Python:

::sample use-a-character-in-a-livekit-agent--agent-worker-py

Em Node.js:

::sample use-a-character-in-a-livekit-agent--agent-worker-ts

Para usar seu próprio personagem, envie `avatar_id` em Python ou `avatarId` em Node.js no lugar da predefinição.

Teste no [Agents Playground](https://docs.livekit.io/agents/start/playground/) do LiveKit. O vídeo do personagem deve aparecer ao lado do som do seu agente.

## Avise quando ele não puder começar {#tell-people-when-it-cant-start}

O personagem pode não conseguir entrar, por exemplo quando seus créditos acabam. Os dois exemplos capturam esse erro. Envie também uma mensagem à sua página nesse ponto, para que ninguém espere um vídeo que não virá.

## Encerre a sessão {#end-the-session}

Você paga pelo tempo em que o personagem fica na sala. O plugin o encerra quando seu agente é desligado normalmente, então garanta que isso aconteça quando a pessoa sair.

Defina também `max_duration` em Python ou `maxDuration` em Node.js. Se seu agente parar de repente, a sessão termina nesse limite.

O [guia do plugin](https://docs.livekit.io/agents/models/avatar/plugins/runway/) do LiveKit lista todas as configurações.
