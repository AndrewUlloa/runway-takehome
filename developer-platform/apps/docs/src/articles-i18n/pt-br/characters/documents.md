---
title: Base de conhecimento
summary: Dê aos seus avatares conhecimento especializado com documentos. Envie conteúdo que eles possam consultar durante as conversas.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/server-tools: Consulte dados que mudam
  - /characters/concepts#per-call-overrides: Informe sobre uma pessoa específica
---

A API Documents dá aos avatares acesso a conhecimento especializado. Envie conteúdo que o seu avatar possa consultar durante as conversas para dar respostas precisas e contextualizadas.

> [!NOTE] Limite de tokens
> Cada avatar comporta até 50.000 tokens de conhecimento. Planejamos aumentar esse limite no futuro.

## Por que usar uma base de conhecimento {#why-use-a-knowledge-base}

Uma base de conhecimento ajuda o avatar a manter o foco e dar informações corretas. Usos comuns:

* **Atendimento ao cliente**: perguntas frequentes, informações de produto, políticas da empresa
* **Quizzes e jogos**: bancos de perguntas, respostas corretas, regras de pontuação
* **Educação**: material de curso, conteúdo de referência, objetivos de aprendizagem
* **Experiências de marca**: diretrizes da marca, mensagens, detalhes de produtos

## Conteúdo aceito {#supported-content}

| Formato | Descrição |
| - | - |
| Texto simples | Conteúdo de texto sem formatação |
| Markdown | Conteúdo estruturado com títulos e formatação |

Mais formatos estão previstos para versões futuras.

## Como adicionar conhecimento a um avatar {#adding-knowledge-to-an-avatar}

O fluxo é: criar um documento e depois vinculá-lo ao avatar.

### 1. Crie um documento {#1-create-a-document}

::sample faq-document

### 2. Atualize um documento {#2-update-a-document}

Você pode atualizar o nome, o conteúdo ou ambos com o método `update`.

::sample faq-document-update

Os dois campos são opcionais: informe apenas os que você quer alterar.

### 3. Vincule o documento ao avatar {#3-link-the-document-to-your-avatar}

Atualize o avatar para anexar o documento. Isso substitui todos os documentos já anexados.

::sample avatar-set-documents

### 4. Inicie uma sessão {#4-start-a-session}

Agora o avatar tem acesso ao conhecimento durante as conversas. Inicie uma sessão normalmente:

::sample session-with-documents

Você também pode gerenciar documentos no [portal do desenvolvedor](/console/keys). Veja todos os endpoints disponíveis na [referência da API](/api).
