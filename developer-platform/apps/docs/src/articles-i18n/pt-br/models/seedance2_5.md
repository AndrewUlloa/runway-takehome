---
title: Seedance 2.5
summary: Vídeo cinematográfico de até 30 segundos em 480p, 720p, 1080p e 4K, com um limite amplo de referências de imagem, vídeo e áudio.
type: model
makes: video
added: 2026-08-07
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `seedance2_5`
Preço: A partir de US$ 0,20 por segundo
Duração: 4 a 30 segundos
Criado por: ByteDance
```

::playground

- [Guia](https://help.runwayml.com/hc/en-us/articles/50488490233363-Creating-with-Seedance-2-0)

## Saída 4K do Seedance 2.5 {#seedance-2-5-4k-output}

Escolha a saída 4K com um `ratio` em pixels em [texto para vídeo](/api/text-to-video), [imagem para vídeo](/api/image-to-video) ou [vídeo para vídeo](/api/video-to-video) no modo `reference`. Use `ratio`, não um parâmetro `resolution` separado. Sem ele, o padrão continua sendo 720p (`1280:720`).

| Proporção | 4K `ratio` |
| - | - |
| 21:9 | `3840:1646` |
| 16:9 | `3840:2160` |
| 4:3 | `3840:2880` |
| 1:1 | `3840:3840` |
| 3:4 | `2880:3840` |
| 9:16 | `2160:3840` |

Por exemplo, envie este corpo para `POST /v1/text_to_video`:

::sample seedance-4k

A duração continua sendo de 4 a 30 segundos, ou `auto`. Os modos `extend` e `edit` de vídeo para vídeo não aceitam proporção e não renderizam em 4K. As prévias continuam em 480p, e aprimorar um rascunho gera 1080p, não 4K. Consulte os [preços](/guides/pricing#video-generation-pricing), os [requisitos de entrada](/assets/inputs) e os [limites de uso](/usage/tiers).

## Modo rascunho do Seedance 2.5 {#seedance-2-5-draft-mode}

O Seedance 2.5 (`seedance2_5`) pode renderizar uma prévia em 480p, mais rápida, e depois aprimorá-la para 1080p. Use a prévia para conferir um prompt e pague o preço de 1080p só pela tomada que quiser manter. Consulte os dois [preços](/guides/pricing).

### Renderize uma prévia {#render-a-preview}

Defina `draft` como `true` em uma requisição normal de [texto para vídeo](/api/text-to-video), [imagem para vídeo](/api/image-to-video) ou [vídeo para vídeo](/api/video-to-video). Prompt, `ratio`, `duration` (inclusive `auto`), referências, `audio` e `seed` funcionam como em uma geração completa.

A prévia é sempre um `.mp4` em 480p, cobrado pelo preço de 480p. `outputFormat: "mov"` é recusado com `draft: true`, e a tomada aprimorada em 1080p também é `.mp4`. `ratio` continua escolhendo a proporção: valores de 720p, 1080p ou 4K são aceitos, e a prévia usa o quadro de 480p correspondente (16:9 / 9:16 resultam em `854:480` / `480:854`).

::sample seedance-draft

Consulte a tarefa retornada até `status` ser `SUCCEEDED`. O ID da tarefa é o que você passa para aprimorá-la.

### Aprimore uma prévia para 1080p {#enhance-a-preview-to-1080p}

O aprimoramento é sempre uma requisição de [texto para vídeo](/api/text-to-video), mesmo quando a prévia veio de imagem para vídeo ou vídeo para vídeo. Envie só `model` e `draftTaskId`. O vídeo em 1080p reutiliza o prompt, as referências, a duração, o seed e a configuração de áudio da prévia. Quando a prévia usou `duration: "auto"`, o aprimoramento usa a duração medida. Uma requisição de aprimoramento que também inclua `promptText`, `ratio`, `duration`, `seed`, `audio`, referências ou `draft` é recusada.

::sample seedance-finish-draft

A tarefa da prévia precisa pertencer à mesma conta, ter sido concluída com sucesso e criada com `draft: true`. As prévias podem ser aprimoradas até 7 dias após a criação. O resultado sai em 1080p na proporção da prévia, cobrado pelo preço de 1080p pela duração da saída e por qualquer vídeo de entrada. A cobrança da prévia não muda.

## Modos de vídeo para vídeo do Seedance 2.5 {#seedance-2-5-video-to-video-modes}

Em [vídeo para vídeo](/api/video-to-video), `mode` define como o Seedance 2.5 usa `promptVideo`:

| `mode` | O que faz | Requisitos |
| - | - | - |
| `reference` (padrão) | Gera um novo vídeo condicionado ao vídeo de entrada | Aceita `duration` e `ratio` |
| `extend` | Continua o vídeo de entrada | Exige `promptText`; não aceita `ratio` |
| `edit` | Altera o próprio vídeo de entrada | Exige `promptText` e `duration: "auto"`; não aceita `ratio` |

`extend` e `edit` mantêm a proporção do vídeo de entrada. Eles renderizam em 1080p quando o vídeo de entrada é maior que 720p, e em 720p nos outros casos.

::sample seedance-edit

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 15.000 caracteres. É opcional. |
| Quadros | Um primeiro quadro, um último quadro ou os dois |
| Imagens de referência | Até 30 |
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
| 4K | `4398:1886`, `3840:2160`, `3326:2494`, `2880:2880`, `2494:3326`, `2160:3840`, `3840:1646`, `3840:2880`, `3840:3840`, `2880:3840` |

## Preço {#price}

| | |
| --- | --- |
| 480p | 20 créditos por segundo, ou US$ 0,20 |
| 720p | 30 créditos por segundo, ou US$ 0,30 |
| 1080p | 68 créditos por segundo, ou US$ 0,68 |
| 4K | 110 créditos por segundo, ou US$ 1,10 |
| Vídeo de entrada | Mais 10; 15; 34 ou 57 créditos por segundo dele, conforme o tamanho |
| Mínimo a pagar | 80 créditos, ou US$ 0,80 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | ByteDance. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A ByteDance tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--seedance2_5

### A partir de uma imagem {#from-an-image}

::sample image-to-video--seedance2_5

### A partir de um vídeo {#from-a-video}

::sample video-to-video--seedance2_5
