---
outdated: true
title: 파일 업로드
summary: 최대 200 MB의 파일을 보낼 수 있습니다. 24시간 동안 모든 요청에서 쓸 수 있는 임시 주소를 받습니다.
type: guide
updated: 2026-12-30
related:
  - /assets/inputs: 파일 종류별 형식과 한도
  - /errors/troubleshooting: 거부된 파일 고치기
---

## 업로드가 필요한 경우 {#when-to-upload}

파일이 링크나 데이터 URI의 한도를 넘거나, 여러 번 사용하고 싶을 때 업로드하세요.

| | |
| --- | --- |
| HTTPS 링크 | 이미지는 최대 16 MB, 동영상과 소리는 최대 32 MB |
| 데이터 URI | 인코딩한 뒤 최대 5 MB. 디스크에서는 약 3.3 MB입니다. |
| 업로드 | 512바이트~200 MB |

## SDK로 업로드하기 {#upload-with-an-sdk}

::sample upload

응답에는 `runway://` 주소가 들어 있습니다. `promptImage`처럼 요청에서 링크를 받는 곳이면 어디든 사용하세요.

파일이 메모리에 있다면 올바른 확장자가 붙은 이름을 지정하세요. API가 확장자로 형식을 판단하기 때문입니다.

::sample upload-from-memory

Python에서는 경로, 또는 이름과 내용의 쌍을 전달할 수 있습니다. Node에서는 파일 스트림이나 `File`을 전달할 수 있습니다. `Buffer`, `Blob`, `Response`는 `toFile`로 감싸세요.

## HTTP로 업로드하기 {#upload-over-http}

먼저 `POST /v1/uploads`로 업로드 자리를 요청하세요.

::sample upload-request

응답에 파일을 보낼 곳이 나와 있습니다.

::sample upload-slot

그런 다음 `fields`의 모든 항목을 담은 양식을 `uploadUrl`로 보내세요. 파일은 마지막에 `file`이라는 필드로 넣습니다. 성공하면 요청에서 `runwayUri`를 사용하세요.

업로드에 실패하면 이전 자리에 파일을 다시 보내지 말고 새 자리를 요청하세요.

## 알아 둘 한도 {#limits-to-know}

- 주소는 24시간 동안 작동합니다. 그 후에는 파일을 다시 업로드하세요.
- 업로드하려면 구매한 크레딧이 있어야 합니다.
- 업로드 빈도에는 제한이 있으므로 주소가 작동하는 동안 재사용하세요.
