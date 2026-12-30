---
title: Animar uma imagem
summary: Envie uma imagem parada e descreva o movimento. Você recebe um clipe de alguns segundos.
type: guide
updated: 2026-12-30
related:
  - /guides/choose-a-model: Compare duração, preço e entradas
  - /assets/inputs: Formatos e tamanhos de imagem que funcionam
  - /errors/task-failures: O que fazer quando um clipe falha
---

## O que você precisa {#what-you-need}

- Uma chave em `RUNWAYML_API_SECRET`. Se não tiver uma, [crie sua conta](/guides/setup).
- Uma imagem JPEG, PNG ou WebP, em um endereço HTTPS público ou como [arquivo enviado](/assets/uploads).

## Envie a imagem {#provide-the-image}

A imagem vira o primeiro quadro. Escolha uma com proporção próxima à do seu vídeo, porque a API corta a partir do centro quando as proporções diferem. Evite logotipos, marcas-d’água e texto sobre a imagem.

## Envie a requisição {#send-the-request}

Descreva o que se move, não o que a imagem mostra. Este exemplo usa um modelo pequeno e rápido.

::sample quickstart-video

::sample image-to-video

::playground

## Baixe o clipe {#get-the-clip}

A API responde com o ID de uma tarefa. Quando a [tarefa](/guides/task-lifecycle) termina com sucesso, o `output` traz um link para o vídeo.

::result

> [!INFO] Os links de saída expiram
> Os links param de funcionar após 24 a 48 horas. [Salve o arquivo](/assets/outputs) no seu próprio armazenamento.

## Guie o vídeo com referências {#guide-the-video-with-references}

Alguns modelos aceitam imagens, clipes e som como referências. Você cita cada uma no prompt com um `@`, como `@hero` ou `@Video1`. Esta requisição usa o [PixVerse V7](/models/pixverse_v7).

::sample reference-everything

## Escreva várias tomadas em um só prompt {#write-several-shots-in-one-prompt}

Liste cada tomada com os tempos e diga o que não muda. Esta requisição usa o [Kling 4.0](/models/kling_4).

::sample multi-shot-prompt

## Teste primeiro gastando pouco {#try-it-cheaply-first}

O [Seedance 2.5](/models/seedance2_5) e o [Kling 4.5](/models/kling_4_5) podem criar um rascunho pequeno por menos. Quando gostar de um, finalize-o em 1080p com o ID da tarefa.

::sample seedance-draft

::sample seedance-finish-draft

Você paga pelo rascunho e pelo vídeo final. Finalize um rascunho do Seedance em até 7 dias, ou um do Kling em até 14 dias.

## Edite um vídeo que você tem {#edit-a-video-you-have}

O [Aleph 2.0](/models/aleph2) muda um clipe a partir de um prompt. Ele mantém a duração e o tamanho do original, até 1080p. O clipe pode ter de 2 a 30 segundos, a no máximo 30 quadros por segundo.

::sample video-to-video

O [Seedance 2.5](/models/seedance2_5) também pode editar um clipe ou continuá-lo a partir do último quadro. Defina `mode` como `edit` ou `extend`.

::sample seedance-edit

## Mova um personagem com a sua própria atuação {#move-a-character-with-your-own-acting}

O [Act-Two](/models/act_two) copia para o seu personagem o movimento de um vídeo de uma pessoa.

::sample character-performance

## Se falhar {#if-it-fails}

Leia `failureCode` na tarefa. `ASSET.INVALID` significa que a imagem não serve para o modelo. Um código que começa com `SAFETY` significa que o prompt ou a imagem foi bloqueado. Para os demais, consulte [Corrija uma tarefa que falhou](/errors/task-failures).

No terminal, o comando mostra isso depois de `Code:`.

Se nenhuma tarefa começar e você receber um `402`, sua organização está sem créditos. [Adicione créditos](/console/billing) e envie de novo. Este status é [proposto](/errors/errors#when-credits-run-out).
