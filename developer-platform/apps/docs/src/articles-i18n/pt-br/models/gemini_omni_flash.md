---
outdated: true
title: Gemini Omni Flash
summary: Cria e edita vídeos em 720p, de 3 a 10 segundos.
type: model
makes: video
added: 2026-07-01
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `gemini_omni_flash`
Preço: A partir de US$ 0,10 por segundo
Duração: 3 a 10 segundos
Criado por: Google
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro quadro.
- Vídeo para vídeo, que muda um vídeo ou o segue.

Um vídeo de entrada pode ter no máximo 10 segundos. O resultado mantém a orientação, horizontal ou vertical.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 4.000 caracteres |
| Quadros | Uma imagem, como primeiro quadro |
| Imagens de referência | Até 5 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |
| Tamanho do vídeo | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Tamanhos | `1280:720`, `720:1280` |

## Preço {#price}

| | |
| --- | --- |
| A partir de texto | 10 créditos por segundo, ou US$ 0,10 |
| A partir de uma imagem | 10 créditos por segundo, mais 1 pela imagem |
| A partir de um vídeo | 11 créditos por segundo enviado, mais 1 por imagem de referência |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Google. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A Google tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--gemini_omni_flash

### A partir de uma imagem {#from-an-image}

::sample image-to-video--gemini_omni_flash

### A partir de um vídeo {#from-a-video}

::sample video-to-video--gemini_omni_flash
