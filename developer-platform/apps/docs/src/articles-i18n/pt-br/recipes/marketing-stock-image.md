---
title: Marketing Stock Image
summary: A receita Marketing Stock Image gera imagens de banco para marketing, bem-acabadas e alinhadas à marca, a partir de um briefing em texto e de um logotipo opcional, com controle da quantidade de imagens e do equilíbrio entre qualidade e latência.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-campaign-image: visuais de campanha focados no produto
  - /recipes/product-ad: vídeos de produto
---

```facts
Custo: A partir de US$ 0,09
Cria: De 1 a 4 imagens
Você envia: Um briefing
Versão: `2026-06`
```

::playground

A receita **Marketing Stock Image** gera imagens de banco para marketing a partir de um briefing em texto. Descreva o assunto, o público, o canal e o clima desejados e, se quiser, forneça um logotipo para orientar o visual: ela retorna imagens prontas para campanha, sem sessão de fotos.

## Como funciona {#how-it-works}

Descreva em `prompt` a imagem de marketing que deseja e, se quiser, forneça um logotipo como `referenceImage` para orientar o resultado. A receita gera uma ou mais imagens prontas e retorna uma tarefa, que você aguarda para obter a saída.

Por padrão, a receita retorna **4** imagens em qualidade **`high`**. Use `outputCount` para pedir menos variações (1–4) e `quality` (`low`, `medium` ou `high`) para equilibrar velocidade e custo com fidelidade.

## Entradas {#inputs}

| Entrada | Obrigatório | Descrição |
| - | - | - |
| `version` | Sim | Versão do fluxo. Use uma versão datada como `2026-06` para fixar o comportamento ou `unsafe-latest` para acompanhar a versão estável mais recente. |
| `prompt` | Sim | Briefing da imagem de marketing. Descreva o assunto, o público, o canal, o clima desejado, o ambiente e eventuais restrições (máx. 3500 caracteres). |
| `referenceImage` | Não | Logotipo opcional da marca para orientar o resultado, como `{ uri }`. |
| `outputCount` | Não | Número de imagens a gerar, de `1` a `4`. O padrão é `4`. Cada imagem adicional soma créditos conforme a faixa de `quality` escolhida; o processamento do prompt tem custo fixo por chamada. |
| `quality` | Não | Qualidade da geração: `low`, `medium` ou `high`. O padrão é `high`. Valores mais baixos são mais rápidos e baratos: veja a [latência esperada](#expected-latency), abaixo. |

`uri` aceita uma URL HTTPS, uma URI de upload da Runway ou uma [URI de dados](/assets/inputs#images).

## Latência esperada {#expected-latency}

Com `outputCount` definido como `1`, os tempos totais típicos de uma tarefa são:

| `quality` | Tempo típico |
| - | - |
| `low` | ~40–45 segundos |
| `medium` | ~65–75 segundos |
| `high` | ~3 minutos |

Os tempos variam com a complexidade do prompt e a carga do sistema. Valores maiores de `outputCount` aumentam o tempo total, porque a receita gera cada imagem separadamente.

## Exemplo {#example}

::sample marketing-stock-image

Os exemplos com SDK aguardam a saída pronta. Com cURL, consulte `GET /v1/tasks/{id}` para obter o status e as URLs das imagens de saída: veja [Como usar a API](/guides/using-the-api).

## Exemplo com uma única imagem {#single-image-example}

Quando precisar de uma única opção, ou de uma geração mais rápida e barata, defina `outputCount` como `1` e escolha uma `quality` menor:

::sample stock-image-single

## Dicas para melhores resultados {#tips-for-best-results}

* Seja específico no briefing: diga o assunto, o público, o canal, o clima e o ambiente e indique necessidades de composição, como espaço para texto.
* Forneça um logotipo como `referenceImage` quando a saída precisar estar alinhada à marca.
* Omita `outputCount` e `quality` para receber o conjunto padrão de quatro variações em alta qualidade; reduza um deles para iterar mais rápido ou gastar menos por chamada.
* Gere algumas variações e faça uma curadoria, como faria em um banco de imagens.
* Saiba mais nas [diretrizes para mídia de referência](/recipes/reference-media).

## Referência {#reference}

- [Referência da API Marketing Stock Image](/api/marketing-stock-image): veja o esquema completo de solicitação e resposta no explorador interativo.
