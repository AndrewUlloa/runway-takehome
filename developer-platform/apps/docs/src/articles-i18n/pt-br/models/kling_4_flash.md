---
outdated: true
title: Kling 4.0 Flash
summary: Um Kling 4.0 mais rápido, em 720p, de 3 a 20 segundos.
type: model
makes: video
added: 2026-11-05
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `kling_4_flash`
Preço: A partir de US$ 0,094 por segundo
Duração: 3 a 20 segundos
Criado por: Kling
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro quadro.
- Vídeo para vídeo, que muda um vídeo ou o segue.

O som está sempre ativado. Os vídeos de entrada contam no máximo 20 segundos no total.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 26.000 caracteres |
| Quadros | Uma imagem, como primeiro quadro |
| Imagens de referência | Até 10 |
| Vídeos de referência | Até 5 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |
| Tamanho do vídeo | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| A partir de texto | `1280:720`, `720:1280`, `960:960`, `1464:628`, `auto_720p`, `940:940`, `1460:624` |
| A partir de uma imagem | `auto_720p` |
| A partir de um vídeo | `1280:720`, `720:1280`, `960:960`, `1464:628`, `auto_720p`, `940:940`, `1460:624` |

## Preço {#price}

| | |
| --- | --- |
| 720p | 9,4 créditos por segundo, ou US$ 0,094. Você paga pelo menos 29 créditos. |
| Com vídeo de entrada | 6,3 créditos por segundo, mais 6,3 por segundo de entrada ou de saída, o que for mais longo |
| Exemplo | Um vídeo de cinco segundos usa 47 créditos, ou US$ 0,47 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Kling. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--kling_4_flash

### A partir de uma imagem {#from-an-image}

::sample image-to-video--kling_4_flash

### A partir de um vídeo {#from-a-video}

::sample video-to-video--kling_4_flash
