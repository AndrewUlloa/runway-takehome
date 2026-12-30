---
outdated: true
title: SDKs
summary: Os SDKs oficiais para Python e Node.js enviam os cabeçalhos, repetem em caso de erro e esperam os resultados.
type: reference
updated: 2026-12-30
related:
  - /guides/using-the-api: As etapas por trás de cada requisição
  - /errors/errors: Quais erros os SDKs repetem
  - /guides/task-lifecycle: O que cada status de tarefa significa
---

## Instale {#install}

| | |
| --- | --- |
| Python | 3.9 ou mais recente. Inclui type hints. |
| Node.js | Tipos TypeScript incluídos. Funciona com npm, yarn e pnpm. |
| Linha de comando | Para testes e scripts, no macOS, Windows e Linux |

::sample install--python

::sample install--typescript-and-javascript

::sample install--command-line-homebrew

::sample install--command-line-npm

Não há SDK oficial para Go, Java, PHP, Ruby ou outras linguagens. Nesses casos, os exemplos desta documentação mostram a requisição HTTP pura. Para HTTP puro em Python, instale o `httpx`.

::sample install--python-httpx

## Salve sua chave {#save-your-key}

Estes comandos pedem sua chave sem mostrá-la e a salvam em um arquivo `.env` que o Git ignora.

::sample save-your-api-key--macos-and-linux

::sample save-your-api-key--windows

A ferramenta de linha de comando pode fazer login por você e depois mostrar sua conta e seus créditos.

::sample save-your-api-key--command-line

::sample check-your-sign-in-and-credits--command-line

## Execute um exemplo {#run-a-sample}

Salve um exemplo de qualquer página como `image`, com a extensão da sua linguagem, na mesma pasta do `.env`. Depois, execute-o.

::sample run-a-sample--python

::sample run-a-sample--typescript

::sample run-a-sample--javascript

::sample run-a-sample--go

::sample run-a-sample--java

::sample run-a-sample--php

::sample run-a-sample--ruby

::sample run-a-sample--curl

## Encontre um método {#find-a-method}

Cada endpoint tem um método com o mesmo nome. O Python usa `snake_case` e o Node usa `camelCase`.

| Endpoint | Python | Node.js |
| --- | --- | --- |
| `POST /v1/text_to_image` | `client.text_to_image.create` | `client.textToImage.create` |
| `POST /v1/image_to_video` | `client.image_to_video.create` | `client.imageToVideo.create` |
| `POST /v1/text_to_video` | `client.text_to_video.create` | `client.textToVideo.create` |
| `POST /v1/character_performance` | `client.character_performance.create` | `client.characterPerformance.create` |

Um modelo novo pode funcionar na API antes que o SDK conheça o nome dele. No Python, você pode enviar um campo ausente em `extra_body`.

## Espere um resultado {#wait-for-a-result}

Criar uma tarefa retorna o ID na hora. Adicione o método de espera para receber a tarefa concluída.

::sample wait-for-output

Se a tarefa falhar, o método lança `TaskFailedError`, com a tarefa em `task_details` ou `taskDetails`.

## Defina um tempo limite {#set-a-time-limit}

O método espera até 30 minutos. Um limite menor combina melhor com uma requisição web.

::sample limit-the-wait

Quando o tempo acaba, o Python lança `TaskTimeoutError` e o Node lança `TaskTimedOutError`. Com o limite em `None` ou `null`, a espera não tem fim, o que pode travar seu servidor quando a Runway está ocupada.

> [!WARNING] A tarefa continua em execução
> Um tempo limite ou uma conexão fechada interrompe a espera, não a tarefa. [Cancele a tarefa](/guides/task-lifecycle#stop-a-task) se não precisar mais dela.

## Espere em outra requisição {#wait-in-another-request}

Guarde o ID ao criar a tarefa. Assim você pode esperar por ela depois, ou de outro servidor.

::sample store-the-id

::sample wait-from-id

Para verificar uma vez sem esperar, consulte a tarefa.

::sample read-task

## Espere dentro de um servidor web {#wait-inside-a-web-server}

Pare de esperar quando o visitante sair. Estes exemplos passam um `AbortSignal` ao método de espera.

::sample wait-in-a-web-server--server-express-ts

::sample wait-in-a-web-server--server-koa-ts

::sample wait-in-a-web-server--server-socketio-ts
