---
title: Apps de exemplo
summary: Apps da Runway que já funcionam, para você copiar, rodar e mudar.
type: guide
updated: 2026-12-30
related:
  - /characters/quickstart: Rode o primeiro passo a passo
  - /guides/quickstart: Crie um vídeo sem um app
  - /api-details/sdks: Instale um SDK no seu projeto
---

## Comece com uma chamada {#start-with-a-call}

Este app coloca uma chamada de vídeo com um personagem em uma página.

::sample start-from-a-characters-template--next-js

::sample start-from-a-characters-template--without-react

Para copiar outro app da mesma coleção, troque `nextjs-simple` pelo nome dele abaixo.

## Characters {#characters}

| App | O que mostra | Feito com |
| --- | --- | --- |
| [nextjs-simple](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple) | Uma chamada, com o mínimo de código | Next.js |
| [nextjs-client-events](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-client-events) | Um quiz em que o personagem [muda a página](/characters/tools/client-tools) | Next.js |
| [nextjs-rpc-weather](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-rpc-weather) | Um guia do tempo que [consulta seu servidor](/characters/tools/server-tools) | Next.js |
| [nextjs-elevenlabs](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs) | Um rosto para um [agente da ElevenLabs](/characters/elevenlabs) | Next.js |
| [vanilla-js](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/vanilla-js) | Uma chamada sem framework | HTML e Express |
| [sveltekit](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/sveltekit) | Uma chamada em um app Svelte | SvelteKit |
| [runway-characters-meet](https://github.com/runwayml/runway-characters-meet) | Um personagem que [entra em uma reunião](/characters/video-meeting) | Repositório próprio |

## Outros apps {#other-apps}

Estes apps criam imagens e vídeos.

- [App web: transformação de cabelo](https://github.com/runwayml/hair-makeover-api-demo)
- [Extensão do Chrome: gere vídeo de qualquer imagem](https://github.com/runwayml/chrome-extension-tutorial)
- [Extensão do Chrome: provador virtual](https://github.com/runwayml/try-on-chrome-extension)
- [Plugin do Figma: gerador de imagens e vídeos](https://github.com/runwayml/figma-plugin)

## Antes de rodar um {#before-you-run-one}

1. Salve sua [chave de API](/console/keys) no arquivo `.env` do app e deixe esse arquivo fora do Git.
2. Adicione [créditos](/console/billing). Toda chamada feita durante os testes é cobrada.
3. Antes de publicar um app, adicione uma verificação de quem pode iniciar uma chamada.

## Execute um exemplo {#run-a-sample}

Salve um exemplo de qualquer página como `image`, com a extensão da sua linguagem, na mesma pasta do `.env`. Depois, execute-o.

::sample run-a-sample--python

::sample run-a-sample--typescript

::sample run-a-sample--javascript

::sample run-a-sample--go

::sample run-a-sample--java

::sample run-a-sample--php

::sample run-a-sample--ruby

::sample run-a-sample--curl

Para HTTP puro em Python, instale o `httpx`.

::sample install--python-httpx

## Crie o seu {#build-your-own}

- [Espere um resultado em um servidor web](/api-details/sdks) com Express, Koa ou Socket.IO.
- [Adicione uma chamada a um app que você já tem](/characters/integration).
- [Peça a um assistente de código](/guides/ai-tools) que escreva a primeira versão.
