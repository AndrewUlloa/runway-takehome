---
outdated: true
title: Gere com um router
summary: Envie o ID do seu router e o que você quer. A resposta diz qual modelo rodou e quanto custou.
type: guide
updated: 2026-12-30
related:
  - /model-routers/configuration: Mude o que o router pode escolher
  - /guides/task-lifecycle: Espere o resultado
  - /errors/troubleshooting: Resolva uma requisição que falha
---

## Antes de começar {#before-you-start}

Você precisa de um [router](/model-routers/configuration). Estes exemplos usam o ID de configuração `preview-fast`, então troque-o pelo seu.

Envie o formato como `aspectRatio`, por exemplo `16:9`. Os tamanhos que os modelos usam em `ratio`, como `1280:720`, não funcionam aqui.

## Crie um vídeo {#make-a-video}

Defina `role` como `first` para começar o vídeo com sua imagem.

::sample router-video

## Crie uma imagem {#make-an-image}

Você pode pedir até dez imagens com `outputCount` e adicionar até 16 imagens de referência.

::sample router-image

## Crie áudio {#make-audio}

::sample router-audio

`type` diz o que `promptText` significa:

| | |
| --- | --- |
| `speech` | Um roteiro para ler em voz alta. `voice` escolhe quem lê. |
| `audio` | Um som para criar, de 0,5 a 30 segundos. Você pode adicionar `referenceAudios` ou repeti-lo com `loop`. |
| `music` | Uma música ou instrumental, de 3 a 600 segundos |

## Veja o que ele escolheu {#see-what-it-picked}

A resposta informa o modelo, o router, o objetivo dele e o custo em créditos. Você paga o [preço normal](/guides/pricing) desse modelo.

## Teste de graça {#test-it-for-free}

Adicione `dryRun` e nada é criado nem cobrado. Você recebe o modelo que ele escolheria e uma estimativa do custo. Se a requisição real fosse falhar, esta falha do mesmo jeito.

::sample router-dry-run

Os SDKs ainda não têm uma opção para isso, então os exemplos adicionam o campo diretamente. Um teste também conta nos seus [limites](/guides/limits).

## Deixe um agente escolher {#let-an-agent-choose}

Um script ou um agente pode ajustar um router sozinho:

1. Crie ou mude um router com `/v1/routers`.
2. Faça um teste com a entrada exata que pretende enviar.
3. Leia `model`, `estimatedCost` e `resolvedSettings` em `routing`.
4. Mude as configurações e tente de novo, ou envie a requisição real.

## Nenhum modelo elegível {#no-eligible-model}

Nenhum modelo atende ao router e à requisição ao mesmo tempo. O erro informa a regra que eliminou todos. Você pode:

- Permita mais modelos.
- Aumentar o limite de preço para esse tipo de resultado.
- Pedir menos, como um vídeo mais curto ou um formato mais comum.
