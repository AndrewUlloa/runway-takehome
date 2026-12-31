---
title: Configuração da API
summary: Configure o Runway Dev para a sua aplicação. Siga o nosso guia de autenticação, ambientes e configuração inicial da integração.
type: guide
updated: 2026-12-30
related:
  - /guides/quickstart: Crie seu primeiro vídeo
  - /guides/api-keys: Guardar, trocar e desativar chaves
  - /usage/organizations-and-roles: Decida quem pode fazer o quê
---

A Runway oferece os modelos de vídeo generativo mais avançados. Você pode começar a usá-los na sua aplicação em poucos passos.

## Configure um projeto {#set-up-a-project}

Primeiro, crie uma conta no [portal do desenvolvedor](/console/keys). Depois do cadastro, aparecerá a opção de criar um projeto. Um projeto corresponde à sua integração e contém recursos como chaves de API e configurações.

### Crie uma chave {#create-a-key}

Depois de criar o projeto, abra a aba API Keys. Crie uma chave e dê a ela um nome descritivo, como "Testes do Matt", para poder revogá-la depois, se necessário. Criar e desativar chaves exige a função Admin ou Developer: veja [Projetos e funções](/usage/organizations-and-roles).

A chave será mostrada uma única vez: copie-a imediatamente para um local seguro, como um gerenciador de senhas. Nunca mais mostraremos a chave em texto simples; se perdê-la, você precisará desativá-la e criar outra.

Remover um usuário do projeto não revoga o acesso dele por chave de API. Como as chaves pertencem ao projeto (não ao usuário), é preciso desativá-las separadamente para cortar o acesso por completo.

### Adicionar créditos {#add-credits}

Antes de usar a API, é preciso adicionar créditos ao projeto. Eles pagam os recursos de computação usados pelos modelos. Acesse a aba Billing no portal do desenvolvedor para adicionar créditos. É necessário um pagamento mínimo de US$ 10 (a US$ 0,01 por crédito) para começar. Adicionar créditos exige a função Admin ou Billing admin.

## Comece a sua integração {#start-your-integration}

Agora que você tem um projeto e uma chave, pode começar a criar no Runway Dev.

### Como usar a sua chave de API {#using-your-api-key}

Ao fazer solicitações à API, você precisa incluir a chave nos cabeçalhos. Os nossos SDKs a adicionam automaticamente se ela estiver na variável de ambiente `RUNWAYML_API_SECRET`. Para testes, você pode exportá-la no shell assim:

::sample set-the-key-as-a-variable--macos-and-linux

::sample set-the-key-as-a-variable--windows

Em um ambiente de produção, não escreva a chave diretamente assim. Carregue-a com segurança em variáveis de ambiente usando um gerenciador de segredos ou ferramenta semelhante.
