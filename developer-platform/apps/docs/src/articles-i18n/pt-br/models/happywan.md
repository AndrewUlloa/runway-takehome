---
title: HappyWan
summary: O sucessor do WAN 3.0 da Alibaba: áudio nativo, duração de 2 a 45 s, quadros-chave, referências de imagem, vídeo e áudio, além de edição e extensão de vídeo em 480p, 720p e 1080p.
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
ID do modelo: `happywan`
Preço: A partir de US$ 0,05 por segundo
Duração: 2 a 45 segundos
Criado por: Alibaba
```

::playground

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
| Escolhido para você | `auto_480p`, `auto_720p`, `auto_1080p` |

## Preço {#price}

| | |
| --- | --- |
| 480p | 5 créditos por segundo, ou US$ 0,05 |
| 720p | 10 créditos por segundo, ou US$ 0,10 |
| 1080p | 20 créditos por segundo, ou US$ 0,20 |
| Vídeo de entrada | O mesmo preço por segundo dele |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Alibaba. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--happywan

### A partir de uma imagem {#from-an-image}

::sample image-to-video--happywan

### A partir de um vídeo {#from-a-video}

::sample video-to-video--happywan
