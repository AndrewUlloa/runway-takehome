---
title: Conceitos principais
summary: Entenda os principais conceitos do Runway Characters, como avatares, sessões, configuração de voz e a arquitetura em tempo real. Veja as transcrições no portal do desenvolvedor ou obtenha-as com a API de conversas.
type: concept
updated: 2026-12-30
related:
  - /characters/create-your-own: Crie um avatar
  - /characters/integration: Inicie uma sessão pelo seu app
  - /characters/documents: Dê conhecimento a ele
---

## Avatares e sessões {#avatars-and-sessions}

Entender a diferença entre avatares e sessões é fundamental para criar com a API Characters.

**Avatares** são personas persistentes com aparência, voz e personalidade definidas. Defina o avatar com uma única imagem de referência: qualquer estilo visual funciona, de humanos fotorrealistas a mascotes animados e personagens de marca estilizados. Configure voz, personalidade, base de conhecimento e ações de conversa.

**Sessões** são conexões WebRTC ao vivo para conversas em tempo real. Cada sessão conecta um usuário a um avatar para uma única interação. As sessões têm duração máxima de 5 minutos.

## Ciclo de vida da sessão {#session-lifecycle}

As sessões passam por um conjunto definido de estados:

```text Ciclo de vida da sessão
                    ┌───────────┐
         ┌──────────┤ NOT_READY ├──────────┐
         │          └─────┬─────┘          │
         │                │                │
         ▼                ▼                ▼
     CANCELLED          READY           FAILED
                       ┌──┴──┐
                       │     │
                       ▼     ▼
                    RUNNING FAILED
                    ┌──┴──┐
                    │     │
                    ▼     ▼
                COMPLETED CANCELLED
```

| Status | Descrição |
| - | - |
| `NOT_READY` | A sessão está sendo preparada. Consulte até que esteja pronta. |
| `READY` | A sessão está pronta para conexão. A `sessionKey` está disponível. |
| `RUNNING` | A conexão WebRTC está ativa. A conversa está em andamento. |
| `COMPLETED` | A sessão terminou normalmente após o fim da conversa. |
| `FAILED` | A sessão encontrou um erro. Veja os detalhes no campo `failure`. |
| `CANCELLED` | A sessão foi cancelada explicitamente antes da conclusão. |

> [!NOTE] Uso único
> As credenciais da sessão só podem ser obtidas uma vez. Se a conexão WebRTC falhar depois disso, será preciso criar uma nova sessão.

## Como criar um personagem {#creating-a-character}

### Portal do desenvolvedor {#developer-portal}

O [portal do desenvolvedor](/console/keys) oferece uma interface visual para gerenciar personagens:

1. Acesse a aba **Characters**
2. Clique em **Create a Character**
3. Defina o personagem com uma única imagem de referência
4. Configure voz, personalidade, base de conhecimento e ações de conversa
5. Visualize e teste antes de publicar

O portal também permite ouvir as vozes disponíveis e acessar as gravações das sessões.

> [!NOTE] Portal = API
> Tudo o que você vê no portal do desenvolvedor pode ser feito pela API. O portal é construído sobre a mesma API pública disponível para você.

### API {#api}

Crie e gerencie avatares por código para fluxos automatizados ou geração dinâmica de avatares:

::sample support-avatar

Veja a lista completa de endpoints de gerenciamento de avatares na [referência da API](/api).

## Substituições por chamada {#per-call-overrides}

`personality` e `startScript` definidos em um avatar são **padrões**. Ao criar uma sessão, você pode substituir qualquer um dos campos para adaptar a conversa a uma pessoa específica, sem alterar o avatar.

Se você omitir esses campos, os valores do avatar são usados como antes. Isso é totalmente compatível com integrações existentes.

Isso é útil quando você quer passar a cada chamada um contexto dinâmico e específico do usuário. Por exemplo, um único avatar de suporte pode cumprimentar cada pessoa pelo nome e se adaptar aos dados da conta:

::sample session-with-overrides

| Campo | Tipo | Descrição |
| - | - | - |
| `personality` | string (opcional) | Substitui o prompt de sistema do avatar nesta sessão. Máximo de 10.000 caracteres. |
| `startScript` | string (opcional) | Substitui a mensagem de abertura do avatar nesta sessão. Máximo de 2000 caracteres. |

> [!NOTE] Tempo de preparação
> Sessões criadas com substituições de `personality` ou `startScript` podem demorar um pouco mais para chegar ao estado `READY` do que as que usam os padrões do avatar. Leve isso em conta na sua lógica de consulta.

## Diretrizes para a imagem de referência {#reference-image-guidelines}

Gere avatares expressivos a partir de uma única imagem, sem ajuste fino. Para obter os melhores resultados:

* **Qualquer estilo visual funciona**: humanos fotorrealistas, mascotes animados, personagens de marca estilizados
* Use imagens de alta qualidade e bem iluminadas
* Garanta que o rosto esteja bem visível e centralizado
* Evite imagens com várias pessoas ou obstruções
* Proporção recomendada: 1088×704

## Configuração de voz {#voice-configuration}

Configure a voz do avatar com vozes predefinidas. Os avatares têm expressividade completa de conversa, com fala natural e sincronização labial. Alguns exemplos:

| ID da voz | Nome | Estilo |
| - | - | - |
| `clara` | Clara | Suave, acolhedora |
| `victoria` | Victoria | Firme, profissional |
| `vincent` | Vincent | Experiente, com autoridade |

```ts Node
voice: {
  type: 'runway-live-preset',
  presetId: 'clara',
}
```

```python Python
voice={
  'type': 'runway-live-preset',
  'preset_id': 'clara',
}
```

Ouça todas as vozes disponíveis no [portal do desenvolvedor](/console/keys). Você também pode [criar uma voz personalizada a partir de um prompt de texto ou clonar uma de uma amostra de áudio](/characters/custom-voice).

## Transcrições e gravações das conversas {#conversation-transcripts-and-recordings}

Depois que uma conversa termina, você pode ver a **transcrição** no [portal do desenvolvedor](/console/keys), abrindo o personagem e navegando pelas conversas anteriores.

Se você criou a chamada com `POST /v1/realtime_sessions`, o ID de sessão retornado também é o ID de conversa que você usará depois na API de conversas. Ou seja, o `sessionId` da criação passa a ser o `conversationId` para obter a transcrição e a gravação.

Para obter ou exportar transcrições por código, chame os endpoints de conversas da API pública (os formatos de resposta e exemplos dos SDKs estão na [referência da API](/api)):

```text HTTP
GET /v1/avatars/{id}/conversations
GET /v1/avatars/{id}/conversations/{conversationId}
```

Use o endpoint de listagem para navegar pelas sessões anteriores de um personagem. Use o endpoint de detalhes para obter a `transcript` completa e, quando disponível, uma `recordingUrl` para baixar a gravação da conversa.

::sample conversation-transcript

A `recordingUrl` é temporária. Se ela tiver expirado, consulte a conversa novamente para obter uma nova URL de download.
