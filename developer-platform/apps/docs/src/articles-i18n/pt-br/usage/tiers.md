---
outdated: true
title: Níveis de uso
summary: Seu nível define quantas tarefas rodam ao mesmo tempo, quantas você pode criar por dia e quanto pode gastar.
type: reference
updated: 2026-12-30
related:
  - /guides/limits: O que fazer ao atingir um limite
  - /usage/autobilling: Como o limite de gastos afeta os pagamentos automáticos
  - /guides/enterprise: Vá além do nível mais alto
---

## Como funcionam os níveis {#how-tiers-work}

Sua organização tem um nível, e os projetos dela dividem os limites. O nível sobe sozinho, sem espera, assim que você compra créditos suficientes. Os limites valem para cada modelo separadamente. No Nível 3, você pode rodar cinco vídeos do Gen-4.5 e cinco do Veo 3.1 ao mesmo tempo.

> [!NOTE] Proposta
> Hoje, cada projeto tem seu próprio nível, créditos e limites.

| Nível | Total de créditos comprados | Máximo que você pode gastar em 30 dias |
| --- | --- | --- |
| Nível 1 | Onde você começa | US$ 100 |
| Nível 2 | US$ 50 | US$ 500 |
| Nível 3 | US$ 100 | US$ 2.000 |
| Nível 4 | US$ 1.000 | US$ 20.000 |
| Nível 5 | US$ 5.000 | US$ 100.000 |

## Tarefas simultâneas, para cada modelo {#tasks-at-once-for-each-model}

| Tipo de modelo | Nível 1 | Nível 2 | Nível 3 | Nível 4 | Nível 5 |
| --- | --- | --- | --- | --- | --- |
| Vídeo e Characters | 1 | 3 | 5 | 10 | 20 |
| Imagem | 2 | 3 | 5 | 10 | 20 |
| Upscale | 2 | 3 | 5 | 10 | 20 |
| Áudio | 1 | 3 | 5 | 10 | 20 |
| Fala e música | 1 | 3 | 5 | 10 | 20 |
| 3D | 1 | 3 | 5 | 10 | 20 |

As tarefas excedentes esperam com o status `THROTTLED`. Quando a Runway está muito ocupada, podem rodar menos do que isso. Se você depende desse número, pergunte sobre um número garantido.

## Gerações em 24 horas, para cada modelo {#generations-in-24-hours-for-each-model}

| Tipo de modelo | Nível 1 | Nível 2 | Nível 3 | Nível 4 | Nível 5 |
| --- | --- | --- | --- | --- | --- |
| Vídeo | 50 | 500 | 1.000 | 5.000 | 25.000 |
| Imagem | 200 | 1.000 | 2.000 | 10.000 | 30.000 |
| Upscale | 200 | 1.000 | 2.000 | 10.000 | 30.000 |
| Áudio | 50 | 500 | 1.000 | 5.000 | 25.000 |
| Fala e música | 50 | 1.000 | 2.000 | 10.000 | 30.000 |
| 3D | 50 | 500 | 1.000 | 5.000 | 25.000 |

Acima desse número, uma nova requisição recebe um `429`. A contagem cobre as últimas 24 horas, então ela cai aos poucos, e não à meia-noite.

## Qual linha cada modelo usa {#which-row-a-model-uses}

- **Upscale** cobre [Ruby](/models/ruby), [Enhance Frame Rate](/models/enhance_frame_rate) e os upscalers Magnific.
- **Fala e música** cobre os modelos Eleven, Fish Audio e ACE Music.
- Todos os tamanhos de um modelo dividem a mesma contagem. Um vídeo 4K do [Seedance 2.5](/models/seedance2_5), [Seedance 2.6](/models/seedance2_6) ou [HappyWan Prime](/models/happywan_prime) conta como um de 720p.

Não há limite de requisições por minuto.

## Peça mais {#ask-for-more}

Envie um pedido de exceção na sua página de uso. Um [plano Enterprise](/guides/enterprise) também pode garantir quantas tarefas rodam ao mesmo tempo.
