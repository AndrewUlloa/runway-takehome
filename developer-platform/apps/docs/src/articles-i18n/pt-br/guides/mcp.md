---
outdated: true
title: Conectar o MCP
summary: Permita que um agente de código consulte tarefas, gerencie roteadores e leia a documentação no seu editor.
type: guide
updated: 2026-12-30
related:
  - /guides/plugin: O MCP e as habilidades em uma só instalação
  - /guides/setup: Crie uma conta primeiro
---

## Antes de começar {#before-you-start}

Você precisa de uma [conta Runway Dev](/guides/setup). Se usa Codex, Cursor, Grok Bot ou Claude Code, [instale o plugin](/guides/plugin). Ele já inclui esta conexão.

Este MCP funciona com sua conta de desenvolvedor. Ele é separado do que fica em mcp.runwayml.com, que cria imagens e vídeos em um chat.

## Endereço do servidor {#server-address}

Use este endereço em todos os clientes, exceto o Claude.

::sample connect-the-mcp-server--server-address

O Claude usa `https://dev.runwayml.com/mcp/claude`. Essa versão não consegue criar um Character, então crie-o na sua conta.

> [!INFO] Faça o login você mesmo
> Cada cliente abre o navegador para você aprovar o acesso. Não peça a um agente para fazer essa etapa e não adicione uma chave de API às configurações.

## Cursor {#cursor}

Adicione isto a `~/.cursor/mcp.json`, ou a `.cursor/mcp.json` em um só projeto. Reinicie o Cursor, abra as configurações de MCP e conecte o Runway Dev.

::sample connect-the-mcp-server--cursor

Se uma entrada antiga tiver um bloco `auth` com um `CLIENT_ID`, remova esse bloco e conecte de novo.

## Claude Code {#claude-code}

Adicione o servidor e faça login.

::sample connect-the-mcp-server--claude-code

O segundo comando exige a versão 2.1.186 ou mais recente. Antes dela, execute `/mcp` em uma sessão e escolha `runway-dev-mcp`.

Em uma máquina sem navegador, a versão 2.1.191 ou mais recente pode mostrar o endereço de login.

::sample connect-the-mcp-server--claude-code-without-a-browser

Se aparecer **Needs authentication**, execute `/mcp`, escolha o servidor e faça login. Depois, tente a ferramenta de novo na mesma sessão.

## App do Claude para desktop {#claude-desktop-app}

Abra as configurações de conectores e adicione um conector personalizado chamado Runway Dev, com o endereço `https://dev.runwayml.com/mcp/claude`. O Claude Code não compartilha esses conectores.

## Codex {#codex}

::sample connect-the-mcp-server--codex

Ou adicione o endereço a `~/.codex/config.toml` e execute o comando de login.

::sample connect-the-mcp-server--codex-config-toml

## Confira a conexão {#check-the-connection}

Peça ao agente para chamar `whoami`. Ele deve responder com o e-mail da sua conta. Se não responder, faça login de novo com as etapas acima.
