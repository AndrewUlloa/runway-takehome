---
outdated: true
title: Resolva problemas do Characters
summary: Descubra por que uma chamada não começa ou por que não há som ou imagem.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/reference#when-a-tool-doesnt-work: Quando uma ferramenta não roda
  - /errors/errors: O que cada status HTTP significa
  - /errors/task-failures: O que cada código de falha significa
---

## Comece pelo que você vê {#start-with-what-you-see}

| | |
| --- | --- |
| A chamada nunca conecta | Confira primeiro a rota do servidor. A resposta dela tem o motivo. |
| `401` | A chave está errada ou desativada. Confira em [Chaves de API](/console/keys). |
| Funcionou uma vez e depois não | Crie uma nova sessão para cada chamada. Os dados de uma sessão funcionam uma vez. |
| O navegador não pede a câmera nem a tela | Use `https` ou `localhost`. Os navegadores não os oferecem em nenhum outro lugar. |
| O personagem não vê a câmera nem a tela | Confira a voz dele. Isso não funciona com uma [voz personalizada](/characters/custom-voice). |
| A chamada termina cedo | Ela atingiu `maxDuration`, que é de 5 minutos se você não mudar. |

## Veja o erro {#see-the-error}

Adicione `onError` à chamada. A última versão deste arquivo mostra como:

::sample choose-what-the-call-shows--components-calls-tsx

## Acompanhe o estado da chamada {#watch-the-calls-state}

Coloque isto dentro da chamada enquanto testa e tire antes de publicar.

::sample choose-what-the-call-shows--components-debuginfo-tsx

## Tente a menor chamada possível {#try-the-smallest-call}

Rode um dos [apps de exemplo](/characters/quickstart#run-the-sample-app) com a mesma chave. Se funcionar, compare com seu código. Se não, confira a chave, seus créditos e o navegador.

## Peça ajuda {#ask-for-help}

Envie isto com sua pergunta e deixe sua chave de fora:

- O navegador e a versão
- A versão de `@runwayml/avatars-react` ou `@runwayml/avatars`
- O erro do console do navegador
- O ID da sessão
- O que você fez logo antes de acontecer

Relate um problema nos pacotes [no GitHub](https://github.com/runwayml/avatars-sdk-react). Para sua conta, fale com o [suporte da Runway](https://help.runwayml.com/hc/en-us/requests/new).
