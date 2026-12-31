---
title: Vozes personalizadas
summary: Crie ou clone uma voz e use-a para gerar fala ou atribua-a a um personagem.
type: guide
updated: 2026-12-30
related:
  - /guides/audio: Tudo o mais que você pode fazer com som
  - /characters/concepts#voice-configuration: Vozes prontas
  - /policies/usage-rules: Regras de cada modelo
---

A API Voices permite criar uma voz a partir de um prompt de texto ou clonar uma de uma amostra de áudio. Use uma voz pronta para gerar fala só em áudio ou atribua-a a um avatar.

## Criação de voz {#voice-design}

Crie uma voz descrevendo as características desejadas. O prompt deve incluir detalhes como tom, sotaque, ritmo e personalidade.

::sample design-voice

| Parâmetro | Tipo | Descrição |
| - | - | - |
| `name` | string | Um nome para a voz (máximo de 100 caracteres). |
| `from.type` | `"text"` | Indica a criação de voz a partir de um prompt de texto. |
| `from.prompt` | string | Uma descrição das características desejadas da voz. Deve ter pelo menos 20 caracteres. |
| `from.model` | string | O modelo de criação de voz. Use `eleven_ttv_v3` (mais recente) ou `eleven_multilingual_ttv_v2`. |

## Clonagem de voz {#voice-cloning}

Clone uma voz de uma amostra de áudio. Para obter os melhores resultados, use uma gravação nítida, com pouco ruído de fundo e variação de tom.

::sample clone-voice

A amostra de áudio deve ter entre 10 segundos e 5 minutos. Você pode passar uma URL HTTPS pública ou uma URI de upload `runway://` (até 10 MB), ou uma data URI `data:audio/...` (até 5 MB).

## Status da voz {#voice-status}

A criação da voz é assíncrona. Depois de chamar `create`, consulte a voz até que o status seja `READY`.

::sample voice-status

| Status | Descrição |
| - | - |
| `PROCESSING` | A voz está sendo gerada. Consulte até que esteja pronta. |
| `READY` | A voz está pronta. Uma `previewUrl` está disponível. |
| `FAILED` | A geração falhou. Verifique `failureReason`. |

## Como gerar fala com uma voz personalizada {#generating-speech-with-a-custom-voice}

Quando a voz estiver `READY`, use o ID dela no [endpoint de texto para fala](/api/text-to-speech). Vozes personalizadas funcionam com `eleven_v4`, `eleven_v4_turbo`, `eleven_v3` e `eleven_multilingual_v2`.

Envie o seguinte corpo de solicitação para `POST /v1/text_to_speech`, trocando o ID de exemplo pelo `id` retornado pela API Voices:

::sample speech-with-custom-voice

A voz deve pertencer ao mesmo projeto de API da solicitação. Vozes ainda em `PROCESSING`, com falha ou excluídas não podem ser usadas para gerar fala.

A resposta contém um ID de tarefa. Consulte `GET /v1/tasks/{id}` até o status ser `SUCCEEDED` e leia a URL do áudio gerado em `output`. Veja [consulta de tarefas e auxiliares dos SDKs](/api-details/sdks).

O Seed Audio usa um clipe `reference-audio` em vez de um ID de voz salva. O endpoint de fala para fala aceita apenas vozes predefinidas.

## Como atribuir uma voz personalizada a um avatar {#assigning-a-custom-voice-to-an-avatar}

Quando a voz estiver pronta, atribua-a a um avatar definindo o tipo de voz como `custom` e informando o ID da voz.

::sample avatar-set-voice

Você também pode criar um avatar já com uma voz personalizada:

::sample avatar-with-custom-voice

## Como listar vozes {#listing-voices}

Obtenha todas as vozes personalizadas do seu projeto.

::sample voice-list

Você também pode gerenciar vozes personalizadas no [portal do desenvolvedor](/console/keys). Veja todos os endpoints disponíveis na [referência da API](/api).
