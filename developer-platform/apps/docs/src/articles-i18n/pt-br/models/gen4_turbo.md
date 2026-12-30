---
outdated: true
title: Gen-4 Turbo
summary: O jeito mais rápido da Runway de transformar uma imagem em vídeo.
type: model
makes: video
added: 2025-04-04
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `gen4_turbo`
Preço: US$ 0,05 por segundo
Duração: 2 a 10 segundos
Criado por: Runway
```

::playground

## O que faz {#what-it-does}

- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro quadro.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 1.000 caracteres. É opcional. |
| Quadros | Uma imagem, como primeiro quadro |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Tamanhos | `1280:720`, `720:1280`, `1104:832`, `832:1104`, `960:960`, `1584:672` |

## Preço {#price}

| | |
| --- | --- |
| Qualquer tamanho | 5 créditos por segundo, ou US$ 0,05 |
| Exemplo | Um vídeo de cinco segundos usa 25 créditos, ou US$ 0,25 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Runway. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

::sample image-to-video--gen4_turbo
