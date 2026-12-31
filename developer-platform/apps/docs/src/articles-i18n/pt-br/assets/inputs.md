---
title: Parâmetros de entrada da API
summary: Conheça os parâmetros de entrada do Runway Dev. Saiba como formatar imagens, vídeos, prompts de texto e outras entradas para solicitações de geração com IA.
type: reference
updated: 2026-12-30
related:
  - /assets/uploads: Envie um arquivo acima destes limites
  - /errors/troubleshooting: Corrija um arquivo recusado
  - /guides/choose-a-model: Descubra quais entradas cada modelo aceita
---

Ao iniciar tarefas no Runway Dev, você geralmente precisará fornecer recursos, como imagens. Há algumas restrições sobre o que pode ser enviado.

Os recursos podem ser fornecidos por URLs ou data URIs.

## Limites de tamanho {#size-limits}

Os limites de tamanho das entradas variam conforme elas sejam fornecidas como URL ou como data URI no corpo JSON da solicitação.

| Tipo de entrada | Limite de tamanho por URL | Limite de tamanho por data URI | Uploads temporários |
| - | - | - | - |
| Imagem | 16 MB | 5 MB | 200 MB |
| Vídeo | 32 MB | 5 MB | 200 MB |
| Áudio | 32 MB | 5 MB | 200 MB |

## Entradas com URLs {#inputs-using-urls}

Em todos os casos, as URLs precisam atender a alguns requisitos mínimos:

1. Todas as URLs devem usar HTTPS.
2. As URLs devem usar um nome de domínio na posição do host, e não um endereço IP.
3. O servidor deve responder com cabeçalhos `Content-Type` e `Content-Length` válidos.
4. Redirecionamentos não são seguidos. Se a URL retornar um código de resposta 3XX, a solicitação será considerada como falha.
5. Nenhuma URL deve passar de `2048` caracteres.

Além disso, o servidor que responde à solicitação deve aceitar solicitações HTTP `HEAD`.

### Valores de `Content-Type` {#content-type-values}

Ao informar uma URL, o cabeçalho de resposta `Content-Type` deve ser retornado e corresponder ao tipo de mídia do recurso. As extensões de arquivo nas URLs não são consideradas. Os `Content-Type` aceitos para cada tipo de recurso estão [listados abaixo](#type-specific-requirements).

Atenção: `application/octet-stream` e outros valores genéricos não são aceitos.

### User agent {#user-agent}

A Runway usa um cabeçalho `User-Agent` que começa com `RunwayML API/` ao fazer solicitações ao seu servidor. Se você usa uma ferramenta contra scraping ou um WAF, inclua esse prefixo na lista de permissões.

## Entradas com data URIs (codificadas em base64) {#inputs-using-data-uris-base64-encoded}

Uma [data URI](https://en.wikipedia.org/wiki/Data_URI_scheme) permite enviar recursos codificados em base64 como parte da solicitação à nossa API, em vez de passar a URL de um recurso hospedado em outro servidor. Isso pode simplificar a integração ao eliminar uma etapa de upload, mas o limite de tamanho dos recursos é menor.

Data URIs são aceitas em qualquer campo que aceite uma URL, salvo indicação em contrário.

* É preciso informar um [tipo de conteúdo](https://en.wikipedia.org/wiki/Media_type) adequado na data URI. Por exemplo, a data URI de um JPEG deve começar com algo como `data:image/jpg;base64,`.
* As data URIs devem usar a extensão base64. O formato esperado é `data:content/type;base64,`.
* O limite de tamanho da data URI (informado acima) vale para a **data URI codificada**. Lembre-se de que a codificação em base64 aumenta o tamanho em cerca de 33%: para uma imagem caber no **limite de 5 MB**, o arquivo binário deve ter **3,3 MB** ou menos.

Data URIs que não sigam essas regras podem ser rejeitadas com um erro 400 Bad Request.

## Entradas com uploads temporários {#inputs-using-ephemeral-uploads}

Veja mais na [nossa documentação sobre uploads temporários](/assets/uploads).

## Considerações sobre URLs, data URIs e uploads temporários {#considerations-of-urls-data-uris-and-ephemeral-uploads}

Se o recurso ainda não estiver em um armazenamento de objetos, enviá-lo como data URI pode poupar uma etapa. No entanto, o limite de tamanho da data URI pode ser pequeno demais para alguns recursos. Se você não tiver certeza de que todos cabem com folga no limite sem codificação, envie-os para um armazenamento de objetos.

Enviar uma solicitação com data URIs em vez de URLs muda o desempenho da sua integração. As data URIs fazem parte da carga da solicitação e, por isso, as solicitações HTTP demoram mais para ser enviadas: todos os dados precisam chegar em série aos nossos servidores. Como o JSON do corpo precisa ser processado antes de extrair os recursos das data URIs, a latência das nossas respostas pode aumentar.

Já as URLs podem ser processadas imediatamente em paralelo. Assim, o tempo entre o envio da solicitação HTTP e o início do processamento tende a ser bem menor. No entanto, a latência entre os nossos servidores e o servidor que hospeda os recursos pode aumentar o tempo total. Usar uma CDN ou um serviço de armazenamento de objetos ajuda a reduzir esse custo.

Os [uploads temporários](/assets/uploads) da Runway oferecem as vantagens do armazenamento de objetos (como as URLs) sem que você precise montar a própria infraestrutura. Os recursos são enviados do seu servidor para o armazenamento de objetos da Runway, que retorna uma URI `runway://` utilizável em qualquer lugar que aceite uma URL HTTPS. Importante: essas URIs só podem ser usadas por 24 horas após a criação. Os uploads temporários também têm limite de taxa e exigem arquivos de pelo menos 512 bytes (0,5 KB).

## Requisitos por tipo {#type-specific-requirements}

### Imagens {#images}

Nos campos que aceitam imagens, o recurso deve usar uma das codificações a seguir, com o cabeçalho `Content-Type` correspondente:

| Codec | Cabeçalho `Content-Type` |
| - | - |
| JPEG | `image/jpg` ou `image/jpeg` |
| PNG | `image/png` |
| WebP | `image/webp` |

Imagens GIF não são aceitas.

#### Imagens de referência do Muse Video 2 {#muse-video-2-reference-images}

O Muse Video 2 aceita até 20 `references` de imagem. Cada lado deve ter de 32 a 5.000 pixels. Veja os limites de vídeo e áudio em [Entradas de referência do Muse Video 2](#muse-video-2-reference-inputs).

### Vídeos {#videos}

Nos campos que aceitam vídeos, o recurso deve usar um dos codecs a seguir, com o cabeçalho `Content-Type` correspondente:

| Formato do contêiner | Extensão de arquivo usual | Tipo de conteúdo esperado | Codecs aceitos |
| - | - | - | - |
| MP4 | `.mp4` | `video/mp4` | H.264, H.265/HEVC, AV1 |
| QuickTime | `.mov` | `video/quicktime` | H.264, H.265/HEVC, Apple ProRes (422 Proxy, 422 LT, 422, 422 HQ, 4444, 4444 XQ) |
| Matroska | `.mkv` | `video/x-matroska` | H.264, H.265/HEVC, VP8, VP9, AV1 |
| WebM | `.webm` | `video/webm` | VP8, VP9, AV1 |
| 3GPP | `.3gp` | `video/3gpp` | H.264 |
| Ogg | `.ogv` | `video/ogg` | Theora |

Os formatos a seguir são aceitos, mas desaconselhados por questões de qualidade, desempenho, suporte do setor e tamanho de arquivo:

| Formato do contêiner | Extensão de arquivo usual | Tipo de conteúdo esperado | Codecs aceitos |
| - | - | - | - |
| QuickTime | `.mov` | `video/quicktime` | MJPEG |
| Matroska | `.mkv` | `video/x-matroska` | MPEG2 (H.262) |
| AVI | `.avi` | `video/x-msvideo` | H.264, MJPEG, MSMPEG4v3 |
| Flash Video | `.flv` | `video/x-flv` | FLV1, H.264 |
| MPEG | `.mpg`, `.mpeg` | `video/mpeg` | MPEG2 (H.262) |

A API não considera a extensão do arquivo. Use este valor apenas como referência.

* **H.264 / AVC** - O codec moderno com suporte mais amplo
* **H.265 / HEVC** - Sucessor de alta eficiência do H.264
* **AV1** - Codec moderno e livre de royalties
* **VP8 / VP9** - Codecs do Google, principalmente para WebM
* **Apple ProRes** - Codec profissional de edição (422 Proxy, 422 LT, 422, 422 HQ, 4444, 4444 XQ)
* **MPEG2 (H.262)** - Codec legado para DVDs e transmissões (desaconselhado)
* **MJPEG** - Motion JPEG, compressão quadro a quadro (desaconselhado)
* **Theora** - Codec aberto para contêineres Ogg
* **FLV1** - Codec legado do Flash Video (desaconselhado)
* **MSMPEG4v3** - Codec legado da Microsoft (desaconselhado)

> [!NOTE] Ruby
> O Ruby (`ruby`) em `POST /v1/video_to_hdr` aceita apenas fontes SDR. Vídeos cujos fluxos estejam marcados como HDR (função de transferência PQ ou HLG, ou primárias BT.2020) são rejeitados. Fontes com canal alfa (ProRes 4444, WebM com alfa) o mantêm nas entregas `hdr_prores` e EXR; `hdr10` e `hlg` não comportam alfa.

#### Entradas de referência do Muse Video 2 {#muse-video-2-reference-inputs}

O Muse Video 2 (`muse_video_2`) em `POST /v1/text_to_video` aceita até 5 `referenceVideos`. Cada objeto deve incluir `"type": "video"` e uma `uri`. Cada clipe deve ter pelo menos 4 segundos, e todos os vídeos de referência juntos devem somar no máximo 30 segundos. A API os redimensiona e corta para a proporção de saída solicitada.

Mencione os vídeos no `promptText` como `@Video1`, `@Video2` e assim por diante, na ordem do array. Os vídeos de referência usam os [formatos de vídeo](#videos) e [limites de tamanho](#size-limits) comuns. Eles podem ser combinados com `references` de imagem e [áudio de referência](#muse-video-2-reference-audio). Veja os campos da solicitação e as proporções de saída em [Muse Video 2](/models/muse_video_2#muse-video-2-references).

### Áudio {#audio}

Nos campos que aceitam áudio, o recurso deve usar um dos codecs a seguir, com o cabeçalho `Content-Type` correspondente:

| Formato do contêiner | Extensão de arquivo usual | Tipo de conteúdo | Codecs aceitos |
| - | - | - | - |
| MP3 | `.mp3` | `audio/mpeg`, `audio/mp3` | MP3 (MPEG-1/2 Layer 3) |
| WAV | `.wav` | `audio/wav`, `audio/wave`, `audio/x-wav` | PCM (sem compressão) |
| FLAC | `.flac` | `audio/flac`, `audio/x-flac` | FLAC (sem perdas) |
| M4A | `.m4a` | `audio/mp4`, `audio/x-m4a` | AAC, ALAC |
| AAC | `.aac` | `audio/aac`, `audio/x-aac` | AAC (bruto) |

* **MP3 (MPEG-1/2 Layer 3)** - Compatibilidade universal, compressão com perdas
* **AAC (Advanced Audio Coding)** - Codec moderno com perdas, de qualidade superior ao MP3 na mesma taxa de bits
* **FLAC (Free Lossless Audio Codec)** - Compressão sem perdas, popular para arquivamento
* **PCM (Pulse Code Modulation)** - Áudio sem compressão, normalmente em contêineres WAV
* **ALAC (Apple Lossless Audio Codec)** - Codec sem perdas da Apple, normalmente em contêineres M4A

#### Áudio de referência do Muse Video 2 {#muse-video-2-reference-audio}

O Muse Video 2 aceita até 5 clipes MP3 ou WAV em `referenceAudio`. Cada objeto deve incluir `"type": "audio"` e uma `uri`. Mencione os clipes no `promptText` como `@Audio1`, `@Audio2` e assim por diante, na ordem do array. Os [limites de tamanho](#size-limits) comuns se aplicam. O limite total de 30 segundos dos vídeos de referência não vale para áudio.

## Proporções e corte automático das entradas {#aspect-ratios-and-auto-cropping-of-inputs}

### Entradas de vídeo {#video-inputs}

Ao usar modelos de vídeo, observe os valores aceitos do parâmetro `ratio`, que define as dimensões dos arquivos de saída.

Exemplos:

* **Gen-4.5 em texto para vídeo** aceita apenas saídas em paisagem `1280:720` e retrato `720:1280`.

* **Gen-4.5 em imagem para vídeo** aceita saídas em paisagem `1280:720` `1584:672` `1104:832`, retrato `720:1280` `832:1104` `672:1584` e quadrada `960:960`.

* **Gen-4 Turbo** e **Act-Two** aceitam saídas em paisagem `1280:720` `1584:672` `1104:832`, retrato `720:1280` `832:1104` e quadrada `960:960`.

* **Aleph 2.0** preserva a resolução do vídeo de entrada (até 1080p). Os vídeos de entrada devem ter de 2 a 30 segundos e no máximo 30 FPS.

* **MiniMax H3 Max** aceita `resolution` de `480p` ou `768p`. As durações vão de 5 a 15 segundos. Não há parâmetro `ratio`. Imagem para vídeo aceita um primeiro quadro ou quadros-chave inicial e final (com pelo menos 256 pixels em cada lado); a proporção da saída segue a imagem de entrada. O parâmetro opcional `promptExpansionMode` pode ser `disabled`, `balanced` (padrão) ou `quality`.

* **HappyWan** e **HappyWan Prime** aceitam 480p, 720p e 1080p (padrão `auto_1080p`). As durações vão de 2 a 45 segundos, e os prompts podem ter até 25.000 caracteres. Até 50 imagens de referência (30 MB cada), 10 vídeos e 10 áudios de referência; cada clipe tem de 2 a 45 segundos, e as referências de vídeo e de áudio somam no máximo 45 segundos cada. Imagem para vídeo aceita quadro-chave inicial, final ou ambos; eles não podem ser combinados com imagens sem posição nem com referências de vídeo ou áudio. Vídeo para vídeo aceita `mode: "reference"` (padrão), `mode: "edit"` ou `mode: "extend"`. `edit` segue a duração e o enquadramento do vídeo de entrada e, por isso, não aceita `duration`; `extend` segue o enquadramento e não aceita outras referências. Em `edit` e `extend`, use um `ratio` automático (`auto_480p`, `auto_720p` ou `auto_1080p`). O vídeo de entrada mais a saída somam no máximo 90 segundos.

* **HappyWan Prime** também aceita `auto_4k` em todos os modos. Em 4K, só texto e referências aceitam UHD `3840:2160` e DCI `4096:2160`. Quadros-chave podem usar os outros cinco [tamanhos 4K em pixels](/models/happywan_prime#happywan-prime-4k-output) ou `auto_4k`. Edições e extensões exigem `auto_4k` para saída em 4K. O padrão de `dynamicRange` é `sdr`; `hdr` exige 4K.

* **WAN 3.0** aceita 480p, 720p e 1080p (padrão `auto_1080p`). As durações vão de 2 a 30 segundos. Até 10 imagens, 5 vídeos e 5 áudios de referência (com duração total inferior a 15 segundos para vídeo e para áudio). Imagem para vídeo aceita um quadro inicial ou quadros-chave inicial e final; eles não podem ser combinados com referências.

* **Seedance 2.6** (`seedance2_6`) aceita 22 proporções `width:height` em 720p, 1080p e 4K (padrão `1280:720`); não há saída em 480p. 720p: `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112` e `720:1280`. 1080p: `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664` e `1080:1920`. 4K: `4398:1886`, `3840:2160`, `3326:2494`, `2880:2880`, `2494:3326`, `2160:3840`, `3840:1646`, `3840:2880`, `3840:3840` e `2880:3840`. As durações vão de 4 a 30 segundos, ou `auto`, e os prompts podem ter até 15.000 caracteres. Até 30 imagens, 10 vídeos e 10 clipes de áudio de referência; vídeo para vídeo reserva um espaço de vídeo para `promptVideo`. Os vídeos de entrada e de referência devem ter pelo menos 480p. Vídeo para vídeo aceita os mesmos modos `reference`, `extend` e `edit` do Seedance 2.5. `extend` e `edit` não aceitam `ratio` e renderizam na resolução do vídeo de entrada: 4K para entrada em 4K, 1080p para entrada maior que 720p e 720p nos demais casos. `outputFormat` é `mp4` (padrão) ou `mov` nos três endpoints. O modo rascunho não está disponível; use `seedance2_5` para isso.

* **Seedance 2.5** aceita 24 proporções `width:height` em 480p, 720p, 1080p e 4K (padrão `1280:720`). As proporções em 4K são `3840:1646`, `3840:2160`, `3840:2880`, `3840:3840`, `2880:3840` e `2160:3840`. As durações vão de 4 a 30 segundos. Em 480p, 16:9 / 9:16 usam `854:480` / `480:854`. Os vídeos de entrada e de referência devem ter pelo menos 480p. Vídeo para vídeo aceita `mode: "reference"` (padrão), `mode: "extend"` ou `mode: "edit"`. `extend` e `edit` exigem `promptText`, não aceitam `ratio` e mantêm a proporção do vídeo de entrada; `edit` também exige `duration: "auto"`. Ambos renderizam em 1080p quando o vídeo de entrada é maior que 720p e em 720p nos demais casos. `draft: true` renderiza uma prévia em 480p na proporção solicitada. Aprimore uma prévia concluída para 1080p em até 7 dias enviando `draftTaskId` em texto para vídeo. Veja o [modo rascunho](/models/seedance2_5#seedance-2-5-draft-mode). `outputFormat` é `mp4` (padrão) ou `mov` nos três endpoints; `mov` mantém maior precisão de cor para correção de cor e composição. Rascunhos e rascunhos aprimorados são sempre `mp4`: `outputFormat: "mov"` é rejeitado com `draft: true`, e `outputFormat` não pode ser combinado com `draftTaskId`.

* **Seedance 2.5 Flash** (`seedance2_5_flash`) aceita 12 proporções `width:height`, apenas em 480p e 720p (padrão `1280:720`): `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854`, `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112` e `720:1280`. As durações vão de 4 a 30 segundos, e os prompts podem ter até 15.000 caracteres. Até 10 imagens, 5 vídeos e 5 clipes de áudio de referência; vídeo para vídeo reserva um espaço de vídeo para `promptVideo`. Os vídeos de entrada e de referência devem ter pelo menos 480p. Vídeo para vídeo aceita os mesmos modos `reference`, `extend` e `edit` do Seedance 2.5, com renderização em 720p. `outputFormat` é `mp4` (padrão) ou `mov`. Modo rascunho, 1080p e 4K não estão disponíveis; use `seedance2_5` para isso.

* **Seedance 2.0** aceita 24 proporções `width:height` em 480p, 720p, 1080p e 4K. `bitrate` é `standard` (padrão) ou `high` nos três endpoints; defina `bitrate` como `high` para manter mais detalhes, com um arquivo maior.

* **Seedance 2.0 Fast** aceita 12 proporções `width:height`, apenas em 480p e 720p. `bitrate` é `standard` (padrão) ou `high` nos três endpoints; defina `bitrate` como `high` para manter mais detalhes, com um arquivo maior.

* **Seedance 2.0 Mini** aceita 12 proporções `width:height`, apenas em 480p e 720p. `bitrate` é `standard` (padrão) ou `high` nos três endpoints; defina `bitrate` como `high` para manter mais detalhes, com um arquivo maior.

* **MiniMax H3** aceita os valores de `ratio` `adaptive`, `21:9`, `16:9`, `4:3`, `1:1`, `3:4` e `9:16`, com `resolution` de `768P` ou `2K` (padrão `2K`). As durações vão de 5 a 15 segundos. `adaptive` exige pelo menos uma imagem ou vídeo de referência. Quadros-chave (`position: first`/`last`) e imagens de referência sem posição não podem ser combinados; áudio de referência só é válido com imagens de referência sem posição (não com quadros-chave).

* **Grok Imagine Video 1.5 em texto para vídeo** aceita os valores de `ratio` `1:1`, `16:9`, `9:16`, `4:3`, `3:4`, `3:2` e `2:3`, com `resolution` de `480p`, `720p` ou `1080p` (padrão `480p`). As durações vão de 1 a 15 segundos. Até 7 imagens de referência (citadas no prompt como `[Image 1]`, `[Image 2]`, …) e 3 áudios de referência (de 3 a 15 segundos cada). Áudios de referência exigem pelo menos uma imagem de referência, e solicitações com imagens de referência ficam limitadas a 720p.

* **Grok Imagine Video 1.5 em imagem para vídeo** usa `resolution` (`480p` / `720p` / `1080p`, padrão `480p`) para definir a qualidade da saída. A proporção da saída segue a imagem de entrada. `promptImage` aceita apenas um quadro `first`.

* **Grok Imagine Video 1.5 Lite em texto para vídeo** aceita 21 proporções `width:height` em 480p, 720p e 1080p (padrão `848:480`), cobrindo 16:9, 9:16, 1:1, 4:3, 3:4, 3:2 e 2:3 — por exemplo, `848:480`, `1280:720`, `720:1280`, `720:720` e `1904:1072`. Os tamanhos em 1080p são renderizados em 720p e ampliados. As durações vão de 1 a 15 segundos (padrão 8). Referências de imagem e áudio não são aceitas.

* **Grok Imagine Video 1.5 Lite em imagem para vídeo** usa os valores de `ratio` `auto_480p`, `auto_720p` ou `auto_1080p` (padrão `auto_480p`) para definir a qualidade da saída; a proporção segue a imagem de entrada, e `auto_1080p` é renderizado em 720p e ampliado. `promptImage` aceita apenas um quadro `first`, e `promptText` é opcional.

* **PixVerse V7** (`pixverse_v7`) gera de 3 a 60 segundos (padrão 5) com `resolution` de `480p`, `720p` (padrão), `1080p` ou `2k`, áudio nativo opcional (`audio` tem padrão `true`) e `seed` opcional (`0`–`2147483647`). Os prompts aceitam até 2.048 bytes em UTF-8 e citam referências com `@Image1`, `@Image2`, `@<tag>`, `@Video1` e `@Audio1`. Em texto para vídeo sem referências visuais, `ratio` é `16:9` (padrão), `4:3`, `3:2`, `21:9`, `1:1`, `9:16`, `3:4` ou `2:3` (`auto` é rejeitado sem referências de imagem ou vídeo). Em texto para vídeo com referências de imagem ou vídeo, ou em vídeo para vídeo, o padrão de `ratio` é `auto`, e essas 8 proporções também são aceitas. Imagem para vídeo recebe um primeiro quadro (`promptImage` como URI ou `[{ uri, position: "first" }]`), torna `promptText` opcional, omite `ratio` (a saída segue a proporção do quadro de entrada) e não pode ser combinado com referências. Texto para vídeo e vídeo para vídeo aceitam até 30 `references` de imagem (`{ uri, tag? }`; imagens com mais de 2048 px em qualquer lado são redimensionadas automaticamente para caber em 2048×2048), até 5 `referenceVideos` MP4/MOV (até 4 em vídeo para vídeo, porque `promptVideo` ocupa 1 espaço; cada clipe de 3 a 30 segundos, 30 segundos no total; até 32 MB por URL HTTPS ou 47 MB por [uploads temporários](/assets/uploads)) e até 5 clipes `referenceAudio` MP3/M4A/WAV (de 3 a 30 segundos cada, 30 segundos no total, no máximo 15 MB cada; exige pelo menos uma referência de imagem ou vídeo).

* **Kling 4.5** (`kling_4_5`) gera de 3 a 45 segundos (padrão 5), ou `duration: "auto"` para o modelo reconhecer a duração a partir do prompt (padrão de 30 segundos), com áudio nativo em texto para vídeo e imagem para vídeo (vídeo para vídeo não está disponível). Texto para vídeo aceita 12 valores de `ratio` em pixels, em 480p (`992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854`) e 1080p (`2206:946`, `1920:1080` por padrão, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920`), além de `auto_480p` e `auto_1080p`, que reconhecem a proporção a partir do prompt (padrão 16:9). Imagem para vídeo aceita os valores de `ratio` `auto_480p` e `auto_1080p` (padrão), mantendo a proporção do quadro de entrada. `promptImage` recebe a URI de uma imagem (primeiro quadro) ou 1 a 2 quadros com `position: "first"` e/ou `"last"`; qualquer um pode ser enviado sozinho. As imagens devem ser JPG, JPEG ou PNG, com pelo menos 300 px em cada lado, proporção de 0,4 a 2,5 (2:5 a 5:2) e no máximo 30 MB. `promptText` aceita até 52.000 caracteres em inglês ou 22.000 em outros idiomas (prompts mistos compartilham o limite) e é opcional em imagem para vídeo. Defina `draft: true` ou escolha uma proporção em 480p para renderizar uma prévia em 480p e depois aprimore uma prévia concluída para 1080p em até 14 dias enviando apenas `model: "kling_4_5"` e `draftTaskId` para `POST /v1/text_to_video`.

* **Kling 4.0 Flash** (`kling_4_flash`) gera de 3 a 20 segundos (padrão 5) em 720p, com áudio. Em texto para vídeo, `ratio` é `1280:720` (padrão), `720:1280`, `960:960`, `1464:628` ou `auto_720p`. Os valores antigos `940:940` e `1460:624` continuam aceitos como aliases. Imagem para vídeo recebe um primeiro quadro, sem quadros intermediários ou finais; omita `ratio` ou use `auto_720p` para seguir o enquadramento. Vídeo para vídeo também aceita `duration` e as proporções de texto para vídeo, com padrão `auto_720p`. Os três endpoints aceitam `references` de imagem e `referenceVideos`: no máximo 10 imagens, incluindo o primeiro quadro, e 5 vídeos somando até 20 segundos, incluindo o vídeo de origem. Os vídeos de entrada devem ter de 3 a 21 segundos, e clipes com mais de 20 segundos são cortados antes da geração; a cobrança é limitada a 20 segundos por clipe. As imagens de primeiro quadro e os vídeos devem ter proporção de 0,4 a 2,5. As imagens devem ter pelo menos 300 px em cada lado; os vídeos, pelo menos 700 px em cada lado e 24–60 fps. `promptText` aceita até 26.000 caracteres em inglês ou 11.000 em outros idiomas, com limite compartilhado em prompts mistos; só pode ser omitido em imagem para vídeo sem referências.

* **Kling 4.0** aceita durações de 3 a 30 segundos (padrão 5) em `720p` (padrão) ou `1080p`. Em texto para vídeo, `ratio` escolhe o tamanho da saída: `1280:720`, `720:1280`, `940:940` ou `1460:624` em 720p; `1920:1080`, `1080:1920`, `1440:1440` ou `2200:940` em 1080p. Use `auto_720p` ou `auto_1080p` para o modelo escolher o enquadramento. A saída padrão é 720p em paisagem. Imagem para vídeo e vídeo para vídeo aceitam os valores automáticos para escolher a qualidade mantendo o enquadramento da entrada. Imagem para vídeo segue o primeiro quadro: `promptImage` é uma imagem ou um array com exatamente um quadro `first`, até 8 quadros `middle` na ordem do array e um quadro `last` opcional. `references` são imagens de personagens, objetos ou estilos; quadros e referências somam no máximo 10. `referenceVideos` aceita até 5 vídeos (estilo, movimento ou câmera), cada um de 3 a 31 segundos e 24–60 fps, com pelo menos 700 px em cada lado e proporção de 0,4 a 2,5, somando no máximo 30 segundos; clipes com mais de 30 segundos são cortados para 30. Vídeo para vídeo edita um clipe de origem e não aceita `duration`; a duração e o enquadramento seguem a origem, com até 10 imagens de referência. As imagens de prompt e de referência devem ter pelo menos 300 px em cada lado. `promptText` aceita até 26.000 caracteres em inglês ou 11.000 em outros idiomas, com limite compartilhado em prompts mistos. `promptText` é obrigatório, exceto quando imagem para vídeo usa apenas quadros.

* **Kling 2.5 Turbo Pro** em texto para vídeo aceita `1920:1080` (padrão), `1440:1440` e `1080:1920`. `1280:720`, `720:720` e `720:1280` continuam aceitos. As durações são de 5 ou 10 segundos (padrão 5). Imagem para vídeo segue a imagem de entrada e aceita um primeiro quadro ou o primeiro e o último. `cfgScale` vai de 0 a 1 (padrão 0,5). As imagens de prompt devem ter pelo menos 300 px em cada lado.

* **Kling 3.0 Standard, Pro e 4K** aceitam durações de 3 a 15 segundos (padrão 5). Em texto para vídeo, `ratio` é `1280:720`, `720:1280` ou `960:960` (Standard), `1920:1080`, `1080:1920` ou `1440:1440` (Pro) e `3840:2160`, `2160:3840` ou `2880:2880` (4K). Imagem para vídeo aceita um primeiro quadro ou o primeiro e o último; `ratio` é opcional e, quando os dois quadros-chave são enviados, a proporção da saída segue o primeiro. O padrão de `audio` é `true`. `cfgScale` vai de 0 a 1 (padrão 0,5). `providerSettings.multiPrompt` aceita até 6 segmentos (prompts de 3 a 512 caracteres); a duração total dos segmentos vai de 3 a 15 segundos. `promptText` é obrigatório quando `shotType` é `intelligence`. As imagens de prompt devem ter pelo menos 300 px em cada lado.

* **Kling O3 Standard, Pro e 4K** usam as mesmas durações, proporções e padrão de `audio` do Kling 3.0. Imagem para vídeo também aceita até 7 imagens de referência, incluindo quadros-chave. Um quadro-chave final e `multiPrompt` não podem ser combinados. Vídeo para vídeo edita um clipe de até 10 segundos, com largura e altura entre 720 px e 3840 px, usando até 4 imagens de referência. O padrão de `providerSettings.keepOriginalSound` é `true`. `multiPrompt` vale para texto para vídeo e imagem para vídeo.

* **HappyHorse 1.0 em texto para vídeo** aceita 10 proporções `width:height` em 720p e 1080p (`1280:720`, `1920:1080`, `720:1280`, `1080:1920`, `960:960`, `1440:1440`, `1108:832`, `1662:1248`, `832:1108`, `1248:1662`).

* **HappyHorse 1.0 em imagem para vídeo** usa `resolution` (`720P` / `1080P`, padrão `720P`) para definir a qualidade da saída. A proporção da saída segue a imagem de entrada. As imagens de prompt devem ter pelo menos 300 px em cada lado.

* **Gemini Omni 1.2 Flash** (`gemini_omni_flash_1.2`) aceita prompts de até 4.000 caracteres e gera de 3 a 15 segundos, ou uma duração escolhida pelo modelo com `duration: "auto"` (padrão). Texto para vídeo e imagem para vídeo usam os valores de `ratio` em pixels `640:360`, `360:640`, `1280:720` (padrão), `720:1280`, `1920:1080`, `1080:1920`, `3840:2160` ou `2160:3840`. Texto para vídeo aceita até 5 `references` de imagem e 3 `referenceVideos` de no máximo 10 segundos cada. Imagem para vídeo exige um primeiro quadro e aceita opcionalmente um último, sem outras referências. Vídeo para vídeo recebe uma `videoUri`: `mode: "reference"` (padrão) aceita até 10 segundos de entrada e 5 imagens de referência; `mode: "extend"` aceita até 30 segundos de entrada e nenhuma imagem de referência; `mode: "edit"` exige entrada com menos de 10 segundos, aceita até 5 imagens de referência e exige `duration: "auto"`. No modo reference, use `ratio`; nos modos edit ou extend, use `resolution` (`360p`, `720p`, `1080p` ou `4k`, padrão `720p`) e omita `ratio`, porque a orientação segue a entrada. Todas as imagens e vídeos de entrada juntos devem caber em 64 MiB.

* **Gemini Omni Flash em texto para vídeo** e **imagem para vídeo** aceita apenas saídas em paisagem `1280:720` e retrato `720:1280` (sempre em 720p, padrão `1280:720`).

* **Gemini Omni Flash em vídeo para vídeo** não tem parâmetro `ratio`; a saída é em 720p, com orientação (paisagem 16:9 ou retrato 9:16) igual à do vídeo de entrada. Os vídeos de entrada podem ter no máximo 10 segundos.

* **Magnific Video Upscaler** (`magnific_video_upscaler_creative`) aceita vídeos de entrada de até 30 segundos. Defina `resolution` como `720p`, `1k`, `2k` (padrão) ou `4k` conforme a qualidade desejada. Inclua `model: magnific_video_upscaler_creative` em `POST /v1/video_upscale`.

* **Enhance Frame Rate** (`enhance_frame_rate`) aceita vídeos de entrada de até 300 segundos. O `targetFramerate`, obrigatório, é `24`, `25`, `30`, `48`, `50`, `60`, `120`, `23_98`, `29_97` ou `59_94`. Inclua `model: enhance_frame_rate` em `POST /v1/video_upscale`.

* **Mirelo SFX 2.1** (`mirelo_sfx_2_1`) e **Mirelo SFX 2.0** (`mirelo_sfx_2_0`) em `POST /v1/video_to_audio` recebem uma `videoUri` e retornam apenas o áudio sincronizado, não um vídeo. O vídeo de entrada pode ter no máximo 600 segundos. `duration` é obrigatório: de 1 a 600 segundos, sem passar da duração do vídeo de entrada.

Se o recurso de entrada não tiver exatamente o `ratio` informado, o modelo o cortará automaticamente a partir do centro para a proporção indicada.

Modelos de terceiros (por exemplo, `veo3.1`, `veo3.1_fast`, `wan3`, `happywan`, `happywan_prime`, `h3_max`, `minimax_h3_image`, `grok_imagine_1_5`, `grok_imagine_1_5_lite`, `grok_imagine_image_2`, `muse_image`, `seedream5_flash`, `bria_fibo_1_5`, `bria_fibo_edit_1_5`, `gpt_image_2_5_flare`, `gpt_image_2_5_sunburst`, `gpt_image_2_6_flare`, `gpt_image_2_6_sunburst`, `nano_banana_3`, `nano_banana_2.1`, `gemini_image3.1_flash_lite`, `ideogram_4_5`, `ideogram_4_0`, `happyhorse_1_0`, `gemini_omni_flash`, `gemini_omni_flash_1.2`, `pixverse_v7`, `kling_4_5`, `kling_4_flash`, `kling_4`, `kling2.5_turbo_pro`, `kling3.0_standard`, `kling3.0_pro`, `kling3.0_4k`, `klingO3_standard`, `klingO3_pro`, `klingO3_4k` etc.) podem cortar ou redimensionar as entradas de outras formas.

### Entradas para malhas 3D {#3d-mesh-inputs}

Em `POST /v1/image_to_mesh`, envie vistas de um único objeto:

| Modelo | Campo de imagem | Requisitos das referências |
| - | - | - |
| Trellis 2 (`trellis_2`) | `imageUri` | Exatamente 1 imagem; cada dimensão com no máximo 4.096 pixels |
| Tripo H3.1 (`tripo3d_h3_1`) | `referenceImages[].uri` | De 1 a 4 imagens; cada dimensão com no máximo 8.000 pixels |
| Tripo H3.5 (`tripo3d_h3_5`) | `referenceImages[].uri` | De 1 a 4 imagens |
| Hunyuan 3D 3.1 Pro (`hunyuan_3d_3_1_pro`) | `referenceImages[].uri` | De 1 a 8 imagens; cada dimensão de 128 a 5.000 pixels; no máximo 8 MiB por imagem |

Os formatos de imagem e limites de tamanho comuns acima continuam valendo, inclusive o limite menor para data URI. O teto de 8 MiB do Hunyuan também se aplica a uploads temporários.

No Tripo, uma única imagem pode omitir `type`. Com várias imagens, cada uma deve ter um `type` diferente, e as vistas devem formar um conjunto sem lacunas: `front`, `left`, `back`, `right`. Por exemplo, duas imagens devem ser front e left, não front e back.

No Hunyuan, inclua uma vista frontal e dê a cada imagem um `type` diferente: `front`, `back`, `left`, `right`, `top`, `bottom`, `left_front` ou `right_front`. Se `type` for omitido, o padrão é `front`.

Esses modelos não aceitam `ratio` de saída; a regra de corte central dos vídeos não se aplica. Solicitações de imagem para malha não aceitam `promptText`. Para gerar só com texto no Tripo ou no Hunyuan, use `POST /v1/text_to_mesh` com um `promptText` não vazio de até 1.024 caracteres e sem imagens de referência.

### Referências de imagem {#image-references}

As imagens de referência podem ser redimensionadas se forem grandes ou pequenas demais para o modelo escolhido. Não recomendamos imagens de referência menores que 640×640 px ou maiores que 4K.

#### Entradas do Muse Image 2 {#muse-image-2-inputs}

O Muse Image 2 (`muse_image_2`) aceita até 10 `referenceImages`, cada uma com uma `uri` e uma `tag` única opcional. Cada imagem pode ter no máximo 5.000 pixels em qualquer lado. Os formatos de imagem e limites de tamanho comuns se aplicam.

Nas referências de imagem do Muse Image 2 e do Muse Video 2, as tags devem ter de 3 a 16 caracteres, começar com uma letra e conter apenas letras, dígitos e sublinhados. Mencione uma tag no `promptText` como `@tag`. Veja os formatos de saída, quantidades e proporções em [Muse Image 2](/models/muse_image_2#muse-image-2).

#### Entradas do Seedream 5.5 {#seedream-5-5-inputs}

O Seedream 5.5 (`seedream5.5`) aceita prompts de até 4.000 caracteres e até 10 `referenceImages`. No prompt, cite as imagens pela ordem no array (Figure 1, Figure 2 e assim por diante). O `ratio`, obrigatório, é um dos 24 tamanhos `width:height` em pixels, em 1K, 1.5K e 2K, ou `auto_1k`, `auto_1.5k` ou `auto_2k` para o modelo escolher a proporção. `outputFormat` é `png` (padrão) ou `jpeg`. `background` é `transparent` ou `opaque`; omita-o para o modelo decidir a partir do prompt. Fundo transparente exige saída em PNG. `outputCount` aceita de 1 a 4 (padrão 1).

| Proporção | 1K | 1.5K | 2K |
| - | - | - | - |
| 1:1 | `1024:1024` | `1536:1536` | `2048:2048` |
| 4:3 | `1152:864` | `1792:1344` | `2368:1776` |
| 3:4 | `864:1152` | `1344:1792` | `1776:2368` |
| 16:9 | `1424:800` | `2048:1152` | `2816:1584` |
| 9:16 | `800:1424` | `1152:2048` | `1584:2816` |
| 3:2 | `1248:832` | `1872:1248` | `2496:1664` |
| 2:3 | `832:1248` | `1248:1872` | `1664:2496` |
| 21:9 | `1568:672` | `2352:1008` | `3136:1344` |

#### Entradas do MiniMax H3 Image {#minimax-h3-image-inputs}

O MiniMax H3 Image (`minimax_h3_image`) aceita prompts de até 32.000 caracteres e até 16 `referenceImages`. No prompt, cite as imagens pela ordem no array (image 1, image 2 e assim por diante). Cada imagem de referência deve ter pelo menos 128 pixels nos dois lados e proporção de 1:4 a 4:1. O `ratio`, obrigatório, é um dos 45 tamanhos `width:height` em pixels, em 1K, 2K e 4K, ou `auto_1k`, `auto_2k` ou `auto_4k` para o modelo escolher o enquadramento nesse nível. `highspeed` tem padrão false e seleciona o modelo Highspeed, mais rápido. `outputCount` aceita de 1 a 10 (padrão 1). Veja as [tabelas de preços](/guides/pricing#minimax-h3-image).

| Proporção | 1K | 2K | 4K |
| - | - | - | - |
| 1:1 | `1024:1024` | `2048:2048` | `4096:4096` |
| 5:4 | `1152:928` | `2304:1824` | `4576:3648` |
| 4:5 | `928:1152` | `1824:2304` | `3648:4576` |
| 4:3 | `1184:896` | `2368:1760` | `4736:3552` |
| 3:4 | `896:1184` | `1760:2368` | `3552:4736` |
| 3:2 | `1248:832` | `2496:1664` | `5024:3360` |
| 2:3 | `832:1248` | `1664:2496` | `3360:5024` |
| 16:9 | `1376:768` | `2720:1536` | `5472:3072` |
| 9:16 | `768:1376` | `1536:2720` | `3072:5472` |
| 2:1 | `1440:736` | `2912:1440` | `5792:2912` |
| 1:2 | `736:1440` | `1440:2912` | `2912:5792` |
| 21:9 | `1568:672` | `3136:1344` | `6272:2688` |
| 9:21 | `672:1568` | `1344:3136` | `2688:6272` |
| 3:1 | `1760:576` | `3552:1184` | `7104:2368` |
| 1:3 | `576:1760` | `1184:3552` | `2368:7104` |

#### Entradas do Krea Image 3 {#krea-image-3-inputs}

O Krea Image 3 (`krea_image_3`) aceita prompts de até 5.000 caracteres e até 7 `referenceImages` para editar ou combinar. No prompt, cite as imagens pela ordem no array (a primeira imagem, a segunda imagem e assim por diante). O `ratio`, obrigatório, é um dos 10 tamanhos `width:height` em pixels, todos em 2K, ou `auto`, que escolhe o tamanho mais próximo da primeira imagem de referência e retorna `2048:2048` sem imagens de referência. `negativePromptText` aceita até 1.024 caracteres. É apenas uma sugestão, então o que ele lista ainda pode aparecer; em vez disso, deixe os elementos indesejados fora do `promptText`. Veja os [preços](/guides/pricing#image-generation-pricing).

| Proporção | 2K |
| - | - |
| 1:1 | `2048:2048` |
| 4:5 | `1824:2288` |
| 3:4 | `1776:2368` |
| 2:3 | `1680:2512` |
| 9:16 | `1536:2736` |
| 5:4 | `2288:1824` |
| 4:3 | `2368:1776` |
| 3:2 | `2512:1680` |
| 16:9 | `2736:1536` |
| 21:9 | `3136:1344` |

#### Entradas do Seedream Layers {#seedream-layers-inputs}

Seedream 5 Pro Layers (`seedream5_pro_layers`) e Seedream 5.5 Layers (`seedream5.5_layers`) aceitam exatamente uma imagem de origem cada. Use PNG ou JPEG; WebP e outros formatos não são aceitos. A origem deve ter entre 262.144 pixels e 36 megapixels no total, com proporção de 1:16 a 16:1. Mantenha-a em até 30 MB, respeitando os limites menores das [entradas por URL e data URI](#size-limits). Nenhum lado pode passar de 8.000 pixels. O mínimo se baseia no total de pixels, então cada lado não precisa ter pelo menos 512 pixels.

#### Entradas do GPT Image 2.6 {#gpt-image-2-6-inputs}

GPT Image 2.6 Flare (`gpt_image_2_6_flare`) e Sunburst (`gpt_image_2_6_sunburst`) aceitam prompts de até 32.000 caracteres e até 16 `referenceImages`. Cite as imagens pela ordem no array, não por `tag`; as tags são rótulos e não são enviadas ao modelo. O `ratio`, obrigatório, é um dos 30 tamanhos `width:height` em pixels, em 1K, 2K e 4K, ou `auto`. Veja as [tabelas de tamanhos e preços](/guides/pricing#gpt-image-2-6-flare-and-sunburst). Ambos aceitam `quality` e `reasoningEffort` como `low`, `medium` ou `high` (padrão `high` nos dois), `background` como `auto` (padrão), `opaque` ou `transparent`, e `outputCount` de 1 a 10 (padrão 1). `outputFormat` tem padrão `png` e também aceita `jpeg`, `webp`, `gif` e `svg`. JPEG não permite fundo transparente. GIF e SVG não podem usar imagens de referência, e GIF exige `ratio: "auto"`. Só na saída em GIF, `frameCount` aceita de 2 a 16 quadros e `frameDurationMs` aceita de 20 a 2.000 milissegundos por quadro.

#### Entradas do Ideogram Vector {#ideogram-vector-inputs}

O Ideogram Vector (`ideogram_vector`) aceita até 5 `referenceImages` em [texto para imagem](/api/text-to-image) para orientar a ilustração, com um prompt de até 9.500 caracteres. `ratio` aceita apenas `auto`, que deixa o modelo escolher o enquadramento do SVG. Para vetorizar uma imagem de origem, envie uma `imageUri` para `POST /v1/image_to_vector`. Esse endpoint não recebe prompt, e `vectorizationMode` é `default` (padrão, mantém mais detalhes) ou `simple` (menos formas).

### Requisitos de proporção dos recursos de entrada {#input-asset-aspect-ratio-requirements}

Nos modelos que aceitam referências de imagem ou vídeo, a proporção do recurso (largura ÷ altura) deve estar dentro dos intervalos abaixo:

| Modelo | Tipo de entrada | Proporção mínima | Proporção máxima |
| - | - | - | - |
| Gen-4 Turbo imagem para vídeo | Imagem de prompt | 0.5 | 2.358 |
| Gen-4 imagem para vídeo | Imagem de prompt | 0.5 | 2.358 |
| Gen-4.5 imagem para vídeo | Imagem de prompt | 0.5 | 2 |
| Act-Two | Imagem do personagem | 0.5 | 2.358 |
| Act-Two | Vídeo do personagem | 0.5 | 2.358 |
| Act-Two | Vídeo de referência | 0.5 | 2.358 |
| Seedance 2.6 imagem para vídeo | Imagem de prompt (first/last/reference) | 0.4 | 2.5 |
| Seedance 2.6 texto para vídeo | Imagem de referência | 0.4 | 2.5 |
| Seedance 2.6 vídeo para vídeo | Imagem de referência | 0.4 | 2.5 |
| Seedance 2.5 imagem para vídeo | Imagem de prompt (first/last/reference) | 0.4 | 2.5 |
| Seedance 2.5 texto para vídeo | Imagem de referência | 0.4 | 2.5 |
| Seedance 2.5 vídeo para vídeo | Imagem de referência | 0.4 | 2.5 |
| Seedance 2 imagem para vídeo | Imagem de prompt (first/last/reference) | 0.4 | 2.5 |
| Seedance 2 texto para vídeo | Imagem de referência | 0.4 | 2.5 |
| Seedance 2 vídeo para vídeo | Imagem de referência | 0.4 | 2.5 |
| Seedance 2.0 Fast imagem para vídeo | Imagem de prompt (first/last/reference) | 0.4 | 2.5 |
| Seedance 2.0 Fast texto para vídeo | Imagem de referência | 0.4 | 2.5 |
| Seedance 2.0 Fast vídeo para vídeo | Imagem de referência | 0.4 | 2.5 |
| Seedance 2.0 Mini imagem para vídeo | Imagem de prompt (first/last/reference) | 0.4 | 2.5 |
| Seedance 2.0 Mini texto para vídeo | Imagem de referência | 0.4 | 2.5 |
| Seedance 2.0 Mini vídeo para vídeo | Imagem de referência | 0.4 | 2.5 |
| MiniMax H3 Max imagem para vídeo | Imagem de prompt (first/last) | 0.2 | 4 |
| MiniMax H3 imagem para vídeo | Imagem de prompt (first/last/reference) | 0.2 | 4 |
| MiniMax H3 texto para vídeo | Imagem de referência | 0.2 | 4 |
| MiniMax H3 vídeo para vídeo | Imagem de referência | 0.2 | 4 |
| MiniMax H3 Image texto para imagem | Imagem de referência | 0.25 | 4 |
| Veo 3.1 / 3.1 Fast imagem para vídeo | Quadros-chave inicial/final | 0.5 | 2 |
| HappyHorse 1.0 imagem para vídeo | Imagem de prompt | 0.55 | 1.8 |
| Kling 4.5 imagem para vídeo | Imagem de prompt (first/last) | 0.4 | 2.5 |
| Kling 4.0 imagem para vídeo | Imagem de prompt (first/middle/last), imagem de referência | 0.4 | 2.5 |
| Kling 4.0 texto para vídeo | Imagem de referência | 0.4 | 2.5 |
| Kling 4.0 vídeo para vídeo | Imagem de referência | 0.4 | 2.5 |
| Kling 2.5 Turbo Pro imagem para vídeo | Imagem de prompt (first/last) | 0.4 | 2.5 |
| Kling 3.0 imagem para vídeo | Imagem de prompt (first/last) | 0.4 | 2.5 |
| Kling O3 imagem para vídeo | Imagem de prompt (first/last), imagem de referência | 0.4 | 2.5 |
| Kling O3 vídeo para vídeo | Imagem de referência | 0.4 | 2.5 |
| Kling 4.0 Flash | Primeiro quadro, vídeo de entrada/referência | 0.4 | 2.5 |
| Gemini Omni 1.2 Flash imagem para vídeo | Primeiro e último quadros | 0.5 | 2 |
| Gemini Omni Flash imagem para vídeo | Imagem de prompt | 0.5 | 2 |
| Gemini 2.5 Flash texto para imagem | Imagem de referência | 0.25 | 4 |
| Nano Banana 3 texto para imagem | Imagem de referência | 0.25 | 4 |
| Nano Banana 2.1 texto para imagem | Imagem de referência | 0.25 | 4 |
| Nano Banana 2 Lite texto para imagem | Imagem de referência | 0.25 | 4 |
| Ideogram 4.5 texto para imagem | Imagem de referência, máscara | 0.167 | 6 |

Os modelos Seedance não rejeitam imagens fora do intervalo. Antes da geração, a imagem recebe barras pretas até a proporção aceita mais próxima: em cima e embaixo para imagens mais largas que 2,5, à esquerda e à direita para imagens mais estreitas que 0,4.
