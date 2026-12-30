---
outdated: true
title: Reunião por vídeo
summary: Leve um personagem para uma chamada do Zoom, Google Meet ou Microsoft Teams.
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: Crie um personagem para suas reuniões
  - /guides/api-keys: Limite, troque ou desative uma chave
---

## Antes de começar {#before-you-start}

Você precisa de [créditos](/console/billing), [uma chave de API](/console/keys) e o link da reunião. A Runway tem um app de exemplo, o [Characters Meet](https://runway-characters-meet-production.up.railway.app/), que faz o resto.

> [!WARNING] Use uma chave só para isto
> O app guarda sua chave no navegador. Crie uma chave separada e desative-a quando terminar.

## Envie um personagem {#send-a-character}

1. Abra o [Characters Meet](https://runway-characters-meet-production.up.railway.app/) e cole sua chave.
2. Cole o link da reunião.
3. Escolha um personagem pronto. Para usar o seu, escolha **Custom** e cole o ID dele.
4. Escolha **Send Character to Meeting**.

O personagem entra como qualquer pessoa, em geral em cerca de 5 segundos. Ele ouve a reunião, vê o vídeo e os nomes nele e responde em voz alta.

## Escreva para uma reunião {#write-for-a-meeting}

Uma reunião tem várias pessoas, então diga ao personagem quando ficar em silêncio.

```text Personalidade
You are Noor, a guest in a team meeting.
Say hello once, in one sentence, when you join.
After that, speak only when someone says your name or asks you a question.
Use people's names when you can see them. Keep answers under 30 seconds.
If two people talk at once, wait.
```

## Silencie ou saia {#mute-or-leave}

Use os controles do app para silenciar o personagem ou encerrar a sessão dele. Encerrar a sessão o tira da reunião e interrompe a cobrança.

Avise todos na reunião que há um personagem ali e que ele pode vê-los e ouvi-los.

## Crie o seu {#build-your-own}

O [código do app de exemplo](https://github.com/runwayml/runway-characters-meet) é público, então você pode começar por ele.
