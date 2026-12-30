---
outdated: true
title: Avatares personalizados
summary: Crie um personagem com uma imagem e chame-o pelo app de exemplo.
type: guide
updated: 2026-12-30
related:
  - /characters/custom-voice: Dê a ele uma voz própria
  - /characters/documents: Ensine sobre seu produto
  - /characters/concepts#create-an-avatar: Faça o mesmo no código
---

## Crie o personagem {#create-the-character}

No portal do desenvolvedor, abra **Characters** e escolha **Create a Character**. Depois preencha o formulário:

1. **Picture.** Use uma foto ou um desenho nítido de um só rosto, de frente, com boa luz. Uma imagem larga funciona melhor.
2. **Voice.** Ouça algumas e escolha uma.
3. **Instructions.** Diga quem é o personagem, em que ele ajuda e o que não deve fazer.
4. **Starting script.** Escreva as primeiras palavras, se quiser que ele fale primeiro.
5. **Knowledge.** Adicione um arquivo `.txt` com fatos que ele deve saber. Isto também é opcional.

Escolha **Create Character**. A página do personagem mostra o **Avatar ID**. Copie-o.

> [!WARNING] Pessoas reais
> Peça permissão antes de usar o rosto ou a voz de alguém.

### Instruções para começar {#instructions-you-can-start-from}

```text Instruções
You are Ada, the help desk assistant for a bike shop.
Answer questions about orders, repairs and opening hours.
Keep each answer to two sentences, and ask one question at a time.
If you don't know something, say so and offer to pass it to a person.
```

## Use no app de exemplo {#use-it-in-the-sample-app}

Primeiro rode o app do [guia rápido do Characters](/characters/quickstart). Depois mude duas coisas:

1. Em `app/page.tsx`, coloque o ID, o nome e a imagem do seu avatar no lugar dos do exemplo.
2. Em `app/api/avatar/connect/route.ts`, defina o `type` do avatar como `custom`.

Aqui estão os dois juntos:

::sample add-a-character-to-a-next-js-app--lib-my-avatar-ts

Rode o app de novo. Seu personagem está na página, pronto para uma chamada.

## Mude depois {#change-it-later}

Abra o personagem no portal do desenvolvedor ou [atualize-o no código](/api/avatars). Novas chamadas usam as mudanças. Para mudar só uma chamada, [envie a mudança com a sessão](/characters/concepts#change-it-for-one-call).
