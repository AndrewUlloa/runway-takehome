---
outdated: true
title: Solução de problemas
summary: Encontre a mensagem que recebeu e corrija a chave, o endereço ou o arquivo.
type: guide
updated: 2026-12-30
related:
  - /errors/errors: Todos os códigos de status
  - /errors/task-failures: Quando a tarefa começou e depois falhou
  - /assets/inputs: Formatos e tamanhos aceitos
---

## 401 Unauthorized {#401-unauthorized}

Confira nesta ordem:

1. `RUNWAYML_API_SECRET` está definida onde seu código roda, não só no seu terminal.
2. A chave está completa. Ela começa com `key_`, seguido de 128 caracteres, sem espaço no fim.
3. O endereço é `api.dev.runwayml.com`. O endereço `api.runwayml.com` é outro serviço.
4. O cabeçalho traz `Authorization: Bearer` e depois a chave.
5. A chave ainda está ativa em [Chaves de API](/console/keys) e a conta não está suspensa.

## 400 Bad Request {#400-bad-request}

A resposta lista cada problema. `path` indica o campo e `message` diz o que há de errado com ele.

::sample asset-error

Aqui, o servidor que hospeda a imagem a enviou com o tipo `application/octet-stream`, então a Runway não conseguiu saber que era uma imagem. Em um campo aninhado, `path` tem mais de uma parte, como `contentModeration` e `publicFigureThreshold`.

Os SDKs lançam `BadRequestError` nesse caso. Com TypeScript ou um verificador de tipos do Python, você pega a maioria antes de executar o código.

## 402 Payment Required {#402-payment-required}

Sua organização está sem créditos, então nada foi gerado. [Adicione créditos](/console/billing) e envie a requisição de novo. Este status é [proposto](/errors/errors#when-credits-run-out).

## Nenhum modelo elegível {#no-eligible-model}

Um [Model Router](/model-routers) não encontrou nenhum modelo que atenda às configurações dele e à sua requisição. O erro cita as configurações que excluíram os modelos. Ative mais modelos ou aumente o custo máximo de uma geração.

## Mensagens sobre arquivos {#messages-about-files}

| Mensagem | Correção |
| --- | --- |
| Invalid data URI | Codifique o arquivo com uma biblioteca, não à mão |
| Unsupported asset type | Use um [formato aceito](/assets/inputs) e indique-o no URI de dados |
| Invalid URL | Codifique espaços e caracteres especiais |
| Only HTTPS URLs are allowed | Sirva o arquivo por `https://` |
| URLs must be hosted on a domain | Use um nome de domínio, não um endereço IP |
| Failed to fetch asset | Confira se o servidor está no ar e aceita conexões de fora |
| Received HTTP response code | Retorne `200`. A Runway não segue redirecionamentos. |
| Timeout while fetching asset | Envie o arquivo em até dez segundos, ou [faça o upload dele](/assets/uploads) |
| Assets must use an approved Content-Type | Envie o tipo real, como `image/jpeg` |
| Unsupported Content-Type | Converta o arquivo para um formato aceito |
| Content-Length not provided | Envie o tamanho nos cabeçalhos. Streams sem tamanho não funcionam. |
| Asset size exceeds the limit | Diminua o arquivo ou [faça o upload dele](/assets/uploads) |
| Invalid asset dimensions | Mantenha os dois lados em até 8.000 pixels |
| Invalid asset aspect ratio | Recorte o arquivo. A mensagem informa as proporções que funcionam. |

## Veja o que a Runway vê {#see-what-runway-sees}

Este comando pede ao seu servidor os cabeçalhos do arquivo, do mesmo jeito que a Runway faz.

::sample check-an-input-file-s-headers--curl

Procure três coisas: o status `200`, um `Content-Type` que corresponda ao arquivo e um `Content-Length` com o tamanho real.
