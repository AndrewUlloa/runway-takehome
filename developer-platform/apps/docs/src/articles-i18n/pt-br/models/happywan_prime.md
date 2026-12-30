---
outdated: true
title: HappyWan Prime
summary: Um HappyWan mais rápido, que também cria em 4K e HDR.
type: model
makes: video
added: 2026-12-07
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `happywan_prime`
Preço: A partir de US$ 0,068 por segundo
Duração: 2 a 45 segundos
Criado por: Alibaba
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro ou último quadro.
- Vídeo para vídeo, que muda um vídeo ou o segue.
- Edite um vídeo ou continue-o, com `mode` definido como `edit` ou `extend`.
- 4K em HDR, com `dynamicRange` definido como `hdr`.

Para `edit` e `extend`, use um `ratio` automático. `edit` segue a duração do seu vídeo, então deixe `duration` de fora.

`3840:2160` e `4096:2160` funcionam com texto e referências, mas não com um primeiro ou último quadro. `auto_4k` funciona com tudo.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 25.000 caracteres |
| Quadros | Um primeiro quadro, um último quadro ou os dois |
| Imagens de referência | Até 50 |
| Vídeos de referência | Até 10, contando o que você muda |
| Áudio de referência | Até 10 clipes |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |
| Tamanho do vídeo e do áudio | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| 4K | `4410:1890`, `3840:2160`, `3336:2502`, `2880:2880`, `2502:3336`, `2160:3840`, `4096:2160` |
| Escolhido para você | `auto_480p`, `auto_720p`, `auto_1080p`, `auto_4k` |

## Preço {#price}

| | |
| --- | --- |
| 480p | 6,8 créditos por segundo, ou US$ 0,068 |
| 720p | 14 créditos por segundo, ou US$ 0,14 |
| 1080p | 28 créditos por segundo, ou US$ 0,28 |
| 4K | 51 créditos por segundo, ou US$ 0,51 |
| 4K HDR | 59 créditos por segundo, ou US$ 0,59 |
| Vídeo de entrada | Mais 4,08; 8,4; 16,8 ou 31 créditos por segundo dele, conforme o tamanho |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Alibaba. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--happywan_prime

### A partir de uma imagem {#from-an-image}

::sample image-to-video--happywan_prime

### A partir de um vídeo {#from-a-video}

::sample video-to-video--happywan_prime

## Crie um vídeo HDR em 4K {#make-a-4k-hdr-video}

O HDR só funciona em 4K.

::sample happywan-hdr

## Siga o estilo de uma imagem {#follow-the-style-of-an-image}

Sem `position`, a imagem orienta o estilo em vez de fixar um quadro.

::sample happywan-image

## Edite um vídeo em 4K {#edit-a-video-in-4k}

::sample happywan-edit
