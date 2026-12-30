---
outdated: true
title: Grok Imagine Video 1.5
summary: Vídeo com som, de 1 a 15 segundos.
type: model
makes: video
added: 2026-08-07
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `grok_imagine_1_5`
Preço: A partir de US$ 0,10 por segundo
Duração: 1 a 15 segundos
Criado por: xAI
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro quadro.

No prompt, chame as imagens de `[Image 1]`. O som precisa de pelo menos uma imagem junto e, com imagens, o maior tamanho é 720p.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 2.500 caracteres |
| Quadros | Uma imagem, como primeiro quadro |
| Imagens de referência | Até 7 |
| Áudio de referência | Até 3 clipes |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |
| Tamanho do áudio | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Resolução | `480p`, `720p`, `1080p` |
| Formatos | `1:1`, `16:9`, `9:16`, `4:3`, `3:4`, `3:2`, `2:3` |

## Preço {#price}

| | |
| --- | --- |
| 480p | 10 créditos por segundo, ou US$ 0,10 |
| 720p | 16 créditos por segundo, ou US$ 0,16 |
| 1080p | 29 créditos por segundo, ou US$ 0,29 |
| Cada imagem ou som | 1 crédito |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | xAI. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--grok_imagine_1_5

### A partir de uma imagem {#from-an-image}

::sample image-to-video--grok_imagine_1_5
