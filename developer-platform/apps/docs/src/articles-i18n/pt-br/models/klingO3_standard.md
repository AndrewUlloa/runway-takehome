---
title: Kling O3 Standard
summary: Vídeo 720p a partir de texto, imagem ou vídeo, com imagens de referência, áudio opcional e prompts de várias tomadas.
type: model
makes: video
added: 2026-10-13
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `klingO3_standard`
Preço: US$ 0,13 por segundo
Duração: 3 a 15 segundos
Criado por: Kling
```

::playground

- [Vídeo para vídeo](/api/video-to-video)

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 2.500 caracteres |
| Quadros | Um primeiro quadro, um último quadro ou os dois |
| Imagens de referência | Sim. Nenhum limite foi publicado. |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |
| Tamanho do vídeo | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Tamanhos | `1280:720`, `720:1280`, `960:960` |

## Preço {#price}

| | |
| --- | --- |
| 720p | 13 créditos por segundo, ou US$ 0,13 |
| Exemplo | Um vídeo de cinco segundos usa 65 créditos, ou US$ 0,65 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Kling. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--klingO3_standard

### A partir de uma imagem {#from-an-image}

::sample image-to-video--klingO3_standard

### A partir de um vídeo {#from-a-video}

::sample video-to-video--klingO3_standard
