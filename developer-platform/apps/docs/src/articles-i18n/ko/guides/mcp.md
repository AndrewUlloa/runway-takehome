---
title: Runway Dev 연결하기
summary: Cursor, Claude Desktop, Claude Code 또는 Codex를 MCP로 Runway Dev 계정에 연결하세요. OAuth만 사용합니다. 클라이언트 구성에 API 키가 필요하지 않습니다.
type: guide
updated: 2026-12-30
related:
  - /guides/plugin: MCP와 스킬을 한 번에 설치
  - /guides/setup: 먼저 계정 만들기
---

Runway Dev를 사용하면 코딩 에이전트가 편집기에서 [개발자 포털](/console/keys) 계정으로 작업할 수 있습니다. API 키를 `mcp.json`에 복사하지 않고도 작업을 조회하고, Model Router를 관리하고, 문서를 읽을 수 있습니다.

> [!NOTE] 가능하면 플러그인을 설치하세요
> [Runway Dev 플러그인](/guides/plugin)에는 Runway Dev MCP와 API로 개발하는 방법을 에이전트에게 알려 주는 스킬이 이미 포함되어 있습니다. Codex, Cursor, Grok Bot 또는 Claude Code에서는 플러그인을 설치하고 이 페이지의 단계를 건너뛰세요.

이것은 채팅에서 미디어를 만드는 생성용 MCP([mcp.runwayml.com](https://mcp.runwayml.com))와는 별개입니다.

> [!NOTE] 팁
> 연결하기 전에 Runway Dev 계정이 필요합니다. 아직 없다면 [계정을 만드세요](/guides/setup).

서버 URL은 Claude를 제외한 모든 클라이언트에서 동일합니다.

::sample connect-the-mcp-server--server-address

Claude Desktop과 Claude Code는 `https://dev.runwayml.com/mcp/claude`에 연결하며, 여기에서는 새 캐릭터를 만들 수 없습니다. Runway Dev 계정에서 만드세요.

앱에서는 서버가 **Runway Dev**로 표시됩니다. CLI 서버 식별자에는 공백을 사용할 수 없으므로 아래 명령에서는 `runway-dev-mcp`를 사용합니다.

> [!WARNING] 주의
> OAuth는 평소 사용하는 브라우저에서 직접 완료하세요. 에이전트에게 로그인이나 승인 단계를 자동화해 달라고 요청하지 마세요.

## Cursor {#cursor}

다음을 `~/.cursor/mcp.json`(또는 프로젝트의 `.cursor/mcp.json`)에 붙여 넣고 Cursor를 다시 시작하세요.

::sample connect-the-mcp-server--cursor

그런 다음 **Settings → MCP**를 열고 **Runway Dev**를 찾아 연결하세요. 메시지가 표시되면 브라우저에서 접근을 승인하세요.

> [!NOTE] 참고
> 기존 Runway Dev 항목에 `auth.CLIENT_ID`가 있으면 `auth` 블록을 제거하고 Cursor를 다시 시작한 후 다시 연결하세요. 로그인은 평소 사용하는 브라우저에서 직접 완료하세요.

## Claude Desktop {#claude-desktop}

Claude Desktop은 Claude.ai와 같은 맞춤 커넥터를 사용합니다. 한 번 클릭하면 이름과 URL이 채워진 **Add custom connector**가 열립니다.

[Claude에 Runway Dev 추가하기](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Runway%20Dev&connectorUrl=https%3A%2F%2Fdev.runwayml.com%2Fmcp%2Fclaude)

## Claude Code {#claude-code}

Claude Code는 Claude Desktop 커넥터를 사용하지 않습니다. 터미널에서 서버를 추가하세요.

::sample connect-the-mcp-server--claude-code

세션에서 `/mcp`를 실행하고 **runway-dev-mcp**를 선택한 후 인증하세요.

Claude Code에 **Needs authentication**이 표시되면:

1. `/mcp`를 실행하세요.
2. **runway-dev-mcp**를 선택하세요.
3. 평소 사용하는 브라우저에서 인증을 완료하세요.
4. 같은 Claude Code 세션에서 MCP 도구를 다시 시도하세요.
5. 인증된 도구를 계속 사용할 수 없는 경우에만 새 세션을 요청하세요.

Claude Code 2.1.186 이상에서는 터미널에서 인증을 시작할 수도 있습니다.

```sh 터미널
claude mcp login runway-dev-mcp
```

Claude Code 2.1.191 이상은 `--no-browser`를 지원합니다. 이 옵션은 로컬 브라우저를 여는 대신 인증 URL을 출력합니다.

::sample connect-the-mcp-server--claude-code-without-a-browser

## Codex {#codex}

Codex CLI에서 서버를 추가하고 인증하세요.

::sample connect-the-mcp-server--codex

또는 같은 URL을 `~/.codex/config.toml`에 추가하세요.

::sample connect-the-mcp-server--codex-config-toml

그런 다음 `codex mcp login runway-dev-mcp`를 실행하여 브라우저 로그인을 완료하세요.

## 연결한 후 {#after-you-connect}

에이전트에게 `whoami`를 호출하도록 요청하세요. 개발자 포털 이메일이 표시되어야 합니다. 실패하면 위의 클라이언트 단계로 인증한 후 같은 세션에서 다시 시도하세요.

MCP 구성에 API 키를 넣지 마세요. 키는 개발자 포털에 보관되며 그곳에서 교체할 수 있습니다.
