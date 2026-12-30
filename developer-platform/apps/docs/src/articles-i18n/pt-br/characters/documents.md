---
outdated: true
title: Base de conhecimento
summary: Dê documentos a um personagem para que ele responda com base neles.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/server-tools: Consulte dados que mudam
  - /characters/concepts#change-it-for-one-call: Informe sobre uma pessoa específica
---

## O que colocar em um documento {#what-to-put-in-a-document}

Use fatos que não mudam de uma chamada para outra, como respostas a perguntas comuns, detalhes de produtos, uma aula ou as regras de um jogo. Para o que muda, como o estado de um pedido, use uma [ferramenta de servidor](/characters/tools/server-tools).

| | |
| --- | --- |
| Formato | Texto simples ou Markdown |
| Um documento | Até 200.000 caracteres |
| Um personagem | Até 50.000 tokens somando todos os documentos |

Títulos claros e respostas curtas ajudam o personagem a achar a parte certa.

## Crie um documento {#create-a-document}

::sample faq-document

Salve o ID da resposta. Você precisa dele nos próximos passos.

## Vincule a um personagem {#link-it-to-a-character}

::sample avatar-set-documents

> [!WARNING] Isto substitui a lista
> Envie todos os documentos que o personagem deve manter, até 50 IDs. Os que ficarem de fora são desvinculados.

## Inicie uma chamada {#start-a-call}

Você não precisa enviar mais nada. O personagem já conhece os documentos.

::sample session-with-documents

Pergunte algo que só o documento responde, para conferir se funciona.

## Mude um documento {#change-a-document}

Envie um novo nome, um novo texto ou os dois. O que ficar de fora continua igual.

::sample faq-document-update

Você também pode fazer tudo isso no portal do desenvolvedor, na página do personagem.
