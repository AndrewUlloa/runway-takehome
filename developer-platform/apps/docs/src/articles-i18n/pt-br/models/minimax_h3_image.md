---
outdated: true
title: MiniMax H3 Image
summary: Imagens em até 4K, com até 16 referências.
type: model
makes: image
added: 2026-11-20
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `minimax_h3_image`
Preço: A partir de US$ 0,03 por imagem
Criado por: MiniMax
```

::playground

## O que faz {#what-it-does}

- [Imagens](/guides/image) a partir de um prompt, com ou sem referências.

O preço sobe com o número de referências. No prompt, chame-as de image 1, image 2 e assim por diante.

Cada referência precisa ter pelo menos 128 pixels em cada lado. Defina `highspeed` como `true` para um resultado mais rápido.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 32.000 caracteres |
| Imagens de referência | Até 16 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `1152:928`, `928:1152`, `1184:896`, `896:1184`, `1248:832`, `832:1248`, `1376:768`, `768:1376`, `1440:736`, `736:1440`, `1568:672`, `672:1568`, `1760:576`, `576:1760` |
| 2K | `2048:2048`, `2304:1824`, `1824:2304`, `2368:1760`, `1760:2368`, `2496:1664`, `1664:2496`, `2720:1536`, `1536:2720`, `2912:1440`, `1440:2912`, `3136:1344`, `1344:3136`, `3552:1184`, `1184:3552` |
| 4K | `4096:4096`, `4576:3648`, `3648:4576`, `4736:3552`, `3552:4736`, `5024:3360`, `3360:5024`, `5472:3072`, `3072:5472`, `5792:2912`, `2912:5792`, `6272:2688`, `2688:6272`, `7104:2368`, `2368:7104` |
| Escolhido para você | `auto_1k`, `auto_2k`, `auto_4k` |
| Imagens por requisição | 1 a 10 |

## Preço {#price}

| | |
| --- | --- |
| 1K | 3 a 14 créditos por imagem |
| 2K | 3 a 15 créditos por imagem |
| 4K | 7 a 18 créditos por imagem |
| Com highspeed | 4 a 18 créditos por imagem, ou 14 a 27 em 4K |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | MiniMax. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

::sample text-to-image--minimax_h3_image
