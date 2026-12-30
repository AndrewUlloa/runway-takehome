---
outdated: true
title: Gen-4 Image
summary: O modelo de imagem da própria Runway, com até 3 referências.
type: model
makes: image
added: 2025-05-16
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `gen4_image`
Preço: A partir de US$ 0,05 por imagem
Criado por: Runway
```

::playground

## O que faz {#what-it-does}

- [Imagens](/guides/image) a partir de um prompt, com ou sem referências.

Dê a uma imagem um `tag` e escreva `@tag` no prompt.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 1.000 caracteres |
| Imagens de referência | Até 3 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `1080:1080`, `1168:880`, `1360:768`, `1440:1080`, `1080:1440`, `1808:768`, `1280:720`, `720:1280`, `720:720`, `960:720`, `720:960`, `1680:720` |
| 1,5K | `1920:1080`, `1080:1920`, `2112:912` |

## Preço {#price}

| | |
| --- | --- |
| 720p | 5 créditos por imagem, ou US$ 0,05 |
| 1080p | 8 créditos por imagem, ou US$ 0,08 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Runway. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

::sample text-to-image--gen4_image
