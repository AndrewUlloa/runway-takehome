---
title: Guia de solução de problemas da API
summary: Depure problemas na sua integração com o Runway Dev. Encontre soluções para problemas comuns, mensagens de erro e desafios de integração neste guia.
type: guide
updated: 2026-12-30
related:
  - /errors/errors: Todos os códigos de status
  - /errors/task-failures: Quando a tarefa começou e depois falhou
  - /assets/inputs: Formatos e tamanhos aceitos
---

## Solução de problemas com arquivos de mídia {#troubleshooting-assets}

Ao enviar um arquivo que não pode ser usado, a API pode retornar uma resposta `400 Bad Request`. Com os SDKs, um `BadRequestError` é [lançado no Node](https://github.com/runwayml/sdk-node?tab=readme-ov-file#handling-errors) ou [gerado no Python](https://github.com/runwayml/sdk-python?tab=readme-ov-file#handling-errors).

A mensagem no corpo da resposta de erro traz duas informações relevantes: o campo em que o erro ocorreu (por exemplo, `promptImage`) e o motivo da falha.

### Falhas comuns {#common-failures}

#### Você está recebendo uma resposta `401 Unauthorized` {#youre-receiving-a-401-unauthorized-response}

Se você usa [os nossos SDKs](/api-details/sdks), talvez não tenha definido a chave de API. Verifique se está fornecendo a chave na variável de ambiente `RUNWAYML_API_SECRET` ou como argumento do construtor do cliente do SDK RunwayML.

Depois, confirme que a chave de API está no formato certo. Ela começa com `key_`, seguido de 128 caracteres hexadecimais (`/^key_[0-9a-f]{128}$/` como expressão regular). Verifique se não há espaços no final da chave.

Se você não usa os nossos SDKs:

1. Primeiro, verifique se está usando o hostname correto. Use `api.dev.runwayml.com` na solicitação, não `api.runwayml.com`.
2. Confirme que está passando a chave no cabeçalho `Authorization`. Ele deve ficar assim: `Authorization: Bearer key_0123456789abcdef`.

Outros motivos para uma chave de API ser rejeitada com uma resposta 401:

* A chave foi desativada no portal do desenvolvedor
* A conta associada à chave foi suspensa

#### Você está recebendo uma resposta `400 Bad Request` {#youre-receiving-a-400-bad-request-response}

Isso significa que a entrada fornecida não está correta.

> [!NOTE] Dica
> Se você usa [os nossos SDKs](/api-details/sdks) em um projeto TypeScript ou em um projeto Python verificado com [mypy](https://mypy-lang.org/) ou [ty](https://docs.astral.sh/ty/), esse problema é bem menos comum. Os nossos SDKs são fortemente tipados, e o verificador de tipos consegue detectar os erros.

Primeiro, examine a saída da resposta. Para vê-la no portal do desenvolvedor, clique em "Manage" no topo e depois em "Request History". Selecione a solicitação com falha para ver a resposta. As respostas de erro 400 Bad Request costumam trazer uma descrição de cada erro.

#### Uma solicitação do Model Router retorna um erro de "nenhum modelo elegível" {#a-model-router-request-returns-a-no-eligible-model-error}

Ao rotear uma solicitação por um [Model Router](/model-routers), ela pode falhar se nenhum modelo atender ao mesmo tempo às restrições da configuração e à solicitação. O erro identifica quais restrições eliminaram todos os modelos elegíveis: por exemplo, o máximo de créditos por geração e a duração solicitada não deixam nenhuma opção.

Para resolver, atualize a configuração no portal do desenvolvedor e ajuste as restrições, em geral habilitando mais modelos ou aumentando o máximo de créditos por geração. Veja as opções disponíveis em [Como configurar um Model Router](/model-routers/configuration).

Veja a análise de um erro de exemplo:

::sample asset-error

1. O **array issues** contém a lista de cada problema encontrado ao analisar a solicitação.
2. O **código do erro** mostra o tipo de problema. Neste exemplo, é um erro personalizado, e não um problema na estrutura da entrada.
3. O **caminho do erro** informa onde está o erro. O caminho `["promptImage"]` indica um problema no parâmetro `promptImage`. Se fosse `["contentModeration","publicFigureThreshold"]`, o problema estaria no campo `publicFigureThreshold` dentro de `contentModeration`.
4. A **mensagem de erro** diz o que está errado. Neste caso, a Runway tentou buscar a URL da imagem em `promptImage` com uma solicitação HTTP, mas o servidor retornou um cabeçalho de resposta `Content-Type` não aceito.

### Motivos de erro comuns {#common-error-reasons}

| | |
| --- | --- |
| `Invalid data URI.` | A URI de dados fornecida está malformada e não pôde ser analisada. Use uma biblioteca para codificar a URI. |
| `Unsupported asset type. Data URIs must include the content type of the value they encode.` | A URI de dados especifica um tipo de mídia não aceito. Veja a lista de [tipos de mídia aceitos](/assets/inputs#type-specific-requirements). |
| `Invalid URL` | Você forneceu uma URL fora do padrão que não pode ser analisada. |
| `Only HTTPS URLs are allowed.` | Todas as URLs devem começar com `https://`. Não é possível usar `http://` nem outros esquemas, como `ftp://`. |
| `URLs must be hosted on a domain.` | Não é possível fornecer uma URL que aponte para um endereço IP. Por exemplo, `https://11.22.33.44/foo/bar` seria rejeitada. Em vez disso, crie no seu domínio um registro A ou AAAA que aponte para o IP do host (neste exemplo, um registro A apontando para `11.22.33.44`). Configure HTTPS no host desse registro. |
| `Failed to fetch asset. The URL may be incorrect or the server hosting the asset may be down.` | Ao tentar buscar o arquivo, encontramos um problema de conexão não relacionado a HTTP. Pode ser um problema de DNS, de conexão TCP, de TLS, um erro de protocolo ou uma conexão encerrada inesperadamente. Verifique se a URL funciona e se as conexões não estão sendo recusadas. |
| `Failed to fetch asset. Received HTTP response code "..."` | Ao tentar buscar o arquivo, não recebemos o código de status 200. O código recebido aparece no motivo. Observe que não seguimos redirecionamentos (pelo cabeçalho de resposta HTTP `Location`). |
| `Timeout while fetching asset.` | O download do arquivo fornecido levou mais de dez segundos. |
| `Assets must use an approved Content-Type response header. We received application/octet-stream, which is not allowed.` | O servidor retornou `application/octet-stream` no cabeçalho de resposta HTTP `Content-Type`. Isso não é permitido. Veja a lista de [tipos de mídia aceitos](/assets/inputs#type-specific-requirements). |
| `Unsupported Content-Type response header: "...".` | O servidor retornou um valor não aceito no cabeçalho de resposta HTTP `Content-Type`, informado na resposta. Veja a lista de [tipos de mídia aceitos](/assets/inputs#type-specific-requirements). |
| `Content-Length not provided` | O servidor não especificou o cabeçalho de resposta HTTP `Content-Length`. O tamanho é obrigatório: não aceitamos respostas em streaming de tamanho desconhecido. |
| `Asset size exceeds XX.XMB.` | O servidor especificou um cabeçalho de resposta HTTP `Content-Length` acima do tamanho máximo para o tipo de arquivo. Este erro também pode ocorrer se o número de bytes retornados não corresponder ao valor de `Content-Length`. O tamanho máximo aparece no motivo e na documentação de [entradas](/assets/inputs). |
| `Asset size exceeds XX.XMB.` | O servidor especificou um cabeçalho de resposta HTTP `Content-Length` acima do tamanho máximo para o tipo de arquivo. O tamanho máximo aparece no motivo. |
| `Invalid asset dimensions. Height and width must not exceed 8000px. Got XXxYY.` | Um dos lados do arquivo fornecido tem mais de 8000px. Os dois lados devem ter menos de 8000px. |
| `Invalid asset aspect ratio. width / height ratio must be between XX and YY. Got ZZ.` | A proporção (largura do arquivo dividida pela altura) deve ficar entre os valores XX e YY. A proporção calculada aparece no motivo como ZZ. |

### Como depurar falhas {#debugging-failures}

Você pode investigar a causa de muitas falhas comuns simulando a nossa solicitação ao seu arquivo. Para isso, vamos executar um comando cURL na URL que você informará para o arquivo. Neste exemplo, usamos a URL `https://example.com/assets/image.jpg`.

::sample check-an-input-file-s-headers--curl

Você receberá uma saída como esta:

```text Resposta
% curl "https://example.com/assets/image.jpg" \
   -I \
   -H "User-Agent: RunwayML API/1.0"
HTTP/2 200
content-type: image/jpg
content-length: 123456
vary: Accept-Encoding
cache-control: max-age=14400
accept-ranges: bytes
alt-svc: h3=":443"; ma=86400
```

1. O servidor deve retornar o código de status `200`.
2. Confirme que está retornando um `Content-Type` aceito.
3. Um `Content-Length` com o tamanho exato do arquivo deve ser fornecido.
