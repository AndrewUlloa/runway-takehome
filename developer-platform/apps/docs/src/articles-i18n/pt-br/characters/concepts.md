---
outdated: true
title: Conceitos básicos
summary: Um avatar é o personagem. Uma sessão é uma chamada com ele. Todo o resto parte desses dois.
type: concept
updated: 2026-12-30
related:
  - /characters/create-your-own: Crie um avatar
  - /characters/integration: Inicie uma sessão pelo seu app
  - /characters/documents: Dê conhecimento a ele
---

## Avatares e sessões {#avatars-and-sessions}

| | |
| --- | --- |
| Avatar | O personagem em si: imagem, voz, personalidade e documentos. Você o cria uma vez. |
| Sessão | Uma chamada ao vivo entre uma pessoa e um avatar. Você cria uma nova a cada chamada. |

Uma sessão dura 5 minutos, a menos que você defina `maxDuration`. Você pode escolher de 10 segundos a 30 minutos.

## O que acontece em uma sessão {#what-happens-in-a-session}

```states
# Preparação
NOT_READY: A Runway está preparando a chamada
READY: Você pode conectar
# Na chamada
RUNNING: A pessoa e o avatar estão conversando
# Concluída
COMPLETED: A chamada terminou normalmente
FAILED: Leia o código de falha
CANCELLED: Você a interrompeu
```

Verifique a sessão cerca de uma vez por segundo até ela ficar `READY`. Se `queued` for true, ela está esperando uma vaga.

Quando ela fica `READY`, você recebe uma `sessionKey`. Use-a para obter os dados que conectam o navegador à chamada.

> [!WARNING] Você só pode obtê-los uma vez
> Se a conexão falhar depois disso, crie uma nova sessão. A antiga não pode ser usada de novo.

## Crie um avatar {#create-an-avatar}

Você pode fazer isso no portal do desenvolvedor, em **Characters**, ou no código. O resultado é o mesmo.

::sample support-avatar

### A imagem {#the-picture}

- Use um só rosto, olhando para a câmera, perto do centro.
- Escolha uma boa luz, sem nada na frente do rosto.
- 1088 por 704 pixels é um bom tamanho.

Fotos, desenhos e mascotes funcionam. Se mostrar uma pessoa real, peça permissão antes.

### A voz {#the-voice}

Há vozes prontas que você pode ouvir no portal do desenvolvedor. Aqui estão três:

| | |
| --- | --- |
| `clara` | Suave e simpática |
| `victoria` | Firme e profissional |
| `vincent` | Calma e segura |

Você também pode [criar ou clonar uma voz](/characters/custom-voice).

## Mude para uma só chamada {#change-it-for-one-call}

A personalidade e as primeiras palavras que você dá a um avatar são os padrões dele. Envie outras com uma sessão para cumprimentar alguém pelo nome ou informar o avatar sobre a conta da pessoa. O avatar em si não muda.

::sample session-with-overrides

```fields
personality | string | optional | Como se comportar nesta chamada. Até 10.000 caracteres.
startScript | string | optional | O que dizer primeiro. Até 2.000 caracteres.
```

Mudar qualquer um dos dois pode fazer a sessão demorar um pouco mais para ficar pronta.

## Leia uma chamada depois {#read-a-call-afterwards}

O ID da sessão também é o ID da conversa, então salve-o. Depois da chamada, use-o para obter o que foi dito e um link para a gravação.

::sample conversation-transcript

O link da gravação para de funcionar depois de 24 a 48 horas. Peça a conversa de novo para receber outro. Se não houver gravação, `recordingUrl` é null.

> [!NOTE] Avise as pessoas antes
> Transcrição e gravação são dados pessoais. Diga que você as guarda antes de a chamada começar e leia [Dados e retenção](/policies/data-and-retention).
