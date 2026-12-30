---
outdated: true
title: WAN 3.0 Prime
summary: Um WAN 3.0 mais rápido.
type: model
makes: video
added: 2026-08-28
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `wan3_prime`
Preço: A partir de US$ 0,068 por segundo
Duração: 2 a 30 segundos
Criado por: Alibaba
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro ou último quadro.

Os clipes de referência somam menos de 15 segundos. Você não pode combinar um primeiro ou último quadro com referências.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 20.000 caracteres |
| Quadros | Um primeiro quadro, um último quadro ou os dois |
| Imagens de referência | Até 10 |
| Vídeos de referência | Até 5 |
| Áudio de referência | Até 5 clipes |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |
| Tamanho do vídeo e do áudio | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 480p | `832:480`, `720:544`, `624:624`, `544:720`, `480:832` |
| 720p | `1280:720`, `1104:832`, `960:960`, `832:1104`, `720:1280` |
| 1080p | `1920:1080`, `1648:1248`, `1440:1440`, `1248:1648`, `1080:1920` |
| Escolhido para você | `auto_480p`, `auto_720p`, `auto_1080p` |

## Preço {#price}

| | |
| --- | --- |
| 480p | 6,8 créditos por segundo, ou US$ 0,068 |
| 720p | 14 créditos por segundo, ou US$ 0,14 |
| 1080p | 28 créditos por segundo, ou US$ 0,28 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Alibaba. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--wan3_prime

### A partir de uma imagem {#from-an-image}

::sample image-to-video--wan3_prime
