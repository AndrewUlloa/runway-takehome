---
outdated: true
title: Hunyuan 3D 3.1 Pro
summary: Objetos 3D a partir de texto ou de até 8 vistas.
type: model
makes: 3d
updated: 2026-12-30
related:
  - /guides/3d: Envie uma requisição e baixe o objeto
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `hunyuan_3d_3_1_pro`
Preço: A partir de US$ 0,38 por objeto
Criado por: Tencent
```

::playground

## O que faz {#what-it-does}

- [Texto para 3D](/guides/3d).
- [Imagens para 3D](/guides/3d).

Os materiais prontos para iluminação são ativados com `enablePbr`. Inclua uma vista frontal. As imagens têm de 128 a 5.000 pixels em cada lado e no máximo 8 MB.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 1.024 caracteres |
| Imagens | Até 8. Precisa de pelo menos uma. |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Saída {#output}

| | |
| --- | --- |
| Número de faces | 40.000 a 1.500.000 |
| Arquivo | GLB |

## Preço {#price}

| | |
| --- | --- |
| Qualquer objeto | 38 créditos por objeto, ou US$ 0,38 |
| Materiais prontos para iluminação | Mais 15 créditos |
| Mais de uma imagem | Mais 15 créditos |
| Número de faces escolhido por você | Mais 15 créditos |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Tencent. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-mesh--hunyuan_3d_3_1_pro

### A partir de imagens {#from-images}

::sample image-to-mesh--hunyuan_3d_3_1_pro

## Envie duas vistas {#send-two-views}

::sample mesh-from-two-views
