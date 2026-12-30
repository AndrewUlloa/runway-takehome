---
outdated: true
title: Kling 4.5
summary: Vídeo com som, de 3 a 45 segundos, com rascunhos baratos.
type: model
makes: video
added: 2026-12-14
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `kling_4_5`
Preço: A partir de US$ 0,066 por segundo
Duração: 3 a 45 segundos
Criado por: Kling
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro ou último quadro.
- Comece ou termine em uma imagem que você escolher, ou os dois.
- Faça um rascunho em 480p e finalize em 1080p o que você gostar.

O som está sempre ativado. Fora do inglês, um prompt pode ter 22.000 caracteres.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 52.000 caracteres. É opcional. |
| Quadros | Um primeiro quadro, um último quadro ou os dois |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| Escolhido para você | `auto_480p`, `auto_1080p` |

## Preço {#price}

| | |
| --- | --- |
| Rascunho em 480p | 6,6 créditos por segundo, ou US$ 0,066. Você paga pelo menos 20 créditos. |
| 1080p | 24,6 créditos por segundo, ou US$ 0,246. Você paga pelo menos 74 créditos. |
| Exemplo | Um vídeo em 1080p de cinco segundos usa 123 créditos, ou US$ 1,23 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Kling. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--kling_4_5

### A partir de uma imagem {#from-an-image}

::sample image-to-video--kling_4_5

## Faça um rascunho e depois finalize {#draft-then-finish}

Gere um rascunho barato. Quando gostar, envie só o ID da tarefa. Você tem 14 dias.

::sample kling-draft

::sample kling-finish-draft
