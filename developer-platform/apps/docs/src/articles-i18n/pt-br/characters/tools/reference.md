---
outdated: true
title: Referência de ferramentas
summary: Os limites das ferramentas, como ler chamadas passadas e o que fazer quando uma ferramenta não roda.
type: reference
updated: 2026-12-30
related:
  - /characters/tools/best-practices: Escreva ferramentas que sempre funcionam
  - /characters/troubleshooting: Resolva a própria chamada
---

## Limites {#limits}

| | |
| --- | --- |
| Ferramentas em uma sessão | 20, cada uma com um nome diferente |
| Valores em uma ferramenta | 20 |
| Nome | De 1 a 64 letras, números ou sublinhados. Não pode começar com número. |
| Descrição | De 1 a 1.024 caracteres |
| Opções em um `enum` | 20, com até 64 caracteres |
| Valores dentro de um `object` | 20 |
| Tempo para responder | De 1 a 8 segundos, e 4 se você não mudar |
| Servidores em uma sessão | 1 |

## Leia chamadas passadas {#read-past-calls}

Depois de uma chamada, a conversa guarda todas as ferramentas que rodaram. Na lista, `hasTools` mostra quais chamadas usaram alguma.

::sample conversation-list

Depois [obtenha uma conversa](/characters/concepts#read-a-call-afterwards) para ler tudo. Uma fala em que o personagem usou uma ferramenta fica assim:

::sample tool-call-history

```fields
toolCalls | array | optional | Cada ferramenta que o personagem usou, com os valores enviados.
toolResults | array | optional | O que voltou, qualquer erro e quanto tempo levou.
content | string or null | optional | O que o personagem disse. É null quando ele só usou uma ferramenta.
```

## Quando uma ferramenta não funciona {#when-a-tool-doesnt-work}

| | |
| --- | --- |
| Ela nunca roda | Diga na descrição quando usá-la. Adicione também uma linha à personalidade. |
| O tempo dela acaba | Aumente `timeoutSeconds`, até 8, ou busque os dados antes da chamada |
| Seu servidor não consegue entrar | Confira `RUNWAYML_API_SECRET`. A sessão precisa estar `READY` ou `RUNNING`, sem outro servidor nela. |
| A página não reage | Coloque quem escuta dentro de `AvatarCall`, `AvatarProvider` ou `AvatarSession` |
| Os valores estão errados | Verifique-os com um esquema no navegador e na sua função no servidor |
