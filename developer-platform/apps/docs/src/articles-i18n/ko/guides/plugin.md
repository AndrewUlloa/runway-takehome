---
outdated: true
title: 플러그인 설치
summary: 코딩 에이전트에게 Runway Dev 사용법을 알려 주세요. 한 번 설치하면 스킬이 추가되고 계정이 연결됩니다.
type: guide
updated: 2026-12-30
related:
  - /guides/mcp: 플러그인 없이 연결
  - /guides/setup: 앱에 필요한 키 만들기
---

## 추가되는 기능 {#what-it-adds}

- **계정 연결:** 에이전트가 모델, 한도, 가격을 확인하고, Model Routers를 설정하고, Characters를 관리하고, 작업이 실패한 이유를 찾을 수 있습니다.
- **스킬:** 에이전트에게 SDK, 모델, Model Routers, Characters, Recipes, Workflows 사용법을 보여 줍니다.

플러그인이 이미지나 동영상을 만들지는 않습니다. 그 일은 앱이 API로 합니다.

## Codex {#codex}

터미널에서 실행하세요. 마지막 줄이 브라우저를 열면 로그인하세요. 그런 다음 새 세션을 시작하세요.

::sample install-the-coding-agent-plugin--codex

**Plugins** 탭에서 Runway Dev를 찾거나 Codex 명령줄에 `/plugins`를 입력해도 됩니다. 한 곳에서만 설치하세요. 코드 편집기용 Codex 확장 프로그램은 플러그인을 지원하지 않습니다.

## Cursor {#cursor}

Agent 채팅에 입력한 다음 **Install**을 선택하세요.

::sample install-the-coding-agent-plugin--cursor

또는 사이드바에서 **Customize**를 열고 Runway Dev를 검색하세요.

## Grok Bot {#grok-bot}

Grok Bot이 설치된 Mac에서 실행하고 **Add**로 확인하세요. 그러면 **Connect apps**의 **Installed** 아래에 Runway Dev가 표시됩니다.

::sample install-the-coding-agent-plugin--grok-bot

## Claude Code {#claude-code}

터미널에서 실행하고 로그인한 다음 새 세션을 시작하세요. Claude 데스크톱 앱의 Code 탭에서도 작동합니다.

::sample install-the-coding-agent-plugin--claude-code

버전 2.1.186 이전에서는 마지막 줄 대신 세션에서 `/mcp`를 실행해 로그인하세요.

이미 이전 플러그인이 있다면 업데이트하고 다시 시작하세요.

::sample install-the-coding-agent-plugin--claude-code-update

Claude에서는 이 연결로 새 Character를 만들 수 없습니다. 먼저 계정에서 만드세요.

## 다른 에이전트 {#other-agents}

[MCP를 연결한](/guides/mcp) 다음 스킬을 설치하세요. `<agent>`를 `gemini-cli`나 `github-copilot` 같은 에이전트 이름으로 바꾸세요.

::sample install-the-coding-agent-plugin--other-agents

모든 연동에는 처음 두 스킬이 필요합니다. 만들려는 것에 맞춰 다른 스킬을 추가하고, 모든 프로젝트에 설치하려면 `-g`를 붙이세요.

| 스킬 | 다루는 내용 |
| --- | --- |
| `runway-dev-setup` | 계정과 프로젝트 |
| `runway-dev` | 문서, 키, SDK, 오류 |
| `runway-dev-models` | 동영상, 이미지, 오디오 모델 |
| `runway-dev-model-routers` | Model Routers |
| `runway-dev-characters` | Characters와 라이브 세션 |
| `runway-dev-recipes` | Recipes |
| `runway-dev-workflows` | 게시된 Workflows |

> [!WARNING] 스킬은 한 가지 방법으로만 설치하세요
> 플러그인에 이미 스킬이 포함되어 있습니다. 따로 또 설치하면 에이전트가 모든 스킬을 두 번 불러옵니다.

## 작동 확인 {#check-that-it-works}

에이전트에게 어떤 Runway Dev 계정으로 로그인했는지 물어보세요. 그런 다음 “이 Runway 작업이 왜 실패했는지 찾아 줘” 같은 첫 작업을 시켜 보세요.

로그인은 직접 하고, 플러그인 설정에 API 키를 넣지 마세요.
