---
title: Sistema de moderação de conteúdo
summary: Saiba como a Runway modera o conteúdo no uso da API. Entenda as diretrizes de segurança, as políticas de moderação e as boas práticas para o uso responsável da IA.
type: policy
updated: 2026-12-30
related:
  - /errors/task-failures: Consulte um código SAFETY
  - /policies/warnings-and-appeals: O que fazer depois de uma suspensão
  - /policies/usage-rules: Regras que dependem do modelo
---

A Runway leva a sério a segurança da plataforma. Por isso, algumas solicitações à API serão moderadas.

Se a sua conta fizer muitas solicitações que acabem moderadas, ela será suspensa. Se necessário, adicione moderação antes de chamar a API para evitar a suspensão.

## Abordagem de confiança e segurança {#approach-to-trust-safety}

Consulte na central de ajuda a nossa [abordagem de confiança e segurança](https://help.runwayml.com/hc/en-us/articles/17944787368595-Runway-s-approach-to-trust-safety).

### Categorias de conteúdo moderado {#moderated-content-categories}

Consulte na central de ajuda o [guia de perguntas frequentes sobre moderação de conteúdo](https://help.runwayml.com/hc/en-us/articles/21745792516371-Why-is-my-input-getting-content-moderated-and-what-types-of-content-are-blocked).

### Tipos de conteúdo moderado {#moderated-content-types}

A moderação da Runway avalia todos os elementos da solicitação. Ou seja, ela pode ser moderada por uma violação na imagem ou no prompt de texto.

## Implicações da moderação {#moderation-implications}

### Abordagem de moderação recomendada {#recommended-moderation-approach}

Recomendamos analisar [as categorias que bloqueamos](https://help.runwayml.com/hc/en-us/articles/21745792516371-Why-is-my-input-getting-content-moderated-and-what-types-of-content-are-blocked) para definir se você precisa de moderação própria e de que tipo.

Cada chamada à API usa por padrão o nível de moderação `auto`. Para ser menos rigoroso com gerações que incluam figuras públicas reconhecíveis, adicione o objeto `contentModeration` às suas solicitações de geração de imagem ou vídeo. Veja os detalhes na [referência da API](/api/image-to-video).

### Custo das gerações moderadas {#cost-of-moderated-generations}

As gerações moderadas custam os mesmos créditos que as gerações concluídas com sucesso.

### Suspensão da conta {#account-suspension}

Se a sua conta fizer muitas solicitações moderadas, ela será suspensa. Você pode [recorrer da suspensão aqui](https://help.runwayml.com/hc/en-us/articles/21667383978003-How-can-I-appeal-my-account-s-suspension). Envie a mensagem da conta de e-mail associada ao seu login no portal do desenvolvedor.

## Respostas da API em caso de moderação {#moderation-api-responses}

Se uma solicitação for moderada, a resposta de status da tarefa retornará `"status":"FAILED"`.

Os campos `"failure"` e `"failureCode"` trazem mais detalhes sobre a moderação.
