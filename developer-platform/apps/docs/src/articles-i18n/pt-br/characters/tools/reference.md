---
title: Referência
summary: Limites, histórico de chamadas de ferramentas pela API Conversations e solução de problemas.
type: reference
updated: 2026-12-30
related:
  - /characters/tools/best-practices: Escreva ferramentas que sempre funcionam
  - /characters/troubleshooting: Resolva a própria chamada
---

## Limites {#limits}

| Recurso | Limite |
| - | - |
| Ferramentas por sessão | 20 |
| Parâmetros por ferramenta | 20 |
| Tamanho do nome da ferramenta | De 1 a 64 caracteres |
| Padrão do nome da ferramenta | `^[a-zA-Z_][a-zA-Z0-9_]*$` |
| Nomes das ferramentas | Devem ser únicos em uma sessão |
| Tamanho da descrição | De 1 a 1024 caracteres |
| Valores de enum por parâmetro de string | 20 |
| Tamanho do valor de enum | 64 caracteres |
| Propriedades aninhadas por objeto | 20 |
| Tempo limite de RPC do backend | De 1 a 8 segundos (padrão 4) |
| Handlers de RPC do backend por sessão | 1 |

## Como ler o histórico de chamadas de ferramentas {#reading-tool-call-history}

Depois que a sessão termina, você pode ler o histórico de chamadas de ferramentas na [API Conversations](/api/list-conversations).

O endpoint de listagem inclui um indicador `hasTools` em cada conversa:

::sample conversation-list

O endpoint de detalhes inclui a transcrição completa, com as chamadas de ferramentas e os resultados:

```bash Terminal
curl https://api.dev.runwayml.com/v1/avatar_conversations/conv_123 \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

A resposta inclui:

* **`tools`** — as ferramentas configuradas na sessão (tipo, nome, descrição)
* **`transcript`** — cada item pode incluir:
  * `toolCalls` — chamadas de ferramentas nos turnos do assistente: `{ id, name, arguments }`
  * `toolResults` — resultados retornados: `{ id, name, result, error, durationMs }`
  * `content` — pode ser `null` em turnos só com ferramentas, em que o personagem não falou

Exemplo de item da transcrição com uma chamada de ferramenta:

::sample tool-call-history

## Solução de problemas {#troubleshooting}

### A ferramenta não é chamada {#tool-not-being-invoked}

Seja específico na descrição sobre o que aciona a ferramenta ("quando o usuário perguntar sobre..."). Você também pode orientar no campo `personality` do personagem quando usar cada uma.

### O RPC do backend expira {#backend-rpc-timing-out}

O tempo limite padrão é de 4 segundos. Aumente `timeoutSeconds` (máximo 8) se o handler chamar APIs externas. Se ele sempre demorar mais, considere pré-carregar os dados ou usar cache.

### O handler do backend não se conecta {#backend-handler-not-connecting}

Verifique se `RUNWAYML_API_SECRET` está definido corretamente. A sessão precisa estar com status `READY` ou `RUNNING` para o handler se conectar. Apenas um handler de backend pode se conectar por sessão.

### Os eventos de ferramentas de cliente não chegam {#client-tool-events-not-arriving}

Confirme que a inscrição ocorre dentro de um componente `AvatarCall`, `AvatarProvider` ou `AvatarSession`. Verifique no console do navegador se há erros no canal de dados do WebRTC.

### Argumentos inesperados {#unexpected-arguments}

Use a validação com Standard Schema (Zod) em `clientTool` para detectar argumentos malformados em tempo de execução. No RPC do backend, valide `args` no handler e lance erros descritivos.
