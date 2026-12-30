---
outdated: true
title: Veo 3.1 Fast
summary: Um Veo 3.1 mais rápido, com som e fala.
type: model
makes: video
added: 2025-10-15
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `veo3.1_fast`
Preço: A partir de US$ 0,10 por segundo
Duração: 4, 6 ou 8 segundos
Criado por: Google
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro ou último quadro.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 1.000 caracteres |
| Quadros | Um primeiro quadro, um último quadro ou os dois |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Tamanhos | `1280:720`, `720:1280`, `1080:1920`, `1920:1080` |

## Preço {#price}

| | |
| --- | --- |
| Com som | 15 créditos por segundo, ou US$ 0,15 |
| Sem som | 10 créditos por segundo, ou US$ 0,10 |
| Exemplo | Um vídeo de oito segundos com som usa 120 créditos, ou US$ 1,20 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Google. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A Google tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--veo3.1_fast

### A partir de uma imagem {#from-an-image}

::sample image-to-video--veo3.1_fast
