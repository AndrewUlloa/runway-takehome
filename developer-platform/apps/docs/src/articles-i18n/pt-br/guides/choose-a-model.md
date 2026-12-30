---
title: Escolher um modelo
summary: Comece pelo que você quer criar e depois compare duração, som e preço.
type: guide
updated: 2026-12-30
related:
  - /guides/models: Todos os modelos, seus limites e seu preço
  - /model-routers: Deixe a Runway escolher o modelo de cada requisição
  - /guides/pricing: Quanto custa cada segundo, imagem ou palavra
---

## Escolha pelo trabalho {#pick-by-the-job}

| Você quer | Comece com | Por quê |
| --- | --- | --- |
| Criar um vídeo a partir de texto ou imagem | [Gen-4.5](/models/gen4.5) | Modelo da própria Runway, de 2 a 10 segundos |
| Testar ideias gastando pouco | [Gen-4 Turbo](/models/gen4_turbo) | US$ 0,05 por segundo. Precisa de uma imagem inicial. |
| Mudar um vídeo que você já tem | [Aleph 2.0](/models/aleph2) | Edita um clipe a partir de um prompt |
| Criar vídeo com som | [Seedance 2.5](/models/seedance2_5) | Som, referências e 4K |
| Mover um personagem com a sua atuação | [Act-Two](/models/act_two) | Copia uma atuação gravada |
| Criar uma imagem | [Gen-4 Image](/models/gen4_image) | O modelo de imagem da Runway, guiado por imagens de referência |
| Criar fala | [Eleven v4](/models/eleven_v4) | Fala expressiva que segue indicações como [laughs] |
| Criar um objeto 3D | [Trellis 2](/models/trellis_2) | Uma malha com texturas a partir de uma imagem |

## Compare os detalhes {#compare-the-details}

Cada modelo tem sua página. Antes de escolher, confira quatro coisas:

- **Duração e tamanho.** Os valores permitidos mudam conforme o modelo. Uma duração que funciona em um pode falhar em outro.
- **Entradas.** Alguns modelos precisam de uma imagem. Outros também aceitam vídeo, som ou várias referências.
- **Preço.** O vídeo é cobrado por segundo, e tamanhos maiores custam mais. Alguns modelos têm um valor mínimo.
- **Regras de uso.** Alguns fornecedores têm regras próprias. Veja [Regras de uso por modelo](/policies/usage-rules).

## Teste antes de decidir {#test-before-you-decide}

1. Teste o mesmo prompt em dois ou três modelos no [playground](/playground). Você não precisa de chave.
2. Copie a requisição como código e execute com uma duração curta.
3. Confira os créditos usados antes de aumentar a duração ou o tamanho.

> [!INFO] Prefere não escolher?
> Um [Model Router](/model-routers) escolhe um modelo para cada requisição entre os que você permite, dentro do preço que você define.
