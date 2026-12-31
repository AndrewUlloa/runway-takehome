---
title: Modelos de IA disponíveis
summary: Conheça os modelos de IA disponíveis no Runway Dev: o Gen-4.5 e modelos de outros laboratórios de ponta para criar vídeos e imagens nas suas aplicações.
type: reference
updated: 2026-12-30
related:
  - /guides/choose-a-model: Comece pelo que você quer criar
  - /guides/pricing: Todos os preços em um só lugar
  - /model-routers: Deixe a Runway escolher a cada requisição
---

A API aceita os modelos abaixo. Veja os custos por modelo em [preços](/guides/pricing). [Crie uma conta](/sign-up) para começar a criar no Runway Dev.

HDR, formatos de pipeline e upscale de um vídeo existente são tratados em [Saídas profissionais](/guides/professional-outputs).

> [!NOTE] Prefere não escolher o modelo por conta própria?
> Use um [Model Router](/model-routers) para encaminhar automaticamente cada solicitação ao melhor modelo disponível conforme as suas preferências de custo, latência ou qualidade. Sem custo adicional.

::models

## Geração de malhas 3D {#3d-mesh-generation}

Trellis 2 (`trellis_2`), Tripo H3.1 (`tripo3d_h3_1`), Tripo H3.5 (`tripo3d_h3_5`) e Hunyuan 3D 3.1 Pro (`hunyuan_3d_3_1_pro`) geram malhas GLB. Envie uma solicitação, consulte `GET /v1/tasks/:id` até concluir e baixe a malha em `output`. Veja os [requisitos de entrada 3D](/assets/inputs#3d-mesh-inputs), o [tratamento de saídas](/assets/outputs#3d-meshes) e os [preços](/guides/pricing#3d-generation-pricing).

| Modelo | Texto para malha | Imagem para malha |
| - | - | - |
| Trellis 2 | Não compatível | Um `imageUri` |
| Tripo H3.1 | `promptText`, até 1.024 caracteres | 1–4 `referenceImages` |
| Tripo H3.5 | `promptText`, até 1.024 caracteres | 1–4 `referenceImages` |
| Hunyuan 3D 3.1 Pro | `promptText`, até 1.024 caracteres | 1–8 `referenceImages` |

Use `POST /v1/text_to_mesh` para texto ou `POST /v1/image_to_mesh` para imagens. Não combine um prompt de texto com imagens de referência.

Por exemplo, envie este corpo para `POST /v1/image_to_mesh` com o Trellis 2:

::sample trellis-mesh

O Trellis 2 aceita `resolution` de 512, 1024 (padrão) ou 1536, e `textureSize` de 1024, 2048 (padrão) ou 4096. Eles controlam a geometria e as texturas, não as dimensões de uma imagem de saída. `decimationTarget` vai de 5.000 a 2.000.000 (padrão 500.000), e `remesh` tem `true` como padrão.

Para o Tripo ou o Hunyuan, use `referenceImages`:

::sample mesh-from-two-views

O Tripo H3.1 aceita texturas e materiais PBR opcionais (ambos ativados por padrão), qualidade de textura e geometria `standard` ou `detailed` (padrão `standard` nas duas) e um `faceLimit` opcional de 1.000 a 1.500.000 na geometria padrão ou 2.000.000 na detalhada. Para gerar geometria sem texturas, defina `texture` e `pbr` como `false`.

O Tripo H3.5 aceita as mesmas opções, com três diferenças. `textureQuality` também aceita `extreme`. `faceLimit` vai até 2.000.000 na geometria padrão ou 5.000.000 na detalhada. `upscale` (padrão `false`) amplia, antes da geração, as imagens de referência ou a imagem intermediária gerada a partir de um prompt de texto. As duas versões aceitam `autoSize` e, em imagem para malha, `textureAlignment` (`original_image` ou `geometry`) e `orientation` (`default` ou `align_image`).

O Hunyuan aceita `generateType: "Normal"` (com textura, o padrão) ou `"Geometry"` (sem textura). `enablePbr` tem `false` como padrão e exige `Normal`. `faceCount` vai de 40.000 a 1.500.000 (padrão 500.000).
