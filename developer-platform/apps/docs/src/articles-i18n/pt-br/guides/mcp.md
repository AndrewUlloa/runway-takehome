---
title: Conectar o Runway Dev
summary: Conecte o Cursor, Claude Desktop, Claude Code ou Codex à sua conta do Runway Dev por MCP. Somente OAuth. Nenhuma chave de API é necessária na configuração do cliente.
type: guide
updated: 2026-12-30
related:
  - /guides/plugin: O MCP e as habilidades em uma só instalação
  - /guides/setup: Crie uma conta primeiro
---

O Runway Dev permite que um agente de programação trabalhe com a sua conta do [portal do desenvolvedor](/console/keys) direto do editor: consultar tarefas, gerenciar Model Routers e ler a documentação, sem copiar uma chave de API para `mcp.json`.

> [!NOTE] Instale o plugin, se puder
> O [plugin do Runway Dev](/guides/plugin) já inclui o MCP do Runway Dev e skills que mostram ao agente como criar com a API. No Codex, Cursor, Grok Bot ou Claude Code, instale o plugin e pule os passos desta página.

Ele é separado do MCP de geração em [mcp.runwayml.com](https://mcp.runwayml.com), que cria mídia no chat.

> [!NOTE] Dica
> Você precisa de uma conta do Runway Dev antes de conectar. [Crie uma](/guides/setup), se ainda não tiver.

A URL do servidor é a mesma em todos os clientes, exceto no Claude:

::sample connect-the-mcp-server--server-address

O Claude Desktop e o Claude Code se conectam a `https://dev.runwayml.com/mcp/claude`, que não permite criar novos personagens. Crie-os na sua conta do Runway Dev.

Os apps mostram o servidor como **Runway Dev**. Os identificadores de servidor na CLI não podem ter espaços, por isso os comandos abaixo usam `runway-dev-mcp`.

> [!WARNING] Cuidado
> Conclua o OAuth você mesmo no seu navegador habitual. Não peça a um agente para automatizar o login nem a aprovação.

## Cursor {#cursor}

Cole isto em `~/.cursor/mcp.json` (ou `.cursor/mcp.json` em um projeto) e reinicie o Cursor:

::sample connect-the-mcp-server--cursor

Depois abra **Settings → MCP**, encontre **Runway Dev** e conecte. Aprove o acesso no navegador quando solicitado.

> [!NOTE] Observação
> Se uma entrada existente do Runway Dev tiver um `auth.CLIENT_ID`, remova o bloco `auth`, reinicie o Cursor e conecte de novo. Faça o login você mesmo no seu navegador habitual.

## Claude Desktop {#claude-desktop}

O Claude Desktop usa os mesmos conectores personalizados do Claude.ai. Um clique abre **Add custom connector** com o nome e a URL preenchidos.

[Adicionar o Runway Dev ao Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Runway%20Dev&connectorUrl=https%3A%2F%2Fdev.runwayml.com%2Fmcp%2Fclaude)

## Claude Code {#claude-code}

O Claude Code não usa os conectores do Claude Desktop. Adicione o servidor pelo terminal:

::sample connect-the-mcp-server--claude-code

Em uma sessão, execute `/mcp`, selecione **runway-dev-mcp** e autentique-se.

Se o Claude Code mostrar **Needs authentication**:

1. Execute `/mcp`.
2. Selecione **runway-dev-mcp**.
3. Conclua a autenticação no seu navegador habitual.
4. Tente a ferramenta MCP de novo na mesma sessão do Claude Code.
5. Só peça uma nova sessão se as ferramentas autenticadas continuarem indisponíveis.

O Claude Code 2.1.186 ou mais recente também permite iniciar a autenticação pelo terminal:

```sh Terminal
claude mcp login runway-dev-mcp
```

O Claude Code 2.1.191 ou mais recente aceita `--no-browser`. Essa opção mostra uma URL de autorização em vez de abrir um navegador local:

::sample connect-the-mcp-server--claude-code-without-a-browser

## Codex {#codex}

Adicione e autentique o servidor pela CLI do Codex:

::sample connect-the-mcp-server--codex

Ou adicione a mesma URL em `~/.codex/config.toml`:

::sample connect-the-mcp-server--codex-config-toml

Depois execute `codex mcp login runway-dev-mcp` para concluir o login no navegador.

## Depois de conectar {#after-you-connect}

Peça ao agente para chamar `whoami`. Deve aparecer o e-mail da sua conta no portal do desenvolvedor. Se falhar, autentique-se com os passos do cliente acima e tente de novo na mesma sessão.

Não coloque uma chave de API na configuração do MCP. As chaves ficam no portal do desenvolvedor, onde você pode trocá-las.
