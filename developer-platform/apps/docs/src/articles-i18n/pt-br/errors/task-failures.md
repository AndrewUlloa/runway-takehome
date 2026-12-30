---
title: Como tratar falhas de tarefas
summary: Resolva falhas de tarefas no Runway Dev. Conheça os erros de geração comuns, as estratégias de nova tentativa e como tratar solicitações de vídeo com IA que falharam.
type: guide
updated: 2026-12-30
related:
  - /errors/errors: Erros que barram uma requisição antes de a tarefa começar
  - /api-details/moderation: O que a Runway verifica e bloqueia
  - /assets/inputs: Limites dos arquivos que você envia
---

Quando uma tarefa falha, o [endpoint de consulta de tarefa](/api/get-task) retorna um `failureCode` que indica o problema ocorrido no processamento.

## Falhas `SAFETY` {#safety-failures}

Códigos de falha que começam com `SAFETY.` indicam que a tarefa foi rejeitada pela moderação de conteúdo, feita tanto nas entradas quanto nas saídas.

Um código no formato `SAFETY.INPUT.*` indica que uma das entradas continha conteúdo considerado inaceitável. No formato `SAFETY.OUTPUT.*`, indica que a moderação de conteúdo rejeitou a saída da tarefa.

O final do código indica a origem provável da rejeição. `SAFETY.INPUT.TEXT`, por exemplo, indica que o texto do prompt foi rejeitado. Se várias entradas fossem rejeitadas, você receberia a falha da primeira testada.

Fazemos o possível para garantir a precisão do terceiro componente desses códigos, mas ele pode não corresponder exatamente às entradas. Você pode, por exemplo, receber uma falha `SAFETY.INPUT.TEXT` em uma tarefa sem o argumento `promptText`. Trate os códigos apenas como mensagens de diagnóstico, sem mostrá-los aos usuários.

> [!NOTE] Observação
> Diferentemente de outras falhas, os créditos não são reembolsados em falhas `SAFETY.INPUT.*`.

Você não deve repetir essas gerações.

## Falhas `INTERNAL.BAD_OUTPUT` {#internal-bad-output-failures}

Códigos no formato `INTERNAL.BAD_OUTPUT.*` representam gerações rejeitadas pelos nossos sistemas internos por motivos de qualidade ou erro de sistema.

A falha mais comum dessa categoria é `INTERNAL.BAD_OUTPUT.01`. Entre as causas comuns estão:

* Logotipos, marcas d’água ou texto sobreposto na mídia de entrada
* Prompt com pedidos explícitos de geração de texto
* Prompt que pede para escrever um prompt de geração de mídia em vez de fornecê-lo diretamente (por exemplo, "escreva um prompt para...")

Você pode repetir essas gerações. Elas podem dar certo se os prompts forem corrigidos com base nos erros comuns acima.

## `INPUT_PREPROCESSING.SAFETY.TEXT` {#input-preprocessing-safety-text}

Este código indica que o texto do prompt foi rejeitado por motivos de moderação de conteúdo.

Você não deve repetir essas gerações.

## `INPUT_PREPROCESSING.INTERNAL` {#input-preprocessing-internal}

Este código indica que houve um problema ao realizar a moderação de conteúdo.

Você pode repetir essas gerações, mas deve adicionar um intervalo.

## `ASSET.INVALID` {#asset-invalid}

Uma das entradas fornecidas (imagem, vídeo etc.) não é aceitável para o tipo de tarefa executado. Isso costuma indicar um problema nas dimensões, na duração ou em outras propriedades da mídia.

Não repita em caso desses erros, pois eles indicam um problema nas suas entradas.

## `THIRD_PARTY.UNAVAILABLE` {#third-party-unavailable}

Ao executar uma geração com um modelo de terceiros, é possível que o terceiro não consiga entregar uma saída por indisponibilidade (por exemplo, uma interrupção, descarte de carga etc.).

Não repita imediatamente em caso desses erros, pois é improvável que dê certo. Você pode aguardar e repetir as gerações.

## `INTERNAL` ou um valor `null` {#internal-or-a-null-value}

`INTERNAL`, ou um valor indefinido ou nulo, indica que houve um problema interno no processamento da tarefa.

Você pode repetir essas gerações, mas deve adicionar um intervalo.
