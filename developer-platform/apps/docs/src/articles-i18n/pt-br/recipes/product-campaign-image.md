---
title: Product Campaign Image
summary: A receita Product Campaign Image gera quatro imagens de campanha de moda a partir de uma imagem do produto e de um briefing de estilo: visuais de destaque prontos para veicular.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-ad: a versão em vídeo
  - /recipes/marketing-stock-image: imagens de banco da marca
---

```facts
Custo: US$ 1,44
Cria: Quatro imagens
Você envia: Uma foto e um briefing
Versão: `2026-06`
```

::playground

A receita **Product Campaign Image** gera quatro imagens de campanha de moda a partir de uma única imagem do produto e de um briefing de estilo. Ela produz visuais de destaque bem-acabados, preservando o produto em cada imagem, para usar em landing pages, anúncios e redes sociais.

## Como funciona {#how-it-works}

Forneça uma imagem do produto a preservar em toda a campanha e um `prompt` que descreva a direção criativa. A receita gera quatro imagens alinhadas à marca e retorna uma tarefa, que você aguarda para obter a saída.

## Entradas {#inputs}

| Entrada | Obrigatório | Descrição |
| - | - | - |
| `version` | Sim | Versão do fluxo. Use uma versão datada como `2026-06` para fixar o comportamento ou `unsafe-latest` para acompanhar a versão estável mais recente. |
| `image` | Sim | Imagem do produto a preservar em toda a campanha gerada, como `{ uri }`. |
| `prompt` | Sim | Briefing de estilo e criação da campanha, por exemplo "High-key fashion editorial, gorpcore-meets-blokecore-meets-Y2K" (máx. 3500 caracteres). |

`uri` aceita uma URL HTTPS, uma URI de upload da Runway ou uma [URI de dados](/assets/inputs#images).

## Exemplo {#example}

::sample product-campaign-image

Os exemplos com SDK aguardam a saída pronta. Com cURL, consulte `GET /v1/tasks/{id}` para obter o status e as URLs das imagens de saída: veja [Como usar a API](/guides/using-the-api).

## Dicas para melhores resultados {#tips-for-best-results}

* Use uma foto do produto em alta resolução, com o produto bem separado do fundo.
* Seja específico no briefing: diga a estética, o styling e o clima que a campanha deve transmitir.
* Gere um conjunto e faça uma curadoria: a receita retorna quatro variações para você escolher.
* Saiba mais nas [diretrizes para mídia de referência](/recipes/reference-media).

## Referência {#reference}

- [Referência da API Product Campaign Image](/api/product-campaign-image): veja o esquema completo de solicitação e resposta no explorador interativo.
