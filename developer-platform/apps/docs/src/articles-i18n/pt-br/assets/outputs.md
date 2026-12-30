---
title: Formatos de saída da API
summary: Entenda os formatos de saída e as respostas do Runway Dev. Saiba como lidar com vídeos, imagens e metadados gerados pelas solicitações de geração com IA.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: Saiba quando uma tarefa terminou
  - /guides/professional-outputs: Tenha ProRes, sequências de imagens e HDR
---

Depois que uma tarefa é concluída com sucesso, o endpoint `GET /v1/tasks/:id` retorna uma resposta como esta:

::sample finished-task

O membro `output` contém uma ou mais URLs com o resultado da geração.

Importante: essas URLs são temporárias e expiram de 24 a 48 horas após o acesso à API. Baixe os dados e salve-os no seu próprio armazenamento. Como as URLs expiram, não as exponha diretamente no seu produto.

## Vídeo em 4K do HappyWan Prime {#happywan-prime-4k-video}

O [HappyWan Prime em 4K](/models/happywan_prime#happywan-prime-4k-output) retorna o MP4 HEVC (H.265) original de 10 bits, tanto em SDR quanto em HDR. Baixe o arquivo de `output` para preservar os metadados de cor. Nenhuma tarefa de conversão é necessária. Não há opção de MOV em 4K.

A profundidade de bits, sozinha, não identifica HDR. Confira os metadados de cor do arquivo e use um player compatível com HEVC e uma tela HDR para avaliar a saída HDR. A prévia no navegador pode não reproduzir toda a faixa. Com `auto_4k`, leia as dimensões no arquivo retornado em vez de supor `3840:2160`.

## Malhas 3D {#3d-meshes}

Trellis 2 (`trellis_2`), Tripo H3.1 (`tripo3d_h3_1`) e Hunyuan 3D 3.1 Pro (`hunyuan_3d_3_1_pro`) retornam uma malha GLB no array `output` da tarefa concluída. Baixe o GLB para o seu próprio armazenamento, seguindo as orientações de expiração acima.

O Trellis gera malhas texturizadas. Tripo e Hunyuan podem gerar malhas texturizadas ou geometria sem texturas, conforme as configurações da solicitação. Esses endpoints não oferecem OBJ, FBX nem seletor `outputFormat`. Veja [Geração de malhas 3D](/guides/models#3d-mesh-generation).
