---
outdated: true
title: Grok Imagine Video 1.5 Lite
summary: Vídeo rápido e de baixo custo, de 1 a 15 segundos.
type: model
makes: video
added: 2026-10-01
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `grok_imagine_1_5_lite`
Preço: A partir de US$ 0,02 por segundo
Duração: 1 a 15 segundos
Criado por: xAI
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro quadro.

O 1080p é criado em 720p e depois ampliado.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 2.500 caracteres |
| Quadros | Uma imagem, como primeiro quadro |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 480p | `848:480`, `480:848`, `480:480`, `640:480`, `480:640`, `720:480`, `480:720` |
| 720p | `1280:720`, `720:1280`, `720:720`, `960:720`, `720:960`, `1088:720`, `720:1088` |
| 1080p | `1904:1072`, `1072:1904`, `1424:1424`, `1648:1232`, `1232:1648`, `1744:1152`, `1152:1744` |
| Escolhido para você | `auto_480p`, `auto_720p`, `auto_1080p` |

## Preço {#price}

| | |
| --- | --- |
| 480p | 2 créditos por segundo, ou US$ 0,02 |
| 720p | 3 créditos por segundo, ou US$ 0,03 |
| 1080p | 14 créditos por segundo, ou US$ 0,14 |
| Primeiro quadro | 1 crédito |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | xAI. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--grok_imagine_1_5_lite

### A partir de uma imagem {#from-an-image}

::sample image-to-video--grok_imagine_1_5_lite
