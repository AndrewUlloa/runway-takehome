---
outdated: true
title: Ferramentas de cliente
summary: Deixe um personagem abrir uma janela, ir a uma página ou apontar para algo no navegador.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/server-tools: Quando o personagem precisa de uma resposta
  - /characters/tools/best-practices: Escreva uma boa descrição
---

## Descreva suas ferramentas {#describe-your-tools}

Dê a cada ferramenta um nome, uma descrição e os valores de que ela precisa. A descrição diz ao personagem quando usá-la.

::sample let-a-character-act-on-the-page--lib-tools-ts

Com um esquema como este, uma chamada com valores errados é ignorada e não quebra sua página.

## Envie-as com a sessão {#send-them-with-the-session}

::sample let-a-character-act-on-the-page--lib-create-session-ts

Este arquivo tem quatro versões. Use a que serve para você: suas próprias ferramentas, as ações de página da Runway, as duas, ou uma ferramenta de cliente com uma de servidor.

## Reaja na página {#react-in-the-page}

Coloque isto dentro de `AvatarCall`, `AvatarProvider` ou `AvatarSession`. `useClientEvent` escuta uma ferramenta, e `useClientEvents` escuta todas.

::sample let-a-character-act-on-the-page--components-toolhandlers-tsx

Inicie uma chamada e pergunte sobre algo que a ferramenta cobre. A janela abre enquanto o personagem continua falando.

## Use as ações de página prontas {#use-the-ready-made-page-actions}

Você não precisa escrever ferramentas para as ações mais comuns. Envie `pageActionTools` com a sessão e adicione `PageActions` à chamada.

::sample let-a-character-act-on-the-page--components-pageactionscall-tsx

| | |
| --- | --- |
| `click` | Clica na parte da página |
| `scroll_to` | Rola até ela |
| `highlight` | Desenha um contorno em volta dela por um momento |

O personagem encontra cada parte pelo `id` ou pelo `data-avatar-target`:

::sample let-a-character-act-on-the-page--page-targets-html

> [!WARNING] Escolha em que ele pode clicar
> Um personagem pode ouvir errado. Não marque como alvo um botão que paga, exclui ou envia algo, a menos que a página peça confirmação à pessoa.
