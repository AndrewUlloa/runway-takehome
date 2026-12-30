---
outdated: true
title: Kling O3 Pro
summary: Vídeo em 1080p que pode seguir imagens de referência.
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
ID do modelo: `klingO3_pro`
Preço: US$ 0,17 por segundo
Duração: 3 a 15 segundos
Criado por: Kling
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro ou último quadro.
- Vídeo para vídeo, que muda um vídeo ou o segue.

O som não custa nada a mais. Quando você muda um vídeo, paga por segundo do vídeo que envia.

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
| Tamanhos | `1920:1080`, `1080:1920`, `1440:1440` |

## Preço {#price}

| | |
| --- | --- |
| 1080p | 17 créditos por segundo, ou US$ 0,17 |
| Exemplo | Um vídeo de cinco segundos usa 85 créditos, ou US$ 0,85 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Kling. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--klingO3_pro

### A partir de uma imagem {#from-an-image}

::sample image-to-video--klingO3_pro

### A partir de um vídeo {#from-a-video}

::sample video-to-video--klingO3_pro
