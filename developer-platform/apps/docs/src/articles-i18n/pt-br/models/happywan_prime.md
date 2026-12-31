---
title: HappyWan Prime
summary: HappyWan acelerado para gerar mais rápido: áudio nativo, duração de 2 a 45 s, quadros-chave, referências de imagem, vídeo e áudio, e edição e extensão de vídeo. Saída em 480p, 720p, 1080p ou 4K nativo (SDR ou HDR).
type: model
makes: video
added: 2026-12-07
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `happywan_prime`
Preço: A partir de US$ 0,068 por segundo
Duração: 2 a 45 segundos
Criado por: Alibaba
```

::playground

## Saída 4K do HappyWan Prime {#happywan-prime-4k-output}

Para `happywan_prime`, escolha 4K com `ratio`, não com `resolution`. Defina `dynamicRange` como `"hdr"` para HDR ou omita para SDR (`"sdr"`). HDR exige 4K. Sem `ratio`, `auto_1080p` continua sendo o padrão. O `happywan` padrão não aceita 4K nem `dynamicRange`.

| Enquadramento | 4K `ratio` | Entradas aceitas |
| - | - | - |
| Automático | `auto_4k` | Todos os modos |
| 16:9 (UHD) | `3840:2160` | Texto e referências |
| 17:9 (DCI) | `4096:2160` | Texto e referências |
| 4:3 | `3336:2502` | Texto, referências e quadros-chave |
| 1:1 | `2880:2880` | Texto, referências e quadros-chave |
| 3:4 | `2502:3336` | Texto, referências e quadros-chave |
| 9:16 | `2160:3840` | Texto, referências e quadros-chave |
| 21:9 | `4410:1890` | Texto, referências e quadros-chave |

Por exemplo, peça cinco segundos de HDR UHD em [texto para vídeo](/api/text-to-video):

::sample happywan-hdr

Em [imagem para vídeo](/api/image-to-video), uma única URI em `promptImage` ou um array com `position` igual a `first` ou `last` fornece os quadros-chave. Para guiar o estilo sem fixar um quadro, use um array de imagens **sem** `position`. Por exemplo, esta requisição usa uma imagem de referência em SDR 4K DCI:

::sample happywan-image

Em [vídeo para vídeo](/api/video-to-video), o modo `reference` aceita todas as proporções acima. Edições e extensões mantêm o enquadramento original, então use `auto_4k`. Uma extensão recebe `duration` para as novas imagens. Uma edição segue a duração original; omita `duration` por completo:

::sample happywan-edit

Consulte os [requisitos de entrada](/assets/inputs), os [formatos de saída](/assets/outputs#happywan-prime-4k-video) e os [preços](/guides/pricing#video-generation-pricing).

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 25.000 caracteres |
| Quadros | Um primeiro quadro, um último quadro ou os dois |
| Imagens de referência | Até 50 |
| Vídeos de referência | Até 10, contando o que você muda |
| Áudio de referência | Até 10 clipes |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |
| Tamanho do vídeo e do áudio | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| 4K | `4410:1890`, `3840:2160`, `3336:2502`, `2880:2880`, `2502:3336`, `2160:3840`, `4096:2160` |
| Escolhido para você | `auto_480p`, `auto_720p`, `auto_1080p`, `auto_4k` |

## Preço {#price}

| | |
| --- | --- |
| 480p | 6,8 créditos por segundo, ou US$ 0,068 |
| 720p | 14 créditos por segundo, ou US$ 0,14 |
| 1080p | 28 créditos por segundo, ou US$ 0,28 |
| 4K | 51 créditos por segundo, ou US$ 0,51 |
| 4K HDR | 59 créditos por segundo, ou US$ 0,59 |
| Vídeo de entrada | Mais 4,08; 8,4; 16,8 ou 31 créditos por segundo dele, conforme o tamanho |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Alibaba. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--happywan_prime

### A partir de uma imagem {#from-an-image}

::sample image-to-video--happywan_prime

### A partir de um vídeo {#from-a-video}

::sample video-to-video--happywan_prime
