---
title: Product Swap
summary: A receita Product Swap recebe um vídeo e imagens de referência e troca o produto do vídeo por um novo: reaproveite um anúncio de sucesso com outro produto.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-ad: gerar um vídeo de produto do zero
  - /recipes/multi-shot-video: Multi-Shot Video
---

```facts
Custo: A partir de US$ 2,12
Cria: Um vídeo
Você envia: Um vídeo e fotos
Versão: `2026-06`
```

::playground

A receita **Product Swap** recebe um vídeo de referência e substitui o produto mostrado por um novo, preservando o movimento de câmera, a iluminação e a composição originais. É a forma mais rápida de reaproveitar um anúncio ou modelo comprovado em todo um catálogo de produtos.

## Como funciona {#how-it-works}

Forneça um vídeo de referência que já mostre um produto em uso, uma imagem do produto original a ser trocado e imagens de referência do novo. A receita troca o produto preservando o movimento, o enquadramento e a cena originais. Ela retorna uma tarefa, que você aguarda para obter a saída pronta.

## Entradas {#inputs}

| Entrada | Obrigatório | Descrição |
| - | - | - |
| `version` | Sim | Versão do fluxo. Use uma versão datada como `2026-06` para fixar o comportamento ou `unsafe-latest` para acompanhar a versão estável mais recente. |
| `referenceVideo` | Sim | Vídeo de referência com o produto a trocar, como `{ uri }`. A duração deve ficar entre 1,8 e 15 segundos. |
| `originalProductImage` | Sim | Imagem do produto original a ser trocado, como `{ uri }`. |
| `newProductImages` | Sim | De uma a dez imagens de referência do novo produto. Cada uma é `{ uri }` com uma `view` opcional: `front`, `side` ou `back`. Também é aceita uma única folha de referência já composta (omita `view`). |
| `duration` | Uma | Duração da saída em segundos (4–15). O padrão é 10. |
| `resolution` | Uma | Resolução da saída: `720p` ou `1080p`. O padrão é `720p`. |
| `audio` | Uma | Define se o áudio deve ser gerado. O padrão é `true`. |

`uri` aceita uma URL HTTPS, uma URI de upload da Runway ou uma [URI de dados](/assets/inputs#images).

## Exemplo {#example}

::sample product-swap

Os exemplos com SDK aguardam a saída pronta. Com cURL, consulte `GET /v1/tasks/{id}` para obter o status e a URL do vídeo de saída: veja [Como usar a API](/guides/using-the-api).

## Dicas para melhores resultados {#tips-for-best-results}

* **Ideal para trocas equivalentes.** O Product Swap funciona melhor quando o novo produto cabe no mesmo contexto do original, como trocar um estilo de garrafa de água por outro no mesmo vídeo. As trocas têm dificuldade quando o vídeo mostra uma ação que o novo produto não faria, como substituir por uma escova de cabelo a garrafa da qual alguém está bebendo.
* **Combine os ângulos de referência do novo produto com o vídeo.** Quando o vídeo mostrar o produto de vistas diferentes, forneça várias `newProductImages` e identifique cada uma com a `view` (`front`, `side` ou `back`) para que o modelo represente o produto com precisão do início ao fim.
* Escolha um vídeo de referência em que o produto esteja bem visível e com enquadramento consistente.
* Para uma troca mais natural, use um produto da mesma categoria e com formato parecido com o do vídeo.
* Use imagens limpas e bem iluminadas, com o produto separado do fundo.
* Saiba mais nas [diretrizes para mídia de referência](/recipes/reference-media).

## Referência {#reference}

- [Referência da API Product Swap](/api/product-swap): veja o esquema completo de solicitação e resposta no explorador interativo.
