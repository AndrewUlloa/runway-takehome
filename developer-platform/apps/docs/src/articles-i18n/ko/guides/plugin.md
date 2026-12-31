---
title: Runway Dev 플러그인 설치하기
summary: Codex, Cursor, Grok Bot 또는 Claude Code에 Runway Dev 플러그인을 설치하여 코딩 에이전트에 Runway Dev MCP와 Runway Dev 스킬을 한 번에 추가하세요.
type: guide
updated: 2026-12-30
related:
  - /guides/mcp: 플러그인 없이 연결
  - /guides/setup: 앱에 필요한 키 만들기
---

Runway Dev 플러그인은 한 번의 설치로 코딩 에이전트가 Runway Dev로 개발할 수 있게 해 줍니다. 두 부분으로 구성됩니다.

* **Runway Dev MCP**는 에이전트를 Runway Dev 계정에 연결합니다. 에이전트는 프로젝트에서 사용할 수 있는 모델과 한도 및 가격을 확인하고, Model Router를 설정하고, 캐릭터를 관리하고, 실패한 작업과 라우팅 결정을 조사할 수 있습니다.
* **스킬**은 공식 SDK로 API를 통합하는 방법과 모델, Model Router, 캐릭터, 레시피, 워크플로로 개발하는 방법을 에이전트에게 알려 줍니다.

플러그인은 미디어를 생성하지 않습니다. 생성은 API를 통해 앱에서 실행됩니다.

> [!NOTE] 팁
> 에이전트가 지원한다면 플러그인을 설치하세요. 한 번의 설치로 Runway Dev MCP와 스킬이 모두 설정됩니다. 플러그인을 지원하지 않는 에이전트는 [기타 에이전트](#other-agents)를 따르세요.

## Codex {#codex}

터미널에서 다음 명령을 실행하세요.

::sample install-the-coding-agent-plugin--codex

마지막 명령은 Runway Dev 계정에 로그인할 수 있도록 브라우저를 엽니다. 플러그인을 사용하려면 새 Codex 세션을 시작하세요.

Runway Dev는 ChatGPT와 Codex가 공유하는 플러그인 디렉터리에도 있습니다. 거기에서 설치하려면 [플러그인 디렉터리의 Runway Dev](https://chatgpt.com/plugins/plugin_asdk_app_6ad36f4026088191ac7238d242beecad)를 열거나, **Plugins** 탭에서 검색하거나, Codex CLI에 `/plugins`를 입력하세요. 에이전트가 스킬 사본을 두 개 불러오지 않도록 한 곳에서만 설치하세요.

Codex IDE 확장은 플러그인을 지원하지 않습니다.

## Cursor {#cursor}

Cursor의 Agent 채팅에 다음을 입력한 다음 **Install**을 선택하세요.

::sample install-the-coding-agent-plugin--cursor

사이드바에서 **Customize**를 열고 **Runway Dev**를 검색한 후 **Install**을 선택하고 사용자 또는 프로젝트 범위를 선택할 수도 있습니다. 플러그인은 [Cursor Marketplace](https://cursor.com/marketplace/runway/runway-api)에 등록되어 있습니다.

## Grok Bot {#grok-bot}

[Grok Bot용 Runway Dev](https://x.ai/bot/plugin/78556856)를 열고 **Add to Grok Bot**을 선택한 후 Grok Bot에서 **Add**로 확인하세요. Grok Bot이 설치된 Mac에서는 터미널에서 같은 설치 링크를 열 수 있습니다.

::sample install-the-coding-agent-plugin--grok-bot

**Connect apps**의 **Installed** 아래에 Runway Dev가 표시되는지 확인하세요.

## Claude Code {#claude-code}

터미널에서 다음 명령을 실행하세요.

::sample install-the-coding-agent-plugin--claude-code

마지막 명령은 Runway Dev 계정에 로그인할 수 있도록 브라우저를 엽니다. 2.1.186보다 오래된 Claude Code 버전에서는 대신 세션에서 `/mcp`를 실행하고 Runway Dev 서버를 선택하세요. 플러그인을 사용하려면 새 Claude Code 세션을 시작하세요. 이 단계는 Claude 데스크톱 앱의 Code 탭에서도 작동합니다.

Claude Code 세션 안에서 `/plugin install runway-api@claude-plugins-official`로 설치할 수도 있습니다. 플러그인은 [Anthropic 플러그인 디렉터리의 Runway Dev](https://claude.com/plugins/runway-dev)로 등록되어 있습니다.

이전 버전의 플러그인을 설치했다면 업데이트한 다음 Claude Code를 다시 시작하세요.

::sample install-the-coding-agent-plugin--claude-code-update

다른 방법으로 Claude Code에 Runway Dev를 설정했다면 에이전트가 사본을 두 개 불러오지 않도록 먼저 해당 설정을 제거하세요.

플러그인은 Claude 전용 MCP 엔드포인트에 연결하며, 여기에서는 새 캐릭터를 만들 수 없습니다. Runway Dev 계정에서 만드세요.

Claude Chat과 Cowork에서는 플러그인 디렉터리에서 Runway Dev를 설치해 스킬을 추가한 다음, Runway Dev MCP를 커넥터로 추가하세요. [Runway Dev 연결하기](/guides/mcp#claude-desktop)를 참고하세요.

## 다른 에이전트 {#other-agents}

MCP와 Agent Skills를 지원하지만 플러그인은 지원하지 않는 에이전트는 같은 두 부분을 따로 설정할 수 있습니다.

1. Runway Dev MCP를 연결하세요. 서버 URL은 `https://dev.runwayml.com/mcp`입니다. 각 클라이언트의 설정은 [Runway Dev 연결하기](/guides/mcp)에 있습니다.

2. 스킬을 설치하세요. `<agent>`를 `gemini-cli`나 `github-copilot` 등 [지원되는 에이전트](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) 목록에 있는 에이전트 이름으로 바꾸세요.

::sample install-the-coding-agent-plugin--other-agents

이 명령은 모든 통합에 필요한 `runway-dev-setup`과 `runway-dev`, 그리고 모델 엔드포인트용 `runway-dev-models`를 설치합니다. Model Router, 캐릭터, 레시피, 워크플로로 개발하려면 해당 스킬도 추가하세요. 예: `--skill runway-dev-characters`.

## 스킬 {#skills}

플러그인에는 일곱 가지 스킬이 모두 포함되어 있습니다. 스킬을 따로 설치할 때는 항상 `runway-dev-setup`과 `runway-dev`를 포함하고, 만들려는 것에 맞는 스킬을 추가하세요.

| 스킬 | 다루는 내용 |
| - | - |
| `runway-dev-setup` | Runway Dev 계정 및 프로젝트 연결 |
| `runway-dev` | 모든 통합을 위한 최신 문서, 자격 증명, SDK 및 오류 |
| `runway-dev-models` | 동영상, 이미지, 오디오용 모델 엔드포인트 |
| `runway-dev-model-routers` | Model Routers |
| `runway-dev-characters` | 캐릭터와 실시간 세션 |
| `runway-dev-recipes` | Recipes |
| `runway-dev-workflows` | 게시된 워크플로 |

`npx skills add`는 현재 프로젝트에 설치합니다. 모든 프로젝트에 설치하려면 `-g`를 추가하세요.

> [!WARNING] 주의
> 스킬은 한 가지 방법으로만 설치하세요. 플러그인을 설치했다면 `npx skills add`를 함께 실행하지 마세요. 에이전트에 각 스킬의 사본이 두 개씩 생깁니다.

## 설치한 후 {#after-you-install}

아직 로그인하지 않았다면 에이전트가 Runway Dev를 처음 사용할 때 브라우저에서 Runway Dev 계정에 로그인하도록 요청합니다. 로그인은 직접 완료하고 에이전트에게 자동화를 요청하지 마세요. 아직 계정이 없다면 [만드세요](/sign-up).

연결을 확인하려면 에이전트에게 어떤 Runway Dev 계정에 연결되어 있는지 물어보세요. 그런 다음 첫 작업을 시도해 보세요.

* "이 앱에 동영상 생성을 통합하도록 도와줘."
* "실패한 Runway 작업을 조사하도록 도와줘."
* "저렴한 모델을 우선하도록 Model Router를 구성해 줘."

앱은 Runway Dev 계정에서 만들어 서버에 `RUNWAYML_API_SECRET`으로 저장한 Runway API 키로 직접 API를 호출합니다. 플러그인이나 MCP 구성에 키를 넣지 마세요. [계정 만들기](/guides/setup)를 참고하세요.
