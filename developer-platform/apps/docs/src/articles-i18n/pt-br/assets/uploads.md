---
outdated: true
title: Enviar um arquivo
summary: Envie arquivos de até 200 MB. Você recebe um endereço temporário que funciona em qualquer requisição por 24 horas.
type: guide
updated: 2026-12-30
related:
  - /assets/inputs: Formatos e limites para cada tipo de arquivo
  - /errors/troubleshooting: Corrija um arquivo recusado
---

## Quando fazer upload {#when-to-upload}

Faça upload de um arquivo quando ele passar do limite de um link ou URI de dados, ou quando quiser usá-lo mais de uma vez.

| | |
| --- | --- |
| Link HTTPS | Até 16 MB para imagens, 32 MB para vídeo e som |
| URI de dados | Até 5 MB depois de codificado. São cerca de 3,3 MB no disco. |
| Upload | De 512 bytes a 200 MB |

## Faça upload com um SDK {#upload-with-an-sdk}

::sample upload

A resposta traz um endereço `runway://`. Use-o em qualquer lugar em que uma requisição aceite um link, como em `promptImage`.

Se o arquivo está na memória, dê a ele um nome com a extensão certa, porque a API lê o tipo por ela.

::sample upload-from-memory

No Python, você pode passar um caminho, ou um par de nome e conteúdo. No Node, pode passar um stream de arquivo ou um `File`. Envolva um `Buffer`, um `Blob` ou uma `Response` em `toFile`.

## Faça upload por HTTP {#upload-over-http}

Primeiro, peça um espaço com `POST /v1/uploads`.

::sample upload-request

A resposta diz para onde enviar o arquivo.

::sample upload-slot

Depois, envie um formulário para `uploadUrl` com todos os itens de `fields`, e o arquivo por último, em um campo chamado `file`. Quando der certo, use `runwayUri` nas suas requisições.

Se o upload falhar, peça um novo espaço em vez de reenviar o arquivo para o antigo.

## Limites para conhecer {#limits-to-know}

- O endereço funciona por 24 horas. Depois disso, faça o upload de novo.
- Você precisa de créditos comprados antes de fazer upload.
- Há um limite para a frequência de uploads, então reutilize um endereço enquanto ele funcionar.
