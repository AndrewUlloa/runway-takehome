---
outdated: true
title: Entradas
summary: Formatos, tamanhos e proporções aceitos para as imagens, os vídeos e os sons que você envia.
type: reference
updated: 2026-12-30
related:
  - /assets/uploads: Envie um arquivo acima destes limites
  - /errors/troubleshooting: Corrija um arquivo recusado
  - /guides/choose-a-model: Descubra quais entradas cada modelo aceita
---

## Limites de tamanho {#size-limits}

| Tipo | Link HTTPS | URI de dados | Upload |
| --- | --- | --- | --- |
| Imagem | 16 MB | 5 MB | 200 MB |
| Vídeo | 32 MB | 5 MB | 200 MB |
| Áudio | 32 MB | 5 MB | 200 MB |

Um URI de dados é cerca de um terço maior que o arquivo. Para ficar abaixo de 5 MB, comece com um arquivo de até 3,3 MB. Um modelo pode ter um limite próprio, menor.

## Regras para links {#rules-for-links}

- Use `https://` e um nome de domínio, não um endereço IP.
- Mantenha o endereço com até 2.048 caracteres.
- Responda a requisições `HEAD` e envie `Content-Type` e `Content-Length` corretos. A Runway não aceita `application/octet-stream`.
- Não redirecione. A Runway não segue redirecionamentos.
- Se você bloqueia bots, libere o user agent que começa com `RunwayML API/`.

## Regras para URIs de dados {#rules-for-data-uris}

Comece com o tipo do arquivo e depois o texto em base64: `data:image/jpeg;base64,`. Você pode usar um URI de dados em qualquer lugar em que um link funcione, a menos que o campo diga o contrário.

## Qual usar {#which-one-to-use}

Um link é o mais rápido, porque a Runway pode começar antes de o arquivo chegar. Um URI de dados poupa uma etapa em arquivos pequenos, mas deixa a própria requisição mais lenta. Um [upload](/assets/uploads) serve para todo o resto.

## Imagens {#images}

| Formato | Content-Type |
| --- | --- |
| JPEG | `image/jpeg` ou `image/jpg` |
| PNG | `image/png` |
| WebP | `image/webp` |

GIF não funciona. Para uma imagem de referência, fique entre 640 × 640 pixels e 4K. Nenhum lado pode passar de 8.000 pixels.

## Vídeos {#videos}

| Arquivo | Content-Type | Codecs |
| --- | --- | --- |
| `.mp4` | `video/mp4` | H.264, H.265, AV1 |
| `.mov` | `video/quicktime` | H.264, H.265, ProRes |
| `.mkv` | `video/x-matroska` | H.264, H.265, VP8, VP9, AV1 |
| `.webm` | `video/webm` | VP8, VP9, AV1 |
| `.3gp` | `video/3gpp` | H.264 |
| `.ogv` | `video/ogg` | Theora |

Formatos mais antigos também funcionam, mas têm qualidade pior para o mesmo tamanho: AVI, FLV, MPEG-2 e MJPEG em um `.mov`. A Runway lê o tipo no cabeçalho, não no nome do arquivo.

## Áudio {#audio}

| Arquivo | Content-Type | Codecs |
| --- | --- | --- |
| `.mp3` | `audio/mpeg` ou `audio/mp3` | MP3 |
| `.wav` | `audio/wav`, `audio/wave` ou `audio/x-wav` | PCM |
| `.flac` | `audio/flac` ou `audio/x-flac` | FLAC |
| `.m4a` | `audio/mp4` ou `audio/x-m4a` | AAC, ALAC |
| `.aac` | `audio/aac` ou `audio/x-aac` | AAC |

## Proporção {#shape}

Quando sua imagem ou seu vídeo não corresponde ao `ratio` pedido, a API corta a partir do centro. Cada modelo também aceita uma faixa de proporções. O número é a largura dividida pela altura.

| Modelo | Mais estreita | Mais larga |
| --- | --- | --- |
| Gen-4.5 | 0,5 | 2 |
| Gen-4 Turbo e Act-Two | 0,5 | 2,358 |
| Seedance e Kling | 0,4 | 2,5 |
| MiniMax H3 e H3 Max | 0,2 | 4 |
| Veo 3.1 e Gemini Omni Flash | 0,5 | 2 |
| HappyHorse 1.0 | 0,55 | 1,8 |
| Nano Banana e MiniMax H3 Image | 0,25 | 4 |
| Ideogram 4.5 | 0,167 | 6 |

O Seedance não recusa uma imagem fora da faixa. Ele adiciona barras pretas.

## Fotos para 3D {#3d-pictures}

Envie vistas de um único objeto. O Trellis 2 aceita exatamente uma foto, com até 4.096 pixels de cada lado. Para Tripo e Hunyuan, consulte [Adicione mais ângulos](/guides/3d#add-more-views).
