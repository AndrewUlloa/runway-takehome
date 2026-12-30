---
outdated: true
title: Usar a API
summary: Toda geração segue os mesmos três passos. Envie uma requisição, espere a tarefa e baixe o arquivo.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: O que cada status de tarefa significa
  - /assets/inputs: Quais arquivos você pode enviar, e de que tamanho
  - /api-details/sdks: Espere um resultado com um só método
---

## Como funciona uma requisição {#how-a-request-works}

Você envia o nome de um modelo e as entradas. A API responde com um ID de tarefa, não com um arquivo. Você consulta a tarefa até ela terminar e baixa o que ela criou.

```states
# Você envia
POST: Um modelo e suas entradas
# A Runway trabalha
ID da tarefa: Consulte a cada cinco segundos
# Você baixa
output: Links que duram de 24 a 48 horas
```

Três coisas vão em toda requisição HTTP. Os SDKs as adicionam para você. [Autenticação](/guides/authentication) explica a chave.

| | |
| --- | --- |
| Endereço | `https://api.dev.runwayml.com/v1` |
| `Authorization` | `Bearer` e sua chave, de `RUNWAYML_API_SECRET` |
| `X-Runway-Version` | `2024-11-06` |

## Transforme uma imagem em vídeo {#turn-an-image-into-a-video}

Envie um link para a imagem em `promptImage` e descreva o movimento em `promptText`. Este exemplo usa o Seedance 2.5.

::sample image-link-to-video

## Envie um arquivo em vez de um link {#send-a-file-instead-of-a-link}

Para uma imagem no seu disco, envie o próprio arquivo como URI de dados. Ele pode ter até 5 MB depois de codificado. Para algo maior, [faça o upload antes](/assets/uploads).

::sample image-file-to-video

## Comece só com texto {#start-from-text-alone}

Sem imagem, use `POST /v1/text_to_video`. Deixe de fora `promptImage`, que só `POST /v1/image_to_video` aceita e exige.

::sample home-text-to-video

## Crie uma imagem a partir de referências {#make-an-image-from-references}

Dê uma `tag` a cada imagem de referência e cite-a no prompt com um `@`. Aqui, uma imagem é o assunto e a outra define o estilo.

::sample image-with-references

Uma referência também pode ser um arquivo. Uma imagem sem tag ainda orienta o estilo do resultado.

::sample image-with-file-reference

## Diga para que serve a requisição {#say-what-a-request-was-for}

Adicione um cabeçalho `X-Runway-Tags`, como `team:growth,env:prod`, para separar depois o uso de créditos por equipe ou ambiente. Veja [Tags de requisição](/usage/request-tags).
