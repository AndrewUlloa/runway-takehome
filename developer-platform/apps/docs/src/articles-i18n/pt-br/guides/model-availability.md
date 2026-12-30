---
title: Disponibilidade dos modelos
summary: Um modelo pode ser novo, estar prestes a sair, já ter saído ou estar desativado pelo administrador. A página dele informa qual é o caso.
type: concept
updated: 2026-12-30
related:
  - /guides/models: Todos os modelos que você pode usar
  - /model-routers: Troque de modelo sem mudar o código
  - /changelog: Modelos novos e encerrados
---

## O que cada estado significa {#what-each-state-means}

| | |
| --- | --- |
| Disponível | As requisições funcionam |
| Em encerramento | As requisições funcionam até a data informada na página |
| Encerrado | As requisições falham |
| Desativado | O modelo funciona, mas não para sua organização |

## Em encerramento {#retiring}

Quando a Runway define uma data, a página do modelo mostra um aviso como este. Nenhum modelo tem data no momento.

> [!WARNING] Exemplo: este modelo será encerrado em [data]
> Depois dessa data, as requisições a ele falham. O aviso diz para qual modelo mudar.

1. Leia a página do novo modelo. O preço e os limites podem ser diferentes.
2. Procure o ID do modelo antigo no código e nas configurações.
3. Envie as mesmas requisições aos dois e compare os resultados.
4. Mude seu app no ar antes da data.

## Desativado {#retired}

As requisições falham assim que um modelo é encerrado. A página continua no ar, para que links antigos funcionem e você veja o que o substituiu.

| | |
| --- | --- |
| [Gen-4 Aleph](/models/gen4_aleph) | Encerrado em 30 de julho de 2026. Use o Aleph 2.0. |
| [Gen-3 Alpha Turbo](/models/gen3a_turbo) | Encerrado em 30 de julho de 2026. Use o Gen-4.5 ou o Gen-4 Turbo. |

## Desativado pelo seu administrador {#turned-off-by-your-admin}

Uma organização pode escolher quais modelos seus projetos usam. Este controle é uma proposta. Se um modelo estivesse desativado para você, a página dele diria:

> [!INFO] Exemplo: seu administrador desativou este modelo
> Você pode ler sobre ele, mas as requisições da sua organização falham. Fale com um administrador se precisar dele.

A lista de modelos também o marcaria. Estes modelos são fictícios:

::restricted

[Veja quem pode mudar isso](/usage/organizations-and-roles).

## Evite surpresas {#avoid-surprises}

- Guarde o ID do modelo em uma configuração, para mudá-lo sem publicar uma nova versão.
- Acompanhe o [registro de mudanças](/changelog), onde modelos novos e encerrados são anunciados.
- Use um [Model Router](/model-routers) se não precisar de um modelo exato.
