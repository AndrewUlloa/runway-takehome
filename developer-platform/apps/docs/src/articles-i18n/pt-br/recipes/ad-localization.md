---
title: Ad Localization
summary: A receita Ad Localization localiza uma imagem de anúncio existente para um idioma de destino, preservando o visual criativo e o layout e adaptando a mensagem na tela.
type: recipe
updated: 2026-12-30
related:
  - /recipes/marketing-stock-image: imagens de banco alinhadas à marca
  - /recipes/product-campaign-image: visuais de campanha a partir de uma foto de produto
---

```facts
Custo: US$ 0,21
Cria: Uma imagem
Você envia: Um anúncio em imagem
Versão: `2026-06`
```

::playground

A receita **Ad Localization** localiza uma imagem de anúncio existente para um idioma de destino. Forneça um anúncio de referência e um código `targetLanguage`: a receita retorna uma versão localizada que mantém o visual criativo e o layout e adapta o texto na tela.

## Como funciona {#how-it-works}

Forneça a `referenceImage` do anúncio a localizar e um código `targetLanguage` em estilo ISO (por exemplo, `ja` para japonês ou `es` para espanhol). A receita retorna uma tarefa, e você aguarda por ela para obter a imagem localizada.

## Entradas {#inputs}

| Entrada | Obrigatório | Descrição |
| - | - | - |
| `version` | Sim | Versão do fluxo. Use uma versão datada como `2026-06` para fixar o comportamento ou `unsafe-latest` para acompanhar a versão estável mais recente. |
| `referenceImage` | Sim | Imagem do anúncio de referência a localizar, como `{ uri }`. |
| `targetLanguage` | Sim | Código do idioma de destino, por exemplo `ja`, `es`, `zh`, `zh-Hant`, `fr`, `de`, `ko`, `pt`, `ar` e outros aceitos pela receita. |

`uri` aceita uma URL HTTPS, uma URI de upload da Runway ou uma [URI de dados](/assets/inputs#images).

## Exemplo {#example}

::sample ad-localization

Os exemplos com SDK aguardam a saída pronta. Com cURL, consulte `GET /v1/tasks/{id}` para obter o status e a URL da imagem de saída: veja [Como usar a API](/guides/using-the-api).

## Dicas para melhores resultados {#tips-for-best-results}

* Use um anúncio original em alta resolução, com texto legível na tela.
* Escolha o `targetLanguage` correspondente ao mercado de destino. Os códigos são em estilo ISO (por exemplo, `ja`, não `Japanese`).
* Anúncios com tipografia clara e bom contraste são localizados com mais confiabilidade do que layouts muito estilizados.
* Veja orientações sobre imagens de entrada nas [diretrizes para mídia de referência](/recipes/reference-media).

## Referência {#reference}

- [Referência da API Ad Localization](/api/ad-localization): veja o esquema completo de solicitação e resposta no explorador interativo.
