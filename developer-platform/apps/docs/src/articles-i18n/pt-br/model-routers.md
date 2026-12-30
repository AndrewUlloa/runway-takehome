---
title: Model Routers
summary: Encaminhe automaticamente as solicitações de geração ao modelo certo em vídeo, imagem e áudio. Defina uma vez a preferência de otimização e um teto de preço e depois chame um endpoint por modalidade, sem fixar um modelo no código.
type: concept
updated: 2026-12-30
related:
  - /guides/models: Todos os modelos que um router pode escolher
  - /guides/choose-a-model: Escolha você mesmo
  - /recipes: Receba um anúncio pronto com uma chamada
---

Em vez de criar a integração em torno de um único modelo, crie um **Model Router** e deixe a plataforma escolher o melhor modelo conforme as suas preferências. Você define o que "melhor" significa para o seu caso de uso (custo, latência ou qualidade), e o roteador escolhe o modelo certo a cada solicitação.

Quando novos modelos são lançados, o roteamento acompanha essas preferências automaticamente, e você aproveita os modelos mais recentes sem mexer na integração.

## O que é {#what-it-is}

Um Model Router é uma configuração nomeada e reutilizável, criada no [portal do desenvolvedor](/console/keys), que reúne as preferências de roteamento da sua integração. Cada roteador recebe um ID de configuração estável, que você passa nas solicitações. Assim, a integração aponta para a sua *preferência*, e não para um modelo específico.

Você pode criar quantos roteadores precisar, um para cada caso de uso. Um app criativo pode ter um roteador **Draft** ajustado para latência e outro **Final Export** ajustado para qualidade, cada um chamado pelo próprio ID e otimizado para o que aquela parte do app precisa.

A mesma configuração serve para vídeo, imagem e áudio: a modalidade é definida pelo endpoint de geração chamado (`/v1/generate/video`, `/v1/generate/image` ou `/v1/generate/audio`).

Os endpoints de roteador usam valores de `aspectRatio` independentes do modelo, como `16:9`. Os endpoints diretos usam valores de `ratio` específicos do modelo, como `1280:720`. Esses valores não são intercambiáveis. Veja [Como gerar com um Model Router](/model-routers/generating) para solicitações roteadas e a [referência da API](/api.md) para o esquema exato.

## Como funciona {#how-it-works}

Um Model Router resolve cada solicitação em duas etapas. Primeiro, reduz o catálogo aos modelos que *poderiam* atendê-la: os que você habilitou, que têm os recursos exigidos e que ficam abaixo do teto de preço definido para a modalidade. Depois, escolhe o melhor dos restantes conforme a sua preferência de custo, latência ou qualidade.

A resposta JSON informa qual modelo foi executado e quanto custou. Se nenhum modelo atender à solicitação conforme a configuração, ela falhará com um [erro de nenhum modelo elegível](/model-routers/generating#no-eligible-model).

## Quando usar um {#when-to-use-one}

Use um Model Router quando quiser que a plataforma escolha o modelo e mantenha essa escolha com base nas suas prioridades. Use um [modelo base](/guides/models) diretamente quando o caso de uso deva sempre rodar em um modelo específico.

| | |
| --- | --- |
| Previsibilidade de custos | Defina um gasto máximo por geração para que nenhuma solicitação ultrapasse o orçamento daquele caso de uso. |
| Menos manutenção da integração | Configure um roteador uma vez e chame-o pelo ID. Não é preciso atualizar a integração a cada novo modelo ou mudança de preço. |
| Decisões transparentes | Toda resposta informa qual modelo foi executado e quanto custou, para você conferir se o roteador se comporta como foi configurado. |
| Acesso automático a novos modelos | Modelos recém-lançados se tornam elegíveis automaticamente (se você quiser), e o roteamento melhora sem mudanças no código. |

## Primeiros passos {#get-started}

- [Configure um Model Router](/model-routers/configuration): crie uma configuração de roteador no portal do desenvolvedor e obtenha um ID de configuração.
- [Gere com um roteador](/model-routers/generating): chame o endpoint de vídeo, imagem ou áudio com um ID de configuração, leia a resposta e valide o roteamento com uma simulação HTTP.
- [Como usar a API](/guides/using-the-api): como as tarefas funcionam em toda a API — envie uma solicitação, consulte o status e obtenha a saída.
