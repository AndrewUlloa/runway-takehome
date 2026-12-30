---
title: Kling 4.5
summary: Vídeo 1080p de 3 a 45 segundos com áudio nativo, a partir de texto ou do primeiro e último quadros, com prévias em 480p e aprimoramento para 1080p.
type: model
makes: video
added: 2026-12-14
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `kling_4_5`
Preço: A partir de US$ 0,066 por segundo
Duração: 3 a 45 segundos
Criado por: Kling
```

::playground

## Modo rascunho do Kling 4.5 {#kling-4-5-draft-mode}

O Kling 4.5 (`kling_4_5`) gera de 3 a 45 segundos de vídeo (padrão 5), ou `duration: "auto"` para o modelo reconhecer a duração no prompt (padrão de 30 segundos), com áudio nativo em [texto para vídeo](/api/text-to-video) e [imagem para vídeo](/api/image-to-video). Vídeo para vídeo não é compatível. O áudio nativo está sempre ativado.

Os prompts aceitam até 52.000 caracteres em inglês ou 22.000 em outros idiomas. Prompts mistos dividem esse limite.

Em texto para vídeo, `ratio` escolhe um de 12 tamanhos em pixels em 480p e 1080p (padrão `1920:1080`), ou `auto_480p` ou `auto_1080p` para o modelo reconhecer a proporção no prompt (padrão 16:9):

| Proporção | `ratio` em 480p (rascunho) | 1080p `ratio` |
| - | - | - |
| 21:9 | `992:432` | `2206:946` |
| 16:9 | `854:480` | `1920:1080` |
| 4:3 | `752:560` | `1664:1248` |
| 1:1 | `640:640` | `1440:1440` |
| 3:4 | `560:752` | `1248:1664` |
| 9:16 | `480:854` | `1080:1920` |

Em imagem para vídeo, `promptImage` aceita uma URI de imagem (quadro inicial) ou um array de um ou dois objetos `{ uri, position }` com `"first"` e/ou `"last"`. Cada quadro funciona sozinho, e `promptText` é opcional. Defina `ratio` como `auto_1080p` (padrão) ou `auto_480p`; a saída mantém a proporção do quadro de entrada. Consulte os [requisitos de entrada](/assets/inputs) para os limites de tamanho e proporção.

### Renderize uma prévia {#render-a-preview}

Renderize uma prévia em 480p, mais rápida, para conferir um prompt e depois aprimore para 1080p a tomada que você quer manter. Defina `draft: true` ou passe um `ratio` de 480p (`auto_480p` em imagem para vídeo, ou qualquer tamanho 480p acima em texto para vídeo). Com `draft` igual a `true`, um `ratio` de 1080p ainda gera uma prévia em 480p nessa proporção.

::sample kling-draft

Consulte a tarefa até `status` ser `SUCCEEDED` e guarde o ID da tarefa para o aprimoramento.

### Aprimore uma prévia para 1080p {#enhance-a-preview-to-1080p}

Envie as requisições de aprimoramento para [texto para vídeo](/api/text-to-video), inclusive para prévias criadas em imagem para vídeo. Inclua só `model` e `draftTaskId`. A API recusa requisições que combinem `draftTaskId` com `promptText`, `ratio`, `duration` ou `draft: true`.

::sample kling-finish-draft

A tarefa da prévia precisa pertencer à mesma conta, ter sido concluída com sucesso e ter até 14 dias. O aprimoramento reutiliza o prompt, os quadros e as configurações da prévia para renderizar a saída em 1080p. Consulte os [preços](/guides/pricing#video-generation-pricing) de 480p e 1080p.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 52.000 caracteres. É opcional. |
| Quadros | Um primeiro quadro, um último quadro ou os dois |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| Escolhido para você | `auto_480p`, `auto_1080p` |

## Preço {#price}

| | |
| --- | --- |
| Rascunho em 480p | 6,6 créditos por segundo, ou US$ 0,066. Você paga pelo menos 20 créditos. |
| 1080p | 24,6 créditos por segundo, ou US$ 0,246. Você paga pelo menos 74 créditos. |
| Exemplo | Um vídeo em 1080p de cinco segundos usa 123 créditos, ou US$ 1,23 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Kling. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--kling_4_5

### A partir de uma imagem {#from-an-image}

::sample image-to-video--kling_4_5
