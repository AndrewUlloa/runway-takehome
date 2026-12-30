---
outdated: true
title: Projetos e funções
summary: Convide pessoas para sua organização e dê a cada uma a função certa para o trabalho dela.
type: guide
updated: 2026-12-30
related:
  - /guides/api-keys: Desative chaves quando alguém sair
  - /usage/autobilling: Configurada por um administrador ou administrador de cobrança
---

## O que cada função pode fazer {#what-each-role-can-do}

| Ação | Administrador | Administrador de cobrança | Desenvolvedor | Leitor |
| --- | --- | --- | --- | --- |
| Ver o uso e as requisições anteriores | Sim | Sim | Sim | Sim |
| Usar o playground | Sim | Sim | Sim | Não |
| Criar e desativar chaves | Sim | Não | Sim | Não |
| Criar Model Routers | Sim | Não | Sim | Não |
| Comprar créditos e mudar a recarga automática | Sim | Sim | Não | Não |
| Definir limites de gastos | Sim | Sim | Não | Não |
| Criar e arquivar projetos | Sim | Não | Não | Não |
| Convidar, alterar e remover membros | Sim | Não | Não | Não |

Quem cria a organização é o proprietário. Um proprietário pode fazer o que um administrador faz e também passar a propriedade a outra pessoa.

> [!NOTE] Proposta
> Hoje as funções pertencem a cada projeto, e não existe Leitor. Administradores de cobrança também podem gerenciar membros e criar Model Routers.

## Convide alguém {#invite-someone}

Você precisa ser o proprietário ou um administrador.

1. Abra **Membros** e digite o e-mail da pessoa.
2. Escolha uma função. Ela começa como Desenvolvedor.
3. Para um desenvolvedor ou leitor, escolha quais projetos ele pode abrir.
4. A pessoa aceita pela própria conta, ou cria uma antes.

Se você convidar a mesma pessoa de novo, o novo convite substitui o antigo.

## Mude uma função {#change-a-role}

Abra o menu ao lado da pessoa em **Membros** e escolha **Editar função**.

## Remova alguém {#remove-someone}

Use o mesmo menu. Qualquer pessoa, exceto o proprietário, também pode sair por conta própria. Um proprietário precisa antes passar a propriedade.

> [!WARNING] As chaves continuam funcionando
> Uma chave pertence ao projeto, não à pessoa. [Desative também as chaves](/guides/api-keys) que ela tinha.
