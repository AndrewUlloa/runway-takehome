---
title: Kling 4.0
summary: Vídeo 720p ou 1080p de 3 a 30 segundos a partir de texto, quadros e referências de imagem ou vídeo, ou edição de um vídeo de origem.
type: model
makes: video
added: 2026-10-23
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `kling_4`
Preço: A partir de US$ 0,157 por segundo
Duração: 3 a 30 segundos
Criado por: Kling
```

::playground

- [Vídeo para vídeo](/api/video-to-video)

## Prompts de várias tomadas do Kling 4.0 {#kling-4-0-multi-shot-prompts}

Para gerar várias tomadas em um só vídeo do Kling 4.0, descreva em `promptText` a ordem das tomadas, os intervalos de tempo e as transições. Defina `duration` com a duração total do clipe, coberta pelos intervalos das tomadas.

Por exemplo, esta requisição de [texto para vídeo](/api/text-to-video) pede um vídeo de 8 segundos com cortes aos 2 e 6 segundos:

::sample multi-shot-prompt

Os tempos das tomadas são instruções para o modelo, não pontos de edição exatos por quadro. Revise o clipe gerado quando o ritmo preciso for importante. Veja mais exemplos no [guia de prompts do Kling](https://kling.ai/quickstart/kling-4-model-user-guide).

Para testar no [playground](/playground), escolha Kling 4.0 em texto para vídeo, cole a lista de tomadas no campo do prompt e defina a duração como 8 segundos.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 26.000 caracteres |
| Quadros | Um primeiro quadro, um último quadro ou os dois |
| Imagens de referência | Até 10 |
| Vídeos de referência | Até 5, contando o que você muda |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |
| Tamanho do vídeo | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 720p | `1280:720`, `720:1280`, `940:940`, `1460:624` |
| 1080p | `1920:1080`, `1080:1920`, `1440:1440`, `2200:940` |
| 4K | `3840:2160`, `2160:3840`, `2880:2880`, `4396:1884` |
| Escolhido para você | `auto_720p`, `auto_1080p`, `auto_4k` |

## Preço {#price}

| | |
| --- | --- |
| 720p | 15,7 créditos por segundo, ou US$ 0,157 |
| 1080p | 23,5 créditos por segundo, ou US$ 0,235 |
| 720p com vídeo de entrada | 9,4 créditos por segundo, mais 9,4 por segundo de entrada ou de saída, o que for mais longo |
| 1080p com vídeo de entrada | 14,1 créditos por segundo, mais 14,1 por segundo de entrada ou de saída, o que for mais longo |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Kling. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--kling_4

### A partir de uma imagem {#from-an-image}

::sample image-to-video--kling_4

### A partir de um vídeo {#from-a-video}

::sample video-to-video--kling_4
