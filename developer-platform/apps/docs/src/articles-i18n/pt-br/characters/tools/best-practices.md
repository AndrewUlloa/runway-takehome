---
outdated: true
title: Boas práticas para ferramentas
summary: Escreva nomes, descrições e valores que o personagem sempre entenda.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/reference: Todos os limites
  - /characters/tools: Escolha o tipo de ferramenta
---

## Diga quando usá-la {#say-when-to-use-it}

O personagem só sabe o que a descrição diz. Informe o momento, não só a ação.

| Em vez de | Escreva |
| --- | --- |
| Obtém dados do pedido | Consulta um pedido quando alguém pergunta sobre entrega ou rastreamento. Retorna o estado e a data de chegada. |
| O ID | O ID do pedido que a pessoa diz, como ORD-12345 |

## Use também a personalidade {#use-the-personality-too}

Com várias ferramentas, diga ao personagem como trabalhar com elas. Por exemplo: consulte o pedido antes de responder e primeiro repita o ID do pedido.

## Descreva cada valor {#describe-each-value}

| | |
| --- | --- |
| `string` | Texto, como `"ORD-12345"`. Adicione `enum` para permitir só alguns. |
| `integer` | Um número inteiro, como `42` |
| `number` | Qualquer número, como `3.14` |
| `boolean` | `true` ou `false` |
| `array` | Uma lista. Diga que tipo de item ela contém. |
| `object` | Um grupo de valores com nome, cada um descrito do mesmo jeito |

Cada valor precisa de `type`, `name` e `description`. Ele é obrigatório, a menos que você defina `required` como `false`.

Esta sessão usa todos eles, com uma personalidade que diz quando usar cada ferramenta:

::sample session-with-ticket-tool

## Teste conversando {#test-it-by-talking}

1. Pergunte de três jeitos diferentes e confira se a ferramenta roda todas as vezes.
2. Peça algo parecido e confira se a ferramenta não roda.
3. Deixe um valor de fora e confira se o personagem pergunta.

Depois [leia a chamada](/characters/tools/reference#read-past-calls) para ver o que o personagem enviou.
