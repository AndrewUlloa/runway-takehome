---
title: Uploads temporários
summary: Enviar arquivos grandes ao Runway Dev para processamento
type: guide
updated: 2026-12-30
related:
  - /assets/inputs: Formatos e limites para cada tipo de arquivo
  - /errors/troubleshooting: Corrija um arquivo recusado
---

Ao fornecer arquivos como [entradas](/assets/inputs), há limites de tamanho para recursos enviados por URL ou data URI. As URLs precisam ser baixadas e as data URIs precisam ser processadas com o corpo da solicitação: as duas coisas consomem recursos no início da geração. Para evitar esses limites, você pode enviar arquivos temporários ao Runway Dev com a API de uploads.

## Como enviar arquivos {#uploading-files}

Você pode enviar um arquivo à Runway com os nossos [SDKs](/api-details/sdks).

**Node**

Você pode passar streams `fs` do Node, `File`s ou [objetos semelhantes a `File`](https://github.com/runwayml/sdk-node/blob/main/src/internal/to-file.ts#L37-L52) para `createEphemeral`.

::sample upload

Outros arquivos podem ser enviados passando-os ao auxiliar `toFile` de `@runwayml/sdk`. Os tipos aceitos incluem:

* `Blob` e [objetos semelhantes a `Blob`](https://github.com/runwayml/sdk-node/blob/main/src/internal/to-file.ts#L11-L32)
* `Buffer`
* `ArrayBuffer`
* Arrays tipados (por exemplo, `Uint8Array`)
* `DataView`
* `Response` e [objetos semelhantes a `Response`](https://github.com/runwayml/sdk-node/blob/main/src/internal/to-file.ts#L57-L66)
* Qualquer objeto [iterador assíncrono](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator) que produza `string`s, `Buffer`s, `ArrayBuffer`s, `ArrayBufferView`s, objetos semelhantes a `Blob` ou `DataView`s.

::sample upload-from-memory

**Python**

Você pode passar os seguintes tipos para `create_ephemeral`:

* Um objeto `pathlib.Path` ou um objeto que implemente `os.PathLike`
* Um objeto `IOBase` (por exemplo, `BytesIO`) com uma propriedade `name` contendo o nome do arquivo

Se você não tiver um `Path` ou um `IOBase` com nome, pode passar uma tupla de dois elementos no formato `(filename, content)`, em que `filename` é o nome do arquivo e `content` é um destes:

* Um objeto semelhante a arquivo (por exemplo, a saída de `open()`)
* `bytes`

A URI `runway://` resultante pode ser usada em qualquer lugar da API que aceite uma URL ou data URI.

### Considerações {#considerations}

* As URIs `runway://` são válidas por apenas 24 horas.
* O arquivo pode ter no máximo 200 MB e no mínimo 512 bytes.
* É preciso ter comprado créditos para usar este recurso.
* Há um limite de taxa para o upload de arquivos temporários.

Uploads temporários podem ser usados várias vezes, o que economiza banda. Se você pretende usar um arquivo mais de uma vez, considere essa opção. Lembre-se, porém, de que a URI expira 24 horas após a criação e o arquivo precisa ser enviado de novo.

## Como usar uploads temporários sem um SDK {#using-ephemeral-uploads-without-an-sdk}

> [!NOTE] Dica
> Veja todos os detalhes sobre o endpoint `/v1/uploads` na [referência da API](/api).

Se você usa a nossa API REST diretamente, também pode usar uploads temporários. Chame `POST /v1/uploads` com o seguinte corpo JSON para iniciar um upload:

::sample upload-request

* `filename`: uma string com o nome do arquivo que você está enviando. A extensão deve corresponder ao conteúdo do arquivo.
* `type`: deve ser definido como `"ephemeral"`.

O servidor responderá com os seguintes dados:

::sample upload-slot

O valor de `runwayUri` é o que pode ser usado ao criar uma nova geração no Runway Dev.

Para enviar o arquivo aos servidores da Runway, crie uma solicitação `POST` para a URL em `uploadUrl`. Passe os campos do dicionário `fields` como corpo POST codificado em multipart form e o conteúdo do arquivo no campo `file`.

Quando o upload terminar com sucesso, a URI `runway://` estará pronta para uso.

Se o upload falhar, não tente novamente. Em vez disso, faça uma nova solicitação a `/v1/uploads` e recomece. Siga as nossas diretrizes de [tratamento de erros](/errors/errors) para que a sua integração lide bem com os diferentes tipos de falha.
