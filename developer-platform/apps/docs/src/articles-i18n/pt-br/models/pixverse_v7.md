---
title: PixVerse V7
summary: Vídeo de até 60 segundos em 480p, 720p, 1080p e 2k, com áudio nativo que pode ser desligado, animação a partir do primeiro quadro e até 30 imagens, 5 vídeos e 5 áudios de referência.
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

- [Vídeo para vídeo](/api/video-to-video)

## Referências e endpoints do PixVerse V7 {#pixverse-v7-references-and-endpoints}

O PixVerse V7 (`pixverse_v7`) gera de 3 a 60 segundos de vídeo (padrão 5) com `resolution` de `480p`, `720p` (padrão), `1080p` ou `2k` em [texto para vídeo](/api/text-to-video), [imagem para vídeo](/api/image-to-video) e [vídeo para vídeo](/api/video-to-video). O áudio nativo vem ativado (`audio: true`) e pode ser desativado (`audio: false`) sem mudar o preço. O `seed` opcional aceita um inteiro de `0` a `2147483647`.

| Endpoint | Modo | `promptText` | `ratio` | Referências |
| - | - | - | - | - |
| `POST /v1/text_to_video` | Texto para vídeo ou referência para vídeo | Obrigatório (até 2.048 bytes em UTF-8) | `16:9` (padrão), `4:3`, `3:2`, `21:9`, `1:1`, `9:16`, `3:4`, `2:3`; `auto` (padrão) quando há referências visuais | Até 30 imagens, 5 vídeos e 5 clipes de áudio |
| `POST /v1/image_to_video` | Imagem do primeiro quadro para vídeo (URI em `promptImage` ou `[{ uri, position: "first" }]`) | Opcional (até 2.048 bytes em UTF-8) | Não aceito (segue a proporção do quadro de entrada) | Não compatível |
| `POST /v1/video_to_video` | Vídeo para vídeo ou referência para vídeo (`promptVideo` usa 1 dos 5 espaços de vídeo) | Obrigatório (até 2.048 bytes em UTF-8) | `auto` (padrão) ou qualquer uma das 8 proporções acima | `promptVideo` mais até 4 `referenceVideos`, 30 imagens e 5 clipes de áudio |

Em texto para vídeo sem referências de imagem ou vídeo, `ratio: "auto"` é recusado. Imagem para vídeo não pode ser combinada com `references`, `referenceVideos` ou `referenceAudio`.

### Limites de referências e como citá-las no prompt {#reference-limits-and-prompt-addressing}

- **`references`** (imagens): até 30 objetos `{ uri, tag? }` com tags únicas opcionais. Cite-as em `promptText` como `@Image1`, `@Image2` ou `@<tag>`. Imagens com mais de 2048 px em um dos lados são redimensionadas automaticamente para caber em 2048×2048.
- **`referenceVideos`** (MP4 ou MOV): até 5 clipes em texto para vídeo, ou até 4 em vídeo para vídeo, porque `promptVideo` ocupa 1 espaço. Cada clipe precisa ter de 3 a 30 segundos (até 32 MB por URL HTTPS ou até 47 MB por [upload temporário](/assets/uploads)); a duração somada não pode passar de 30 segundos. Cite-os como `@Video1`, `@Video2` e assim por diante.
- **`referenceAudio`** (MP3, M4A ou WAV): até 5 clipes, cada um com 3 a 30 segundos e no máximo 15 MB; a duração somada não pode passar de 30 segundos. Exige pelo menos uma referência de imagem ou vídeo. Cite-os como `@Audio1`, `@Audio2` e assim por diante.

::sample reference-everything

Consulte os [preços](/guides/pricing#video-generation-pricing) por resolução e a cobrança dos vídeos de referência.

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
