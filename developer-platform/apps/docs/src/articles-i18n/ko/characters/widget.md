---
title: 임베드 위젯
summary: 스크립트 태그 하나로 어떤 웹사이트에든 Runway 캐릭터를 추가하세요. 서버도, 클라이언트의 API 키도, React도 필요 없습니다.
type: guide
updated: 2026-12-30
related:
  - /characters/integration: 대신 통화를 직접 만들기
  - /characters/create-your-own: 먼저 캐릭터 만들기
---

임베드 위젯은 웹사이트에 Runway 캐릭터를 넣는 가장 간단한 방법입니다. HTML에 스크립트 태그 하나를 넣으면 방문자가 영상 대화를 시작할 수 있습니다. 백엔드도, React도, 클라이언트의 API 키 관리도 필요 없습니다.

::video k-a7wBVYQrw 웹사이트에 캐릭터 임베드하기

**유용한 링크:**

* [개발자 포털](/console/keys)

## 위젯을 사용할 때 {#when-to-use-the-widget}

| | 위젯 | [React SDK](/characters/integration) |
| - | - | - |
| **설정** | 스크립트 태그 하나 | 서버 라우트 + React |
| **서버 필요 여부** | 아니요 | 예 |
| **맞춤 설정** | 포털 구성 | 프로그래밍 방식의 완전한 제어 |
| **적합한 용도** | 마케팅 및 지원 페이지 | 맞춤 앱, 통합 |

가장 손쉬운 통합을 원한다면 위젯을 사용하세요. UI와 세션 수명 주기를 완전히 제어해야 한다면 [React SDK](/characters/integration)를 사용하세요.

> [!NOTE] 공개 노출
> 위젯은 전적으로 브라우저에서 실행되며 서버 측 API 키가 관여하지 않습니다. **도메인 허용 목록**이 주요 보안 경계입니다. 공개적으로 접근해도 되는 캐릭터에만 위젯을 활성화하세요.

## 설정 {#setup}

### 1. 캐릭터 열기 {#1-open-your-character}

[개발자 포털](/console/keys)로 이동해 임베드할 캐릭터를 클릭하세요.

![개발자 포털의 캐릭터 상세 페이지](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/widget/1-character-detail.webp)

### 2. Embed 탭 구성하기 {#2-configure-the-embed-tab}

**Embed** 탭으로 이동하세요. 허용할 출처를 하나 이상 추가하고(예: 로컬 개발용 `http://localhost:3000`) 사이트에 맞게 한도와 스타일을 조정하세요. 각 설정에 대한 자세한 내용은 아래 [구성](#configuration)을 참고하세요.

![임베드 코드, 허용된 출처, 인터페이스 설정을 보여 주는 Embed 탭](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/widget/2-embed-tab-top.webp)

### 3. 미리 보고 임베드 코드 복사하기 {#3-preview-and-copy-the-embed-code}

**Preview**로 변경 사항을 확인한 다음 페이지 상단에 표시된 스크립트 태그를 복사하세요.

![오른쪽 아래에 런처가 표시된 위젯 미리보기](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/widget/5-preview.webp)

### 4. 사이트에 스크립트 태그 추가하기 {#4-add-the-script-tag-to-your-site}

스니펫을 사이트 HTML의 닫는 `</body>` 태그 앞에 붙여 넣으세요.

::sample add-the-widget-to-a-site--widget-html

이제 끝났습니다. 페이지를 새로 고치면 모서리에 위젯 런처가 나타납니다. 방문자가 클릭하면 캐릭터와 대화를 시작할 수 있습니다.

## 구성 {#configuration}

모든 구성은 개발자 포털의 **Embed** 탭에서 관리합니다.

### 허용된 출처 {#allowed-origins}

위젯은 명시적으로 허용한 출처에서만 로드됩니다. **Allowed origins** 섹션에 프로덕션 도메인(및 스테이징/미리보기 도메인)을 추가하세요.

목록에 없는 출처의 요청은 거부됩니다.

### 한도 {#limits}

| 설정 | 설명 |
| - | - |
| **Max Duration** | 최대 세션 시간(초, 기본값: 120) |
| **Max Daily** | 하루 최대 통화 수 |

### 인터페이스 {#interface}

위젯의 모양과 느낌을 브랜드에 맞게 설정하세요.

* **Icon** — 기본 아이콘을 사용하거나 맞춤 이미지를 업로드합니다
* **Label** — 아이콘 옆 텍스트 라벨을 켜거나 끕니다(예: "도움이 필요하세요?")
* **Colors** — 아이콘/라벨 색상, 배경 색상, CTA 색상을 설정합니다
* **CTA copy** — 클릭 유도 문구를 설정합니다(예: "무엇이든 물어보세요")
* **Layout** — 간단히 보기와 전체 확장 보기 중 선택하고, 위젯을 확장된 상태로 시작할지 선택합니다
* **Video call** — 원형과 전체 영상 통화 모양 중 선택합니다
* **Placement** — 위젯의 위치를 지정합니다(예: 오른쪽 아래)

### 옵션 {#options}

* **Share screen automatically** — 활성화하면 통화가 시작될 때 방문자의 화면이 자동으로 캐릭터와 공유됩니다

## 문제 해결 {#troubleshooting}

* **위젯이 로드되지 않음:** 페이지의 출처가 **Allowed origins** 목록에 있는지 확인하세요. 출처는 프로토콜과 포트를 포함해 정확히 일치해야 합니다.
* **스크립트 태그 위치:** 페이지 콘텐츠가 먼저 로드되도록 `<script>` 태그는 닫는 `</body>` 태그 앞에 있어야 합니다.
* **크레딧 없음:** 방문자가 통화를 시작하기 전에 Runway Dev 계정에 크레딧이 있는지 확인하세요.

### 다음 단계 {#next-steps}

- [통합 구축하기](/characters/integration): UI와 세션 수명 주기를 완전히 제어하려면 React SDK로 맞춤 통합을 구축하세요.
