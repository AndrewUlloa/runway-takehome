---
outdated: true
title: Publique um workflow
summary: Vincule seu workspace da Runway ao projeto e publique um workflow para que seu código possa chamá-lo.
type: guide
updated: 2026-12-30
related:
  - /workflows/running: Rode o que você publicou
  - /usage/organizations-and-roles: Quem pode vincular um workspace
---

## Vincule seu workspace {#link-your-workspace}

Você faz isso uma vez. É preciso um administrador do projeto de desenvolvedor e um administrador do workspace. Pode ser a mesma pessoa.

1. No portal do desenvolvedor, abra **Manage** e depois **Connections**. Escolha **Get started** e copie o código. Ele funciona uma vez, por seis horas.
2. No [app da Runway](https://app.runwayml.com/workflows), abra **Workspace Settings**. Ao lado de **Developer account**, escolha **Link** e cole o código.

No plano Enterprise, o segundo passo fica em **Organization Settings**. Um workspace só pode ser vinculado a um projeto.

## Publique {#publish-it}

Você precisa ser Editor ou Admin do workspace.

1. Teste o workflow no app da Runway até gostar do resultado.
2. Escolha **Publish** e depois **Publish new endpoint**.
3. Escolha quais entradas e saídas mostrar. Seu código só recebe as saídas que você mostrar.

Se aparecer que alguns arquivos pertencem a outro workspace, clone o workflow para o seu e publique o clone.

> [!WARNING] Uma entrada oculta não é secreta
> Ocultar uma entrada só a tira do formulário no portal do desenvolvedor. Quem tem uma chave do projeto ainda pode lê-la e mudá-la, então não guarde texto privado nela.

## Encontre o ID {#find-the-id}

Abra **Workflows** no portal do desenvolvedor. Cada versão tem um **Endpoint ID**, que é o ID que seu código envia. A página da versão também mostra o ID de cada entrada, um formulário para testá-la e código para copiar.

## Passe para uma nova versão {#move-to-a-new-version}

1. Publique de novo. Você recebe um novo ID.
2. Teste a nova versão.
3. Mude o ID nas configurações do seu app.

Guarde o ID em uma configuração em vez de no código, para poder voltar atrás sem publicar de novo. As versões antigas continuam disponíveis, e `GET /v1/workflows` lista todas.
