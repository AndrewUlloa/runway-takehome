---
outdated: true
title: Kling 3.0 4K
summary: Vídeo em 4K de 3 a 15 segundos, a partir de texto ou imagem.
type: model
makes: video
added: 2026-10-13
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `kling3.0_4k`
Preço: US$ 0,43 por segundo
Duração: 3 a 15 segundos
Criado por: Kling
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro ou último quadro.

O preço é o mesmo com ou sem som.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 2.500 caracteres. É opcional. |
| Quadros | Um primeiro quadro, um último quadro ou os dois |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Tamanhos | `3840:2160`, `2160:3840`, `2880:2880` |

## Preço {#price}

| | |
| --- | --- |
| 4K | 43 créditos por segundo, ou US$ 0,43 |
| Exemplo | Um vídeo de cinco segundos usa 215 créditos, ou US$ 2,15 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Kling. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--kling3.0_4k

### A partir de uma imagem {#from-an-image}

::sample image-to-video--kling3.0_4k
