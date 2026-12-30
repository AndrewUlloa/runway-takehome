---
outdated: true
title: Criar sua conta
summary: Tenha um projeto, uma chave e alguns créditos. Depois disso, você pode chamar a API.
type: guide
updated: 2026-12-30
related:
  - /guides/quickstart: Crie seu primeiro vídeo
  - /guides/api-keys: Guardar, trocar e desativar chaves
  - /usage/organizations-and-roles: Decida quem pode fazer o quê
---

## Crie um projeto {#create-a-project}

[Cadastre-se](/sign-up) com um endereço de e-mail, Google ou Apple. Depois, dê um nome ao seu primeiro projeto. Um projeto é a casa de uma integração e tem suas próprias chaves e uso. Seus créditos e membros pertencem à sua [organização](/guides/projects-and-environments).

## Crie uma chave {#create-a-key}

1. Abra [Chaves de API](/console/keys) e crie uma chave.
2. Dê um nome que diga quem a usa, como “Servidor de homologação”. Assim, você consegue desativar a chave certa depois.
3. Copie-a para um gerenciador de senhas. A chave completa aparece só uma vez.

Você precisa da função de Administrador ou Desenvolvedor para criar ou desativar uma chave.

> [!WARNING] Uma chave pertence ao projeto
> Ela continua funcionando depois que você remove a pessoa que a criou. Desative também a chave para encerrar o acesso.

## Adicionar créditos {#add-credits}

Os créditos pagam as chamadas à API. Um crédito custa US$ 0,01 e a compra mínima é de US$ 10. [Adicione créditos](/console/billing) antes da primeira requisição, porque uma chave sem créditos não gera nada. Você precisa da função de Administrador ou Administrador de cobrança.

## Configure a chave no seu computador {#set-the-key-on-your-computer}

Os SDKs e a ferramenta de linha de comando leem a chave de `RUNWAYML_API_SECRET`.

::sample set-the-key-as-a-variable--macos-and-linux

::sample set-the-key-as-a-variable--windows

Você também pode guardá-la em um arquivo `.env`. Adicione esse arquivo ao `.gitignore` para que ele nunca chegue ao seu repositório.

::sample set-the-key-as-a-variable--env

Em um servidor, carregue a chave de um gerenciador de segredos. Nunca a escreva no código.
