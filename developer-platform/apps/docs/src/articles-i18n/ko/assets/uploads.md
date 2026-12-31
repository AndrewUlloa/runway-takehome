---
title: 임시 업로드
summary: 처리할 대용량 파일을 Runway Dev에 업로드하기
type: guide
updated: 2026-12-30
related:
  - /assets/inputs: 파일 종류별 형식과 한도
  - /errors/troubleshooting: 거부된 파일 고치기
---

[입력](/assets/inputs)으로 파일을 제공할 때 URL 또는 데이터 URI로 제공하는 에셋에는 크기 한도가 있습니다. URL은 다운로드해야 하고 데이터 URI는 요청 본문의 일부로 처리해야 하며, 둘 다 생성을 시작하는 시점에 리소스를 소비합니다. 이러한 한도를 피하려면 업로드 API로 임시 파일을 Runway Dev에 업로드할 수 있습니다.

## 파일 업로드 {#uploading-files}

[SDK](/api-details/sdks)를 사용하여 Runway에 파일을 업로드할 수 있습니다.

**Node**

`createEphemeral`에는 Node `fs` 스트림, `File` 또는 [`File` 유사 객체](https://github.com/runwayml/sdk-node/blob/main/src/internal/to-file.ts#L37-L52)를 전달할 수 있습니다.

::sample upload

다른 파일은 `@runwayml/sdk`의 `toFile` 헬퍼에 전달하여 업로드할 수 있습니다. 지원되는 유형은 다음과 같습니다.

* `Blob` 및 [`Blob` 유사 객체](https://github.com/runwayml/sdk-node/blob/main/src/internal/to-file.ts#L11-L32)
* `Buffer`
* `ArrayBuffer`
* 타입 배열(예: `Uint8Array`)
* `DataView`
* `Response` 및 [`Response` 유사 객체](https://github.com/runwayml/sdk-node/blob/main/src/internal/to-file.ts#L57-L66)
* `string`, `Buffer`, `ArrayBuffer`, `ArrayBufferView`, `Blob` 유사 객체 또는 `DataView`를 생성하는 모든 [비동기 이터레이터](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator) 객체

::sample upload-from-memory

**Python**

`create_ephemeral`에는 다음 유형을 전달할 수 있습니다.

* `pathlib.Path` 객체 또는 `os.PathLike`를 구현하는 객체
* 파일 이름이 담긴 `name` 속성이 있는 `IOBase` 객체(예: `BytesIO`)

`Path`나 이름이 있는 `IOBase`가 없다면 `(filename, content)` 형태의 2요소 튜플을 전달할 수 있습니다. `filename`은 파일 이름이고 `content`는 다음 중 하나입니다.

* 파일 유사 객체(예: `open()`의 출력)
* `bytes`

결과로 받은 `runway://` URI는 API에서 URL이나 데이터 URI를 사용할 수 있는 모든 곳에서 사용할 수 있습니다.

### 고려 사항 {#considerations}

* `runway://` URI는 24시간 동안만 유효합니다.
* 업로드할 수 있는 최대 파일 크기는 200MB, 최소 파일 크기는 512바이트입니다.
* 이 기능을 사용하려면 크레딧을 구매한 적이 있어야 합니다.
* 임시 파일 업로드에는 속도 제한이 있습니다.

임시 업로드는 여러 번 사용할 수 있어 대역폭을 절약할 수 있습니다. 파일을 여러 번 사용할 계획이라면 임시 업로드를 고려하세요. 다만 URI는 생성 후 24시간이 지나면 만료되며 파일을 다시 업로드해야 합니다.

## SDK 없이 임시 업로드 사용하기 {#using-ephemeral-uploads-without-an-sdk}

> [!NOTE] 팁
> `/v1/uploads` 엔드포인트 사용에 대한 자세한 내용은 [API 레퍼런스](/api)를 참고하세요.

REST API를 직접 사용하는 경우에도 임시 업로드를 사용할 수 있습니다. 다음 JSON 본문으로 `POST /v1/uploads`를 호출하면 업로드를 시작할 수 있습니다.

::sample upload-request

* `filename`: 업로드하는 파일의 이름이 담긴 문자열입니다. 파일 확장자는 파일의 내용을 나타내야 합니다.
* `type`: `"ephemeral"`로 설정해야 합니다.

서버는 다음 정보로 응답합니다.

::sample upload-slot

`runwayUri` 값은 Runway Dev에서 새 생성을 만들 때 사용할 수 있는 값입니다.

Runway 서버에 파일을 업로드하려면 `uploadUrl`의 URL로 `POST` 요청을 만드세요. `fields` 딕셔너리의 필드를 멀티파트 폼 인코딩 POST 본문으로 전달하고, 파일 내용을 `file` 필드로 전달하세요.

업로드가 성공적으로 완료되면 `runway://` URI를 사용할 수 있습니다.

업로드에 실패하면 다시 시도하지 마세요. 대신 `/v1/uploads`에 새 요청을 보내 처음부터 다시 시작하세요. 통합이 다양한 유형의 실패를 안정적으로 처리할 수 있도록 [오류 처리](/errors/errors) 가이드라인을 따르세요.
