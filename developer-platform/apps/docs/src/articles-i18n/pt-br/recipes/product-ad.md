---
title: Product Ad
summary: A receita Product Ad gera vídeos publicitários cinematográficos a partir de imagens de referência do produto, referências de estilo opcionais e direção criativa.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-campaign-image: imagens estáticas de campanha em vez de vídeo
  - /recipes/product-ugc: vídeos promocionais em estilo influenciador
---

```facts
Custo: A partir de US$ 2,00
Cria: Um vídeo
Você envia: De 1 a 10 fotos
Versão: `2026-07`
```

::playground

A receita **Product Ad** transforma imagens de referência do produto em um vídeo publicitário cinematográfico e bem-acabado. Forneça uma ou mais fotos do produto, referências de estilo opcionais e direção criativa, e a receita retorna um vídeo pronto para anúncios em canais pagos e orgânicos.

## Como funciona {#how-it-works}

Envie uma ou mais imagens do produto e oriente o resultado com referências de estilo opcionais, `productInfo` e um `userConcept` que descreva a direção criativa. A receita analisa o produto, cria um storyboard e renderiza um vídeo curto. Ela retorna uma tarefa, que você aguarda para obter a saída pronta.

## Entradas {#inputs}

| Entrada | Obrigatório | Descrição |
| - | - | - |
| `version` | Sim | Versão do fluxo. Fixe em `2026-07` (versão pública atual) ou `2026-06`. Use `unsafe-latest` para acompanhar a versão estável mais recente. |
| `productImages` | Sim | De uma a dez imagens de referência do produto como objetos `{ uri }`, de preferência de vários ângulos. A primeira é usada como referência principal do produto. |
| `styleImages` | Uma | Até quatro imagens de referência de estilo (`{ uri }`) que definem iluminação, paleta e clima. Quando há várias, são tratadas como um moodboard. |
| `productInfo` | Uma | Descrição e especificações do produto para orientar a direção criativa (máx. 2500 caracteres). |
| `userConcept` | Uma | Direção criativa — voz da marca, detalhes da cena, iluminação, movimento de câmera e narrativa (máx. 3500 caracteres). |
| `ratio` | Uma | Proporção da saída: `1280:720`, `720:1280`, `960:960`, `834:1112`, `1920:1080`, `1080:1920`, `1440:1440` ou `1248:1664`. |
| `duration` | Uma | Duração da saída em segundos (4–15). O padrão é 10. |
| `audio` | Uma | Define se o áudio deve ser gerado. O padrão é `false`. |

`uri` aceita uma URL HTTPS, uma URI de upload da Runway ou uma [URI de dados](/assets/inputs#images).

## Exemplo {#example}

::sample product-ad

Os exemplos com SDK aguardam a saída pronta. Com cURL, consulte `GET /v1/tasks/{id}` para obter o status e a URL do vídeo de saída: veja [Como usar a API](/guides/using-the-api).

## Dicas para melhores resultados {#tips-for-best-results}

* **Mostre o produto de vários ângulos.** Forneça imagens de referência do produto de vários ângulos (frente, costas e laterais) para que o modelo o represente com precisão e consistência em todo o vídeo.
* Use fotos do produto em alta resolução, com o produto claramente separado do fundo.
* Mantenha o produto centralizado e sem obstruções; evite fundos poluídos na referência.
* Use `userConcept` para descrever a cena e a direção; deixe que as imagens definam a aparência do produto.
* Saiba mais nas [diretrizes para mídia de referência](/recipes/reference-media).

## Referência {#reference}

- [Referência da API Product Ad](/api/product-ad): veja o esquema completo de solicitação e resposta no explorador interativo.
