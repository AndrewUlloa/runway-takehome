---
title: AI 도구로 개발하기
summary: 코딩 에이전트에 최신 문서를 제공해 제대로 작동하는 요청을 작성하게 하세요.
type: guide
updated: 2026-12-30
related:
  - /guides/plugin: Codex, Cursor, Grok Bot, Claude Code를 한 번에 설치
  - /guides/mcp: 에이전트를 내 계정에 연결
---

## 연결 방법 선택하기 {#choose-how-to-connect}

| | |
| --- | --- |
| [플러그인](/guides/plugin) | 가장 빠른 시작 방법입니다. 계정을 연결하고 에이전트에게 API 사용법을 알려 줍니다. |
| [MCP](/guides/mcp) | 플러그인을 지원하지 않는 에이전트용입니다. 계정 연결만 합니다. |
| [llms.txt](/llms.txt) | 읽기만 할 수 있는 어시스턴트용입니다. 모든 페이지를 일반 텍스트로 나열합니다. |

## 어시스턴트에 한 페이지만 제공하기 {#give-an-assistant-one-page}

모든 페이지에는 샘플을 포함해 페이지를 Markdown으로 복사하는 **LLM용으로 복사** 버튼이 있습니다. `/guides/quickstart.md`처럼 페이지 주소 끝에 `.md`를 붙일 수도 있습니다.

## 정확하게 요청하기 {#ask-for-the-right-thing}

모델, 엔드포인트, 사용하는 언어를 알려 주세요. 예:

- “이 Next.js 앱에 Gen-4.5로 이미지를 동영상으로 만드는 기능을 추가해 줘. 키는 서버의 `RUNWAYML_API_SECRET`에서 읽어 줘.”
- “이 작업이 `ASSET.INVALID`로 실패했어. 보내는 이미지가 입력 한도에 맞는지 확인해 줘.”
- “Gen-4.5와 Seedance 2.5에서 5초짜리 클립 10개의 가격을 비교해 줘.”

## 키 안전하게 보관하기 {#keep-your-key-safe}

키를 채팅, 플러그인, MCP 설정에 붙여 넣지 마세요. 앱은 서버의 `RUNWAYML_API_SECRET`에서 키를 읽습니다. 플러그인과 MCP는 대신 브라우저로 로그인합니다.
