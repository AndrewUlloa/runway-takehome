---
outdated: true
title: Kling 2.5 Turbo Pro
summary: Vídeo de 5 ou 10 segundos, a partir de texto ou imagem.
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
ID do modelo: `kling2.5_turbo_pro`
Preço: US$ 0,12 por segundo
Duração: 5 ou 10 segundos
Criado por: Kling
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro ou último quadro.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 2.500 caracteres |
| Quadros | Um primeiro quadro, um último quadro ou os dois |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Tamanhos | `1920:1080`, `1440:1440`, `1080:1920`, `1280:720`, `720:720`, `720:1280` |

## Preço {#price}

| | |
| --- | --- |
| Qualquer tamanho | 12 créditos por segundo, ou US$ 0,12 |
| Exemplo | Um vídeo de cinco segundos usa 60 créditos, ou US$ 0,60 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Kling. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--kling2.5_turbo_pro

### A partir de uma imagem {#from-an-image}

::sample image-to-video--kling2.5_turbo_pro
