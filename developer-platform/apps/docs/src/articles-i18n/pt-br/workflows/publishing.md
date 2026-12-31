---
title: Como publicar um Workflow
summary: Vincule um workspace do app da Runway ao projeto do Runway Dev, publique um Workflow como endpoint e encontre o ID da versão e os IDs dos nós de entrada no portal do desenvolvedor.
type: guide
updated: 2026-12-30
related:
  - /workflows/running: Rode o que você publicou
  - /usage/organizations-and-roles: Quem pode vincular um workspace
---

Os Workflows são criados no [app da Runway](https://app.runwayml.com/workflows) e publicados em um projeto do Runway Dev. Para publicar, é preciso vincular uma única vez um workspace do app da Runway ao projeto.

## Vincule um workspace do app da Runway {#link-a-runway-app-workspace}

Um workspace pode ser vinculado a um projeto do Runway Dev. O vínculo exige um administrador de cada lado: um do projeto cria o código, e um do workspace o usa.

1. No [portal do desenvolvedor](/console/keys), abra **Manage** e depois **Connections**. Em **Link Runway app account**, escolha **Get started** (ou **Link a new workspace**, se já houver um vinculado) e copie o código de uso único. Ele expira após seis horas.
2. No app da Runway, abra **Workspace Settings**, escolha **Link** em **Developer account** e cole o código. Nos planos Enterprise, faça o vínculo em **Organization Settings**; veja [Como vincular as contas de desenvolvedor e do app web](https://help.runwayml.com/hc/en-us/articles/50682640721555-Linking-Developer-and-Web-App-accounts).

Com as contas vinculadas, Editors e Admins do workspace podem publicar Workflows no projeto. Execute-os com uma chave de API desse projeto.

## Publique um endpoint {#publish-an-endpoint}

Crie e teste o Workflow no app da Runway; veja [Introdução aos Workflows](https://help.runwayml.com/hc/en-us/articles/45763528999699-Introduction-to-Workflows). Depois escolha **Publish**, em seguida **Publish new endpoint**, e selecione quais entradas e saídas o endpoint expõe. Só as saídas expostas aparecem no `output` de uma execução. Se a publicação falhar porque o Workflow usa arquivos de outro workspace, clone-o para o seu próprio workspace e publique o clone.

Ocultar uma entrada só a remove do formulário do portal do desenvolvedor. O valor dela ainda pode ser lido em `GET /v1/workflows/{id}` e definido em uma solicitação.

## Encontre-o no portal do desenvolvedor {#find-it-in-the-developer-portal}

Abra **Workflows** no portal do desenvolvedor. Cada Workflow lista as versões publicadas por **Endpoint ID**. A página de uma versão mostra o rótulo e o **ID do nó** de cada entrada exposta, um formulário para executar a versão com entradas de teste e **Get code**, com exemplos em cURL, Node.js e Python. As solicitações indicam as entradas pelo ID do nó; veja [Como executar um Workflow](/workflows/running).

## Versões {#versions}

Para atualizar a integração, publique o Workflow de novo, teste a nova versão e depois troque o ID que a integração chama. Mantenha o ID na configuração, e não no código, para não depender de um novo lançamento.

As versões anteriores continuam disponíveis: `GET /v1/workflows` lista todos os Workflows publicados com as respectivas versões, da mais recente para a mais antiga.
