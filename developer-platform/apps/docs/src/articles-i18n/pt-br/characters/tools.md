---
outdated: true
title: Chamada de ferramentas
summary: Deixe um personagem consultar algo ou mudar a página enquanto fala.
type: concept
updated: 2026-12-30
related:
  - /characters/tools/best-practices: Escreva ferramentas que sempre funcionam
  - /characters/tools/reference: Todos os limites em um só lugar
---

## O que acontece quando uma ferramenta é chamada {#what-happens-when-a-tool-is-called}

```states
# A pessoa
Pergunta: Onde está meu pedido 12345?
# O personagem
Escolhe: Ele pega a ferramenta certa
# Seu código
Executa: Ele mostra algo ou acha a resposta
# O personagem
Responde: Ele diz o que encontrou
```

O personagem envia o nome da ferramenta e o que ouviu:

::sample tool-call

## Escolha o tipo de ferramenta {#choose-the-kind-of-tool}

| Ferramenta de cliente | Ferramenta de servidor |
| --- | --- | --- |
| Roda em | O navegador da pessoa | Seu servidor |
| Bom para | Abrir uma janela, ir a uma página, apontar para algo | Pedidos, contas, preços e tudo o que é privado |
| O personagem fica sabendo do resultado | Não | Sim |
| Tipo na API | `client_event` | `backend_rpc` |

Uma sessão pode usar os dois, com até 20 ferramentas no total.

```cards
[Ferramentas de cliente](/characters/tools/client-tools): Deixe o personagem mudar a página.
[Ferramentas de servidor](/characters/tools/server-tools): Deixe o personagem consultar uma resposta.
```
