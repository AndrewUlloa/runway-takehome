---
title: Criar com ferramentas de IA
summary: Dê a documentação atual ao seu agente de código para que ele escreva requisições que funcionam.
type: guide
updated: 2026-12-30
related:
  - /guides/plugin: Uma só instalação para Codex, Cursor, Grok Bot e Claude Code
  - /guides/mcp: Conecte um agente à sua conta
---

## Escolha como conectar {#choose-how-to-connect}

| | |
| --- | --- |
| [Plugin](/guides/plugin) | O começo mais rápido. Conecta sua conta e ensina o agente a usar a API. |
| [MCP](/guides/mcp) | Para um agente sem suporte a plugins. Conecta apenas a sua conta. |
| [llms.txt](/llms.txt) | Para um assistente que só consegue ler. Lista todas as páginas em texto simples. |

## Dê uma página a um assistente {#give-an-assistant-one-page}

Toda página tem um botão **Copiar para LLMs**, que copia a página em Markdown com os exemplos. Você também pode adicionar `.md` ao endereço de uma página, como em `/guides/quickstart.md`.

## Peça a coisa certa {#ask-for-the-right-thing}

Informe o modelo, o endpoint e a linguagem que você usa. Por exemplo:

- “Adicione imagem para vídeo a este app Next.js com o Gen-4.5. Leia a chave de `RUNWAYML_API_SECRET` no servidor.”
- “Esta tarefa falhou com `ASSET.INVALID`. Confira se a imagem que enviamos respeita os limites de entrada.”
- “Compare o preço de dez clipes de cinco segundos no Gen-4.5 e no Seedance 2.5.”

## Mantenha sua chave segura {#keep-your-key-safe}

Nunca cole uma chave em um chat, plugin ou configuração de MCP. Seu app a lê de `RUNWAYML_API_SECRET` no seu servidor. O plugin e o MCP fazem login pelo navegador.
