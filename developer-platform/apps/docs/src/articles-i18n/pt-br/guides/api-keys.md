---
title: Chaves de API
summary: Uma chave permite que seu servidor chame a API e gaste seus créditos. A chave completa aparece uma única vez.
type: guide
updated: 2026-12-30
related:
  - /guides/setup: Defina a chave no seu computador
  - /guides/go-live: Confira suas chaves antes do lançamento
  - /errors/troubleshooting#youre-receiving-a-401-unauthorized-response: Corrija uma chave que não funciona
---

## Crie uma chave {#create-a-key}

1. Abra [Chaves de API](/console/keys). Você precisa da função Administrador ou Desenvolvedor.
2. Dê à chave o nome do servidor ou da pessoa que a usa.
3. Copie-a direto para o seu gerenciador de segredos. Se perdê-la, crie outra.

## Mantenha-a no seu servidor {#keep-it-on-your-server}

Qualquer pessoa com a chave pode gastar seus créditos, e você responde pelo que ela criar. Nunca coloque uma chave em um navegador, app móvel, repositório ou chat. Seu app deve chamar o seu próprio servidor, e o servidor chama a Runway.

## Troque uma chave {#replace-a-key}

Duas chaves podem funcionar ao mesmo tempo, então seu app nunca precisa parar.

1. Crie uma nova chave.
2. Coloque-a nas configurações do servidor e reinicie.
3. Confira em [Uso](/guides/usage-and-performance) se as requisições vêm da nova chave.
4. Desative a antiga.

## Se uma chave vazar {#if-a-key-leaks}

Desative-a primeiro e depois crie outra. Procure no seu uso requisições que você não reconhece. Isto encontra chaves em um repositório:

::sample find-a-leaked-key--git

## Quando alguém sai {#when-someone-leaves}

Remover uma pessoa não interrompe as chaves que ela criou, porque as chaves pertencem ao projeto. Desative todas as que ela possa ter copiado.
