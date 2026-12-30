---
outdated: true
title: Entrar em produção
summary: Confira limites, erros, chaves e armazenamento antes que pessoas reais usem seu app.
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: Limites de cada nível
  - /usage/autobilling: Nunca fique sem créditos
  - /errors/errors: Quais erros tentar de novo
---

## Antes do lançamento {#before-launch}

- [Suba de nível](/usage/tiers) para dar conta do seu dia mais movimentado. O nível sobe conforme você compra créditos.
- [Ative a recarga automática](/usage/autobilling) para que seu saldo nunca chegue a zero.
- Use uma chave para produção, uma para homologação e uma para cada desenvolvedor.
- Salve todos os arquivos no [seu próprio armazenamento](/assets/outputs).

## Teste o que pode dar errado {#test-what-can-go-wrong}

- Envie um arquivo grande demais e outro no formato errado. Seu app deve explicar o `400`.
- Simule um `429` e um `503`. Seu app deve esperar e [tentar de novo](/errors/errors).
- Execute mais tarefas do que o seu limite. As tarefas `THROTTLED` devem aparecer em espera, não como falha.
- Envie um prompt que seja bloqueado. Seu app deve pedir outro, sem tentar de novo.

## Mantenha sua chave segura {#keep-your-key-safe}

Carregue a chave de um gerenciador de segredos ou de uma variável de ambiente. Este comando procura chaves no seu repositório:

::sample find-a-leaked-key--git

Se encontrar alguma, desative-a em [Chaves de API](/console/keys) e crie outra. Faça o mesmo com qualquer chave que tenha sido compartilhada.

## Acompanhe depois do lançamento {#watch-it-after-launch}

| | |
| --- | --- |
| Erros | A parcela de requisições que falham. Investigue qualquer aumento de `429`. |
| Requisições | Quantas você envia por dia, em comparação com o seu nível. |
| Tarefas em espera | Um número constante indica que você precisa de um nível maior. |
| Créditos | Separe-os com [tags de requisição](/usage/request-tags) para ver qual equipe ou cliente os usa. |

Confira o e-mail que você usou no cadastro. A Runway escreve para ele quando um pagamento falha.

## Evite uma suspensão {#avoid-a-suspension}

Requisições bloqueadas repetidas podem suspender sua conta. Se as pessoas digitam os próprios prompts, [verifique-os](/api-details/moderation) antes de repassá-los.
