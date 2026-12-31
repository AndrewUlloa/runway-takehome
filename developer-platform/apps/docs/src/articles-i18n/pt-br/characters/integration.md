---
title: Como criar a sua integração
summary: Saiba como integrar os avatares da Runway à sua aplicação com gerenciamento de sessões no servidor e componentes React.
type: guide
updated: 2026-12-30
related:
  - /characters/screens: Deixe o personagem ver uma câmera ou tela
  - /characters/tools: Deixe o personagem fazer coisas
  - /characters/troubleshooting: Resolva uma chamada que não funciona
---

Este guia mostra como criar uma integração completa de avatar com o App Router do Next.js. Os mesmos padrões valem para outros frameworks React.

> [!NOTE] Mantenha a sua chave de API segura
> O seu `RUNWAYML_API_SECRET` nunca deve ser exposto ao cliente. Sempre crie as sessões no servidor. Se a chave for comprometida, troque-a imediatamente no [portal do desenvolvedor](/console/keys).

## Visão geral da arquitetura {#architecture-overview}

As sessões de avatar exigem um componente de servidor para manter a sua chave de API segura. O cliente nunca vê o segredo da API da Runway.

```text Arquitetura
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│     Client      │         │   Your Server   │         │   Runway API    │
│  (React App)    │         │   (Next.js)     │         │                 │
└────────┬────────┘         └────────┬────────┘         └────────┬────────┘
         │                           │                           │
         │  1. Request Session       │                           │
         │  POST /api/avatar/session │                           │
         │ ─────────────────────────►│                           │
         │                           │                           │
         │                           │  2. Create Session        │
         │                           │  POST /v1/realtime_sessions
         │                           │ ─────────────────────────►│
         │                           │                           │
         │                           │  3. Poll until ready      │
         │                           │  GET /v1/realtime_sessions/:id
         │                           │ ─────────────────────────►│
         │                           │                           │
         │                           │  4. Consume credentials   │
         │                           │  POST /v1/realtime_sessions/:id/consume
         │                           │ ─────────────────────────►│
         │                           │                           │
         │  5. Return credentials    │◄───────────────────────── │
         │◄───────────────────────── │                           │
         │                           │                           │
         │  6. WebRTC connection     │                           │
         │ ─────────────────────────────────────────────────────►│
         │                           │                           │
```

## Instalação {#installation}

Instale o SDK de servidor da Runway e o cliente React:

::sample install-the-characters-packages--react

`@runwayml/avatars-react` já inclui automaticamente o núcleo independente de framework (`@runwayml/avatars`).

## Configuração do servidor {#server-setup}

Crie uma rota de API que cuide da criação das sessões. Esse endpoint recebe do cliente um ID de avatar, cria uma sessão na Runway, consulta até ficar pronta, obtém as credenciais e as devolve ao cliente.

O cliente também pode passar os campos opcionais `personality` e `startScript` para [substituir os padrões do avatar](/characters/concepts#per-call-overrides) nesta sessão, o que é útil para incluir contexto específico do usuário, como o nome.

::sample add-a-character-to-a-next-js-app--app-api-avatar-session-route-ts

> [!NOTE] Salve o ID da sessão
> O `sessionId` retornado por `client.realtimeSessions.create()` também é o `conversationId` dessa chamada. Guarde-o com o seu registro da chamada se quiser obter depois `transcript` ou `recordingUrl` em `GET /v1/avatars/{id}/conversations/{conversationId}`.

Defina a sua chave de API como variável de ambiente:

```bash .env.local
# .env.local
RUNWAYML_API_SECRET=your_api_key_here
```

## Integração no cliente {#client-integration}

### Simples: AvatarCall {#simple-avatarcall}

A forma mais simples de adicionar um avatar é com o componente `AvatarCall`. Ele cuida da conexão WebRTC e renderiza uma UI padrão.

::sample add-a-character-to-a-next-js-app--app-page-tsx

Para usar um avatar personalizado criado no portal do desenvolvedor, troque `"customer-service"` pelo ID do seu avatar.

### Webcam e compartilhamento de tela {#webcam-and-screen-sharing}

Durante uma chamada, o avatar pode usar a **sua webcam** e/ou a **sua tela** como contexto visual, por exemplo, em demonstrações, slides ou para mostrar algo na câmera. Ative isso com [`@runwayml/avatars-react`](https://github.com/runwayml/avatars-sdk-react/blob/main/README.md); webcam e compartilhamento de tela fazem parte da **mesma sessão em tempo real** do áudio (a chamada WebRTC normal).

> [!NOTE] Voz personalizada
> Avatares personalizados que usam uma **voz personalizada** não têm suporte a webcam nem compartilhamento de tela.

Exemplo mínimo com a barra de controle padrão e o compartilhamento de tela ativado:

::sample add-a-character-to-a-next-js-app--app-screen-share-page-tsx

### Totalmente personalizado: hooks {#fully-custom-hooks}

Para ter controle total da UI, use `AvatarSession` com hooks. Este exemplo mostra como criar uma interface personalizada com `useAvatarSession` para o estado da sessão e `useLocalMedia` para os controles de microfone e webcam:

::sample add-a-character-to-a-next-js-app--components-customavatarui-tsx

Veja mais componentes, hooks e exemplos, incluindo a seção completa **Webcam & Screen Sharing**, no [README do SDK React](https://github.com/runwayml/avatars-sdk-react/blob/main/README.md). Sobre **ferramentas de cliente** (chamadas de ferramentas de UI) e **ferramentas de servidor** (com valores de retorno), veja [Chamada de ferramentas](/characters/tools).

## Navegadores compatíveis {#browser-support}

O SDK Avatars usa WebRTC para comunicação em tempo real:

| Navegador | Versão mínima |
| - | - |
| Chrome | 74+ |
| Firefox | 78+ |
| Safari | 14.1+ |
| Edge | 79+ |

Os usuários precisam permitir o acesso ao microfone quando solicitado. O acesso à webcam é necessário se o vídeo do usuário estiver ativado.

### Não usa React? {#not-using-react}

A maioria das equipes usa **`@runwayml/avatars-react`** (acima). Se você usa Svelte, Vue ou HTML puro, use **`@runwayml/avatars`**: o mesmo fluxo de sessão deste guia ([configuração do servidor](#server-setup)), sem React.

::sample install-the-characters-packages--without-react

#### Início rápido {#quick-start}

A rota do servidor continua a mesma. No navegador, `streamTo` executa a chamada de consumo, entra na sala do LiveKit e anexa o vídeo do avatar a um elemento:

::sample add-a-character-without-react--main-ts

Use **`connect({ credentials })`** quando quiser primeiro uma sessão sem interface e depois **`session.streamTo(element)`** quando tiver um destino para o vídeo.

#### Exemplos {#examples}

* [vanilla-js](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/vanilla-js) — uma única página HTML + Express
* [sveltekit](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/sveltekit) — `streamTo` em um componente Svelte

Todos os detalhes da API: [README de `@runwayml/avatars`](https://github.com/runwayml/avatars-sdk-react/tree/main/packages/core).
