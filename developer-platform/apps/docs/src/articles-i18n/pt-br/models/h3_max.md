---
outdated: true
title: MiniMax H3 Max
summary: Vídeo de baixo custo com som, de 5 a 15 segundos.
type: model
makes: video
added: 2026-09-03
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `h3_max`
Preço: A partir de US$ 0,05 por segundo
Duração: 5 a 15 segundos
Criado por: MiniMax
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro ou último quadro.

O vídeo mantém o formato da sua imagem. As imagens precisam ter pelo menos 256 pixels em cada lado.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 6.000 caracteres |
| Quadros | Um primeiro quadro, um último quadro ou os dois |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Resolução | `480p`, `768p` |

## Preço {#price}

| | |
| --- | --- |
| 480p | 5 créditos por segundo, ou US$ 0,05 |
| 768p | 8 créditos por segundo, ou US$ 0,08 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | MiniMax. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--h3_max

### A partir de uma imagem {#from-an-image}

::sample image-to-video--h3_max
