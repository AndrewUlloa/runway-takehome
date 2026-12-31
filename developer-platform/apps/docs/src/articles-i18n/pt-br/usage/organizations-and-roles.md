---
title: Gerencie equipes e permissões
summary: Gerencie projetos e funções de usuários no Runway Dev. Configure as permissões da equipe e os controles de acesso para o uso da API.
type: guide
updated: 2026-12-30
related:
  - /guides/api-keys: Desative chaves quando alguém sair
  - /usage/autobilling: Configurada por um administrador ou administrador de cobrança
---

Você pode adicionar e remover membros do projeto para compartilhar o acesso ao gerenciamento de chaves, às estatísticas de uso e à cobrança.

## Como adicionar membros ao projeto {#adding-members-to-your-project}

Na página Members do Runway Dev, convide membros por e-mail e escolha a função de cada um. O padrão dos convites é Admin, então defina a função antes de enviar.

Quem ainda não tiver conta será orientado a criar uma e entrar no projeto.

Quem já tiver conta verá uma notificação de que foi convidado para o projeto. Ela aparece em convites, na barra de navegação superior.

Convidar alguém que já tem um convite pendente substitui o anterior, e vale a função do convite mais recente.

## Funções do projeto {#project-roles}

Cada membro tem uma de três funções, válida em todo o projeto.

| Função | Acesso |
| - | - |
| Admin | Tudo. |
| Billing admin | Créditos, formas de pagamento, cobrança automática e membros. Não pode criar nem desativar chaves de API. |
| Developer | Chaves de API. Não pode gerenciar créditos, formas de pagamento, cobrança automática nem membros. |

As três funções podem usar o Playground, criar Model Routers e ver o uso e o histórico de solicitações. Vincular um workspace do app web da Runway em Manage → Connections exige Admin ou Billing admin.

O membro que criou o projeto aparece como proprietário. Ele tem o mesmo acesso de um Admin e não pode receber outra função, ser removido nem sair do projeto.

Quando a sua função não permite uma ação, o controle fica esmaecido, com uma nota sobre a quem pedir.

## Como alterar a função de um membro {#changing-a-members-role}

Admins e Billing admins podem alterar a função de um membro, inclusive a própria, na página Members: abra o menu na linha do membro e escolha Edit role.

## Como remover membros do projeto {#removing-members-from-your-project}

Admins e Billing admins podem remover membros na página Members, pelo mesmo menu. Qualquer membro pode sair do projeto por conta própria.

Remover um usuário do projeto não revoga o acesso dele por chave de API. Como as chaves pertencem ao projeto (não ao usuário), é preciso desativá-las separadamente para cortar o acesso por completo.
