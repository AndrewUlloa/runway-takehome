---
outdated: true
title: 문제 해결
summary: 받은 메시지를 찾은 다음 키, 주소, 파일을 고치세요.
type: guide
updated: 2026-12-30
related:
  - /errors/errors: 모든 상태 코드
  - /errors/task-failures: 작업이 시작된 뒤 실패했을 때
  - /assets/inputs: 허용되는 형식과 크기
---

## 401 Unauthorized {#401-unauthorized}

다음 순서대로 확인하세요.

1. `RUNWAYML_API_SECRET`이 터미널뿐 아니라 코드가 실행되는 곳에도 설정되어 있습니다.
2. 키가 온전합니다. `key_`로 시작해 128자가 이어지며 끝에 공백이 없습니다.
3. 주소가 `api.dev.runwayml.com`입니다. `api.runwayml.com`은 다른 서비스입니다.
4. 헤더가 `Authorization: Bearer` 다음에 키가 오는 형태입니다.
5. [API 키](/console/keys)에서 키가 여전히 활성 상태이고 계정이 정지되지 않았습니다.

## 400 Bad Request {#400-bad-request}

응답에 문제가 하나씩 나열됩니다. `path`는 필드 이름이고 `message`는 무엇이 잘못되었는지 알려 줍니다.

::sample asset-error

여기서는 이미지를 호스팅하는 서버가 `application/octet-stream` 형식으로 보내서 Runway가 이미지인지 알 수 없었습니다. 중첩된 필드에서는 `path`가 `contentModeration`과 `publicFigureThreshold`처럼 여러 부분으로 이루어집니다.

SDK는 이때 `BadRequestError`를 발생시킵니다. TypeScript나 Python 타입 검사기를 쓰면 대부분 코드를 실행하기 전에 잡아낼 수 있습니다.

## 402 Payment Required {#402-payment-required}

조직의 크레딧이 떨어져 아무것도 생성되지 않았습니다. [크레딧을 추가](/console/billing)한 다음 요청을 다시 보내세요. 이 상태는 [제안](/errors/errors#when-credits-run-out)하는 것입니다.

## 조건에 맞는 모델이 없음 {#no-eligible-model}

[Model Router](/model-routers)가 설정과 요청에 모두 맞는 모델을 찾지 못했습니다. 오류에는 모델을 제외한 설정이 나와 있습니다. 더 많은 모델을 켜거나 생성 한 번에 쓸 수 있는 최대 비용을 올리세요.

## 파일 관련 메시지 {#messages-about-files}

| 메시지 | 해결 방법 |
| --- | --- |
| Invalid data URI | 직접 하지 말고 라이브러리로 파일을 인코딩하세요 |
| Unsupported asset type | [지원되는 형식](/assets/inputs)을 사용하고 데이터 URI에 그 형식을 적으세요 |
| Invalid URL | 공백과 특수 문자를 인코딩하세요 |
| Only HTTPS URLs are allowed | 파일을 `https://`로 제공하세요 |
| URLs must be hosted on a domain | IP 주소가 아니라 도메인 이름을 사용하세요 |
| Failed to fetch asset | 서버가 켜져 있고 외부 연결을 받는지 확인하세요 |
| Received HTTP response code | `200`을 반환하세요. Runway는 리디렉션을 따라가지 않습니다. |
| Timeout while fetching asset | 10초 안에 파일을 보내거나 [업로드하세요](/assets/uploads) |
| Assets must use an approved Content-Type | `image/jpeg`처럼 실제 형식을 보내세요 |
| Unsupported Content-Type | 파일을 지원되는 형식으로 변환하세요 |
| Content-Length not provided | 헤더에 크기를 보내세요. 크기가 없는 스트림은 작동하지 않습니다. |
| Asset size exceeds the limit | 파일을 줄이거나 [업로드하세요](/assets/uploads) |
| Invalid asset dimensions | 가로와 세로를 모두 8,000픽셀 이하로 유지하세요 |
| Invalid asset aspect ratio | 파일을 자르세요. 허용되는 비율은 메시지에 나와 있습니다. |

## Runway가 보는 내용 확인하기 {#see-what-runway-sees}

다음 명령은 Runway와 같은 방식으로 서버에 파일의 헤더를 요청합니다.

::sample check-an-input-file-s-headers--curl

세 가지를 확인하세요. 상태가 `200`인지, `Content-Type`이 파일과 맞는지, `Content-Length`가 실제 크기인지 보면 됩니다.
