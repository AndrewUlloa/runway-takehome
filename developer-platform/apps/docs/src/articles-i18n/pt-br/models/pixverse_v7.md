---
outdated: true
title: PixVerse V7
summary: Vídeo de até 60 segundos, com som se você quiser.
type: model
makes: video
added: 2026-12-15
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `pixverse_v7`
Preço: A partir de US$ 0,036 por segundo
Duração: 3 a 60 segundos
Criado por: PixVerse
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro quadro.
- Vídeo para vídeo, que muda um vídeo ou o segue.

No prompt, chame as referências de `@Image1`, `@Video1` e `@Audio1`, ou pelo `tag` delas. O prompt pode ter 2.048 bytes.

A partir de uma imagem, o vídeo mantém o formato dela, então deixe `ratio` de fora. O áudio de referência precisa de pelo menos uma imagem ou um vídeo junto.

Cada clipe de referência dura de 3 a 30 segundos, e 30 no total para cada tipo.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 2.048 bytes |
| Quadros | Uma imagem, como primeiro quadro |
| Imagens de referência | Até 30 |
| Vídeos de referência | Até 5, contando o que você muda |
| Áudio de referência | Até 5 clipes |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |
| Tamanho do vídeo e do áudio | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Resolução | `480p`, `720p`, `1080p`, `2k` |
| Formatos | `16:9`, `4:3`, `3:2`, `21:9`, `1:1`, `9:16`, `3:4`, `2:3` |
| Escolhido para você | `auto` |

## Preço {#price}

| | |
| --- | --- |
| 480p | 3,552 créditos por segundo, ou US$ 0,03552 |
| 720p | 7,104 créditos por segundo, ou US$ 0,07104 |
| 1080p | 14,208 créditos por segundo, ou US$ 0,14208 |
| 2K | 26,64 créditos por segundo, ou US$ 0,2664 |
| Vídeo de entrada | O mesmo preço por segundo dele |
| Exemplo | Um vídeo em 720p de cinco segundos usa 36 créditos, ou US$ 0,36 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | PixVerse. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--pixverse_v7

### A partir de uma imagem {#from-an-image}

::sample image-to-video--pixverse_v7

### A partir de um vídeo {#from-a-video}

::sample video-to-video--pixverse_v7
