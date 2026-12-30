---
outdated: true
title: 지식 베이스
summary: 캐릭터에게 문서를 주면 그 내용을 바탕으로 답합니다.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/server-tools: 바뀌는 정보 조회하기
  - /characters/concepts#change-it-for-one-call: 특정 사람에 대해 알려 주기
---

## 문서에 넣을 내용 {#what-to-put-in-a-document}

자주 묻는 질문의 답, 제품 정보, 수업 내용, 게임 규칙처럼 통화가 달라져도 바뀌지 않는 사실을 넣으세요. 주문 상태처럼 바뀌는 정보에는 [서버 도구](/characters/tools/server-tools)를 쓰세요.

| | |
| --- | --- |
| 형식 | 일반 텍스트 또는 Markdown |
| 문서 하나 | 최대 200,000자 |
| 캐릭터 하나 | 모든 문서를 합쳐 최대 50,000토큰 |

제목이 명확하고 답이 짧으면 캐릭터가 알맞은 부분을 찾기 쉽습니다.

## 문서 만들기 {#create-a-document}

::sample faq-document

응답에 있는 ID를 저장하세요. 다음 단계에서 필요합니다.

## 캐릭터에 연결하기 {#link-it-to-a-character}

::sample avatar-set-documents

> [!WARNING] 목록이 바뀝니다
> 캐릭터가 계속 쓸 문서를 모두 보내세요. ID는 최대 50개입니다. 빠뜨린 문서는 연결이 해제됩니다.

## 통화 시작하기 {#start-a-call}

따로 보낼 것은 없습니다. 캐릭터가 이미 문서를 알고 있습니다.

::sample session-with-documents

문서에만 답이 있는 것을 물어보고 잘 작동하는지 확인하세요.

## 문서 바꾸기 {#change-a-document}

새 이름, 새 내용 또는 둘 다 보내세요. 보내지 않은 것은 그대로 유지됩니다.

::sample faq-document-update

이 모든 작업은 개발자 포털의 캐릭터 페이지에서도 할 수 있습니다.
