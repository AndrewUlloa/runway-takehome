---
title: Como configurar um Model Router
summary: Crie e gerencie configurações de Model Router no portal do desenvolvedor da Runway. Defina a preferência de otimização, escolha os modelos elegíveis e os tetos de preço por modalidade e depois use o ID da configuração nas chamadas à API.
type: guide
updated: 2026-12-30
related:
  - /model-routers/generating: Use o router
  - /guides/pricing: Quanto cada modelo custa
  - /usage/organizations-and-roles: Quem pode criar routers
---

Uma configuração de Model Router é um conjunto nomeado e reutilizável de preferências de roteamento para um caso de uso. Você a cria uma vez no [portal do desenvolvedor](/console/keys) e a referencia pelo ID nas solicitações de geração, sem repetir as preferências a cada chamada.

## Crie uma configuração {#create-a-configuration}

No portal do desenvolvedor, abra **Model Routers** e escolha **New config**. Uma configuração tem as seguintes opções:

### ID, nome e descrição da configuração {#config-id-name-and-description}

Defina um **ID de configuração**: um identificador curto e imutável (um slug próprio para URLs, como `preview-fast`) que você passa nas solicitações de geração para aplicar a configuração. Ele é definido na criação e não pode ser alterado depois.

Você também dá à configuração um **nome** amigável (obrigatório) para identificá-la depois, como `Preview` ou `Final Export`, e, se quiser, uma **descrição**.

### Modelos elegíveis {#eligible-models}

Por padrão, todos os modelos de vídeo, imagem e áudio ficam disponíveis para o roteador, e modelos recém-lançados se tornam elegíveis automaticamente. Se preferir restringir o conjunto, há dois modos:

* **Lista de permissão** — só os modelos listados são elegíveis, e novos modelos nunca são adicionados automaticamente. Use quando precisar de um conjunto fixo e fechado.
* **Lista de bloqueio** — todos os modelos são elegíveis, exceto os listados. Novos modelos são incluídos automaticamente ao serem lançados. Use para excluir modelos específicos sem perder o acesso automático aos novos.

Os modelos são identificados pelo nome (por exemplo, `seedance2_5`, `gpt_image_2` ou `seed_audio`). As listas podem misturar modalidades; ao gerar, o roteador só considera os modelos compatíveis com o endpoint chamado. Veja [Como gerar com um Model Router](/model-routers/generating).

### Preferência de otimização {#optimization-preference}

Escolha a única dimensão que o roteador deve otimizar entre os modelos elegíveis:

* **Custo** — prefere o modelo elegível mais barato.
* **Latência** — prefere o modelo elegível mais rápido.
* **Qualidade** — prefere o modelo elegível de maior qualidade.

O roteador só aplica essa preferência depois de filtrar os modelos que podem atender à solicitação, então sempre escolhe entre os que já cumprem as outras restrições.

### Máximo de créditos por geração {#maximum-credits-per-generation}

Se quiser, defina um limite de créditos por geração. Os limites são **por modalidade** (vídeo, imagem e áudio têm cada um o próprio teto), então uma única configuração pode ter um orçamento diferente para cada tipo de geração.

Qualquer modelo cujo custo estimado para a solicitação ultrapasse o teto da modalidade é excluído antes de aplicar a preferência. Se nenhum modelo dentro do teto puder atender à solicitação, ela é rejeitada com um erro explícito: veja [nenhum modelo elegível](/model-routers/generating#no-eligible-model).

Deixe uma modalidade sem valor para não aplicar restrição de preço a ela. Os créditos são a mesma unidade usada no resto da API; veja as tarifas por modelo em [Preços](/guides/pricing).

> [!NOTE] Dica
> O máximo de créditos por geração é um teto rígido que nenhum modelo pode ultrapassar naquela modalidade. Ele é independente da preferência **Custo**, que só influencia qual modelo elegível vence entre os que já estão abaixo do teto.

## Salve e use uma configuração {#save-and-reference-a-configuration}

Depois de salva, a configuração é aplicada ao passar o ID dela nas solicitações de geração. Você pode criá-la com todos os valores padrão e editá-la depois. Para rotear solicitações com uma configuração, veja [Como gerar com um Model Router](/model-routers/generating).

## Gerencie configurações {#manage-configurations}

Gerencie as configurações na seção Model Routers do portal do desenvolvedor:

* **Editar** — atualize o nome, a descrição ou as opções. Editar as opções acrescenta uma nova versão; as mudanças valem para solicitações feitas depois da edição, nunca retroativamente. O ID da configuração é fixo e não pode ser alterado.
* **Excluir** — remova uma configuração. Uma configuração excluída não pode mais ser usada para gerar, e qualquer solicitação que use o ID dela falhará.

Se preferir gerenciar as configurações por código, as mesmas ações de criar, atualizar e excluir estão disponíveis na [API do Model Router](/api) e nos [SDKs da Runway](/api-details/sdks).

> [!WARNING] Cuidado
> Excluir uma configuração é permanente e tem efeito imediato. Qualquer integração que ainda use esse ID, inclusive as que talvez não sejam suas, começará a falhar. Se só quiser pausar uma configuração, pare de usá-la em vez de excluí-la.
