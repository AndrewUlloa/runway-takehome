---
outdated: true
title: Instalar o plugin
summary: Ensine seu agente de código a usar o Runway Dev. Uma só instalação adiciona as habilidades e conecta sua conta.
type: guide
updated: 2026-12-30
related:
  - /guides/mcp: Conecte sem o plugin
  - /guides/setup: Crie a chave de que seu app precisa
---

## O que ele adiciona {#what-it-adds}

- **Uma conexão com sua conta.** Seu agente pode consultar modelos, limites e preços, configurar Model Routers, gerenciar Characters e descobrir por que uma tarefa falhou.
- **Habilidades.** Elas mostram ao agente como usar SDKs, modelos, Model Routers, Characters, Recipes e Workflows.

O plugin não cria imagens nem vídeos. Seu app faz isso pela API.

## Codex {#codex}

Execute isto em um terminal. A última linha abre o navegador para você fazer login. Depois, inicie uma nova sessão.

::sample install-the-coding-agent-plugin--codex

Você também encontra o Runway Dev na aba **Plugins**, ou pode digitar `/plugins` na linha de comando do Codex. Instale em um só lugar. A extensão do Codex para editores de código não aceita plugins.

## Cursor {#cursor}

Digite isto no chat do Agent e selecione **Install**.

::sample install-the-coding-agent-plugin--cursor

Ou abra **Customize** na barra lateral e procure por Runway Dev.

## Grok Bot {#grok-bot}

Em um Mac com o Grok Bot instalado, execute isto e confirme com **Add**. O Runway Dev deve aparecer em **Installed**, dentro de **Connect apps**.

::sample install-the-coding-agent-plugin--grok-bot

## Claude Code {#claude-code}

Execute isto em um terminal, faça login e inicie uma nova sessão. Também funciona na aba Code do app do Claude para desktop.

::sample install-the-coding-agent-plugin--claude-code

Antes da versão 2.1.186, faça login executando `/mcp` em uma sessão em vez de usar a última linha.

Se você já tem um plugin mais antigo, atualize-o e reinicie.

::sample install-the-coding-agent-plugin--claude-code-update

No Claude, a conexão não consegue criar um Character. Crie-o antes na sua conta.

## Outros agentes {#other-agents}

[Conecte o MCP](/guides/mcp) e depois instale as habilidades. Troque `<agent>` pelo nome do seu agente, como `gemini-cli` ou `github-copilot`.

::sample install-the-coding-agent-plugin--other-agents

Toda integração precisa das duas primeiras habilidades. Adicione outras conforme o que você cria, e use `-g` para instalá-las em todos os seus projetos.

| Habilidade | O que cobre |
| --- | --- |
| `runway-dev-setup` | Sua conta e seu projeto |
| `runway-dev` | Documentação, chaves, SDKs e erros |
| `runway-dev-models` | Modelos de vídeo, imagem e áudio |
| `runway-dev-model-routers` | Model Routers |
| `runway-dev-characters` | Characters e sessões ao vivo |
| `runway-dev-recipes` | Recipes |
| `runway-dev-workflows` | Workflows publicados |

> [!WARNING] Instale as habilidades de um só jeito
> O plugin já as inclui. Se você também instalá-las à parte, o agente carrega cada habilidade duas vezes.

## Conferir se funciona {#check-that-it-works}

Pergunte ao seu agente em qual conta Runway Dev ele está conectado. Depois, tente um primeiro pedido, como “Me ajude a descobrir por que esta tarefa da Runway falhou”.

Faça o login você mesmo e não coloque sua chave de API nas configurações do plugin.
