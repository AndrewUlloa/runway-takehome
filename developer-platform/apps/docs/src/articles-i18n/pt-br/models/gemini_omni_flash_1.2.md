---
outdated: true
title: Gemini Omni 1.2 Flash
summary: Cria, edita e continua vídeos, em até 4K.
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
ID do modelo: `gemini_omni_flash_1.2`
Preço: A partir de US$ 0,02 por segundo
Duração: 3 a 15 segundos
Criado por: Google
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro ou último quadro.
- Vídeo para vídeo, que muda um vídeo ou o segue.
- Edite um vídeo ou continue-o, com `mode` definido como `edit` ou `extend`.

Com `duration` definido como `auto`, a Runway reserva créditos para 15 segundos e devolve o que você não usar.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 4.000 caracteres |
| Quadros | Um primeiro quadro, um último quadro ou os dois |
| Imagens de referência | Até 5 |
| Vídeos de referência | Até 3 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |
| Tamanho do vídeo | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Tamanhos | `640:360`, `360:640`, `1280:720`, `720:1280`, `1920:1080`, `1080:1920`, `3840:2160`, `2160:3840` |

## Preço {#price}

| | |
| --- | --- |
| 360p | 2 créditos por segundo, ou US$ 0,02 |
| 720p | 7 créditos por segundo, ou US$ 0,07 |
| 1080p | 10 créditos por segundo, ou US$ 0,10 |
| 4K | 21 créditos por segundo, ou US$ 0,21 |
| Cada imagem | 1 crédito |
| Vídeo de entrada | 1 crédito por segundo dele |
| Mínimo a pagar | 6 créditos, ou US$ 0,06 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Google. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A Google tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--gemini_omni_flash_1.2

### A partir de uma imagem {#from-an-image}

::sample image-to-video--gemini_omni_flash_1.2

### A partir de um vídeo {#from-a-video}

::sample video-to-video--gemini_omni_flash_1.2
