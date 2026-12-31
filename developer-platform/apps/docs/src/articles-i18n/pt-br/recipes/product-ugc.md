---
title: Product UGC
summary: A receita Product UGC gera vídeos promocionais em estilo UGC a partir de uma imagem de referência de um criador e outra do produto que ele promove.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-ad: vídeos de produto sem um criador
  - /recipes/multi-shot-video: Multi-Shot Video
---

```facts
Custo: A partir de US$ 1,92
Cria: Um vídeo vertical
Você envia: Duas fotos
Versão: `2026-06`
```

::playground

A receita **Product UGC** gera vídeos promocionais verticais no estilo de conteúdo gerado por usuários. Forneça uma imagem de referência do criador que aparece em cena e outra do produto, e a receita produz um clipe autêntico, pronto para as redes, do criador promovendo o produto.

## Como funciona {#how-it-works}

Envie uma imagem do personagem (a pessoa que apresenta) e uma do produto, além de `productInfo` e `userConcept` opcionais para orientar o roteiro e o tom. A receita gera um vídeo em estilo UGC, com a estética casual de câmera na mão que funciona bem nas redes sociais. Ela retorna uma tarefa, que você aguarda para obter a saída pronta.

## Entradas {#inputs}

| Entrada | Obrigatório | Descrição |
| - | - | - |
| `version` | Sim | Versão do fluxo. Use uma versão datada como `2026-06` para fixar o comportamento ou `unsafe-latest` para acompanhar a versão estável mais recente. |
| `characterImage` | Sim | Imagem do criador que aparece em cena, como `{ uri }`. A proporção (largura / altura) deve ficar entre 0,4 e 4. |
| `productImage` | Sim | Imagem do produto promovido, como `{ uri }`. A proporção (largura / altura) deve ficar entre 0,4 e 4. |
| `productInfo` | Não | Detalhes do produto e briefing criativo — o que é o produto, os principais benefícios e o que o roteiro deve citar (máx. 2500 caracteres). |
| `userConcept` | Não | Direção criativa — tom, registro da voz, uma mensagem específica ou um roteiro de diálogo completo (máx. 3500 caracteres). |
| `duration` | Não | Duração da saída em segundos (4–15). O padrão é 15. |
| `ratio` | Não | Proporção da saída: `720:1280` ou `1080:1920`. |
| `audio` | Não | Define se o áudio deve ser gerado. O padrão é `true`. |

`uri` aceita uma URL HTTPS, uma URI de upload da Runway ou uma [URI de dados](/assets/inputs#images).

## Exemplo {#example}

::sample product-ugc

Os exemplos com SDK aguardam a saída pronta. Com cURL, consulte `GET /v1/tasks/{id}` para obter o status e a URL do vídeo de saída: veja [Como usar a API](/guides/using-the-api).

## Dicas para melhores resultados {#tips-for-best-results}

* Use uma referência nítida e bem iluminada do criador, com o rosto visível e sem obstruções.
* Forneça uma imagem limpa do produto para que ele fique bem reconhecível quando o criador o apresentar.
* Use `userConcept` para definir o tom ou forneça um roteiro completo quando precisar de uma mensagem específica.
* Garanta que você tem os direitos e o consentimento para usar a imagem de qualquer pessoa como referência.
* Saiba mais nas [diretrizes para mídia de referência](/recipes/reference-media).

## Referência {#reference}

- [Referência da API Product UGC](/api/product-ugc): veja o esquema completo de solicitação e resposta no explorador interativo.
