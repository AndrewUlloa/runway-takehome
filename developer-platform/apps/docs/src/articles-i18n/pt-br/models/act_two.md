---
outdated: true
title: Act-Two
summary: Move um personagem do jeito que uma pessoa se move no seu vídeo.
type: model
makes: video
added: 2025-07-21
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `act_two`
Preço: US$ 0,05 por segundo
Criado por: Runway
```

::playground

## O que faz {#what-it-does}

- [Copia uma atuação](/guides/video#move-a-character-with-your-own-acting) para um personagem em uma imagem ou um vídeo.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Personagem | Uma imagem ou um vídeo |
| Atuação | Um vídeo de uma pessoa |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |
| Tamanho do vídeo | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Tamanhos | `1280:720`, `720:1280`, `960:960`, `1104:832`, `832:1104`, `1584:672` |

## Preço {#price}

| | |
| --- | --- |
| Qualquer tamanho | 5 créditos por segundo, ou US$ 0,05 |
| Exemplo | Um vídeo de dez segundos usa 50 créditos, ou US$ 0,50 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Runway. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

::sample character-performance
