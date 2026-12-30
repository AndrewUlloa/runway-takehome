---
title: Ephemeral uploads
summary: Upload large files to Runway Dev for processing
type: guide
updated: 2026-12-30
related:
  - /assets/inputs: Formats and limits for each kind of file
  - /errors/troubleshooting: Fix a file that was rejected
---

When providing files as [inputs](/assets/inputs), there are size limits for assets provided by URL or data URI. URLs need to be downloaded and data URIs must be processed as part of the request body: both consume resources at the time a generation is started. To avoid these limits, you can upload ephemeral files to Runway Dev using the uploads API.

## Uploading files

You can upload a file to Runway by using our [SDKs](/api-details/sdks).

**Node**

You can pass Node `fs` streams or `File`s (or [`File`-like objects](https://github.com/runwayml/sdk-node/blob/main/src/internal/to-file.ts#L37-L52)) to `createEphemeral`.

::sample upload

Other files can be uploaded by passing them to the `toFile` helper from `@runwayml/sdk`. Supported types include:

* `Blob` and [`Blob`-like objects](https://github.com/runwayml/sdk-node/blob/main/src/internal/to-file.ts#L11-L32)
* `Buffer`
* `ArrayBuffer`
* Typed arrays (e.g., `Uint8Array`)
* `DataView`
* `Response` and [`Response`-like objects](https://github.com/runwayml/sdk-node/blob/main/src/internal/to-file.ts#L57-L66)
* Any [async iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator) object that yields `string`s, `Buffer`s, `ArrayBuffer`s, `ArrayBufferView`s, `Blob`-like objects, or `DataView`s.

::sample upload-from-memory

**Python**

You can pass the following types to `create_ephemeral`:

* `pathlib.Path` object or an object that implements `os.PathLike`
* An `IOBase` object (e.g., `BytesIO`) with a `name` property containing the filename

If you do not have a `Path` or `IOBase` with a name, you can pass a two-tuple in the form `(filename, content)` where `filename` is the name of the file and `content` is one of:

* A file-like object (e.g., the output of `open()`)
* `bytes`

The resulting `runway://` URI can be used anywhere that a URL or data URI can be used in the API.

### Considerations

* `runway://` URIs are only valid for 24 hours.
* The maximum uploadable file is 200MB. The minimum uploadable file is 512 bytes.
* You must have purchased credits to use this feature.
* There is a rate limit on the upload of ephemeral files.

Ephemeral uploads may be used multiple times, which can conserve bandwidth. If you intend to use a file multiple times, consider using ephemeral uploads. Be aware, though, that the URI will expire 24 hours after creation and the file must be re-uploaded.

## Using ephemeral uploads without an SDK

> [!NOTE] Tip
> See the [API Reference](/api) for full details on using the `/v1/uploads` endpoint.

If you use our REST API directly, you can still use ephemeral uploads. By calling `POST /v1/uploads` with the following JSON body, you can start an upload:

::sample upload-request

* `filename`: A string containing the filename of the file you are uploading. The file extension must be representative of the file's contents.
* `type`: Must be set to `"ephemeral"`.

The server will respond with the following details:

::sample upload-slot

The `runwayUri` value is the value that may be used when creating a new generation on Runway Dev.

To upload the file to Runway's servers, create a `POST` request to the URL at `uploadUrl`. Pass the fields in the dictionary `fields` as the multipart form-encoded POST body, and the contents of the file as the `file` field.

Once the upload completes successfully, the `runway://` URI is ready to use.

If the upload fails, do not retry. Instead, make a new request to `/v1/uploads` and start over. Be sure to follow our guidelines for [handling errors](/errors/errors) to ensure your integration robustly handles different kinds of failure modes.
