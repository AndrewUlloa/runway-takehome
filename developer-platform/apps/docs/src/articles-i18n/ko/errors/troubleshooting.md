---
title: API 문제 해결 가이드
summary: Runway Dev 통합의 문제를 디버깅하세요. 문제 해결 가이드에서 흔한 문제, 오류 메시지, 통합 과제에 대한 해결책을 찾아보세요.
type: guide
updated: 2026-12-30
related:
  - /errors/errors: 모든 상태 코드
  - /errors/task-failures: 작업이 시작된 뒤 실패했을 때
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

## 에셋 문제 해결 {#troubleshooting-assets}

에셋을 제출할 때 해당 에셋을 사용할 수 없으면 API가 `400 Bad Request` 응답을 반환할 수 있습니다. SDK를 사용하는 경우 [Node](https://github.com/runwayml/sdk-node?tab=readme-ov-file#handling-errors)와 [Python](https://github.com/runwayml/sdk-python?tab=readme-ov-file#handling-errors)에서 `BadRequestError`가 발생합니다.

오류 응답 본문의 메시지에는 오류가 발생한 필드(예: `promptImage`)와 실패 이유라는 두 가지 관련 정보가 포함됩니다.

### 흔한 실패 {#common-failures}

#### `401 Unauthorized` 응답을 받는 경우 {#youre-receiving-a-401-unauthorized-response}

[Runway SDK](/api-details/sdks)를 사용한다면 API 키를 설정하지 않았을 수 있습니다. `RUNWAYML_API_SECRET` 환경 변수나 RunwayML SDK 클라이언트 생성자의 인수로 키를 제공하고 있는지 확인하세요.

다음으로 API 키의 형식이 올바른지 확인하세요. 키는 `key_`로 시작하고 128개의 16진수 문자가 이어집니다(정규 표현식: `/^key_[0-9a-f]{128}$/`). 키 끝에 공백이 없는지 확인하세요.

SDK를 사용하지 않는 경우:

1. 먼저 올바른 호스트 이름을 사용하는지 확인하세요. 요청에는 `api.runwayml.com`이 아니라 `api.dev.runwayml.com`을 사용해야 합니다.
2. 키를 `Authorization` 헤더에 전달하고 있는지 확인하세요. `Authorization: Bearer key_0123456789abcdef`와 같은 형식이어야 합니다.

API 키가 401 응답으로 거부될 수 있는 다른 이유:

* 개발자 포털에서 키가 비활성화됨
* 키와 연결된 계정이 정지됨

#### `400 Bad Request` 응답을 받는 경우 {#youre-receiving-a-400-bad-request-response}

제공한 입력이 올바르지 않다는 뜻입니다.

> [!NOTE] 팁
> TypeScript 프로젝트나 [mypy](https://mypy-lang.org/) 또는 [ty](https://docs.astral.sh/ty/)로 검사하는 Python 프로젝트에서 [Runway SDK](/api-details/sdks)를 사용하면 이 문제가 훨씬 드뭅니다. SDK는 강력하게 타입이 지정되어 있어 타입 검사기가 오류를 감지할 수 있습니다.

먼저 응답의 출력을 살펴보세요. 개발자 포털에서 상단의 "Manage"를 클릭한 다음 "Request History"를 클릭하면 볼 수 있습니다. 실패한 요청을 선택하면 응답이 표시됩니다. 400 Bad Request 오류 응답에는 보통 각 오류에 대한 설명이 포함됩니다.

#### Model Router 요청이 "적합한 모델 없음" 오류를 반환하는 경우 {#a-model-router-request-returns-a-no-eligible-model-error}

[Model Router](/model-routers)를 통해 요청을 라우팅할 때 구성의 제약 조건과 요청을 함께 만족하는 모델이 없으면 요청이 실패할 수 있습니다. 오류는 적합한 모델을 모두 제외한 제약 조건을 알려 줍니다. 예를 들어 생성당 최대 크레딧과 요청한 길이로 인해 적합한 모델이 남지 않는 경우입니다.

해결하려면 개발자 포털에서 구성을 업데이트하여 제약 조건을 조정하세요. 보통 사용할 모델을 추가하거나 생성당 최대 크레딧을 늘리면 됩니다. 사용 가능한 설정은 [Model Router 구성하기](/model-routers/configuration)를 참고하세요.

다음은 오류 예시를 분석한 것입니다.

::sample asset-error

1. **issues 배열**에는 요청을 검사하는 동안 발견된 각 문제의 목록이 들어 있습니다.
2. **오류 코드**는 문제의 유형을 보여 줍니다. 이 예에서는 입력 구조의 문제가 아니라 사용자 정의 오류입니다.
3. **오류 경로**는 오류의 위치를 알려 줍니다. 경로가 `["promptImage"]`이면 `promptImage` 매개변수에 문제가 있습니다. 경로가 `["contentModeration","publicFigureThreshold"]`라면 `contentModeration` 안에 중첩된 `publicFigureThreshold` 필드에 문제가 있다는 뜻입니다.
4. **오류 메시지**는 무엇이 잘못되었는지 알려 줍니다. 이 경우 Runway가 `promptImage`의 이미지 URL을 HTTP 요청으로 가져오려 했지만 서버가 지원되지 않는 `Content-Type` 응답 헤더를 반환했습니다.

### 흔한 오류 이유 {#common-error-reasons}

| | |
| --- | --- |
| `Invalid data URI.` | 제공된 데이터 URI의 형식이 잘못되어 파싱할 수 없습니다. URI를 인코딩할 때 라이브러리를 사용하세요. |
| `Unsupported asset type. Data URIs must include the content type of the value they encode.` | 데이터 URI에 지원되지 않는 미디어 유형이 지정되어 있습니다. [지원되는 미디어 유형](/assets/inputs#type-specific-requirements) 목록을 참고하세요. |
| `Invalid URL` | 표준이 아니어서 파싱할 수 없는 URL을 제공했습니다. |
| `Only HTTPS URLs are allowed.` | 모든 URL은 `https://`로 시작해야 합니다. `http://`나 `ftp://` 같은 다른 스킴은 사용할 수 없습니다. |
| `URLs must be hosted on a domain.` | IP 주소를 가리키는 URL은 제공할 수 없습니다. 예를 들어 `https://11.22.33.44/foo/bar`는 거부됩니다. 대신 호스트의 IP 주소를 가리키는 A 또는 AAAA 레코드를 도메인에 만들 수 있습니다(이 예에서는 `11.22.33.44`를 가리키는 A 레코드). 해당 레코드의 호스트에 HTTPS를 설정하세요. |
| `Failed to fetch asset. The URL may be incorrect or the server hosting the asset may be down.` | 에셋을 가져오려고 할 때 HTTP가 아닌 연결 문제가 발생했습니다. DNS 문제, TCP 연결 문제, TLS 문제, 프로토콜 오류 또는 예기치 않은 연결 종료일 수 있습니다. URL이 작동하고 연결이 거부되지 않는지 확인하세요. |
| `Failed to fetch asset. Received HTTP response code "..."` | 에셋을 가져오려고 할 때 200 상태 코드를 받지 못했습니다. 받은 응답 코드는 이유에 표시됩니다. 리디렉션(`Location` HTTP 응답 헤더)은 따라가지 않으니 유의하세요. |
| `Timeout while fetching asset.` | 제공된 에셋을 다운로드하는 데 10초가 넘게 걸렸습니다. |
| `Assets must use an approved Content-Type response header. We received application/octet-stream, which is not allowed.` | 서버가 `Content-Type` HTTP 응답 헤더로 `application/octet-stream`을 반환했습니다. 이는 허용되지 않습니다. [지원되는 미디어 유형](/assets/inputs#type-specific-requirements) 목록을 참고하세요. |
| `Unsupported Content-Type response header: "...".` | 서버가 `Content-Type` HTTP 응답 헤더에 지원되지 않는 값을 반환했으며, 해당 값은 응답에 표시됩니다. [지원되는 미디어 유형](/assets/inputs#type-specific-requirements) 목록을 참고하세요. |
| `Content-Length not provided` | 서버가 `Content-Length` HTTP 응답 헤더를 지정하지 않았습니다. 길이는 반드시 제공해야 하며, 길이를 알 수 없는 스트리밍 응답은 지원하지 않습니다. |
| `Asset size exceeds XX.XMB.` | 서버가 지정한 `Content-Length` HTTP 응답 헤더가 해당 에셋 유형의 최대 크기를 초과합니다. 서버가 반환한 바이트 수가 `Content-Length` 응답 헤더에 지정된 값과 일치하지 않을 때도 이 오류가 반환될 수 있습니다. 최대 크기는 이유와 [입력](/assets/inputs) 문서에 명시되어 있습니다. |
| `Asset size exceeds XX.XMB.` | 서버가 지정한 `Content-Length` HTTP 응답 헤더가 해당 에셋 유형의 최대 크기를 초과합니다. 최대 크기는 이유에 명시되어 있습니다. |
| `Invalid asset dimensions. Height and width must not exceed 8000px. Got XXxYY.` | 제공된 에셋의 한 변이 8000px보다 큽니다. 에셋은 양쪽 변이 모두 8000px 미만이어야 합니다. |
| `Invalid asset aspect ratio. width / height ratio must be between XX and YY. Got ZZ.` | 화면 비율(에셋의 너비를 높이로 나눈 값)은 XX와 YY 사이여야 합니다. 계산된 화면 비율은 이유에 ZZ로 표시됩니다. |

### 실패 디버깅 {#debugging-failures}

에셋에 대한 Runway의 요청을 재현하면 흔한 실패의 원인을 상당수 조사할 수 있습니다. 이를 위해 에셋에 지정할 URL에 대해 cURL 명령을 실행합니다. 이 예에서는 에셋 URL `https://example.com/assets/image.jpg`를 사용합니다.

::sample check-an-input-file-s-headers--curl

다음과 같은 출력을 받게 됩니다.

```text 응답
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

1. 서버는 `200` 상태 코드를 반환해야 합니다.
2. 허용되는 `Content-Type`을 반환하는지 확인하세요.
3. 정확한 파일 크기가 담긴 `Content-Length`를 제공해야 합니다.
