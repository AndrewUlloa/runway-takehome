---
title: Checklist de lançamento em produção
summary: Prepare a sua integração com o Runway Dev para produção. Confira a nossa checklist de segurança, desempenho e boas práticas antes do lançamento.
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: Limites de cada nível
  - /usage/autobilling: Nunca fique sem créditos
  - /errors/errors: Quais erros tentar de novo
---

Antes de entrar no ar, verifique com cuidado se está tudo em ordem. Esta é uma checklist de coisas em que você talvez não pense.

## 1. Gerencie o seu uso {#1-manage-your-usage}

### Suba de nível {#tier-up}

Os limites do projeto são definidos por [níveis](/usage/tiers). Se você testou pouco ou adicionou poucos créditos, o seu nível talvez não permita gerações suficientes por dia nem [gerações simultâneas](/usage/tiers#concurrency-limit) suficientes para atender à demanda dos usuários.

Para subir de nível, é preciso adicionar créditos e aguardar intervalos definidos (determinados pelo nível). Se você tem uma estimativa de quantas gerações vai criar, suba até um nível que permita esse volume por dia.

### Configure a cobrança automática {#set-up-autobilling}

Confirme que a cobrança automática está configurada no projeto. Ela garante que a integração não fique sem créditos de repente. Para configurá-la, cadastre uma forma de pagamento e informe o limite mínimo de saldo que dispara a recarga e a quantidade de créditos a adicionar.

Saiba mais na [documentação de cobrança automática](/usage/autobilling).

## 2. Teste a sua integração {#2-test-your-integration}

Confirme que testou a integração a fundo. Ela deve tolerar diferentes tipos de falha, como erros `429 Too Many Requests` (a integração atingiu o limite de taxa) e `503 Service Unavailable` (interrupção do serviço).

A lista completa de erros está na [nossa página de erros](/errors/errors).

### Confira a validação da integração {#check-your-integrations-validation}

Consulte também a [documentação da API](/api) para garantir que as entradas passadas sejam validadas. Por exemplo, um `promptImage` que referencie uma imagem grande demais ou um codec não aceito resulta em um erro `400 Bad Request`. Teste com entradas variadas para não deixar passar casos especiais.

Todas as URLs que você passar devem seguir as orientações da [documentação de entradas](/assets/inputs).

## 3. Proteja a sua integração {#3-secure-your-integration}

Manter a integração segura é importante para que a sua chave não seja usada indevidamente. Há alguns passos importantes para garantir isso.

Se descobrir que alguma chave foi armazenada de forma insegura, desative-a imediatamente na aba API Keys do portal do desenvolvedor.

### Garanta que a chave esteja armazenada com segurança {#ensure-your-key-is-stored-securely}

A chave de API nunca deve ficar escrita diretamente no código da aplicação. Carregue-a de um armazenamento seguro (como um gerenciador de segredos) ou de variáveis de ambiente definidas com segurança.

Verifique de novo se a chave não está no código, pois qualquer pessoa com acesso ao código-fonte (ou a uma cópia dele) poderia usá-la indevidamente. É fácil procurar a chave com `git grep`:

::sample find-a-leaked-key--git

Métodos recomendados para armazenar chaves:

* [HashiCorp Vault](https://www.hashicorp.com/products/vault)
* [AWS Secrets Manager](https://aws.amazon.com/secrets-manager/)
* [Google Cloud Secret Manager](https://cloud.google.com/secret-manager)
* [Azure Key Vault](https://azure.microsoft.com/en-us/services/key-vault/)
* [Variáveis de ambiente do Render](https://docs.render.com/configure-environment-variables)
* [Variáveis de configuração do Heroku](https://devcenter.heroku.com/articles/config-vars)

### Pare de compartilhar chaves {#stop-sharing-keys}

Crie quantas chaves de API precisar e revogue-as quando não forem mais necessárias. Se você tem um ambiente de staging, crie para ele uma chave separada da de produção. Se criar chaves para testes locais, cada desenvolvedor deve ter a sua.

Chaves compartilhadas entre pessoas ou ambientes devem ser desativadas e substituídas.

## 4. Monitore a sua integração {#4-monitor-your-integration}

Saber como a integração se comporta em produção é importante para diagnosticar problemas. Recomendamos medir algumas métricas:

1. **Taxa de erros da API**: alguns erros são esperados (como `404 Not Found` em solicitações idempotentes de exclusão de tarefas), mas confirme que não está recebendo erros em produção. Erros como `429 Too Many Requests` indicam que a integração foi temporariamente bloqueada após atingir um limite.
2. **Número de solicitações à API**: saiba quantas solicitações a integração faz por dia. Isso ajuda a entender quantos créditos você usa e quão perto está dos limites do seu nível.
3. **Número de tarefas limitadas**: é seguro tratar tarefas com status `THROTTLED` como se estivessem `PENDING`, mas um número alto delas pode indicar que a integração está perto do limite de gerações.

Para dividir o uso de créditos por equipe, ambiente ou campanha, adicione uma tag a cada solicitação e agrupe o relatório de uso por tag. Veja [Tags de requisição](/usage/request-tags).

### Confirme que está recebendo os e-mails {#ensure-youre-receiving-emails}

Você receberá e-mails sobre a integração no endereço usado no cadastro do portal do desenvolvedor. Confirme que esse endereço é monitorado e que os e-mails da Runway não vão para o spam. Você receberá mensagens sobre cobranças automáticas e falhas de cobrança: perder esses avisos pode deixar a integração sem créditos.

### Evite a suspensão da conta {#avoid-account-suspension}

A Runway [modera solicitações inseguras](/api-details/moderation). O excesso de solicitações moderadas leva à suspensão da conta.

Confirme que o caso de uso da integração não está nas [nossas categorias moderadas](/api-details/moderation#moderated-content-categories). Se necessário, implemente moderação de conteúdo antes de enviar solicitações à Runway.
