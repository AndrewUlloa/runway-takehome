---
outdated: true
title: ElevenLabs Agents
summary: Mantenha seu agente da ElevenLabs. A Runway adiciona um rosto que fala as palavras dele.
type: guide
updated: 2026-12-30
related:
  - /characters/livekit: Use um agente do LiveKit
  - /characters/create-your-own: Crie o personagem primeiro
---

## Quem faz o quê {#who-does-what}

A ElevenLabs escuta, decide o que dizer e cria o som. A Runway desenha seu personagem no mesmo ritmo. O navegador só fala com a Runway.

## Antes de começar {#before-you-start}

- [Uma chave de API da Runway](/console/keys)
- [Seu próprio personagem](/characters/create-your-own), no mesmo projeto da chave
- Uma chave de API da ElevenLabs que possa ler seus agentes
- Um agente da ElevenLabs com o áudio de entrada definido como **PCM 16000Hz** em **Advanced**

Coloque isto no seu servidor:

::sample settings-for-the-characters-integrations--elevenlabs-env

> [!WARNING] Guarde as duas chaves no servidor
> O navegador não precisa de nenhuma delas.

## Instale os pacotes {#install-the-packages}

::sample install-the-characters-packages--elevenlabs

## Adicione a rota do servidor {#add-the-server-route}

`createElevenLabsSession` pede um link assinado à ElevenLabs, cria a sessão da Runway e espera ela ficar pronta.

::sample use-an-elevenlabs-agent-as-the-voice--app-api-avatar-connect-route-ts

Não envie `personality`, `startScript` nem `tools`. Seu agente da ElevenLabs decide tudo isso, e a requisição falha se você enviar.

## Mostre a chamada {#show-the-call}

Passe o que a rota retornou para `AvatarCall`:

::sample use-an-elevenlabs-agent-as-the-voice--components-conversation-tsx

Inicie uma chamada e fale. Seu agente responde, e os lábios do personagem acompanham.

Você paga pelo tempo em que o personagem fica na chamada, então encerre-a quando a pessoa sair.

## Se não funcionar {#if-it-doesnt-work}

| | |
| --- | --- |
| `404`, o avatar não foi encontrado | O personagem e a chave são de projetos diferentes |
| `401` | Confira sua chave em [Chaves de API](/console/keys) |
| A sessão continua `NOT_READY` | Encerre-a e tente de novo |
| O personagem está mudo | Defina o áudio de entrada do agente como PCM 16000Hz |
| `personality` não pode ser usado | Tire `personality`, `startScript` e `tools` da requisição |
| A ElevenLabs recusa o link | Confira a chave da ElevenLabs, o ID do agente e a permissão da chave |
