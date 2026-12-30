---
outdated: true
title: HappyHorse 1.0
summary: Vídeo com som, de 3 a 15 segundos.
type: model
makes: video
added: 2026-05-29
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `happyhorse_1_0`
Preço: A partir de US$ 0,15 por segundo
Duração: 3 a 15 segundos
Criado por: Alibaba
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro quadro.

A partir de uma imagem, o vídeo mantém o formato dela.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 2.500 caracteres |
| Quadros | Uma imagem, como primeiro quadro |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Resolução | `720p`, `1080p` |
| 720p | `1280:720`, `720:1280`, `960:960`, `1108:832`, `832:1108` |
| 1080p | `1920:1080`, `1080:1920`, `1440:1440`, `1662:1248`, `1248:1662` |

## Preço {#price}

| | |
| --- | --- |
| 720p | 15 créditos por segundo, ou US$ 0,15 |
| 1080p | 30 créditos por segundo, ou US$ 0,30 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Alibaba. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--happyhorse_1_0

### A partir de uma imagem {#from-an-image}

::sample image-to-video--happyhorse_1_0
