---
title: Ciclo de vida da tarefa
summary: Uma tarefa é uma geração. Você a inicia, espera enquanto ela roda e pega o resultado quando termina.
type: concept
updated: 2026-12-30
related:
  - /assets/outputs: Salve os arquivos antes que os links expirem
  - /errors/task-failures: Procure um código de falha e o que fazer
  - /usage/tiers: Quantas tarefas podem rodar ao mesmo tempo
---

## Estados da tarefa {#task-states}

A API responde na hora com um ID de tarefa.

::sample created-task

Depois, o campo `status` passa por estes estados e termina em um de três resultados.

```states
# Em espera
PENDING: Na fila para começar
THROTTLED: Acima do seu limite
# Em andamento
RUNNING: Criando a saída
# Concluída
SUCCEEDED: Pronta para baixar
FAILED: Leia o código de falha
CANCELLED: Você a interrompeu
```

::sample pending-task

## Acompanhe uma tarefa {#check-on-a-task}

Os SDKs fazem isso por você. Se você chama a API diretamente, consulte a tarefa a cada cinco segundos ou mais, com um pequeno atraso aleatório.

::sample get-task

## Interrompa uma tarefa {#stop-a-task}

Exclua uma tarefa em espera ou em execução para cancelá-la. Excluir uma tarefa concluída remove a saída dela.

::sample delete-task

Quando seu código para de esperar, a tarefa não para. Cancele-a se não precisar mais do resultado.

## O que fazer depois {#what-to-do-next}

| | |
| --- | --- |
| `THROTTLED` | Você atingiu o número de tarefas simultâneas do seu nível. A tarefa começa sozinha, então não a reenvie. |
| `FAILED` | Leia `failureCode`. Ele diz se vale tentar de novo. |
| `CANCELLED` | Você interrompeu a tarefa. Não há nada para baixar. |

## Use em um guia {#use-it-in-a-guide}

```cards
[Comece por uma imagem](/guides/video): Envie uma imagem e espere o clipe. {start-from-an-image}
[Escolher um modelo](/guides/choose-a-model): Compare preço, duração e entradas. {choose-a-model}
[Entrar em produção](/guides/go-live): Acompanhe as tarefas quando pessoas reais as usarem. {go-live}
```
