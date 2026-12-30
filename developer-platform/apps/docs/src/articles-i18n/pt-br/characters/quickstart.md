---
outdated: true
title: Guia rápido do Characters
summary: Rode um app de exemplo no seu computador e inicie uma chamada de vídeo com um personagem.
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: Use seu próprio personagem
  - /characters/integration: Adicione uma chamada a um app que você já tem
---

## Antes de começar {#before-you-start}

Você precisa do [Node.js](https://nodejs.org) 18 ou mais recente, um navegador com microfone e estas duas coisas:

1. [Uma chave de API](/console/keys). Copie-a ao criar, porque não dá para vê-la de novo.
2. [Créditos](/console/billing). Uma chamada custa US$ 0,02 para começar e depois US$ 0,02 a cada 6 segundos.

## Rode o app de exemplo {#run-the-sample-app}

::sample start-from-a-characters-template--next-js

Antes da última linha, copie `.env.example` para `.env` e cole sua chave nele. Não coloque esse arquivo no Git.

Não usa React? Comece por este:

::sample start-from-a-characters-template--without-react

## Inicie uma chamada {#start-a-call}

1. Abra `http://localhost:3000`.
2. Escolha **Mina**.
3. Permita o microfone no navegador e diga olá.

Mina responde em voz alta, em vídeo. Encerre a chamada ao terminar, porque ela é cobrada enquanto estiver aberta.

## Se a chamada não começar {#if-the-call-doesnt-start}

| | |
| --- | --- |
| A chave é recusada | Copie a chave inteira de novo e veja se ela ainda está ativa em [Chaves de API](/console/keys). |
| Não há créditos | Adicione em [Cobrança](/console/billing) e tente de novo. |
| Não há som | Veja se o navegador pode usar seu microfone. |

Há mais respostas em [Resolva problemas do Characters](/characters/troubleshooting).
