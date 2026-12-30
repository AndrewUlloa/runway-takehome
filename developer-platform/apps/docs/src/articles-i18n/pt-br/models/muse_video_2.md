---
title: Muse Video 2
summary: Vídeo 720p de 4 a 30 segundos com áudio gerado e até 20 imagens, 5 vídeos e 5 áudios de referência.
type: model
makes: video
added: 2026-12-16
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `muse_video_2`
Preço: US$ 0,08 por segundo
Duração: 4 a 30 segundos
Criado por: Meta
```

::playground

## Referências do Muse Video 2 {#muse-video-2-references}

O Muse Video 2 da Meta (`muse_video_2`) gera de 4 a 30 segundos de vídeo 720p com áudio em [texto para vídeo](/api/text-to-video). `duration` é um número inteiro, com padrão de 10 segundos. `promptText` é obrigatório e aceita até 32.000 caracteres. O áudio está sempre incluído.

Defina `ratio` como `1680:720`, `1280:720`, o padrão, `960:720`, `720:720`, `720:960` ou `720:1280`. Eles correspondem a 21:9, 16:9, 4:3, 1:1, 3:4 e 9:16. Não há parâmetro `resolution`.

Você pode combinar estes campos de referência na mesma requisição:

| Campo | Formato do objeto | Limites | Menção em `promptText` |
| - | - | - | - |
| `references` | `{ "uri": "...", "tag": "hero" }`, com `tag` opcional | Até 20 imagens | `@Image1`, `@Image2` ou `@hero` |
| `referenceVideos` | `{ "type": "video", "uri": "..." }` | Até 5 vídeos, cada um com pelo menos 4 segundos e no máximo 30 segundos no total | `@Video1`, `@Video2` |
| `referenceAudio` | `{ "type": "audio", "uri": "..." }` | Até 5 clipes MP3 ou WAV | `@Audio1`, `@Audio2` |

Numere cada tipo de mídia separadamente, a partir de 1, na ordem do array. A API redimensiona e recorta os vídeos de referência para a proporção de saída. Consulte os [requisitos das referências](/assets/inputs#muse-video-2-reference-inputs) para dimensões e limites de arquivo, e os [preços](/guides/pricing#video-generation-pricing) para os custos.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 32.000 caracteres |
| Imagens de referência | Até 20 |
| Vídeos de referência | Até 5 |
| Áudio de referência | Até 5 clipes |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |
| Tamanho do vídeo e do áudio | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Tamanhos | `1680:720`, `1280:720`, `960:720`, `720:720`, `720:960`, `720:1280` |

## Preço {#price}

| | |
| --- | --- |
| 720p | 8 créditos por segundo, ou US$ 0,08 |
| Referências | Sem custo extra |
| Exemplo | Um vídeo de dez segundos usa 80 créditos, ou US$ 0,80 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Meta. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

::sample text-to-video--muse_video_2
