---
title: 지식 베이스
summary: 문서를 사용해 아바타에게 분야별 지식을 제공하세요. 아바타가 대화 중에 참고할 수 있는 콘텐츠를 업로드하세요.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/server-tools: 바뀌는 정보 조회하기
  - /characters/concepts#per-call-overrides: 특정 사람에 대해 알려 주기
---

Documents API를 사용하면 아바타가 분야별 지식에 접근할 수 있습니다. 대화 중에 참고할 콘텐츠를 업로드하여 정확하고 맥락에 맞는 답변을 제공하게 하세요.

> [!NOTE] 토큰 한도
> 각 아바타는 최대 50,000토큰의 지식을 지원합니다. 앞으로 이 한도를 늘릴 계획입니다.

## 지식 베이스를 사용하는 이유 {#why-use-a-knowledge-base}

지식 베이스는 아바타가 주제에서 벗어나지 않고 정확한 정보를 제공하도록 돕습니다. 일반적인 사용 사례는 다음과 같습니다.

* **고객 지원**: FAQ, 제품 정보, 회사 정책
* **퀴즈 및 게임**: 문제 은행, 정답, 채점 규칙
* **교육**: 강의 자료, 참고 콘텐츠, 학습 목표
* **브랜드 경험**: 브랜드 가이드라인, 메시지, 제품 세부 정보

## 지원되는 콘텐츠 {#supported-content}

| 형식 | 설명 |
| - | - |
| 일반 텍스트 | 서식이 없는 텍스트 콘텐츠 |
| Markdown | 제목과 서식이 있는 구조화된 콘텐츠 |

향후 출시에서 더 많은 형식을 지원할 예정입니다.

## 아바타에 지식 추가하기 {#adding-knowledge-to-an-avatar}

순서는 문서를 만든 다음 아바타에 연결하는 것입니다.

### 1. 문서 만들기 {#1-create-a-document}

::sample faq-document

### 2. 문서 업데이트하기 {#2-update-a-document}

`update` 메서드로 문서의 이름, 콘텐츠 또는 둘 다 업데이트할 수 있습니다.

::sample faq-document-update

두 필드 모두 선택 사항이므로 변경할 필드만 제공하세요.

### 3. 문서를 아바타에 연결하기 {#3-link-the-document-to-your-avatar}

아바타를 업데이트하여 문서를 첨부하세요. 기존 문서 첨부는 모두 대체됩니다.

::sample avatar-set-documents

### 4. 세션 시작하기 {#4-start-a-session}

이제 아바타가 대화 중에 지식을 활용할 수 있습니다. 평소처럼 세션을 시작하세요.

::sample session-with-documents

문서는 [개발자 포털](/console/keys)에서도 관리할 수 있습니다. 사용 가능한 모든 엔드포인트는 [API 레퍼런스](/api)를 참고하세요.
