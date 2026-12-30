---
outdated: true
title: Câmera e tela
summary: Deixe um personagem ver a câmera ou a tela da pessoa e falar sobre o que está lá.
type: guide
updated: 2026-12-30
related:
  - /characters/integration: Configure a chamada primeiro
  - /characters/troubleshooting: Quando o navegador não pergunta
---

## Para que serve {#what-you-can-use-it-for}

Um personagem pode ajudar com um app, comentar um design, ver slides com alguém ou jogar com cartas sobre a mesa.

> [!NOTE] Confira a voz primeiro
> Isto funciona com vozes prontas. Um personagem com [voz personalizada](/characters/custom-voice) não vê câmera nem tela.

## Escolha o que a chamada mostra {#choose-what-the-call-shows}

A câmera fica ligada quando a chamada começa, assim que a pessoa permite. Defina `video` como `false` para deixá-la desligada. Adicione `showScreenShare` para dar às pessoas um botão de compartilhar a tela.

::sample choose-what-the-call-shows--components-calls-tsx

| | |
| --- | --- |
| `AvatarVideo` | O personagem |
| `UserVideo` | A câmera da própria pessoa |
| `ScreenShareVideo` | A tela compartilhada |
| `ControlBar` | Os botões, com um jeito rápido de parar de compartilhar |

## Peça a tela antes da chamada {#ask-for-the-screen-before-the-call}

Os navegadores perguntam antes de compartilhar uma tela. Para fazer isso primeiro, obtenha a tela você mesmo e passe-a como `initialScreenStream`.

::sample choose-what-the-call-shows--components-screensharecall-tsx

Se a pessoa disser não, o navegador gera um erro. Capture-o e ofereça a chamada sem a tela.

## Adicione seus próprios botões {#add-your-own-buttons}

`useLocalMedia` liga e desliga o microfone, a câmera e a tela pelos seus próprios botões. [Crie uma integração](/characters/integration#design-it-yourself) tem um exemplo.
