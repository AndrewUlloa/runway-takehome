---
outdated: true
title: Salve suas saídas
summary: Os links para arquivos prontos param de funcionar após 24 a 48 horas. Baixe cada arquivo assim que a tarefa terminar com sucesso.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: Saiba quando uma tarefa terminou
  - /guides/professional-outputs: Tenha ProRes, sequências de imagens e HDR
---

## Onde está o arquivo {#where-the-file-is}

Quando uma tarefa termina com sucesso, `output` traz um ou mais links.

::sample finished-task

Cada link funciona sozinho, sem chave. Por isso também você não deve mostrá-lo aos seus usuários: ele para de funcionar e, até lá, qualquer pessoa que o tenha pode abri-lo.

## Salve no seu próprio armazenamento {#save-it-to-your-own-storage}

1. Baixe todos os links de `output` quando o status virar `SUCCEEDED`.
2. Guarde o arquivo no seu próprio bucket, com o ID da tarefa no nome.
3. Sirva a sua cópia aos usuários.

Se um link expirou, consulte a tarefa de novo pelo ID para receber outro. Não conte com isso como armazenamento.

## O que você recebe {#what-you-get}

| | |
| --- | --- |
| Vídeo | Um MP4, a menos que você peça um [formato profissional](/guides/professional-outputs) |
| Imagem | Um link para cada imagem. Modelos de camadas retornam um para cada camada. |
| Fala, música e som | Um arquivo de áudio |
| 3D | Um arquivo GLB |

## 4K com o HappyWan Prime {#4k-from-happywan-prime}

O [HappyWan Prime](/models/happywan_prime) retorna um arquivo HEVC de 10 bits em 4K, tanto para vídeo padrão quanto para HDR. Guarde o arquivo original, porque a conversão pode perder dados de cor. Leia o tamanho no próprio arquivo quando usar `auto_4k`. Para avaliar o HDR, use um player e uma tela compatíveis.

## Arquivos 3D {#3d-files}

O [Trellis 2](/models/trellis_2) sempre adiciona texturas. O [Tripo H3.1](/models/tripo3d_h3_1) e o [Hunyuan 3D 3.1 Pro](/models/hunyuan_3d_3_1_pro) também podem retornar só a forma. Não há opção de OBJ ou FBX, então converta o GLB se precisar de um.
