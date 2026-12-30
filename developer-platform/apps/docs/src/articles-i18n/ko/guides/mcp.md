---
outdated: true
title: MCP 연결
summary: 코딩 에이전트가 편집기에서 작업을 조회하고, 라우터를 관리하고, 문서를 읽을 수 있게 하세요.
type: guide
updated: 2026-12-30
related:
  - /guides/plugin: MCP와 스킬을 한 번에 설치
  - /guides/setup: 먼저 계정 만들기
---

## 시작하기 전에 {#before-you-start}

[Runway Dev 계정](/guides/setup)이 필요합니다. Codex, Cursor, Grok Bot, Claude Code를 사용한다면 대신 [플러그인을 설치하세요](/guides/plugin). 이 연결이 포함되어 있습니다.

이 MCP는 개발자 계정에서 작동합니다. 채팅에서 이미지와 동영상을 만드는 mcp.runwayml.com의 MCP와는 별개입니다.

## 서버 주소 {#server-address}

Claude를 제외한 모든 클라이언트에서 이 주소를 사용하세요.

::sample connect-the-mcp-server--server-address

Claude에서는 `https://dev.runwayml.com/mcp/claude`를 사용합니다. 이 버전에서는 새 Character를 만들 수 없으므로 계정에서 만드세요.

> [!INFO] 로그인은 직접 하세요
> 클라이언트마다 브라우저가 열리며 거기에서 접근을 승인합니다. 이 단계를 에이전트에게 맡기지 말고, 설정에 API 키를 추가하지 마세요.

## Cursor {#cursor}

이 내용을 `~/.cursor/mcp.json`에 추가하거나, 한 프로젝트에서만 쓰려면 `.cursor/mcp.json`에 추가하세요. Cursor를 다시 시작하고 MCP 설정을 열어 Runway Dev를 연결하세요.

::sample connect-the-mcp-server--cursor

이전 항목에 `CLIENT_ID`가 들어 있는 `auth` 블록이 있으면 그 블록을 지우고 다시 연결하세요.

## Claude Code {#claude-code}

서버를 추가한 다음 로그인하세요.

::sample connect-the-mcp-server--claude-code

두 번째 명령에는 버전 2.1.186 이상이 필요합니다. 그 이전 버전에서는 세션에서 `/mcp`를 실행하고 `runway-dev-mcp`를 선택하세요.

브라우저가 없는 컴퓨터에서는 버전 2.1.191 이상에서 로그인 주소를 출력할 수 있습니다.

::sample connect-the-mcp-server--claude-code-without-a-browser

**Needs authentication**이 표시되면 `/mcp`를 실행하고 서버를 선택해 로그인하세요. 그런 다음 같은 세션에서 도구를 다시 사용해 보세요.

## Claude 데스크톱 앱 {#claude-desktop-app}

커넥터 설정을 열고 `https://dev.runwayml.com/mcp/claude` 주소로 Runway Dev라는 맞춤 커넥터를 추가하세요. 이 커넥터는 Claude Code와 공유되지 않습니다.

## Codex {#codex}

::sample connect-the-mcp-server--codex

또는 `~/.codex/config.toml`에 주소를 추가한 다음 로그인 명령을 실행하세요.

::sample connect-the-mcp-server--codex-config-toml

## 연결 확인하기 {#check-the-connection}

에이전트에게 `whoami`를 호출해 달라고 하세요. 계정의 이메일 주소가 나와야 합니다. 그렇지 않으면 위 단계대로 다시 로그인하세요.
