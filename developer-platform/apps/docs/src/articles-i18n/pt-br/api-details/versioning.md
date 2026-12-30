---
outdated: true
title: Versões da API
summary: Toda requisição indica uma versão pela data. A sua continua a mesma até você mudá-la.
type: reference
updated: 2026-12-30
related:
  - /api-details/versions/2024-11-06: O que mudou na versão atual
  - /api-details/sdks: Os SDKs enviam a versão por você
---

## Indique a versão {#name-the-version}

Envie `X-Runway-Version: 2024-11-06` em cada requisição. Os SDKs fazem isso por você.

O `/v1/` em cada endereço não é a versão. Ele continua igual quando sai uma nova versão.

## Quando sai uma nova versão {#when-a-new-version-comes-out}

Novos modelos, endpoints e campos opcionais entram na versão atual. Você os recebe sem mudar nada.

Uma nova data só aparece quando uma mudança pode quebrar seu código, como:

- um campo ganha outro nome
- um campo passa a receber outro tipo de valor
- um recurso é removido

## Quanto tempo dura uma versão {#how-long-a-version-lasts}

Uma versão antiga funciona por quatro meses depois que a próxima sai. Depois disso, requisições que a indicam podem ser recusadas.

## Passe para uma nova versão {#move-to-a-new-version}

1. Leia o que mudou.
2. Instale a nova versão principal do SDK. Os tipos dela apontam as linhas que você precisa mudar.
3. Teste a nova versão em homologação e depois publique.
