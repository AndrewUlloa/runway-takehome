---
outdated: true
title: Kling 4.0
summary: Vídeo de 3 a 30 segundos, a partir de texto, imagens ou clipes.
type: model
makes: video
added: 2026-10-23
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `kling_4`
Preço: A partir de US$ 0,157 por segundo
Duração: 3 a 30 segundos
Criado por: Kling
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro ou último quadro.
- Vídeo para vídeo, que muda um vídeo ou o segue.
- [Várias tomadas em um só prompt](/guides/video#write-several-shots-in-one-prompt).

O som está sempre ativado. A API também lista tamanhos em 4K, mas o preço deles não foi publicado.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 26.000 caracteres |
| Quadros | Um primeiro quadro, um último quadro ou os dois |
| Imagens de referência | Até 10 |
| Vídeos de referência | Até 5, contando o que você muda |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |
| Tamanho do vídeo | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 720p | `1280:720`, `720:1280`, `940:940`, `1460:624` |
| 1080p | `1920:1080`, `1080:1920`, `1440:1440`, `2200:940` |
| 4K | `3840:2160`, `2160:3840`, `2880:2880`, `4396:1884` |
| Escolhido para você | `auto_720p`, `auto_1080p`, `auto_4k` |

## Preço {#price}

| | |
| --- | --- |
| 720p | 15,7 créditos por segundo, ou US$ 0,157 |
| 1080p | 23,5 créditos por segundo, ou US$ 0,235 |
| 720p com vídeo de entrada | 9,4 créditos por segundo, mais 9,4 por segundo de entrada ou de saída, o que for mais longo |
| 1080p com vídeo de entrada | 14,1 créditos por segundo, mais 14,1 por segundo de entrada ou de saída, o que for mais longo |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Kling. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--kling_4

### A partir de uma imagem {#from-an-image}

::sample image-to-video--kling_4

### A partir de um vídeo {#from-a-video}

::sample video-to-video--kling_4

## Escreva várias tomadas {#write-several-shots}

Dê um tempo a cada tomada. Os cortes ficam próximos, mas não exatos no quadro.

::sample multi-shot-prompt
