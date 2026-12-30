---
title: Visão geral da chamada de ferramentas
summary: Permita que o personagem chame ferramentas durante a sessão: acionar a UI no cliente, buscar dados no servidor ou interagir com a página.
type: concept
updated: 2026-12-30
related:
  - /characters/tools/best-practices: Escreva ferramentas que sempre funcionam
  - /characters/tools/reference: Todos os limites em um só lugar
---

A chamada de ferramentas permite que o modelo decida quando chamar uma função durante uma sessão em tempo real. O personagem pode alterar a UI, consultar dados atualizados ou clicar em elementos da página, ou seja, agir em vez de só falar.

## Como funciona {#how-it-works}

### 1. O usuário fala {#1-user-speaks}

"Qual é o status do meu pedido 12345?"

### 2. O modelo analisa a intenção {#2-model-analyzes-intent}

O LLM analisa o pedido e conclui que precisa de informações externas para responder com precisão.

### 3. Chamada da ferramenta {#3-tool-invocation}

O modelo escolhe a ferramenta adequada e gera uma chamada de função estruturada:

::sample tool-call

### 4. Execução da ferramenta {#4-tool-execution}

O sistema executa a ferramenta conforme o tipo:

* **Ferramentas de cliente:** o handler do frontend é executado (por exemplo, para mostrar uma sobreposição na UI)
* **Ferramentas de servidor:** uma solicitação no estilo HTTP chega ao seu servidor, que retorna um resultado

### 5. Integração à resposta {#5-response-integration}

O resultado da ferramenta volta ao modelo, que o incorpora a uma resposta natural.

## Tipos de ferramentas {#tool-types}

O Runway Characters aceita dois tipos de ferramentas, cada um para usos diferentes. Você pode combinar os dois na mesma sessão.

- [Ferramentas de cliente](/characters/tools/client-tools): ferramentas executadas no navegador para controlar a UI — sobreposições, navegação e interações com a página.
- [Ferramentas de servidor](/characters/tools/server-tools): ferramentas executadas no seu servidor cujos resultados voltam para a conversa.
