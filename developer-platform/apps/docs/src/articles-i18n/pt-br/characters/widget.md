---
outdated: true
title: Widget incorporado
summary: Adicione um personagem a qualquer página com uma linha de código. Você não precisa de servidor.
type: guide
updated: 2026-12-30
related:
  - /characters/integration: Crie sua própria chamada
  - /characters/create-your-own: Crie o personagem primeiro
---

## O widget serve para você? {#is-the-widget-right-for-you}

| Widget | [Sua própria integração](/characters/integration) |
| --- | --- | --- |
| O que você adiciona | Uma tag script | Uma rota de servidor e um componente |
| Precisa de servidor | Não | Sim |
| Design | Configurações no portal do desenvolvedor | O que você quiser |
| Bom para | Páginas de marketing e ajuda | Apps |

## Configure {#set-it-up}

1. No portal do desenvolvedor, abra seu personagem e depois a aba **Embed**.
2. Em **Allowed origins**, adicione o endereço do seu site. Adicione também `http://localhost:3000` se testar no seu computador.
3. Defina os limites e a aparência e confira na prévia.
4. Copie a tag script. Ela tem sua própria chave pública.
5. Cole-a na sua página, logo antes de `</body>`.

::sample add-the-widget-to-a-site--widget-html

Recarregue a página. Um botão aparece no canto, e as pessoas podem usá-lo para iniciar uma chamada.

> [!WARNING] Qualquer visitante pode chamar
> A chave na tag é pública. É a lista de origens permitidas que impede outros sites de usá-la. Só incorpore um personagem que todos possam acessar e defina um limite diário.

## Limites {#limits}

| | |
| --- | --- |
| Max Duration | Quanto uma chamada pode durar, em segundos. O valor inicial é 120. |
| Max Daily | Quantas chamadas as pessoas podem fazer por dia |

## Aparência {#look}

| | |
| --- | --- |
| Ícone e rótulo | Sua própria imagem e algumas palavras ao lado |
| Cores | O botão, o texto e o fundo |
| Palavras | O que o botão principal diz |
| Layout | Pequeno ou completo, aberto ou fechado no início |
| Formato da chamada | Um círculo ou um vídeo completo |
| Lugar | Em qual canto ele fica |

Você também pode pedir para compartilhar a tela da pessoa assim que a chamada começa. O navegador ainda pergunta antes.

## Se ele não aparecer {#if-it-doesnt-appear}

- Confira se o endereço corresponde exatamente a uma origem permitida, com `https` e o número da porta, se houver.
- Confira se a tag script vem logo antes de `</body>`.
- Confira se você tem [créditos](/console/billing). Sem eles, as chamadas não começam.
