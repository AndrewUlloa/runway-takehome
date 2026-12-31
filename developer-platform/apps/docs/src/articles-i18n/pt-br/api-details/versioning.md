---
title: Política de versionamento da API
summary: Entenda o versionamento da API no Runway Dev. Saiba mais sobre compatibilidade de versões, prazos de descontinuação e como gerenciar atualizações da API nos seus apps.
type: reference
updated: 2026-12-30
related:
  - /api-details/versions/2024-11-06: O que mudou na versão atual
  - /api-details/sdks: Os SDKs enviam a versão por você
---

A API usa o cabeçalho de solicitação HTTP `X-Runway-Version` para indicar qual versão da API usar. O valor é uma data, como `2024-11-06`. Ao criar uma integração, definir esse cabeçalho altera o comportamento padrão da nossa API.

## Quando um novo número de versão é criado? {#when-is-a-new-version-number-created}

Adicionamos novos recursos e funcionalidades à versão mais recente da API sempre que isso puder ser feito de forma retrocompatível. Você aproveita esses recursos automaticamente, sem alterar a sua integração.

Uma nova versão só é criada quando fazemos alterações na API que não são retrocompatíveis. Veja alguns exemplos do que pode resultar em uma nova versão da API:

* **O tipo de um parâmetro de entrada muda.** Por exemplo, um parâmetro que antes era uma string com uma URL passa a ser um objeto com mais informações sobre o recurso referenciado pela URL.
* **O nome de um parâmetro de entrada muda.** Por exemplo, podemos reestruturar uma API para refletir melhor novas técnicas ou restrições dos modelos. Uma entrada que antes era um booleano para ativar um recurso pode virar um objeto que permita configurações adicionais.
* **Uma funcionalidade é removida.** Se descontinuarmos um recurso, criaremos uma nova versão da API sem ele.

## Suporte a versões {#version-support}

Oferecemos suporte às versões antigas da API por quatro meses após a criação de uma nova versão. Depois disso, solicitações com uma versão antiga podem ser rejeitadas.

### Como gerenciar versões {#managing-versions}

Recomendamos fortemente usar um dos [SDKs do Runway Dev](/api-details/sdks) oficiais. Publicamos novas versões principais de cada SDK quando uma nova versão da API é lançada. Com [TypeScript](https://www.typescriptlang.org/) ou um verificador de tipos para Python, como o [MyPy](https://www.mypy-lang.org/), você identifica facilmente os pontos da integração que precisam ser atualizados.

## URLs `/v1` {#v1-urls}

Embora as nossas URLs incluam `/v1/`, isso não é usado para versionar a API. Incluímos esse trecho para poder oferecer, no futuro, novas funcionalidades em paralelo aos endpoints `/v1/`.
