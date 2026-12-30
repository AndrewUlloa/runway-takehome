---
outdated: true
title: Seedance 2.6
summary: Vídeo de até 30 segundos e 4K, com som.
type: model
makes: video
added: 2026-12-18
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `seedance2_6`
Preço: A partir de US$ 0,32 por segundo
Duração: 4 a 30 segundos
Criado por: ByteDance
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro ou último quadro.
- Vídeo para vídeo, que muda um vídeo ou o segue.
- [Edite um vídeo ou continue-o](/guides/video#edit-a-video-you-have), com `mode` definido como `edit` ou `extend`.

`edit` e `extend` mantêm o formato do seu vídeo, então deixe `ratio` de fora. Os vídeos de entrada precisam ter pelo menos 480p.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 15.000 caracteres. É opcional. |
| Quadros | Um primeiro quadro, um último quadro ou os dois |
| Imagens de referência | Até 30 |
| Vídeos de referência | Até 10, contando o que você muda |
| Áudio de referência | Até 10 clipes |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |
| Tamanho do vídeo e do áudio | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| 4K | `4398:1886`, `3840:2160`, `3326:2494`, `2880:2880`, `2494:3326`, `2160:3840`, `3840:1646`, `3840:2880`, `3840:3840`, `2880:3840` |

## Preço {#price}

| | |
| --- | --- |
| 720p | 32 créditos por segundo, ou US$ 0,32 |
| 1080p | 72 créditos por segundo, ou US$ 0,72 |
| 4K | 117 créditos por segundo, ou US$ 1,17 |
| Vídeo de entrada | Mais 16, 36 ou 61 créditos por segundo dele, conforme o tamanho |
| Mínimo a pagar | 128 créditos, ou US$ 1,28 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | ByteDance. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A ByteDance tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--seedance2_6

### A partir de uma imagem {#from-an-image}

::sample image-to-video--seedance2_6

### A partir de um vídeo {#from-a-video}

::sample video-to-video--seedance2_6
