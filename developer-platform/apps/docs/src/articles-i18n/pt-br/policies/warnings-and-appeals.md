---
title: Avisos e recursos
summary: A Runway pode suspender uma conta na hora. Encontre a causa e depois peça uma revisão por e-mail.
type: policy
updated: 2026-12-30
related:
  - /api-details/moderation: Evite requisições bloqueadas
  - /errors/task-failures: Consulte um código SAFETY
---

## A regra {#the-rule}

Requisições bloqueadas demais levam à suspensão. Os termos da Runway permitem agir na hora e sem aviso, então não conte com uma advertência.

## As etapas {#the-steps}

> [!NOTE] Proposta
> A Runway ainda não publica estas etapas. Elas mostram como ela poderia avisar você de um problema antes de uma suspensão.

| | |
| --- | --- |
| Aviso | Algumas requisições foram bloqueadas. Você vê quais, e nada muda. |
| Advertência | Continua acontecendo. Você vê o que corrigir. |
| Modelo restrito | Você não pode usar um modelo. Os outros continuam funcionando. |
| Suspensão | Todas as chaves param de funcionar |

Danos graves podem levar direto à suspensão.

## Perceba um problema cedo {#notice-a-problem-early}

- Conte as tarefas que falham com um código que começa com `SAFETY`, por chave e por usuário.
- Configure um alerta para aumentos repentinos.
- Leia o e-mail do endereço com que você se cadastrou.

Uma conta suspensa também faz todas as chaves retornarem `401`.

## Peça uma revisão {#ask-for-a-review}

Com as etapas propostas, você também poderia questionar uma advertência ou um modelo restrito, não só uma suspensão.

1. Encontre as requisições bloqueadas, com os IDs das tarefas e os horários.
2. Descubra de onde vieram e interrompa a causa.
3. Siga as [etapas de recurso](https://help.runwayml.com/hc/en-us/articles/21667383978003-How-can-I-appeal-my-account-s-suspension) da Runway. Escreva do endereço de e-mail que você usa para fazer login.
4. Conte o que aconteceu, o que você mudou e como vai evitar que se repita.

> [!WARNING] Saiba o que significa uma recusa
> Se a revisão for recusada, a Runway cancela o plano sem reembolso. Você não pode mais usar os créditos restantes e perde a conta e os arquivos. Guarde cópias das suas saídas no seu próprio armazenamento.
