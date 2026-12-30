Tradução para o português do registro de alterações da Runway, publicado em 30 de dezembro de 2026 em https://docs.dev.runwayml.com/changelog/. O texto original pertence à Runway. O runway.ts o lê.

## Vídeos e áudio de referência no Muse Video 2

Dec 21, 2026 · Models

O Muse Video 2 (`muse_video_2`) agora aceita `referenceVideos` e `referenceAudio` em [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), além das `references` de imagem. Adicione até 5 vídeos de referência, cada um com pelo menos 4 segundos e no máximo 30 segundos no total. Os vídeos são redimensionados e cortados para a proporção de saída. Adicione até 5 clipes de áudio MP3 ou WAV. Mencione-os em `promptText` como `@Video1`, `@Video2`, `@Audio1` e `@Audio2`.

A saída continua de 4 a 30 segundos em 720p com áudio gerado, cobrada a 8 créditos por segundo de saída, sem custo adicional pelas referências. Veja [os campos e limites das referências](/guides/models#muse-video-2-references).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=muse_video_2) · [Preços](/guides/pricing#price-muse_video_2)

## Tripo H3.5 no Runway Dev

Dec 21, 2026 · Models

O Tripo H3.5 (`tripo3d_h3_5`) já está disponível no Runway Dev. Gere uma malha 3D em arquivo GLB a partir de uma descrição de até 1.024 caracteres em `POST /v1/text_to_mesh`, ou de uma a quatro vistas do mesmo objeto em `POST /v1/image_to_mesh`. Defina `textureQuality` como `standard` (o padrão), `detailed` ou `extreme`, e `geometryQuality` como `standard` ou `detailed`. Defina `faceLimit` de 1.000 até 2.000.000 de faces com geometria padrão ou 5.000.000 com geometria detalhada, e ative `autoSize` ou `upscale` se precisar. Em imagem para malha, `textureAlignment` (`original_image` ou `geometry`) e `orientation` (`default` ou `align_image`) controlam como a malha segue as imagens de referência. Uma malha custa 40 créditos (US$ 0,40) por padrão, com texturas padrão, 30 sem texturas, 50 com texturas detalhadas ou 60 com texturas extremas; a geometria detalhada acrescenta 15 créditos, chegando a até 75 créditos (US$ 0,75). Veja [o guia de modelos](/guides/models#3d-mesh-generation), [os preços](/guides/pricing#3d-generation-pricing) e [as entradas de imagem](/assets/inputs#3d-mesh-inputs).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_mesh?modelId=tripo3d_h3_5) · [Preços](/guides/pricing#price-tripo3d_h3_5)

## Seedance 2.6 no Runway Dev

Dec 18, 2026 · Models

O Seedance 2.6 (`seedance2_6`) já está disponível no Runway Dev. O modelo Seedance mais novo da ByteDance gera de 4 a 30 segundos de vídeo em 720p, 1080p ou 4K a partir de texto, de um primeiro quadro com último quadro opcional ou de vídeo, com áudio gerado opcional. Defina `ratio` como um dos 22 tamanhos em pixels, como `1280:720` (o padrão), `1920:1080` ou `3840:2160`; não há saída em 480p. Defina `duration` de 4 a 30 segundos ou como `auto`. Os prompts podem ter até 15.000 caracteres. Limites de referência: até 30 imagens, 10 vídeos e 10 clipes de áudio; vídeo para vídeo reserva uma vaga de vídeo para `promptVideo` e aceita os modos `reference`, `extend` e `edit`. Defina `outputFormat: "mov"` para receber um `.mov` em vez do `.mp4` padrão. O modo rascunho não está disponível; use `seedance2_5` para isso. Cobrado a 32 créditos por segundo de saída em 720p, 72 em 1080p e 117 em 4K, mais 16 (720p), 36 (1080p) ou 61 (4K) créditos por segundo de vídeo de entrada e de referência; imagens e áudio de referência são grátis. Mínimo de 128 créditos por geração. Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) e [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_6) · [Preços](/guides/pricing#price-seedance2_6)

## Saída 4K SDR e HDR no HappyWan Prime

Dec 18, 2026 · Models

O HappyWan Prime (`happywan_prime`) aceita 4K nativo em SDR e HDR em texto para vídeo, imagem para vídeo e vídeo para vídeo. Defina `ratio` como `auto_4k` ou um tamanho em pixels compatível, e `dynamicRange` como `sdr` (padrão) ou `hdr`. Texto e referências aceitam UHD (`3840:2160`) e DCI (`4096:2160`); quadros-chave não aceitam nenhum dos dois. Edições e extensões usam `auto_4k`. As duas faixas devolvem um MP4 HEVC de 10 bits. As durações continuam de 2 a 45 segundos. Cada segundo de saída custa 51 créditos em SDR ou 59 em HDR, mais 31 créditos por segundo de vídeo de entrada. Veja [as proporções 4K e exemplos](/guides/models#happywan-prime-4k-output).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=happywan_prime) · [Preços](/guides/pricing#price-happywan_prime-4k-sdr)

## Krea Image 3 no Runway Dev

Dec 17, 2026 · Models

O Krea Image 3 (`krea_image_3`) já está disponível no Runway Dev. Gere e edite imagens 2K a partir de prompts de até 5.000 caracteres, com até 7 imagens de referência, que você indica pela ordem no prompt (a primeira imagem, a segunda imagem e assim por diante). `ratio` é um dos 10 tamanhos em pixels, de `3136:1344` (21:9) a `1536:2736` (9:16), ou `auto`, que segue o formato da primeira imagem de referência e é `2048:2048` quando não há nenhuma. Defina `thinkingMode` como `high` para planejar cenas e layouts complexos com mais detalhe (o padrão é `fast`), e `variant` como `jam` para priorizar velocidade em vez de qualidade (o padrão é `berry`). `negativePromptText` é uma dica de até 1.024 caracteres, e `seed` torna os resultados reproduzíveis. Cobrado a 6 créditos por imagem, seja qual for a proporção, o modo de raciocínio, a variante ou o número de referências. Veja [as entradas de imagem](/assets/inputs#krea-image-3-inputs) e [o endpoint de texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=krea_image_3) · [Preços](/guides/pricing#price-krea_image_3)

## Fish Audio S2.1 Pro no Runway Dev

Dec 17, 2026 · Models

O Fish Audio S2.1 Pro (`fish_s2_1_pro`) já está disponível no Runway Dev. Gere fala expressiva a partir de roteiros de até 5.000 caracteres e molde a interpretação com indicações entre colchetes, como `[curious]` ou `[confident]`. Escolha uma das sete vozes predefinidas com `voice: { "type": "fish-preset", "presetId": "<voice>" }`: `sarah` (o padrão), `adrian`, `selene`, `ethan`, `hannah`, `jordan` ou `laura`. Defina `format` como `mp3` (o padrão) ou `wav`. Cobrado a 4 créditos por 1.000 caracteres (1 crédito a cada 250), arredondado para cima até um crédito inteiro por requisição, com mínimo de 1 crédito. Para começar, use o endpoint de [texto para fala](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=fish_s2_1_pro) · [Preços](/guides/pricing#price-fish_s2_1_pro)

## Fish Audio Drama 3 no Runway Dev

Dec 17, 2026 · Models

O Fish Audio Drama 3 (`fish_drama_3`) já está disponível no Runway Dev. Dirija falas expressivas linha por linha em roteiros de até 5.000 caracteres, com indicações entre colchetes, como `[barely holding it together]` ou `[small laugh]`, ou envolvendo palavras em `<whisper>...</whisper>`. Escolha uma das sete vozes predefinidas com `voice: { "type": "preset", "presetId": "<voice>" }`: `sarah` (o padrão), `adrian`, `selene`, `ethan`, `hannah`, `jordan` ou `laura`. Defina `outputFormat` como `mp3` (o padrão) ou `wav`. Cobrado a 4 créditos por 1.000 caracteres (1 crédito a cada 250), arredondado para cima até um crédito inteiro por requisição, com mínimo de 1 crédito. Para começar, use o endpoint de [texto para fala](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=fish_drama_3) · [Preços](/guides/pricing#price-fish_drama_3)

## Muse Image 2 no Runway Dev

Dec 16, 2026 · Models

O Muse Image 2 (`muse_image_2`) já está disponível no Runway Dev. O modelo de imagem da Meta gera imagens a partir de texto ou edita e combina até 10 imagens de referência. Os prompts aceitam até 32.000 caracteres. Defina `outputCount` de 1 a 10 (padrão 1) e `outputFormat` como `png` (o padrão), `jpeg` ou `webp`.

O campo obrigatório `ratio` aceita `2464:1056`, `2048:1152`, `1920:1280`, `1792:1344`, `1760:1408`, `1600:1600`, `1408:1760`, `1344:1792`, `1280:1920`, `1152:2048`, `1056:2464` ou `auto`, para um enquadramento escolhido a partir do prompt. Cobrado a 1 crédito por imagem, sem custo adicional pelas imagens de referência. Use [texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) e veja [os requisitos de entrada](/assets/inputs#muse-image-2-inputs).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=muse_image_2) · [Preços](/guides/pricing#price-muse_image_2)

## Muse Video 2 no Runway Dev

Dec 16, 2026 · Models

O Muse Video 2 (`muse_video_2`) já está disponível no Runway Dev. O modelo de vídeo da Meta gera de 4 a 30 segundos de vídeo 720p com áudio gerado a partir de um prompt de texto e de até 20 imagens de referência. Os prompts aceitam até 32.000 caracteres. O padrão de `duration` é 10 segundos. Defina `ratio` como `1680:720`, `1280:720` (o padrão), `960:720`, `720:720`, `720:960` ou `720:1280`.

Cobrado a 8 créditos por segundo de saída. Use [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) e veja [Muse Video 2](/guides/models#muse-video-2-references) para os campos de referência e os limites de entrada atuais.

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=muse_video_2) · [Preços](/guides/pricing#price-muse_video_2)

## ACE Music v1 no Runway Dev

Dec 16, 2026 · Models

O ACE Music v1 (`ace_music_v1`) já está disponível no Runway Dev. Gere músicas completas de até 6 minutos a partir de uma descrição de até 2.000 caracteres com gênero, clima, instrumentos, andamento e estilo vocal. Envie sua própria `lyrics` de até 5.000 caracteres, com marcações de seção como `[Verse]` e `[Chorus]` para dar forma à música, ou deixe de fora e o modelo escreve a dele. Defina `instrumental` como `true` para uma faixa sem vocais; não é possível combinar isso com `lyrics`. `duration` aceita segundos inteiros de 30 a 360; se omitido, o modelo escolhe uma duração que combine com o prompt e a letra. Defina `format` como `mp3` (o padrão), `wav` ou `flac`. Cobrado a 12 créditos por música. Para começar, use o endpoint de [texto para música](/api#tag/Start-generating/paths/~1v1~1text_to_music/post). Para requisições só com prompt, você também pode rotear com `input.type: "music"` no [Model Router de áudio](/model-routers/generating#generate-audio); chame diretamente o endpoint de texto para música para enviar `lyrics`, `instrumental` ou `format`.

[Testar no Playground](https://dev.runway.com/endpoints/text_to_music?modelId=ace_music_v1) · [Preços](/guides/pricing#price-ace_music_v1)

## Mirelo SFX 2.1 no Runway Dev

Dec 15, 2026 · Models

O Mirelo SFX 2.1 (`mirelo_sfx_2_1`) já está disponível no Runway Dev. O modelo de efeitos sonoros mais novo da Mirelo gera rapidamente som estéreo de alta qualidade a partir de uma descrição de até 2.000 caracteres, ou som sincronizado com um vídeo de até 600 segundos pelo endpoint de vídeo para áudio, que devolve só o áudio. `duration` é obrigatório: de 0,1 a 600 segundos a partir de texto, ou de 1 a 600 segundos a partir de um vídeo, sem passar da duração do vídeo. Peça até 4 variantes com `numVariants`, liste os sons a evitar em `negativePrompt`, defina `format` como `mp3` (o padrão) ou `wav`, e defina `seed` para resultados reproduzíveis. A partir de um vídeo, `promptText` é opcional e `preserveSpeech` mantém os diálogos do vídeo. Cobrado a 2 créditos por segundo de áudio por variante, arredondado para cima até o próximo crédito, com mínimo de 1 crédito. Para começar, use o endpoint de [efeito sonoro](/api#tag/Start-generating/paths/~1v1~1sound_effect/post) ou [vídeo para áudio](/api#tag/Start-generating/paths/~1v1~1video_to_audio/post).

[Testar no Playground](https://dev.runway.com/endpoints/sound_effect?modelId=mirelo_sfx_2_1) · [Preços](/guides/pricing#price-mirelo_sfx_2_1)

## PixVerse V7 no Runway Dev

Dec 15, 2026 · Models

O PixVerse V7 (`pixverse_v7`) já está disponível no Runway Dev. Gere de 3 a 60 segundos de vídeo em `480p`, `720p` (padrão), `1080p` ou `2k`, com áudio nativo que você pode ligar ou desligar (o padrão de `audio` é `true`, sem custo extra). Use [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) só com um prompt ou com até 30 imagens, 5 vídeos e 5 áudios de referência; [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) a partir de um primeiro quadro; ou [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) com um clipe principal MP4 ou MOV e até 4 vídeos de referência adicionais, 30 imagens e 5 clipes de áudio. Indique as referências em `promptText` com `@Image1`, `@<tag>`, `@Video1` e `@Audio1`. Cobrado a 3,552 créditos por segundo em 480p, 7,104 em 720p, 14,208 em 1080p e 26,64 em 2k, somando os segundos de saída e de vídeo de referência, arredondado para cima até um crédito inteiro; referências de imagem e áudio não têm custo. Veja [as referências e os endpoints do PixVerse V7](/guides/models#pixverse-v7-references-and-endpoints).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=pixverse_v7) · [Preços](/guides/pricing#price-pixverse_v7) · [Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=pixverse_v7)

## Kling 4.5 no Runway Dev

Dec 14, 2026 · Models

O Kling 4.5 (`kling_4_5`) já está disponível no Runway Dev. Gere de 3 a 45 segundos de vídeo 1080p (ou `duration: "auto"` para reconhecer a duração pelo prompt, com padrão de 30 segundos) com áudio nativo, a partir de texto ou do primeiro e do último quadro. Os prompts aceitam até 52.000 caracteres em inglês ou 22.000 em outros idiomas (prompts mistos dividem o limite). Texto para vídeo aceita 12 valores de `ratio` em pixels, em 480p e 1080p (padrão `1920:1080`), além de `auto_480p` e `auto_1080p` para enquadramento guiado pelo prompt. Imagem para vídeo aceita `auto_1080p` (padrão) ou `auto_480p` e mantém a proporção do quadro de entrada. Defina `draft: true` ou uma proporção em 480p para uma prévia. Melhore-a para 1080p em até 14 dias com `draftTaskId` em texto para vídeo. Cobrado a 6,6 créditos por segundo em 480p (rascunho) e 24,6 créditos por segundo em 1080p (direto ou melhorado), arredondado para cima até o próximo crédito. Veja [o modo rascunho do Kling 4.5](/guides/models#kling-45-draft-mode). Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) e [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4_5) · [Preços](/guides/pricing#price-kling_4_5)

## Nano Banana 3: edições com máscara, fundos e designs em SVG

Dec 11, 2026 · Models

O Nano Banana 3 (`nano_banana_3`) agora devolve imagens PNG e aceita `maskUri` para editar parte de uma imagem de referência, `background` (`transparent` ou `opaque`) e `outputFormat: "svg"` para um design editável com texto e formas como elementos SVG. As edições com máscara são renderizadas em 1K e cobradas pelo preço de 1K; os designs em SVG são em 1K ou 2K e custam 24 créditos cada. Veja [edições com máscara, fundos e designs em SVG](/guides/models#nano-banana-3-mask-edits-backgrounds-and-svg-designs).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=nano_banana_3) · [Preços](/guides/pricing#price-nano_banana_3)

## Nano Banana 3 Layers no Runway Dev

Dec 8, 2026 · Models

O Nano Banana 3 Layers (`nano_banana_3_layers`) já está disponível no Runway Dev. O modelo de camadas do Google separa uma imagem de origem em camadas PNG transparentes e editáveis, com um prompt opcional que descreve quais elementos separar. O campo `layers` da tarefa concluída informa a posição de cada camada na imagem de origem. Cobrado a 24 créditos por decomposição, seja qual for o número de camadas devolvidas. Veja [as saídas em camadas](/guides/models#nano-banana-3-layers). Para começar, use o endpoint de [texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

## Nano Banana 3 Upscale no Runway Dev

Dec 8, 2026 · Models

O Nano Banana 3 Upscale (`nano_banana_3_upscale`) já está disponível no Runway Dev. O modelo de upscale do Google recebe uma imagem e um `resolution` de `2k` (o padrão), `4k` ou `8k`, e mantém a proporção da imagem. A imagem precisa ser menor que o tamanho escolhido: uma requisição para um tamanho que ela já atinge devolve um erro 400. Cobrado a 6 créditos por imagem 2K, 12 por 4K e 35 por 8K. Para começar, use o endpoint de [upscale de imagem](/api#tag/Start-generating/paths/~1v1~1image_upscale/post).

## Nano Banana 3 no Runway Dev

Dec 8, 2026 · Models

O Nano Banana 3 (`nano_banana_3`) já está disponível no Runway Dev. O modelo de imagem do Google gera imagens a partir de um prompt de até 45.000 caracteres e edita ou combina até 14 imagens de referência, cada uma com uma `tag` opcional que você pode mencionar no prompt. Saída em 1K, 2K, 4K ou 8K: `ratio` é o tamanho exato da saída em pixels, como `1344:756` para 16:9 em 1K ou `8192:8192` para uma imagem 8K quadrada. Os tamanhos do Nano Banana 3 são um pouco diferentes dos do Nano Banana 2.1. `thinkingLevel` é `minimal`, `medium` (o padrão) ou `high`, e `outputCount` vai de 1 a 4. Cobrado a 4 créditos por imagem 1K, 6 por 2K, 12 por 4K e 35 por 8K, multiplicado por `outputCount`. Para começar, use o endpoint de [texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=nano_banana_3) · [Preços](/guides/pricing#price-nano_banana_3)

## HappyWan no Runway Dev

Dec 7, 2026 · Models

O HappyWan (`happywan`) já está disponível no Runway Dev. O sucessor do WAN 3.0, da Alibaba, gera de 2 a 45 segundos de vídeo com áudio nativo a partir de um prompt de texto, de um quadro inicial ou do primeiro e do último quadro-chave. Envie até 50 imagens, 10 vídeos e 10 áudios de referência para manter personagens e estilo consistentes, ou edite e estenda um vídeo de entrada. Saída em 480p, 720p ou 1080p. Cobrado a 5 créditos por segundo em 480p, 10 em 720p e 20 em 1080p, para cada segundo de saída e de vídeo de entrada. Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) e [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=happywan) · [Preços](/guides/pricing#price-happywan)

## HappyWan Prime no Runway Dev

Dec 7, 2026 · Models

O HappyWan Prime (`happywan_prime`) já está disponível no Runway Dev. É um HappyWan acelerado, para gerar mais rápido, com as mesmas entradas: de 2 a 45 segundos de vídeo com áudio nativo, quadros-chave, referências de imagem, vídeo e áudio, e edição e extensão de vídeo. Saída em 480p, 720p ou 1080p. Cobrado a 6,8 créditos por segundo de saída em 480p, 14 em 720p e 28 em 1080p, mais 4,08, 8,4 e 16,8 créditos por segundo de vídeo de entrada. Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) e [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=happywan_prime) · [Preços](/guides/pricing#price-happywan_prime)

## Último uso das chaves de API

Dec 3, 2026 · Features

A página de chaves de API do [Portal do desenvolvedor](https://dev.runway.com) tem uma nova coluna, **Último uso**, que mostra quando cada chave fez uma requisição pela última vez nos últimos 30 dias.

## 4K e HDR no Kling 4.0

Dec 1, 2026 · Models

O Kling 4.0 (`kling_4`) agora gera vídeo em 4K nativo e HDR de 10 bits. Para 4K, defina `ratio` como `3840:2160`, `2160:3840`, `2880:2880`, `4396:1884` ou `auto_4k`. Defina `hdr` como `true` para saída HDR em 1080p ou 4K. O 4K custa 54,9 créditos por segundo sem vídeo de entrada e 32,9 com um. O HDR acrescenta 4,7 créditos por segundo de saída em 1080p e 7,8 em 4K. Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) e [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4) · [Preços](/guides/pricing#price-kling_4)

## Saldo de créditos na barra superior do Portal do desenvolvedor

Dec 1, 2026 · Features

O [Portal do desenvolvedor](https://dev.runway.com) mostra o saldo de créditos do seu projeto na barra superior de todas as páginas. Selecione-o para adicionar créditos ou abrir Cobrança.

## Nova navegação do Portal do desenvolvedor

Nov 25, 2026 · Features

O [Portal do desenvolvedor](https://dev.runway.com) tem uma barra lateral no lugar da barra de navegação superior. Chaves de API e Uso ficam no primeiro nível, Characters, Model Routers e Workflows ficam em Criar, e Cobrança, Membros, Histórico de requisições e Conexões ficam em Configurações. As URLs das páginas não mudaram.

## Hunyuan 3D 3.1 Pro no Runway Dev

Nov 23, 2026 · Models

O Hunyuan 3D 3.1 Pro (`hunyuan_3d_3_1_pro`) já está disponível no Runway Dev. Gere uma malha 3D em arquivo GLB a partir de uma descrição em `POST /v1/text_to_mesh`, ou de uma a oito vistas do mesmo objeto em `POST /v1/image_to_mesh`. As opções incluem geometria sem textura, materiais PBR e de 40.000 a 1.500.000 faces. Cobrado a 38 a 83 créditos por malha. Veja [o guia de modelos](/guides/models#3d-mesh-generation), [os preços](/guides/pricing#3d-generation-pricing) e [as entradas de imagem](/assets/inputs#3d-mesh-inputs).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_mesh?modelId=hunyuan_3d_3_1_pro) · [Preços](/guides/pricing#price-hunyuan_3d_3_1_pro)

## Trellis 2 no Runway Dev

Nov 23, 2026 · Models

O Trellis 2 (`trellis_2`) já está disponível no Runway Dev. Gere uma malha 3D em arquivo GLB a partir de uma imagem em `POST /v1/image_to_mesh`. Defina `resolution` como 512, 1024 (o padrão) ou 1536 para a geometria e `textureSize` como 1024, 2048 (o padrão) ou 4096 para as texturas. Cobrado a 25, 30 ou 35 créditos por malha, conforme `resolution`. Veja [o guia de modelos](/guides/models#3d-mesh-generation), [os preços](/guides/pricing#3d-generation-pricing) e [as entradas de imagem](/assets/inputs#3d-mesh-inputs).

[Testar no Playground](https://dev.runway.com/endpoints/image_to_mesh?modelId=trellis_2) · [Preços](/guides/pricing#price-trellis_2)

## Tripo H3.1 no Runway Dev

Nov 20, 2026 · Models

O Tripo H3.1 (`tripo3d_h3_1`) já está disponível no Runway Dev. Gere uma malha 3D em arquivo GLB a partir de uma descrição em `POST /v1/text_to_mesh`, ou de uma a quatro vistas do mesmo objeto em `POST /v1/image_to_mesh`. Defina `textureQuality` e `geometryQuality` como `standard` ou `detailed`. Cobrado a 10 a 60 créditos por malha: por padrão, 20 a partir de texto e 30 a partir de imagens. Veja [o guia de modelos](/guides/models#3d-mesh-generation), [os preços](/guides/pricing#3d-generation-pricing) e [as entradas de imagem](/assets/inputs#3d-mesh-inputs).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_mesh?modelId=tripo3d_h3_1) · [Preços](/guides/pricing#price-tripo3d_h3_1)

## MiniMax H3 Image no Runway Dev

Nov 20, 2026 · Models

O MiniMax H3 Image (`minimax_h3_image`) já está disponível no Runway Dev. Gere imagens a partir de prompts de até 32.000 caracteres, com até 16 imagens de referência e `outputCount` de 1 a 10. `ratio` é um tamanho `width:height` em 1K, 2K ou 4K para `1:1`, `5:4`, `4:5`, `4:3`, `3:4`, `3:2`, `2:3`, `16:9`, `9:16`, `2:1`, `1:2`, `21:9`, `9:21`, `3:1` e `1:3`, ou `auto_1k`, `auto_2k` ou `auto_4k` para deixar o modelo escolher o enquadramento. Indique as imagens de referência no prompt pela ordem de envio (imagem 1, imagem 2 e assim por diante). Defina `highspeed` como `true` para usar o modelo Highspeed, mais rápido. Cobrado a 3 a 18 créditos por imagem, ou 4 a 27 com o Highspeed, conforme a resolução e o número de imagens de referência enviadas. Uma imagem 1K ou 2K só com texto custa 3 créditos. Veja [os preços](/guides/pricing#minimax-h3-image), [as entradas de imagem](/assets/inputs#minimax-h3-image-inputs) e [o endpoint de texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=minimax_h3_image) · [Preços](/guides/pricing#price-minimax_h3_image)

## Membros do workspace

Nov 20, 2026 · Features

`GET /v1/organization/webapp/members` lista os membros dos workspaces do app web da Runway que sua organização administra: membros atuais, convites pendentes e membros removidos. Cada linha traz a função e o status da pessoa e quando ela foi adicionada, removida e esteve ativa pela última vez. Para começar, veja [Tirar um retrato dos membros do workspace](/usage/workspace-reporting#take-a-snapshot-of-workspace-members).

## Tags de requisição

Nov 18, 2026 · Features

As requisições de geração agora podem levar tags no cabeçalho `X-Runway-Tags`, e `POST /v1/organization/usage` pode filtrar e detalhar o uso de créditos por essas tags. Uma tag é um rótulo como `campaign-q4` ou um par `key:value` como `team:growth`. A execução de um Workflow copia suas tags para cada geração que inicia. O mesmo detalhamento está na [página Uso](https://dev.runway.com/usage) do Portal do desenvolvedor. Para começar, veja [Tags de requisição](/usage/request-tags) e a [referência da API Organization](/api#tag/Organization).

## Seedance 2.5 Flash no Runway Dev

Nov 16, 2026 · Models

O Seedance 2.5 Flash (`seedance2_5_flash`) já está disponível no Runway Dev. Uma versão mais rápida e barata do Seedance 2.5 para gerar de 4 a 30 segundos de vídeo em 480p ou 720p a partir de texto, de um primeiro quadro com último quadro opcional ou de vídeo, com áudio gerado opcional. Os prompts podem ter até 15.000 caracteres. Limites de referência: até 10 imagens, 5 vídeos e 5 clipes de áudio; vídeo para vídeo reserva uma vaga de vídeo para `promptVideo`. Defina `outputFormat: "mov"` para receber um `.mov` em vez do `.mp4` padrão. 1080p e 4K não estão disponíveis; use `seedance2_5` para isso. Cobrado a 20 créditos por segundo de saída em 720p e 13 em 480p, mais 10 (720p) ou 7 (480p) créditos por segundo de vídeo de entrada e de referência; imagens e áudio de referência são grátis. Mínimo de 52 créditos por geração. Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) e [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5_flash)

## Seedream 5.5 e Seedream 5.5 Layers no Runway Dev

Nov 12, 2026 · Models

O Seedream 5.5 (`seedream5.5`) e o Seedream 5.5 Layers (`seedream5.5_layers`) já estão disponíveis no Runway Dev, os dois no [endpoint de texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

O Seedream 5.5 gera e edita imagens a partir de um prompt de até 4.000 caracteres, com até 10 imagens de referência e `outputCount` de 1 a 4. `ratio` é um tamanho `width:height` em 1K, 1,5K ou 2K para oito proporções (`1:1`, `4:3`, `3:4`, `16:9`, `9:16`, `3:2`, `2:3`, `21:9`), ou `auto_1k`, `auto_1.5k` ou `auto_2k` para deixar o modelo escolher a proporção. `outputFormat` é `png` (o padrão) ou `jpeg`, e `background` pode ser `transparent` (só PNG) ou `opaque`. Cobrado a 2 créditos por imagem em 1K ou 1,5K e 4 créditos em 2K, mais 0,8 crédito por imagem de referência. Veja [os requisitos para imagens de entrada](/assets/inputs#seedream-55-inputs).

O Seedream 5.5 Layers separa uma imagem de origem PNG ou JPEG em uma imagem de base e camadas PNG transparentes e editáveis, com um prompt opcional, uma resolução de `auto`, `1k`, `1.5k` ou `2k`, e `maxImages` de 2 a 100 (padrão 30) para limitar as imagens devolvidas. Cobrado por imagem devolvida com os mesmos preços, sendo auto o preço de 2K: uma decomposição reserva créditos para `maxImages` e depois acerta pelo número de imagens devolvidas. Veja [as saídas em camadas](/guides/models#seedream-55-layers) e [os preços](/guides/pricing#image-generation-pricing).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5.5) · [Preços](/guides/pricing#price-seedream5.5)

## Vozes personalizadas em texto para fala

Nov 11, 2026 · Models

As vozes personalizadas agora funcionam com texto para fala no Eleven v4 (`eleven_v4`), Eleven v3 (`eleven_v3`) e Eleven Multilingual v2 (`eleven_multilingual_v2`). Crie uma voz a partir de um prompt de texto ou clone uma de uma amostra de áudio com a API Voices. Quando a voz estiver `READY`, passe o ID dela em `POST /v1/text_to_speech` como `voice: { "type": "custom", "id": "<voice-id>" }`. A voz precisa pertencer ao mesmo projeto de API que a requisição. Fala para fala continua aceitando só vozes predefinidas. Para começar, veja [Vozes personalizadas](/characters/custom-voice) e [o endpoint de texto para fala](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v4) · [Preços](/guides/pricing#price-eleven_v4)

## Seedance 2.5 em 4K

Nov 11, 2026 · Models

O Seedance 2.5 (`seedance2_5`) agora aceita saída 4K em texto para vídeo, imagem para vídeo e vídeo para vídeo no modo de referência. Defina `ratio` como um tamanho 4K em pixels, como `3840:2160` (16:9) ou `2160:3840` (9:16). Cobrado a 110 créditos por segundo de saída, mais 57 créditos por segundo de vídeo de entrada e de referência, com o mesmo mínimo de 80 créditos. As prévias de rascunho continuam em 480p e os rascunhos melhorados em 1080p. Veja [os preços](/guides/pricing#video-generation-pricing), [os requisitos de entrada](/assets/inputs) e [o endpoint de texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5) · [Preços](/guides/pricing#price-seedance2_5-4k)

## Seedream 5 Pro Layers cobrado por imagem devolvida

Nov 11, 2026 · Models

O Seedream 5 Pro Layers (`seedream5_pro_layers`) agora é cobrado por imagem devolvida em vez de 18 créditos por decomposição: 3 créditos por imagem em 1K ou 1,5K e 5 créditos por imagem em 2K ou auto, contando a imagem de base e cada camada. Uma decomposição reserva créditos para o máximo de imagens que pode devolver (17) e depois acerta pelo número de imagens devolvidas. Veja [os preços](/guides/pricing#image-generation-pricing).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_pro_layers) · [Preços](/guides/pricing#price-seedream5_pro_layers)

## Eleven v4 Turbo no Runway Dev

Nov 10, 2026 · Models

O Eleven v4 Turbo (`eleven_v4_turbo`) já está disponível no Runway Dev. Uma versão mais rápida e barata do Eleven v4 para fala expressiva, com tags de áudio como `[laughs]`, `[whispers]` e `[pause]` no roteiro. Os roteiros podem ter até 2.500 caracteres, com vozes predefinidas da Runway ou uma voz personalizada da API Voices. Cobrado a 3 créditos por 1.000 caracteres, com mínimo de 1 crédito. Para começar, use o endpoint de [texto para fala](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v4_turbo) · [Preços](/guides/pricing#price-eleven_v4_turbo)

## Seedream 5 Pro Layers no Runway Dev

Nov 10, 2026 · Models

O Seedream 5 Pro Layers (`seedream5_pro_layers`) já está disponível no Runway Dev. Separe uma imagem em camadas editáveis para trabalhos de edição de imagem. Envie uma imagem de origem PNG ou JPEG para o [endpoint de texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post), com um prompt opcional e uma resolução de `auto`, `1k`, `1.5k` ou `2k`. As tarefas concluídas devolvem uma imagem de base e camadas PNG transparentes e editáveis, com nomes das camadas, ordem de empilhamento e limites quando houver. Cobrado a 18 créditos por decomposição em qualquer resolução; veja [os preços](/guides/pricing#image-generation-pricing) e [os requisitos para imagens de entrada](/assets/inputs#seedream-layers-inputs).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_pro_layers) · [Preços](/guides/pricing#price-seedream5_pro_layers)

## Kling 4.0 Flash no Runway Dev

Nov 5, 2026 · Models

O Kling 4.0 Flash (`kling_4_flash`) já está disponível no Runway Dev. Gere de 3 a 20 segundos de vídeo 720p (padrão de 5 segundos) a partir de texto, de um primeiro quadro ou de referências de imagem e vídeo, ou edite um vídeo de origem. As saídas incluem áudio. Use até 10 imagens, contando o primeiro quadro, e até 5 vídeos que somem no máximo 20 segundos, contando o vídeo de origem. Cobrado a 9,4 créditos por segundo de saída sem vídeo de entrada, ou 6,3 créditos por segundo de saída mais o maior valor entre a duração total dos vídeos de entrada e a duração da saída, arredondado para cima até o próximo crédito. Veja [os preços](/guides/pricing#video-generation-pricing) e [os requisitos de entrada](/assets/inputs). Para começar, use o endpoint de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) ou [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4_flash) · [Preços](/guides/pricing#price-kling_4_flash)

## GPT Image 2.6 Flare no Runway Dev

Nov 5, 2026 · Models

O GPT Image 2.6 Flare (`gpt_image_2_6_flare`) já está disponível no Runway Dev. Gere imagens PNG a partir de prompts de até 32.000 caracteres, com até 16 imagens de referência e `outputCount` de 1 a 10. Escolha entre 30 tamanhos de `width:height` em pixels em 1K, 2K e 4K, ou `auto`. Tanto `quality` quanto `reasoningEffort` aceitam `low`, `medium` e `high` (o padrão). Fundos transparentes são aceitos. Cobrado a 1 a 19 créditos por imagem, mais 1 crédito por imagem de referência para cada imagem gerada. Veja [os preços](/guides/pricing#image-generation-pricing) e [o endpoint de texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2_6_flare) · [Preços](/guides/pricing#price-gpt_image_2_6_flare)

## GPT Image 2.6 Sunburst no Runway Dev

Nov 5, 2026 · Models

O GPT Image 2.6 Sunburst (`gpt_image_2_6_sunburst`) já está disponível no Runway Dev. Gere imagens PNG a partir de prompts de até 32.000 caracteres, com até 16 imagens de referência e `outputCount` de 1 a 10. Escolha entre 30 tamanhos de `width:height` em pixels em 1K, 2K e 4K, ou `auto`. Tanto `quality` quanto `reasoningEffort` aceitam `low`, `medium` e `high` (o padrão). Fundos transparentes são aceitos. Cobrado a 1 a 19 créditos por imagem, mais 1 crédito por imagem de referência para cada imagem gerada. Veja [os preços](/guides/pricing#image-generation-pricing) e [o endpoint de texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2_6_sunburst) · [Preços](/guides/pricing#price-gpt_image_2_6_sunburst)

## Gemini Omni 1.2 Flash no Runway Dev

Nov 5, 2026 · Models

O Gemini Omni 1.2 Flash (`gemini_omni_flash_1.2`) já está disponível no Runway Dev. Gere de 3 a 15 segundos de vídeo em 360p, 720p, 1080p ou 4K, com um prompt de até 4.000 caracteres. Gere a partir de texto com até 5 imagens e 3 vídeos de referência, anime um primeiro quadro com último quadro opcional ou use os modos de referência, extensão e edição de vídeo para vídeo. Cobrado a 2, 7, 10 ou 21 créditos por segundo conforme a resolução, mais os custos de imagem e de vídeo de entrada; veja [os preços](/guides/pricing#video-generation-pricing) e [os requisitos de entrada](/assets/inputs). Para começar, use o endpoint de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) ou [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=gemini_omni_flash_1.2) · [Preços](/guides/pricing#price-gemini_omni_flash_1.2)

## Plugin do Runway Dev

Oct 28, 2026 · Features

O plugin do Runway Dev já está disponível para Codex, Cursor, Grok Bot e Claude Code. Uma instalação prepara seu agente de programação para criar com o Runway Dev. Ele inclui o MCP do Runway Dev, que conecta o agente à sua conta para que ele possa verificar quais modelos seu projeto pode usar, com limites e preços, configurar Model Routers, gerenciar Characters e investigar tarefas com falha, e sete skills que mostram ao agente como integrar a API com os SDKs oficiais. O plugin não gera mídia: as gerações rodam no seu app pela API. Para começar, veja [Instalar o plugin do Runway Dev](/guides/plugin).

## Ideogram Vector no Runway Dev

Oct 28, 2026 · Models

O Ideogram Vector (`ideogram_vector`) já está disponível no Runway Dev. Gere uma ilustração SVG escalável a partir de um prompt de até 9.500 caracteres, guiada por até 5 imagens de referência, com `seed` opcional. `quality` é `low`, `medium` (o padrão) ou `high`, cobrados a 14, 17 e 22 créditos por SVG, ou 35 créditos em `high` com imagens de referência. Para converter uma imagem de origem em arte vetorial, envie uma `imageUri` para `POST /v1/image_to_vector`, com `vectorizationMode` definido como `default` (o padrão) ou `simple` para menos formas; a conversão custa 11 créditos por SVG. Para começar, use o endpoint de [texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=ideogram_vector) · [Preços](/guides/pricing#price-ideogram_vector)

## Taxa de bits do Seedance 2.0

Oct 27, 2026 · Models

O Seedance 2.0 (`seedance2`), o Seedance 2.0 Fast (`seedance2_fast`) e o Seedance 2.0 Mini (`seedance2_mini`) agora aceitam `bitrate` em texto para vídeo, imagem para vídeo e vídeo para vídeo. O padrão de `bitrate` é `standard`, que é a saída anterior. Defina `bitrate` como `high` para manter mais detalhes com menos artefatos de compressão, em um arquivo maior. As duas configurações têm o mesmo preço. Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) e [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2) · [Preços](/guides/pricing#price-seedance2)

## Eleven Music v2.5 no Runway Dev

Oct 26, 2026 · Models

O Eleven Music v2.5 (`eleven_music_v2_5`) já está disponível no Runway Dev. Gere músicas e faixas instrumentais a partir de uma descrição de até 4.100 caracteres com gênero, clima, instrumentos e vocais. As durações são segundos inteiros de 3 a 600 (padrão 30); defina `instrumental` como `true` para uma faixa sem vocais. Prompts que citam artistas ou músicas específicos são recusados. Cobrado a 196 créditos por 10 minutos de duração solicitada, arredondado para cima até o próximo crédito, com mínimo de 1 crédito. Para começar, use o endpoint de [texto para música](/api#tag/Start-generating/paths/~1v1~1text_to_music/post) ou roteie com `input.type: "music"` no [Model Router de áudio](/model-routers/generating#generate-audio).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_music?modelId=eleven_music_v2_5) · [Preços](/guides/pricing#price-eleven_music_v2_5)

## Guias de Workflows

Oct 26, 2026 · Features

Os Workflows agora têm guias no Runway Dev. Monte um pipeline de várias etapas como um grafo de nós no app da Runway, publique-o como um endpoint com versão e execute todas as etapas com uma única requisição para `POST /v1/workflows/{id}`. Para começar, veja [Workflows](/workflows).

## Mirelo SFX 2.0 no Runway Dev

Oct 23, 2026 · Models

O Mirelo SFX 2.0 (`mirelo_sfx_2_0`) já está disponível no Runway Dev. Gere efeitos sonoros a partir de uma descrição de até 2.000 caracteres, ou som sincronizado com um vídeo pelo novo endpoint de vídeo para áudio, que devolve só o áudio. `duration` é obrigatório: de 0,1 a 600 segundos a partir de texto, ou de 1 a 600 segundos a partir de um vídeo, sem passar da duração do vídeo. Peça até 4 variantes com `numVariants`, liste os sons a evitar em `negativePrompt`, defina `format` como `mp3` (o padrão), `wav` ou `flac`, e defina `seed` para resultados reproduzíveis. A partir de um vídeo, `promptText` é opcional e `preserveSpeech` mantém os diálogos do vídeo. Cobrado a 2 créditos por segundo de áudio por variante, arredondado para cima até o próximo crédito, com mínimo de 1 crédito. Para começar, use o endpoint de [efeito sonoro](/api#tag/Start-generating/paths/~1v1~1sound_effect/post) ou [vídeo para áudio](/api#tag/Start-generating/paths/~1v1~1video_to_audio/post).

[Testar no Playground](https://dev.runway.com/endpoints/sound_effect?modelId=mirelo_sfx_2_0) · [Preços](/guides/pricing#price-mirelo_sfx_2_0)

## Kling 4.0 no Runway Dev

Oct 23, 2026 · Models

O Kling 4.0 (`kling_4`) já está disponível no Runway Dev. Gere vídeo a partir de texto, de um primeiro quadro com quadros intermediário e final opcionais ou de referências de imagem e vídeo, ou edite um vídeo de origem. As durações vão de 3 a 30 segundos (padrão 5) em `720p` (o padrão) ou `1080p`. Escolha o tamanho de saída de texto para vídeo com um `ratio` em pixels (por exemplo `1280:720`, `940:940` ou `1920:1080`), ou use `auto_720p` / `auto_1080p` para um enquadramento escolhido pelo modelo. Imagem para vídeo e vídeo para vídeo aceitam os valores auto para escolher a qualidade e seguem o enquadramento da entrada. Quadros e imagens de referência somam no máximo 10. Até 5 vídeos de referência, com no máximo 30 segundos no total, podem guiar o estilo, o movimento ou a câmera. Vídeo para vídeo segue a duração e o enquadramento do vídeo de origem. As gerações incluem áudio. Cobrado a 15,7 créditos por segundo em 720p e 23,5 em 1080p sem vídeo de entrada. Com vídeo de entrada, cobrado a 9,4 e 14,1 créditos por segundo sobre a duração da saída mais o maior valor entre a duração total dos vídeos de entrada e a duração da saída, arredondado para cima até o próximo crédito. O Kling 4.0 está com 20% de desconto até 30 de novembro de 2026 UTC: 12,56 e 18,8 créditos por segundo sem vídeo de entrada, e 7,52 e 11,28 com um. Veja [os preços](/guides/pricing). Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) e [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4) · [Preços](/guides/pricing#price-kling_4)

## Nano Banana 2 Lite no Runway Dev

Oct 21, 2026 · Models

O Nano Banana 2 Lite (`gemini_image3.1_flash_lite`) já está disponível no Runway Dev. Gere imagens a partir de prompts de até 5.500 caracteres ou edite com até 14 imagens de referência (até cinco de pessoas e nove de objetos). `outputCount` é 1 ou 4. Aceita dez tamanhos de saída em 1K. Cobrado a 4 créditos por imagem, multiplicado por `outputCount`. Para começar, use o endpoint de [texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=gemini_image3.1_flash_lite) · [Preços](/guides/pricing#price-gemini_image3.1_flash_lite)

## Saída MOV no Seedance 2.5

Oct 21, 2026 · Models

O Seedance 2.5 (`seedance2_5`) agora pode devolver um `.mov` em vez do `.mp4` padrão: defina `outputFormat: "mov"` em texto para vídeo, imagem para vídeo ou vídeo para vídeo. O MOV mantém maior precisão de cor para correção de cor e composição e tem o mesmo preço do MP4. As prévias de rascunho e os rascunhos melhorados continuam em `.mp4`. Veja [as saídas profissionais](/guides/professional-outputs#editorial-containers). Para começar, use o endpoint de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post).

## Seedream 5.0 Flash no Runway Dev

Oct 15, 2026 · Models

O Seedream 5.0 Flash (`seedream5_flash`) já está disponível no Runway Dev. Gere e edite imagens a partir de um prompt de até 4.000 caracteres, com até 10 imagens de referência e `outputCount` de 1 a 4. `ratio` é um tamanho `width:height` em 1K ou 2K para oito proporções (`1:1`, `4:3`, `3:4`, `16:9`, `9:16`, `3:2`, `2:3`, `21:9`), ou `auto_1k` / `auto_2k` para deixar o modelo escolher a proporção. `outputFormat` é `png` (o padrão) ou `jpeg`. Cobrado a 2 créditos por imagem em qualquer das resoluções, multiplicado por `outputCount`. Para começar, use o endpoint de [texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_flash) · [Preços](/guides/pricing#price-seedream5_flash)

## Kling no Runway Dev

Oct 13, 2026 · Models

O Kling já está disponível no Runway Dev. O Kling 2.5 Turbo Pro (`kling2.5_turbo_pro`) gera a partir de texto ou de um quadro inicial, com último quadro opcional, em 5 ou 10 segundos (padrão 5). O `ratio` de texto para vídeo é `1920:1080` (o padrão), `1440:1440` ou `1080:1920` (`1280:720`, `720:720` e `720:1280` ainda são aceitos). Imagem para vídeo segue a imagem de entrada. Cobrado a 12 créditos por segundo. O Kling 3.0 Standard (`kling3.0_standard`), o Kling 3.0 Pro (`kling3.0_pro`) e o Kling 3.0 4K (`kling3.0_4k`) geram a partir de texto ou do primeiro e do último quadro, de 3 a 15 segundos (padrão 5), com áudio opcional (o padrão de `audio` é true) e prompts com várias tomadas via `providerSettings.multiPrompt` (até 6 segmentos, de 3 a 15 segundos no total). O `ratio` de texto para vídeo é `1280:720`, `720:1280` ou `960:960` (Standard), `1920:1080`, `1080:1920` ou `1440:1440` (Pro) e `3840:2160`, `2160:3840` ou `2880:2880` (4K). Cobrado a 9 créditos por segundo sem áudio e 13 com áudio (Standard), 12 e 17 (Pro) e 43 nos dois casos (4K). O Kling O3 Standard (`klingO3_standard`), o Kling O3 Pro (`klingO3_pro`) e o Kling O3 4K (`klingO3_4k`) usam as mesmas proporções e durações, e também aceitam até 7 imagens de referência em imagem para vídeo (os quadros-chave contam nesse total) e edições de vídeo para vídeo de um clipe de até 10 segundos. O O3 é cobrado a 13, 17 e 43 créditos por segundo, inclusive quando `audio` é `false`. No Kling O3, vídeo para vídeo é cobrado por segundo do vídeo de entrada. `cfgScale` (0 a 1, padrão 0,5) está disponível no Kling 2.5 Turbo Pro e no Kling 3.0. Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) e [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=kling2.5_turbo_pro) · [Preços](/guides/pricing#price-kling2.5_turbo_pro)

## Ideogram 4.5 no Runway Dev

Oct 12, 2026 · Models

O Ideogram 4.5 (`ideogram_4_5`) já está disponível no Runway Dev. Gere imagens com tipografia legível e bom layout a partir de um prompt de até 10.000 caracteres, com até 5 imagens de referência e `outputCount` de 1 a 8. `ratio` é um tamanho `width:height` em 1K ou 2K (por exemplo `1024:1024`, `2560:1440`, `1440:2880`), ou `auto` (o padrão) para deixar o modelo escolher. Defina `preciseEdit: true` para editar a primeira imagem de referência preservando a composição e as dimensões, ou envie um `maskUri` em preto e branco para editar só as áreas pretas. `quality` é `very_low`, `low`, `medium` ou `high`, cobrados a 1, 4, 8 e 25 créditos por imagem, multiplicados por `outputCount`; o padrão é `medium` com imagens de referência e `high` sem elas. Para começar, use o endpoint de [texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=ideogram_4_5) · [Preços](/guides/pricing#price-ideogram_4_5)

## Ideogram 4.0 no Runway Dev

Oct 12, 2026 · Models

O Ideogram 4.0 (`ideogram_4_0`) já está disponível no Runway Dev. Gere imagens com tipografia legível a partir de um prompt de até 4.000 caracteres, ou faça um remix de uma única imagem de referência, com `outputCount` de 1 a 4. `ratio` é um dos nove tamanhos `width:height` em 2K (`2048:2048` por padrão, além de `2560:1440`, `1440:2560`, `2304:1728`, `1728:2304`, `2496:1664`, `1664:2496`, `3072:1280`, `1280:3072`). `quality` é `low`, `medium` (o padrão) ou `high`, cobrados a 4, 7 e 11 créditos por imagem, multiplicados por `outputCount`. Para começar, use o endpoint de [texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=ideogram_4_0) · [Preços](/guides/pricing#price-ideogram_4_0)

## FIBO 1.5 no Runway Dev

Oct 8, 2026 · Models

O FIBO 1.5 (`bria_fibo_1_5`) e o FIBO Edit 1.5 (`bria_fibo_edit_1_5`), da Bria, já estão disponíveis no Runway Dev. Os dois são treinados só com dados licenciados. O FIBO 1.5 gera uma imagem a partir de um prompt de até 10.000 caracteres, com uma imagem de referência opcional. `ratio` é um dos 18 tamanhos `width:height` para nove proporções em 1 MP (por exemplo `1024:1024`, `1024:576`) ou 4 MP (por exemplo `2048:2048`, `2048:1152`). O FIBO Edit 1.5 edita de 1 a 4 imagens de referência a partir de uma instrução de até 10.000 caracteres e renderiza em 1 MP. Omita `ratio` (ou envie `auto`) para manter o enquadramento da primeira imagem; escolher um tamanho exige pelo menos 2 imagens. Os dois aceitam um `seed` opcional, e `outputFormat` é `png` (o padrão) ou `jpeg`. O FIBO 1.5 custa 5 créditos por imagem de 1 MP e 10 por imagem de 4 MP; o FIBO Edit 1.5 custa 5 créditos por imagem. Para começar, use o endpoint de [texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=bria_fibo_1_5) · [Preços](/guides/pricing#price-bria_fibo_1_5)

## Nano Banana 2.1 no Runway Dev

Oct 6, 2026 · Models

O Nano Banana 2.1 (`nano_banana_2.1`) já está disponível no Runway Dev. Gere imagens a partir de um prompt de até 45.000 caracteres, com até 14 imagens de referência (tags opcionais que você pode citar no prompt) e `outputCount` de 1 a 4. `ratio` é um tamanho `width:height` em 1K, 2K ou 4K: são 42 tamanhos para 14 proporções (`1:1`, `2:3`, `3:2`, `3:4`, `4:3`, `4:5`, `5:4`, `9:16`, `16:9`, `21:9`, `1:4`, `4:1`, `1:8`, `8:1`). `thinkingLevel` é `minimal`, `medium` (o padrão) ou `high`. Cobrado a 4 créditos por imagem 1K, 6 por 2K e 12 por 4K, multiplicado por `outputCount`. Para começar, use o endpoint de [texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=nano_banana_2.1) · [Preços](/guides/pricing#price-nano_banana_2.1)

## Grok Imagine Video 1.5 Lite no Runway Dev

Oct 1, 2026 · Models

O Grok Imagine Video 1.5 Lite (`grok_imagine_1_5_lite`) já está disponível no Runway Dev. Uma versão mais rápida e barata do Grok Imagine Video 1.5 para gerar vídeos a partir de texto ou de uma imagem de quadro inicial. Texto para vídeo recebe `ratio` como tamanhos `width:height` em 480p, 720p e 1080p (por exemplo `848:480`, `1280:720`, `1904:1072`). Imagem para vídeo usa um único quadro `first` (`promptImage`) com `ratio` de `auto_480p`, `auto_720p` ou `auto_1080p`; a proporção de saída segue a imagem de entrada. O 1080p é renderizado em 720p e ampliado. As durações vão de 1 a 15 segundos. Referências de imagem e áudio não são aceitas; use `grok_imagine_1_5` para isso. Cobrado a 2 créditos por segundo em 480p, 3 em 720p e 14 em 1080p, mais 1 crédito pelo quadro inicial de imagem para vídeo. Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) e [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=grok_imagine_1_5_lite) · [Preços](/guides/pricing#price-grok_imagine_1_5_lite)

## Eleven v4 no Runway Dev

Sep 30, 2026 · Models

O Eleven v4 (`eleven_v4`) já está disponível no Runway Dev. Gere fala expressiva com tags de áudio como `[laughs]`, `[whispers]` e `[pause]` no roteiro. Os roteiros podem ter até 2.500 caracteres, com as mesmas vozes predefinidas da Runway do Eleven v3. Cobrado a 2,2 créditos por 1.000 caracteres até 12 de outubro de 2026 (horário do Pacífico), depois 5 créditos por 1.000 caracteres, com mínimo de 1 crédito. Para começar, use o endpoint de [texto para fala](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v4) · [Preços](/guides/pricing#price-eleven_v4)

## Modo rascunho do Seedance 2.5

Sep 28, 2026 · Models

O Seedance 2.5 (`seedance2_5`) agora tem modo rascunho. Envie `draft: true` em [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) ou [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) para uma prévia em 480p, cobrada pelo preço de 480p. Quando essa tarefa for concluída, melhore-a para 1080p enviando só `draftTaskId` para texto para vídeo. A melhoria reutiliza o prompt, as referências, a duração, a seed e a configuração de áudio da prévia, e é cobrada pelo preço de 1080p. As prévias podem ser melhoradas em até 7 dias após a criação. Veja [o modo rascunho do Seedance 2.5](/guides/models#seedance-25-draft-mode).

## Enhance Frame Rate no Runway Dev

Sep 17, 2026 · Models

O Enhance Frame Rate (`enhance_frame_rate`) já está disponível no Runway Dev. Converta um vídeo para uma taxa de quadros de `24`, `25`, `30`, `48`, `50`, `60`, `120`, `23_98` (23,98 fps), `29_97` (29,97 fps) ou `59_94` (59,94 fps). As entradas podem ter no máximo 300 segundos. Cobrado a 1 crédito a cada 2 segundos. Para começar, use [o endpoint de upscale de vídeo](/api#tag/Start-generating/paths/~1v1~1video_upscale/post) com `model: "enhance_frame_rate"`.

[Testar no Playground](https://dev.runway.com/endpoints/video_upscale?modelId=enhance_frame_rate) · [Preços](/guides/pricing#price-enhance_frame_rate)

## As sequências ACEScg do Ruby agora têm a origem como referência

Sep 12, 2026 · Models

As saídas `hdr_exr_acescg_sequence_1_3` e `hdr_exr_acescg_sequence_2_0` de [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post) agora são construídas a partir da imagem de origem: ela é levada para ACEScg pelo inverso do ACES SDR (Rec.709) Output Transform, e os detalhes de altas luzes que o Ruby recupera são somados por cima. Lida com a transformação de entrada padrão `ACES - ACEScg`, a visualização ACES SDR reproduz a origem e as visualizações ACES HDR renderizam a mesma cena com as altas luzes recuperadas. Antes, essas sequências eram a imagem HDR10 invertida pelo ACES 1000-nit Output Transform, o que correspondia a `hdr10` em uma visualização HDR, mas clareava os meios-tons e tirava saturação da imagem em qualquer visualização SDR. O arquivo auxiliar `colorimetry.json` agora registra `construction: plate-referenced`. As saídas ACEScg do Gen-4.5 não mudaram.

## Suporte a canal alfa em `/v1/video_to_hdr`

Sep 11, 2026 · Models

O Ruby agora preserva o canal alfa de um vídeo de origem em [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post). Origens com alfa (ProRes 4444, WebM com alfa, codecs RGBA) são detectadas automaticamente; nenhum parâmetro de requisição é necessário. As entregas em EXR (`hdr_exr_sequence`, `hdr_exr_acescg_sequence_1_3`, `hdr_exr_acescg_sequence_2_0`) gravam o alfa como o canal `A`, e `hdr_prores` é entregue como ProRes `4444` seja qual for `proresProfile`, por ser o único nível com um plano alfa. O alfa passa sem alterações e não é pré-multiplicado. `hdr10` e `hlg` não podem conter alfa e entregam o vídeo sem ele. Os preços não mudaram.

## GPT Image 2.5 no Runway Dev

Sep 8, 2026 · Models

O GPT Image 2.5 Flare (`gpt_image_2_5_flare`) e o GPT Image 2.5 Sunburst (`gpt_image_2_5_sunburst`), da OpenAI, já estão disponíveis no Runway Dev. Os dois geram imagens a partir de um prompt de até 32.000 caracteres, aceitam até 16 imagens de referência (com tags opcionais que você pode citar no prompt), têm 30 valores de `width:height` em 1K, 2K e 4K, além de uma resolução `auto`, e aceitam `outputCount` de 1 a 10. `quality` é `low`, `medium`, `high` (o padrão), `xhigh` ou `max`. O Sunburst pode devolver fundos transparentes com `background: "transparent"`; o Flare aceita só `opaque` e `auto`. Cobrado a 1 a 76 créditos por imagem conforme a qualidade e a resolução, mais 1 crédito por imagem de referência para cada imagem gerada. Para começar, use o endpoint de [texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2_5_flare) · [Preços](/guides/pricing#price-gpt_image_2_5_flare)

## MiniMax H3 Max no Runway Dev

Sep 3, 2026 · Models

O MiniMax H3 Max (`h3_max`) já está disponível no Runway Dev. Gere vídeos a partir de um prompt de texto ou de uma imagem de quadro inicial, com um último quadro-chave opcional. As durações vão de 5 a 15 segundos em `480p` ou `768p`. Use `promptExpansionMode` para manter o prompt como foi escrito (`disabled`), aplicar uma reescrita curta (`balanced`, o padrão) ou gastar mais tempo reescrevendo (`quality`). Cobrado a 5 créditos por segundo em `480p` e 8 créditos por segundo em `768p`. Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) e [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=h3_max) · [Preços](/guides/pricing#price-h3_max)

## Modo de edição do Seedance 2.5

Sep 1, 2026 · Models

O Seedance 2.5 (`seedance2_5`) agora aceita `mode: "edit"` em vídeo para vídeo, que altera o próprio vídeo de entrada. O modo de edição exige `promptText` e `duration: "auto"`, não aceita `ratio` e mantém a proporção do vídeo de entrada. Veja [os modos de vídeo para vídeo do Seedance 2.5](/guides/models#seedance-25-video-to-video-modes). Para começar, use o endpoint de [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

## Entrega em EXR ACEScg

Aug 31, 2026 · Models

As saídas HDR agora podem ser entregues como sequências OpenEXR ACEScg referenciadas à cena, nas variantes ACES 1.3 e ACES 2.0, com `outputFormat: "hdr_exr_acescg_sequence_1_3"` ou `"hdr_exr_acescg_sequence_2_0"` conforme a versão da configuração do seu pipeline, em [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post) e nas gerações HDR do Gen-4.5. A imagem entregue é invertida pelo ACES Output Transform correspondente (Rec.2100 PQ, 1000-nit) para o espaço de trabalho ACEScg, então os quadros entram direto em composições configuradas para ACES: leia-os com a transformação de entrada padrão `ACES - ACEScg` e seu pipeline de visualização ACES reproduz a imagem entregue. O conteúdo do zip é o mesmo de `hdr_exr_sequence` (arquivos auxiliares de colorimetria e procedência, `audio.wav` quando a origem tem áudio), e o preço é o mesmo dos outros perfis HDR, 20 / 40 créditos por segundo.

## WAN 3.0 no Runway Dev

Aug 26, 2026 · Models

O WAN 3.0 (`wan3`) já está disponível no Runway Dev. Gere até 30 segundos de vídeo com áudio nativo a partir de um prompt de texto ou de uma imagem de quadro inicial. O WAN 3.0 foi feito para tomadas guiadas por referências: envie imagens, vídeo ou áudio para manter personagens e estilo consistentes, ou use o primeiro e o último quadro-chave para travar a edição. Saída em 480p, 720p ou 1080p. Cobrado a 5 créditos por segundo em 480p, 10 em 720p e 20 em 1080p. Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) e [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=wan3) · [Preços](/guides/pricing#price-wan3)

## Muse Image no Runway Dev

Aug 26, 2026 · Models

O Meta Muse Image (`muse_image`) já está disponível no Runway Dev. Gere imagens a partir de texto com imagens de referência opcionais; quando há referências, o modelo as edita e combina como o prompt descreve. Aceita prompts de até 4.000 caracteres, até 10 imagens de referência, `outputCount` de 1 a 10 e oito valores de `width:height`, além de `auto`. Cobrado a 1 crédito por imagem, multiplicado por `outputCount`. Para começar, use o endpoint de [texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=muse_image) · [Preços](/guides/pricing#price-muse_image)

## SDR para HDR na API da Runway

Aug 20, 2026 · Models

O Ruby (`ruby`) já está disponível pela API da Runway. Converta qualquer vídeo SDR, enviado por você ou gerado por qualquer modelo, em HDR de verdade, entregue como HEVC de 10 bits em HDR10 (`outputFormat: "hdr10"`, o padrão) ou HLG (`"hlg"`) com sinalização BT.2020 e metadados HDR10 medidos, como um arquivo intermediário de edição ProRes `.mov` BT.2020 + PQ (`"hdr_prores"`; nível escolhido com `proresProfile`: `422`, `422 HQ` ou `4444`, com padrão `422 HQ`), ou como um `.zip` de quadros OpenEXR em meia precisão que levam o sinal convertido como luz BT.2020 linear para composição (`"hdr_exr_sequence"`; o zip inclui arquivos auxiliares de colorimetria e procedência, além de `audio.wav` quando a origem tem áudio). A conversão preserva os pixels e o áudio da origem: o brilho é estendido para a margem do HDR com uma correção limitada que preserva as cores, e nada é renderizado de novo. As entradas precisam ser SDR (vídeos marcados como HDR são recusados), ter no máximo 30 segundos e menos de 4096 pixels por lado. Cobrado a 20 créditos por segundo, ou 40 créditos por segundo quando a origem passa de 4 megapixels (cerca de 4K). Para começar, use o endpoint [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post).

## Formatos de saída HDR para Gen-4.5 e Aleph 2.0

Aug 20, 2026 · Models

Texto para vídeo e imagem para vídeo no Gen-4.5 agora podem entregar direto em HDR e em formatos de pós-produção via `outputFormat`: `hdr10` e `hlg` para HDR de streaming, `sdr_rec709_10bit` para correção de cor em SDR de 10 bits e, com qualidade de masterização, `hdr_pq_12bit_master` (12 bits sem perdas), `hdr_prores` (ProRes 422 HQ), `hdr_png_sequence` (quadros de 16 bits exatos bit a bit) e `hdr_exr_sequence` (quadros OpenEXR em meia precisão como luz BT.2020 linear, nativos para composição). As saídas HDR são renderizações HDR de verdade, com correção de cor em BT.2020 e metadados HDR10 medidos, e não um mapeamento de tons feito depois. O Aleph 2.0 ganha `sdr_rec709_10bit` para entrega SDR de 10 bits; para entregar uma edição do Aleph em HDR, encadeie-a com [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post). Esses formatos estão sendo ativados aos poucos em cada conta. Formatos que não são mp4 acrescentam 5 créditos por segundo em `prores` e `png_sequence`, ou 20 créditos por segundo em perfis de 10 bits ou mais (incluindo EXR), subindo para 40 créditos por segundo quando a saída passa de 4 megapixels (cerca de 4K). Para começar, veja [Gerar vídeo em HDR](/guides/professional-outputs#generate-hdr-video).

## Seedance 2.5 em 1080p

Aug 15, 2026 · Models

O Seedance 2.5 (`seedance2_5`) agora aceita saída 1080p em texto para vídeo, imagem para vídeo e vídeo para vídeo. Envie um `ratio` em 1080p, como `1920:1080` (16:9) ou `1080:1920` (9:16). O 4K continua no Seedance 2.0. Cobrado a 68 créditos por segundo de saída e 34 créditos por segundo de vídeo de entrada e de referência. O mínimo de 80 créditos não mudou. Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) e [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5) · [Preços](/guides/pricing#price-seedance2_5-1080p)

## Grok Imagine Image 2 no Runway Dev

Aug 11, 2026 · Models

O Grok Imagine Image 2 (`grok_imagine_image_2`) já está disponível no Runway Dev. Gere imagens a partir de texto com imagens de referência opcionais, um modo `edit` para editar imagens diretamente ou combinar referências, `quality` de `low` ou `medium` (padrão `medium`), `outputCount` de 1 a 4 e valores fixos de `width:height` em 1K e 2K, além de `auto_1k` e `auto_2k`. Até 3 imagens de referência. Cobrado a 4 a 8 créditos por imagem conforme a qualidade e a resolução, mais 1 crédito por imagem de referência, cobrado uma vez por requisição (e não por saída). Para começar, use o endpoint de [texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=grok_imagine_image_2) · [Preços](/guides/pricing#price-grok_imagine_image_2)

## Grok Imagine Video 1.5 no Runway Dev

Aug 7, 2026 · Models

O Grok Imagine Video 1.5 (`grok_imagine_1_5`) já está disponível no Runway Dev. Gere vídeos a partir de texto ou de uma imagem de quadro inicial, com áudio nativo opcional, referências de imagem que você pode citar no prompt e referências de áudio. Texto para vídeo aceita os valores de `ratio` `1:1`, `16:9`, `9:16`, `4:3`, `3:4`, `3:2` e `2:3`, com `resolution` de `480p`, `720p` ou `1080p` (padrão `480p`). As durações vão de 1 a 15 segundos. Até 7 imagens e 3 áudios de referência (de 3 a 15 segundos cada); referências de áudio exigem pelo menos uma imagem de referência, e requisições com imagens de referência vão até 720p. Imagem para vídeo usa um único quadro `first` (`promptImage`); a proporção de saída segue a imagem de entrada. Cobrado a 10 créditos por segundo em 480p, 16 em 720p e 29 em 1080p, mais 1 crédito por referência de imagem ou áudio (incluindo o quadro inicial de imagem para vídeo). Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) e [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=grok_imagine_1_5) · [Preços](/guides/pricing#price-grok_imagine_1_5)

## Seedance 2.5 no Runway Dev

Aug 7, 2026 · Models

O Seedance 2.5 (`seedance2_5`) já está disponível no Runway Dev. Gere vídeos cinematográficos a partir de texto, imagens ou vídeo, com áudio gerado opcional, mais referências e durações de 4 a 30 segundos em 480p ou 720p. Texto para vídeo pode rodar só com referências (omita `promptText` quando houver pelo menos uma referência de imagem, vídeo ou áudio). Vídeo para vídeo aceita `mode: "reference"` (padrão) ou `mode: "extend"`; a extensão exige `promptText` e segue a proporção da entrada, então `ratio` não pode ser enviado. Limites de referência: até 30 imagens, 10 vídeos e 10 clipes de áudio (a duração somada dos vídeos e áudios de referência precisa ficar abaixo de 30 segundos; vídeo para vídeo reserva uma vaga de vídeo para `promptVideo`). Os vídeos de entrada precisam ter pelo menos 480p. Em 480p, as proporções `864:496` e `496:864` entregam saída padrão 854×480 / 480×854 em vez da contagem literal de pixels. Cobrado a 30 créditos por segundo de saída em 720p e 20 em 480p, mais 15 (720p) ou 10 (480p) créditos por segundo de vídeo de entrada e de referência; imagens e áudio de referência são grátis. Mínimo de 80 créditos por geração. Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) e [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5) · [Preços](/guides/pricing#price-seedance2_5)

## Hailuo 3.0 no Runway Dev

Aug 5, 2026 · Models

O Hailuo 3.0 (`hailuo3`) já está disponível no Runway Dev. Gere vídeos a partir de texto, imagens ou vídeo, com controle por quadros-chave, imagens de referência, vídeos de referência e áudio de referência. O Hailuo 3.0 aceita os modos texto para vídeo, imagem para vídeo e vídeo para vídeo, com durações de 5 a 15 segundos e saída em `768P` ou `2K`. Cobrado a 10 créditos por segundo em `768P` e 15 créditos por segundo em `2K`, mais 2 créditos por imagem de referência; o vídeo de referência é cobrado pelo mesmo preço por segundo da saída (até 15 segundos). Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) e [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=hailuo3) · [Preços](/guides/pricing#price-hailuo3)

## Fim do Gen-3 Alpha Turbo e do Gen-4 Aleph

Jul 30, 2026 · Models

O Gen-3 Alpha Turbo (`gen3a_turbo`) e o Gen-4 Aleph (`gen4_aleph`) não estão mais disponíveis no Runway Dev. Requisições que usam esses identificadores de modelo vão falhar. Troque o Gen-3 Alpha Turbo pelo Gen-4.5 (melhor qualidade) ou pelo Gen-4 Turbo (mais rápido), e o Gen-4 Aleph pelo Aleph 2.0 (`aleph2`). Veja [os modelos disponíveis](/guides/models) e [os preços](/guides/pricing) para as opções atuais.

## Eleven v3 no Runway Dev

Jul 30, 2026 · Models

O Eleven v3 (`eleven_v3`) já está disponível no Runway Dev. Gere fala expressiva com tags de áudio como `[laughs]` e `[whispers]` no roteiro. As vozes predefinidas da Runway são as mesmas do Multilingual v2. Cobrado a 1 crédito por 50 caracteres, com mínimo de 1 crédito. Para começar, use o endpoint de [texto para fala](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v3) · [Preços](/guides/pricing#price-eleven_v3)

## Relatórios de workspaces da organização

Jul 28, 2026 · Features

Organizações com plano Enterprise agora podem exportar o uso de créditos por geração e o histórico do log de auditoria dos workspaces do app web da Runway vinculados ao projeto de API delas. `/v1/organization/webapp/usage` devolve uma linha por geração com os créditos que ela custou, e `/v1/organization/webapp/audit_logs` devolve entradas de auditoria que podem ser filtradas por `actions`, `actorEmails` e `workspaceIds`, com um endpoint complementar para todos os detalhes de um único evento. Para começar, veja o [guia de relatórios do workspace](/usage/workspace-reporting) e a [referência da API Organization](/api#tag/Organization).

## Model Router

Jul 23, 2026 · Features

O Model Router já está disponível no Runway Dev. Salve uma configuração de roteamento uma vez e use `configId` para enviar gerações de vídeo, imagem e áudio ao melhor modelo para o seu caso de uso. O roteador filtra os modelos aptos e escolhe um conforme sua preferência de otimização (custo, latência ou qualidade), então você nunca precisa indicar um modelo. Configure listas de modelos permitidos e bloqueados e tetos de créditos opcionais por modalidade (`video`, `image`, `audio`), e veja uma prévia das decisões de roteamento com `dryRun` antes de gerar. Para começar, veja [Model Routers](/model-routers) e a [referência da API Model Router](/api#tag/Model-Router).

## Prompt negativo no Veo

Jul 10, 2026 · Models

O campo opcional `negativePrompt` já está disponível em requisições de texto para vídeo e imagem para vídeo do `veo3`, `veo3.1` e `veo3.1_fast`. Envie um texto que descreva o que não deve aparecer na saída (até 1.000 caracteres). Omita o campo para usar o prompt negativo padrão da Runway. Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) e [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post).

## Seedream 5.0 Lite no Runway Dev

Jul 10, 2026 · Models

O Seedream 5.0 Lite (`seedream5_lite`) já está disponível no Runway Dev. Gere imagens a partir de texto, com imagens de referência opcionais para fundir várias imagens e editar de forma interativa. Aceita prompts de até 4.000 caracteres, até 14 imagens de referência, `outputCount` de 1 a 4, `outputFormat` opcional (`png` ou `jpeg`, padrão `png`) e 16 valores de `ratio` em 2K e 3K para oito proporções (`1:1`, `4:3`, `3:4`, `16:9`, `9:16`, `3:2`, `2:3`, `21:9`). Cobrado a 4 créditos por imagem em qualquer resolução, multiplicado por `outputCount`. Para começar, use o endpoint de [texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_lite) · [Preços](/guides/pricing#price-seedream5_lite)

## Seedream 5.0 Pro no Runway Dev

Jul 8, 2026 · Models

O Seedream 5.0 Pro (`seedream5_pro`) já está disponível no Runway Dev. Gere imagens a partir de texto, com imagens de referência opcionais para fundir várias imagens e editar de forma interativa. Aceita prompts de até 4.000 caracteres, até 10 imagens de referência, `outputCount` de 1 a 4, `outputFormat` opcional (`png` ou `jpeg`, padrão `png`) e 14 valores fixos de `ratio` em 1K e 2K para sete proporções (`1:1`, `4:3`, `3:4`, `16:9`, `9:16`, `3:2`, `2:3`), além de `auto_1k` e `auto_2k` para deixar o modelo escolher a proporção em uma resolução fixa. Cobrado a 5 créditos por imagem 1K e 9 créditos por imagem 2K, multiplicado por `outputCount`. Para começar, use o endpoint de [texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_pro) · [Preços](/guides/pricing#price-seedream5_pro)

## Gemini Omni Flash no Runway Dev

Jul 1, 2026 · Models

O Gemini Omni Flash (`gemini_omni_flash`) já está disponível no Runway Dev. Gere vídeos a partir de texto, de uma imagem de primeiro quadro ou de um vídeo existente, com saída em 720p e áudio gerado opcional. Texto para vídeo e imagem para vídeo aceitam durações de 3 a 10 segundos (padrão 5) na horizontal `1280:720` ou na vertical `720:1280`. Vídeo para vídeo edita um vídeo de entrada de até 10 segundos; a saída segue a duração e a orientação da entrada, e até 5 imagens de referência podem guiar a edição. Texto para vídeo e imagem para vídeo são cobrados a 10 créditos por segundo (mais 1 crédito pela imagem do primeiro quadro em imagem para vídeo), e vídeo para vídeo a 11 créditos por segundo de vídeo de entrada mais 1 crédito por imagem de referência. Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) e [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=gemini_omni_flash) · [Preços](/guides/pricing#price-gemini_omni_flash)

## Seed Audio 1.0 no Runway Dev

Jun 30, 2026 · Models

O Seed Audio 1.0 (`seed_audio`) já está disponível no Runway Dev. Gere fala e efeitos sonoros a partir de texto, com referências de áudio opcionais de até 30 segundos para guiar o resultado. O Seed Audio 1.0 gera até 120 segundos de áudio e pode entregar nos formatos WAV, MP3 e Ogg Opus. Cobrado a 0,25 crédito por segundo, com mínimo de 5 créditos por geração. Para começar, use os endpoints de [texto para fala](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post) e [efeito sonoro](/api#tag/Start-generating/paths/~1v1~1sound_effect/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=seed_audio) · [Preços](/guides/pricing#price-seed_audio)

## Seedance 2.0 Mini no Runway Dev

Jun 26, 2026 · Models

O Seedance 2.0 Mini (`seedance2_mini`) já está disponível no Runway Dev. Gere vídeos a partir de texto, imagens ou vídeo, com controle por quadros-chave, imagens de referência, vídeos de referência e áudio gerado. O Seedance 2.0 Mini aceita os modos imagem para vídeo, texto para vídeo e vídeo para vídeo, com durações de 4 a 15 segundos e saída em 480p ou 720p. O Seedance 2.0 Mini é cobrado a 16 créditos por segundo, com mínimo de 64 créditos por geração. Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) e [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_mini) · [Preços](/guides/pricing#price-seedance2_mini)

## Receita Ad Localization

Jun 25, 2026 · Features

A receita Ad Localization (`ad_localization`) já está disponível no Runway Dev. Localize uma imagem de anúncio existente para um idioma de destino preservando a criação visual e o layout. Cobrado a 21 créditos por imagem localizada. Para começar, veja o guia da [receita Ad Localization](/recipes/ad-localization) e a [referência da API](/api#tag/Recipes/paths/~1v1~1recipes~1ad_localization/post).

## Suporte a 4K no Seedance 2.0

Jun 24, 2026 · Models

O Seedance 2.0 (`seedance2`) agora aceita saída 4K. Seis novos valores 4K de `ratio` estão disponíveis nos endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) e [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post): `3840:1646` (21:9), `3840:2160` (16:9), `3840:2880` (4:3), `3840:3840` (1:1), `2880:3840` (3:4) e `2160:3840` (9:16). Eles se somam às opções de 480p, 720p e 1080p que já existiam, e o `ratio` padrão continua sendo `1280:720`. As gerações em 4K são cobradas a 150 créditos por segundo.

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2) · [Preços](/guides/pricing#price-seedance2-4k)

## Magnific Video Upscaler

Jun 11, 2026 · Models

O Magnific Video Upscaler (`magnific_video_upscaler_creative`) já está disponível no Runway Dev. Amplie vídeos de entrada de até 30 segundos para resolução de saída `720p`, `1k`, `2k` (padrão) ou `4k`, com controles opcionais de criatividade, nitidez, grão inteligente, estilo e aumento de fps. Sempre defina `model` como `magnific_video_upscaler_creative` no [endpoint de upscale de vídeo](/api#tag/Start-generating/paths/~1v1~1video_upscale/post). A cobrança é por quadro de saída; veja [os preços de upscale de vídeo](/guides/pricing#video-upscale-pricing).

## Seedance 2.0 Fast no Runway Dev

Jun 5, 2026 · Models

O Seedance 2.0 Fast (`seedance2_fast`) já está disponível no Runway Dev. Gere vídeos mais rápido a partir de texto, imagens ou vídeo, com controle por quadros-chave, imagens de referência, vídeos de referência e áudio gerado. O Seedance 2.0 Fast aceita os modos imagem para vídeo, texto para vídeo e vídeo para vídeo, com durações de 4 a 15 segundos e saída em 480p ou 720p. Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) e [vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_fast) · [Preços](/guides/pricing#price-seedance2_fast)

## Aleph 2.0 no Runway Dev

Jun 2, 2026 · Models

O Aleph 2.0 já está disponível no Runway Dev. Edite vídeos existentes com prompts de texto e imagens de quadro-chave opcionais colocadas em momentos específicos. O Aleph 2.0 aceita vídeos de entrada de 2 a 30 segundos, até 5 imagens de quadro-chave e configurações opcionais de moderação de conteúdo. Use o identificador de modelo `aleph2` com [o endpoint de vídeo para vídeo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post). O identificador `aleph2_alpha` continua disponível como um alias obsoleto.

[Testar no Playground](https://dev.runway.com/endpoints/video_to_video?modelId=aleph2) · [Preços](/guides/pricing#price-aleph2)

## HappyHorse 1.0

May 29, 2026 · Models

O HappyHorse 1.0 (`happyhorse_1_0`) já está disponível no Runway Dev. Gere vídeos a partir de texto ou de uma imagem de primeiro quadro, com durações de 3 a 15 segundos. Texto para vídeo aceita 10 dimensões de saída em 720p e 1080p. Imagem para vídeo preserva a proporção da entrada e aceita um prompt de movimento opcional. Para começar, use os endpoints de [texto para vídeo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) e [imagem para vídeo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=happyhorse_1_0) · [Preços](/guides/pricing#price-happyhorse_1_0)

## Seedance 2.0 no Runway Dev

May 28, 2026 · Models

O Seedance 2.0 já está disponível no Runway Dev. Gere vídeos de alta qualidade a partir de texto, imagens ou vídeo, com controle por quadros-chave, imagens de referência, vídeos de referência e áudio gerado. O Seedance 2.0 aceita os modos imagem para vídeo, texto para vídeo e vídeo para vídeo, com durações de 4 a 15 segundos.

[Testar no Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2) · [Preços](/guides/pricing#price-seedance2)

## Gemini 3 Pro Image (Nano Banana Pro)

Apr 30, 2026 · Models

O Gemini 3 Pro Image, também conhecido como Nano Banana Pro (`gemini_image3_pro`), já está disponível no Runway Dev. Gere imagens com prompts de até 5.500 caracteres e até 14 imagens de referência, em resolução 1K, 2K ou 4K e em 10 proporções. Para começar, use o endpoint de [texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=gemini_image3_pro) · [Preços](/guides/pricing#price-gemini_image3_pro)

## GPT Image 2

Apr 23, 2026 · Models

O GPT Image 2 (`gpt_image_2`), da OpenAI, já está disponível no Runway Dev. Aceita até 16 imagens de referência (com tags opcionais que você pode citar no prompt), 30 valores de `width:height` em 1K, 2K e 4K, além de uma resolução `auto`, e preços escalonados por resolução e qualidade. Ao contrário de `gpt_image_1`, não aceita fundos transparentes. Para começar, use o endpoint de [texto para imagem](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Testar no Playground](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2) · [Preços](/guides/pricing#price-gpt_image_2)

## Gen-4.5 no Runway Dev

Feb 10, 2026 · Models

O Gen-4.5 já está disponível no Runway Dev. Gere vídeos de alta qualidade só com texto ou a partir de imagens, com qualidade e controle melhores. O Gen-4.5 aceita os modos texto para vídeo e imagem para vídeo, com durações de 2 a 10 segundos. Saiba mais no [anúncio do Gen-4.5](https://runwayml.com/research/introducing-runway-gen-4.5).

## Limpeza de áudio da ElevenLabs

Oct 16, 2025 · Models

O Voice Isolation da ElevenLabs está disponível direto no Runway Dev. Remova o ruído de fundo de qualquer gravação e isole uma fala nítida e clara. Feito para cinema, podcasts e entrevistas.

## Dublagem de voz da ElevenLabs

Oct 16, 2025 · Models

O Dubbing da ElevenLabs está disponível direto no Runway Dev. Traduza seu conteúdo para 29 idiomas com fala gerada por IA que mantém as características da voz e o tom emocional de quem fala no original.

## Google Veo 3.1

Oct 15, 2025 · Models

Texto para imagem e imagem para vídeo no Google Veo 3.1 já estão disponíveis no Runway Dev. Gere com ainda mais fidelidade e controle, com suporte ao primeiro e ao último quadro-chave, o novo recurso Referência para vídeo e saídas em 1080p completo. Saiba mais no link abaixo.

## Texto para efeitos sonoros da ElevenLabs

Oct 8, 2025 · Models

Tempos de geração flexíveis para os modelos de vídeo da Runway já estão disponíveis no Runway Dev. Escolha qualquer duração de 2 a 10 segundos com o Gen-4 Turbo. Pague só pelo que gerar.

## Duração de geração flexível

Oct 8, 2025 · Models

Tempos de geração flexíveis para os modelos de vídeo da Runway já estão disponíveis no Runway Dev. Escolha qualquer duração de 2 a 10 segundos com o Gen-4 Turbo. Pague só pelo que gerar.

## Texto para fala

Sep 25, 2025 · Models

A partir de hoje, o texto para fala Multilingual v2 da ElevenLabs está disponível direto no Runway Dev. Gere fala natural e sensível às emoções em 29 idiomas, mantendo a qualidade e a personalidade da voz consistentes.

## Playground da API

Sep 24, 2025 · Features

Hoje lançamos o Playground do Runway Dev, um novo ambiente interativo em que desenvolvedores podem testar e refinar suas integrações antes de ir para produção. Crie com confiança e lance mais rápido. O Playground do Runway Dev oferece um ambiente de testes completo com todos os nossos modelos mais recentes.

## Modelos de terceiros

Sep 23, 2025 · Models

Alguns modelos de terceiros já estão disponíveis no Runway Dev. Todos pensados para deixar seus fluxos criativos ainda mais robustos e controláveis na Runway. Começando com Google Veo3 e Nano Banana (gemini_2.5_flash).

## Lançamento do Gen-4 Image Turbo no Runway Dev

Aug 19, 2025 · Models

Apresentamos nosso modelo de imagem mais rápido. Gere com imagens de referência em 10 segundos ou menos. O Gen-4 Image Turbo custa de 2,5 a 4 vezes menos que a versão sem turbo e alcança 93,3% na pontuação de qualidade Dreambench++ em comparação com as gerações padrão do Gen-4 Image.

## Aleph no Runway Dev

Aug 1, 2025 · Models

O [Aleph](https://runwayml.com/research/introducing-runway-aleph) já está disponível no Runway Dev, para você levar uma forma totalmente nova de editar, transformar e gerar vídeos direto para seus apps, produtos, plataformas e sites.

## Act-Two no Runway Dev

Jul 21, 2025 · Models

O Act-Two já está disponível no Runway Dev, para você levar nossa captura de movimento mais avançada direto para seus apps, produtos, plataformas e sites.

## Servidor MCP da Runway

Jun 13, 2025 · Features

Nosso [servidor MCP](https://github.com/runwayml/runway-api-mcp-server) já está disponível no GitHub. Agora você pode conectar o Claude, ou qualquer assistente compatível com MCP, direto aos recursos de geração da Runway, para criar agentes de IA que geram vídeos, imagens e muito mais em fluxos de trabalho automatizados.

## Lançamento do Gen-4 Image no Runway Dev

May 16, 2025 · Models

O Gen-4 Image já está disponível no Runway Dev, para que qualquer pessoa integre seus poderosos recursos de geração multimodal direto em apps, produtos, plataformas e sites.
