---
title: Autenticação
summary: Toda requisição leva uma chave de API. Guarde-a no seu servidor, e os SDKs a enviam por você.
type: guide
updated: 2026-12-30
related:
  - /guides/api-keys: Crie, troque ou desative uma chave
  - /errors/troubleshooting#youre-receiving-a-401-unauthorized-response: Resolva uma chave recusada
  - /guides/mcp: Entre pelo navegador
---

## Salve sua chave {#save-your-key}

[Crie uma chave](/console/keys) e salve-a como `RUNWAYML_API_SECRET`. Os SDKs e a linha de comando procuram esse nome.

No macOS ou Linux:

::sample set-the-key-as-a-variable--macos-and-linux

No Windows:

::sample set-the-key-as-a-variable--windows

## Envie uma requisição com ela {#send-a-request-with-it}

Esta requisição lê os dados da sua organização. Ela não custa nada, então é uma boa forma de testar uma chave.

::sample get-organization

Com um SDK, você nunca escreve a chave no código. Se chamar a API por conta própria, envie estes dois cabeçalhos em toda requisição:

| | |
| --- | --- |
| `Authorization` | `Bearer`, um espaço e sua chave |
| `X-Runway-Version` | `2024-11-06` |

## Mantenha-a no seu servidor {#keep-it-on-your-server}

Seu app chama seu servidor, e seu servidor chama a Runway.

```states
# Seu app
Pedir: Alguém quer um vídeo
# Seu servidor
Verificar: Esta pessoa tem permissão?
Enviar: Adicionar a chave e chamar a Runway
# Runway
Processar: Criar o vídeo
```

> [!WARNING] Uma chave no navegador é pública
> Qualquer pessoa pode lê-la ali, gastar seus créditos e criar coisas em seu nome. O mesmo vale para apps de celular e repositórios públicos.

## Qual chave usar {#which-key-to-use}

Uma chave pertence a um só projeto. Ela só vê as tarefas, os arquivos e os personagens desse projeto. Use um projeto separado para testes, para que um erro ali não afete seu app no ar. [Projetos e ambientes](/guides/projects-and-environments) mostra como configurar isso.

## Se a chave for recusada {#if-the-key-is-refused}

Você recebe `401`. Isso quer dizer que a chave está ausente, incompleta ou desativada. Verifique se a variável está definida onde seu código roda e siga [estes passos](/errors/troubleshooting#youre-receiving-a-401-unauthorized-response).
