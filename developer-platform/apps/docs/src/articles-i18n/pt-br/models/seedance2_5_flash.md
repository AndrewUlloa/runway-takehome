---
outdated: true
title: Seedance 2.5 Flash
summary: O Seedance 2.5 por menos, em 480p e 720p.
type: model
makes: video
added: 2026-11-16
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `seedance2_5_flash`
Preço: A partir de US$ 0,13 por segundo
Duração: 4 a 30 segundos
Criado por: ByteDance
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro ou último quadro.
- Vídeo para vídeo, que muda um vídeo ou o segue.
- [Edite um vídeo ou continue-o](/guides/video#edit-a-video-you-have), com `mode` definido como `edit` ou `extend`.

Não tem rascunhos, 1080p nem 4K. Para isso, use o [Seedance 2.5](/models/seedance2_5).

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 15.000 caracteres. É opcional. |
| Quadros | Um primeiro quadro, um último quadro ou os dois |
| Imagens de referência | Até 10 |
| Vídeos de referência | Até 5, contando o que você muda |
| Áudio de referência | Até 5 clipes |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |
| Tamanho do vídeo e do áudio | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |

## Preço {#price}

| | |
| --- | --- |
| 480p | 13 créditos por segundo, ou US$ 0,13 |
| 720p | 20 créditos por segundo, ou US$ 0,20 |
| Vídeo de entrada | Mais 7 ou 10 créditos por segundo dele, conforme o tamanho |
| Mínimo a pagar | 52 créditos, ou US$ 0,52 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | ByteDance. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A ByteDance tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--seedance2_5_flash

### A partir de uma imagem {#from-an-image}

::sample image-to-video--seedance2_5_flash

### A partir de um vídeo {#from-a-video}

::sample video-to-video--seedance2_5_flash
