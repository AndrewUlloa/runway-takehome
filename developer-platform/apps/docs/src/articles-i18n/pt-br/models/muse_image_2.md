---
title: Muse Image 2
summary: Geração e edição de imagens com até 10 imagens de referência, 11 proporções ou enquadramento automático, e saída em PNG, JPEG ou WebP.
type: model
makes: image
added: 2026-12-16
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `muse_image_2`
Preço: US$ 0,01 por imagem
Criado por: Meta
```

::playground

## Muse Image 2 {#muse-image-2}

O Muse Image 2 da Meta (`muse_image_2`) gera imagens em [texto para imagem](/api/text-to-image). `promptText` é obrigatório e aceita até 32.000 caracteres. Inclua até 10 `referenceImages` para editar ou combinar imagens, com valores `tag` únicos e opcionais que você pode citar como `@tag` no prompt.

`ratio` é obrigatório. Use `auto` para um enquadramento escolhido a partir do prompt, ou um destes tamanhos em pixels:

| Proporção | `ratio` |
| - | - |
| 21:9 | `2464:1056` |
| 16:9 | `2048:1152` |
| 3:2 | `1920:1280` |
| 4:3 | `1792:1344` |
| 5:4 | `1760:1408` |
| 1:1 | `1600:1600` |
| 4:5 | `1408:1760` |
| 3:4 | `1344:1792` |
| 2:3 | `1280:1920` |
| 9:16 | `1152:2048` |
| 9:21 | `1056:2464` |

`outputCount` aceita de 1 a 10 imagens, com padrão 1. `outputFormat` aceita `png`, o padrão, `jpeg` ou `webp`. Consulte os [requisitos das imagens de referência](/assets/inputs#muse-image-2-inputs) e os [preços](/guides/pricing#image-generation-pricing).

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 32.000 caracteres |
| Imagens de referência | Até 10 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Tamanhos | `2464:1056`, `2048:1152`, `1920:1280`, `1792:1344`, `1760:1408`, `1600:1600`, `1408:1760`, `1344:1792`, `1280:1920`, `1152:2048`, `1056:2464` |
| Escolhido para você | `auto` |
| Imagens por requisição | De 1 a 10 |
| Arquivos | WebP, PNG, JPEG |

## Preço {#price}

| | |
| --- | --- |
| Qualquer tamanho | 1 crédito por imagem, ou US$ 0,01 |
| Referências | Sem custo extra |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Meta. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

::sample text-to-image--muse_image_2
