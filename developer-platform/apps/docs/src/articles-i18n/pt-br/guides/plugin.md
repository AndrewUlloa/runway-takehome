---
title: Instalar o plugin do Runway Dev
summary: Instale o plugin do Runway Dev no Codex, Cursor, Grok Bot ou Claude Code para dar ao seu agente de programação o MCP e as skills do Runway Dev em um só passo.
type: guide
updated: 2026-12-30
related:
  - /guides/mcp: Conecte sem o plugin
  - /guides/setup: Crie a chave de que seu app precisa
---

O plugin do Runway Dev prepara o seu agente de programação para criar com o Runway Dev em uma única instalação. Ele reúne duas partes:

* **O MCP do Runway Dev** conecta o agente à sua conta do Runway Dev. O agente pode ver quais modelos o projeto pode usar, com limites e preços, configurar Model Routers, gerenciar personagens e investigar tarefas com falha e decisões de roteamento.
* **As skills** mostram ao agente como integrar a API com os SDKs oficiais e como criar com modelos, Model Routers, personagens, receitas e Workflows.

O plugin não gera mídia. As gerações são executadas no seu app por meio da API.

> [!NOTE] Dica
> Instale o plugin se o seu agente aceitar: uma única instalação configura o MCP do Runway Dev e as skills. Para agentes sem suporte a plugins, siga [Outros agentes](#other-agents).

## Codex {#codex}

Execute estes comandos no terminal:

::sample install-the-coding-agent-plugin--codex

O último comando abre o navegador para você entrar na sua conta do Runway Dev. Inicie uma nova sessão do Codex para usar o plugin.

O Runway Dev também está no diretório de plugins compartilhado pelo ChatGPT e pelo Codex. Para instalar por lá, abra o [Runway Dev no diretório de plugins](https://chatgpt.com/plugins/plugin_asdk_app_6ad36f4026088191ac7238d242beecad), procure por ele na aba **Plugins** ou digite `/plugins` na CLI do Codex. Instale de um só lugar, para que o agente não carregue duas cópias das skills.

A extensão do Codex para IDE não aceita plugins.

## Cursor {#cursor}

Digite isto no chat do Agent do Cursor e selecione **Install**:

::sample install-the-coding-agent-plugin--cursor

Você também pode abrir **Customize** na barra lateral, procurar **Runway Dev**, selecionar **Install** e escolher o escopo de usuário ou de projeto. O plugin está no [Cursor Marketplace](https://cursor.com/marketplace/runway/runway-api).

## Grok Bot {#grok-bot}

Abra o [Runway Dev para o Grok Bot](https://x.ai/bot/plugin/78556856), selecione **Add to Grok Bot** e confirme com **Add** no Grok Bot. Em um Mac com o Grok Bot instalado, você pode abrir o mesmo link de instalação pelo terminal:

::sample install-the-coding-agent-plugin--grok-bot

Confira se o Runway Dev aparece em **Installed**, dentro de **Connect apps**.

## Claude Code {#claude-code}

Execute estes comandos no terminal:

::sample install-the-coding-agent-plugin--claude-code

O último comando abre o navegador para você entrar na sua conta do Runway Dev. Em versões do Claude Code anteriores à 2.1.186, execute `/mcp` em uma sessão e selecione o servidor Runway Dev. Inicie uma nova sessão do Claude Code para usar o plugin. Estes passos também funcionam na aba Code do app Claude para desktop.

Em uma sessão do Claude Code, você também pode instalá-lo com `/plugin install runway-api@claude-plugins-official`. O plugin aparece como [Runway Dev no diretório de plugins da Anthropic](https://claude.com/plugins/runway-dev).

Se você instalou uma versão anterior do plugin, atualize-a e reinicie o Claude Code:

::sample install-the-coding-agent-plugin--claude-code-update

Se você configurou o Runway Dev no Claude Code de outra forma, remova essa configuração antes, para que o agente não carregue duas cópias.

O plugin se conecta a um endpoint MCP específico do Claude, que não permite criar novos personagens. Crie-os na sua conta do Runway Dev.

No Claude Chat e no Cowork, instale o Runway Dev pelo diretório de plugins para adicionar as skills e depois adicione o MCP do Runway Dev como conector. Veja [Conectar o Runway Dev](/guides/mcp#claude-desktop).

## Outros agentes {#other-agents}

Agentes que aceitam MCP e Agent Skills, mas não o plugin, podem configurar as mesmas duas partes separadamente.

1. Conecte o MCP do Runway Dev. A URL do servidor é `https://dev.runwayml.com/mcp`. A configuração de cada cliente está em [Conectar o Runway Dev](/guides/mcp).

2. Instale as skills substituindo `<agent>` pelo nome do seu agente na lista de [agentes compatíveis](https://github.com/vercel-labs/skills/blob/main/docs/agents.md), como `gemini-cli` ou `github-copilot`:

::sample install-the-coding-agent-plugin--other-agents

Isso instala `runway-dev-setup` e `runway-dev`, necessárias em toda integração, e `runway-dev-models` para os endpoints de modelos. Para criar com Model Routers, personagens, receitas ou Workflows, adicione também a skill correspondente, por exemplo `--skill runway-dev-characters`.

## Skills {#skills}

O plugin inclui as sete skills. Ao instalar skills separadamente, inclua sempre `runway-dev-setup` e `runway-dev` e depois adicione as skills do que você está criando:

| Habilidade | O que abrange |
| - | - |
| `runway-dev-setup` | Conexão da sua conta e do seu projeto do Runway Dev |
| `runway-dev` | Documentação atual, credenciais, SDKs e erros de toda integração |
| `runway-dev-models` | Endpoints de modelos de vídeo, imagem e áudio |
| `runway-dev-model-routers` | Model Routers |
| `runway-dev-characters` | Personagens e sessões em tempo real |
| `runway-dev-recipes` | Recipes |
| `runway-dev-workflows` | Workflows publicados |

`npx skills add` instala no projeto atual. Adicione `-g` para instalar em todos os projetos.

> [!WARNING] Cuidado
> Instale as skills de uma única forma. Se você instalou o plugin, não execute também `npx skills add`, ou o agente ficará com duas cópias de cada skill.

## Depois de instalar {#after-you-install}

Se você ainda não entrou, o agente pedirá que entre na sua conta do Runway Dev pelo navegador na primeira vez que usar o Runway Dev. Faça o login você mesmo; não peça ao agente para automatizá-lo. Se ainda não tem uma conta, [crie uma](/sign-up).

Para verificar a conexão, pergunte ao agente a qual conta do Runway Dev ele está conectado. Depois tente uma primeira tarefa:

* "Me ajude a integrar a geração de vídeo a este app."
* "Me ajude a investigar uma tarefa da Runway que falhou."
* "Configure um Model Router para priorizar modelos de menor custo."

O seu app faz as próprias chamadas à API com uma chave da Runway, criada na sua conta do Runway Dev e armazenada no servidor como `RUNWAYML_API_SECRET`. Nunca coloque a chave na configuração do plugin ou do MCP. Veja [Crie a sua conta](/guides/setup).
