---
outdated: true
title: Seedance 2.0 Fast
summary: O Seedance 2.0 para vídeos mais rápidos, em 480p e 720p.
type: model
makes: video
added: 2026-06-05
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `seedance2_fast`
Preço: A partir de US$ 0,11 por segundo
Duração: 4 a 15 segundos
Criado por: ByteDance
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro ou último quadro.
- Vídeo para vídeo, que muda um vídeo ou o segue.

Defina `bitrate` como `high` para manter mais detalhes em um arquivo maior. O preço é o mesmo.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 10.000 caracteres |
| Quadros | Um primeiro quadro, um último quadro ou os dois |
| Imagens de referência | Até 9 |
| Vídeos de referência | Até 3, contando o que você muda |
| Áudio de referência | Até 3 clipes |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |
| Tamanho do vídeo e do áudio | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `864:496`, `752:560`, `640:640`, `560:752`, `496:864` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |

## Preço {#price}

| | |
| --- | --- |
| 480p | 11 créditos por segundo, ou US$ 0,11 |
| 720p | 24 créditos por segundo, ou US$ 0,24 |
| Mínimo a pagar | 44 créditos, ou US$ 0,44 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | ByteDance. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A ByteDance tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--seedance2_fast

### A partir de uma imagem {#from-an-image}

::sample image-to-video--seedance2_fast

### A partir de um vídeo {#from-a-video}

::sample video-to-video--seedance2_fast
