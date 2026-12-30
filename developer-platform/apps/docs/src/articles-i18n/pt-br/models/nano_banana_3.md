---
title: Nano Banana 3
summary: Geração e edição de imagens com raciocínio ajustável e até 14 referências, de 1K a 8K.
type: model
makes: image
added: 2026-12-08
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `nano_banana_3`
Preço: A partir de US$ 0,04 por imagem
Criado por: Google
```

::playground

## Edição com máscara, fundos e designs SVG do Nano Banana 3 {#nano-banana-3-mask-edits-backgrounds-and-svg-designs}

O Nano Banana 3 (`nano_banana_3`) retorna imagens PNG. Em `POST /v1/text_to_image`, ele também aceita:

- **`maskUri`** para editar parte de uma imagem. Envie exatamente uma imagem de referência e uma máscara do mesmo tamanho: as áreas brancas (ou pintadas, em uma máscara transparente) são editadas e as pretas são mantidas. A máscara precisa ter as duas. Deixe `ratio` de fora: a edição com máscara mantém o formato da imagem e renderiza em 1K.
- **`background`**: `transparent` retorna um PNG com canal alfa e `opaque`, um fundo sólido. Deixe de fora para o modelo decidir.
- **`outputFormat: "svg"`** para um design editável. Texto e formas voltam como elementos SVG e as partes ilustradas são imagens incorporadas, então dá para mudar o design em um editor vetorial. Cada requisição gera um design em um `ratio` de 1K ou 2K, escolhe o próprio fundo e não pode ser combinada com `maskUri`.

::sample nano-banana-mask

::sample nano-banana-svg

Consulte os [preços](/guides/pricing#image-generation-pricing).

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 45.000 caracteres |
| Imagens de referência | Até 14 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `832:1248`, `1248:832`, `864:1152`, `1152:864`, `895:1120`, `1120:895`, `756:1344`, `1344:756`, `1493:640`, `512:2048`, `2048:512`, `352:2816`, `2816:352` |
| 2K | `2048:2048`, `1664:2496`, `2496:1664`, `1752:2336`, `2336:1752`, `1817:2272`, `2272:1817`, `1530:2720`, `2720:1530`, `3061:1312`, `1024:4096`, `4096:1024`, `704:5632`, `5632:704` |
| 4K | `4096:4096`, `3328:4992`, `4992:3328`, `3504:4672`, `4672:3504`, `3634:4544`, `4544:3634`, `3060:5440`, `5440:3060`, `6122:2624`, `2048:8192`, `8192:2048`, `1408:11264`, `11264:1408` |
| 8K | `8192:8192`, `6656:9984`, `9984:6656`, `7008:9344`, `9344:7008`, `7268:9088`, `9088:7268`, `6120:10880`, `10880:6120`, `12244:5248`, `4096:16384`, `16384:4096`, `2816:22528`, `22528:2816` |
| Imagens por requisição | De 1 a 4 |
| Arquivos | PNG, SVG |

## Preço {#price}

| | |
| --- | --- |
| 1K | 4 créditos por imagem, ou US$ 0,04 |
| 2K | 6 créditos por imagem, ou US$ 0,06 |
| 4K | 12 créditos por imagem, ou US$ 0,12 |
| 8K | 35 créditos por imagem, ou US$ 0,35 |
| Edite com uma máscara | 4 créditos por imagem, ou US$ 0,04 |
| Design SVG | 24 créditos por design |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Google. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A Google tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

::sample text-to-image--nano_banana_3
