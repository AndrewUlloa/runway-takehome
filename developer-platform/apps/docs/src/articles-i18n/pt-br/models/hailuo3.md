---
outdated: true
title: MiniMax H3
summary: Vídeo que segue imagens, clipes e som.
type: model
makes: video
added: 2026-08-05
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `hailuo3`
Preço: A partir de US$ 0,10 por segundo
Duração: 5 a 15 segundos
Criado por: MiniMax
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro ou último quadro.
- Vídeo para vídeo, que muda um vídeo ou o segue.

Você não pode combinar um primeiro ou último quadro com outras imagens de referência. O áudio de referência precisa de imagens de referência.

`ratio` só pode ser `adaptive` quando você envia uma imagem ou um vídeo.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 6.000 caracteres |
| Quadros | Um primeiro quadro, um último quadro ou os dois |
| Imagens de referência | Até 9 |
| Vídeos de referência | Até 3, contando o que você muda |
| Áudio de referência | Até 3 clipes |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |
| Tamanho do vídeo e do áudio | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Resolução | `768p`, `2k` |
| Formatos | `21:9`, `16:9`, `4:3`, `1:1`, `3:4`, `9:16` |
| Escolhido para você | `adaptive` |

## Preço {#price}

| | |
| --- | --- |
| 768p | 10 créditos por segundo, ou US$ 0,10 |
| 2K | 15 créditos por segundo, ou US$ 0,15 |
| Cada imagem | 2 créditos |
| Vídeo de entrada | O mesmo preço por segundo dele, até 15 segundos |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | MiniMax. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--hailuo3

### A partir de uma imagem {#from-an-image}

::sample image-to-video--hailuo3

### A partir de um vídeo {#from-a-video}

::sample video-to-video--hailuo3
