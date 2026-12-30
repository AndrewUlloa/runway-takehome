---
outdated: true
title: Moderação de conteúdo
summary: A Runway verifica cada prompt, imagem e vídeo. Requisições bloqueadas demais podem suspender sua conta.
type: policy
updated: 2026-12-30
related:
  - /errors/task-failures: Consulte um código SAFETY
  - /policies/warnings-and-appeals: O que fazer depois de uma suspensão
  - /policies/usage-rules: Regras que dependem do modelo
---

## A regra {#the-rule}

Tudo em uma requisição é verificado, e o resultado também. A Runway lista [o que ela bloqueia](https://help.runwayml.com/hc/en-us/articles/21745792516371-Why-is-my-input-getting-content-moderated-and-what-types-of-content-are-blocked) na central de ajuda.

## O que acontece {#what-happens}

- A tarefa termina como `FAILED`, com um `failureCode` que começa com `SAFETY`.
- Um prompt ou arquivo bloqueado usa créditos.
- A mesma requisição será bloqueada de novo, então não tente outra vez.
- Muitas requisições bloqueadas podem suspender sua conta.

## Proteja sua conta {#protect-your-account}

Se as pessoas escrevem prompts no seu app, elas podem causar a suspensão da sua conta. Verifique o que enviam antes de repassar.

1. Passe cada prompt e imagem por um serviço de moderação da sua escolha.
2. Quando a Runway bloquear uma requisição, peça à pessoa que a mude.
3. Conte os bloqueios de cada usuário e barre quem continuar tentando.

## Permita figuras públicas {#allow-public-figures}

Requisições de imagem e vídeo passam por verificações automáticas. Para ser menos rígido com figuras públicas reconhecíveis, defina `publicFigureThreshold` em `contentModeration` como `low`. As outras verificações continuam ativas.

## Peça uma revisão {#ask-for-a-review}

Se sua conta for suspensa, [peça uma revisão](/policies/warnings-and-appeals). Escreva do endereço de e-mail que você usa para fazer login.
