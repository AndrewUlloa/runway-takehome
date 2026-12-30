---
title: Gen-4 Image Turbo
summary: O modelo de imagem mais rápido e econômico da Runway.
type: model
makes: image
added: 2025-08-19
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `gen4_image_turbo`
Preço: US$ 0,02 por imagem
Criado por: Runway
```

::playground

- [Guia](https://help.runwayml.com/hc/en-us/articles/40042718905875-Gen-4-Image-References-Guide)

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 1.000 caracteres |
| Imagens de referência | Até 3. Precisa de pelo menos uma. |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `1080:1080`, `1168:880`, `1360:768`, `1440:1080`, `1080:1440`, `1808:768`, `1280:720`, `720:1280`, `720:720`, `960:720`, `720:960`, `1680:720` |
| 1.5K | `1920:1080`, `1080:1920`, `2112:912` |

## Preço {#price}

| | |
| --- | --- |
| Qualquer tamanho | 2 créditos por imagem, ou US$ 0,02 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Runway. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

::sample text-to-image--gen4_image_turbo
