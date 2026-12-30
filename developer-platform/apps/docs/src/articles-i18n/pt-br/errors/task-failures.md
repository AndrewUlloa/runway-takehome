---
outdated: true
title: Corrija uma tarefa que falhou
summary: Leia failureCode na tarefa. Ele diz se você deve mudar a requisição ou enviá-la de novo.
type: guide
updated: 2026-12-30
related:
  - /errors/errors: Erros que barram uma requisição antes de a tarefa começar
  - /api-details/moderation: O que a Runway verifica e bloqueia
  - /assets/inputs: Limites dos arquivos que você envia
---

## Encontre o código {#find-the-code}

Uma tarefa que falhou tem o status `FAILED`, uma mensagem em `failure` e um código em `failureCode`. Use o código no seu programa. A mensagem pode mudar.

## Quais tentar de novo {#which-ones-to-retry}

No terminal, o comando mostra o código depois de `Code:`.

| O código começa com | O que significa | Tentar de novo? |
| --- | --- | --- |
| `SAFETY` | O prompt, um arquivo ou o resultado foi bloqueado | Não. Mude-o antes. |
| `INPUT_PREPROCESSING.SAFETY.TEXT` | O prompt foi bloqueado | Não. Mude-o antes. |
| `INPUT_PREPROCESSING.INTERNAL` | A própria verificação falhou | Sim, após um intervalo |
| `INTERNAL.BAD_OUTPUT` | O resultado não ficou bom o bastante | Sim, depois de mudar o prompt |
| `ASSET.INVALID` | Um arquivo não serve para o modelo | Não. Corrija o arquivo. |
| `THIRD_PARTY.UNAVAILABLE` | O fornecedor do modelo está fora do ar | Sim, mais tarde |
| `INTERNAL` | Algo deu errado na Runway | Sim, após um intervalo |

## SAFETY {#safety}

As verificações da Runway bloquearam a requisição ou o resultado. `SAFETY.INPUT` indica algo que você enviou. `SAFETY.OUTPUT` indica o que o modelo criou. A última parte, como `TEXT`, dá uma pista da origem. Ela pode estar errada, então use-a para investigar e não a mostre aos usuários.

> [!WARNING] Uma entrada bloqueada usa créditos
> A Runway devolve os créditos em outras falhas, mas não em `SAFETY.INPUT`. Requisições bloqueadas demais também podem [suspender sua conta](/api-details/moderation).

## INPUT_PREPROCESSING.SAFETY.TEXT {#input-preprocessing-safety-text}

O prompt foi bloqueado antes de o modelo rodar. Mude-o antes de enviar de novo.

## INPUT_PREPROCESSING.INTERNAL {#input-preprocessing-internal}

A própria verificação falhou, não o seu prompt. Espere um momento e envie a mesma requisição.

## INTERNAL.BAD_OUTPUT {#internal-bad-output}

O modelo criou algo que não passou no controle de qualidade da Runway. O código mais comum é `INTERNAL.BAD_OUTPUT.01`. Procure estas causas e tente de novo:

- A imagem ou o vídeo que você enviou tem um logotipo, uma marca-d’água ou texto por cima.
- O prompt pede texto na imagem.
- O prompt pede que o modelo escreva um prompt, em vez de descrever a cena.

## ASSET.INVALID {#asset-invalid}

Um arquivo não serve para este modelo. Compare tamanho, duração e proporção com a página do modelo. O mesmo arquivo vai falhar de novo.

## THIRD_PARTY.UNAVAILABLE {#third-party-unavailable}

A empresa que opera este modelo não conseguiu responder. Espere alguns minutos. Se não puder esperar, use outro modelo ou um [Model Router](/model-routers).

## INTERNAL {#internal}

Algo deu errado na Runway. Um código vazio significa o mesmo. Espere e envie a requisição de novo.
