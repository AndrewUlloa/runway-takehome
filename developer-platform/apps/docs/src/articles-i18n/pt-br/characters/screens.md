---
title: Compartilhamento de tela e câmera
summary: Compartilhe a sua webcam ou tela com um personagem da Runway para que ele veja o que está na câmera e responda em tempo real.
type: guide
updated: 2026-12-30
related:
  - /characters/integration: Configure a chamada primeiro
  - /characters/troubleshooting: Quando o navegador não pergunta
---

O Runway Characters pode receber do seu app uma **webcam** ou um **compartilhamento de tela** ao vivo. O personagem vê essa imagem pela sessão, entende o que está visível e responde em tempo real pelo Runway Dev — útil para demonstrações, aulas, jogos e feedback de design.

A visão geral abaixo mostra como o Runway Characters funciona em tempo real, inclusive vendo a webcam e a tela compartilhada do usuário.

::video xr0dtsaqxik Runway Characters — demonstração de webcam e compartilhamento de tela

Se você usa o SDK React (`@runwayml/avatars-react`), webcam e compartilhamento de tela já vêm em `AvatarCall`, `ControlBar` e componentes relacionados. Veja a lista completa de props, hooks (como `useLocalMedia`) e casos especiais em [**Webcam & screen sharing** no README do SDK React](https://github.com/runwayml/avatars-sdk-react#webcam--screen-sharing).

## Webcam e compartilhamento de tela {#webcam-and-screen-sharing}

Compartilhar vídeo abre espaço para fluxos visuais: identificar objetos em uma mesa, fazer quizzes com cartas físicas ([exemplo](https://x.com/technofantasyy/status/2031124673552097412)), receber orientação enquanto joga ([exemplo](https://x.com/iamneubert/status/2031160102452081046)), percorrer slides ou pedir opiniões sobre um layout na sua ferramenta de design.

> [!NOTE] Compatibilidade
> Webcam e compartilhamento de tela funcionam com personagens **predefinidos** e com personagens **personalizados** que usam uma **voz predefinida**. Personagens personalizados com **voz personalizada** não têm suporte a webcam nem compartilhamento de tela.

## Webcam {#webcam}

A webcam fica ligada por padrão na UI padrão. A prop `video` controla se a câmera inicia quando a sessão se conecta; `<UserVideo>` renderiza a prévia local.

```tsx Webcam ativada (layout padrão)
<AvatarCall avatarId="music-superstar" connectUrl="/api/avatar/connect">
  <AvatarVideo />
  <UserVideo />
  <ControlBar />
</AvatarCall>
```

Para entrar sem enviar vídeo da câmera, defina `video={false}`:

```tsx Desativar a webcam ao conectar
<AvatarCall avatarId="music-superstar" connectUrl="/api/avatar/connect" video={false} />
```

## Compartilhamento de tela {#screen-sharing}

Passe `showScreenShare` para `ControlBar` para que os usuários iniciem o compartilhamento pelos controles integrados e adicione `<ScreenShareVideo>` para mostrar o conteúdo compartilhado no layout.

```tsx Controle e prévia do compartilhamento de tela
<AvatarCall avatarId="music-superstar" connectUrl="/api/avatar/connect">
  <AvatarVideo />
  <ScreenShareVideo />
  <ControlBar showScreenShare />
</AvatarCall>
```

Durante o compartilhamento, a `ControlBar` padrão mostra um aviso com uma ação rápida **Stop**.

### Comece a compartilhar antes de a sessão se conectar {#start-sharing-before-the-session-connects}

Se quiser que o navegador peça a permissão de compartilhamento **antes** de a chamada se conectar, capture primeiro um `MediaStream` e passe-o como `initialScreenStream`:

::sample choose-what-the-call-shows--components-screensharecall-tsx

Para ligar e desligar câmera, microfone e compartilhamento de tela por código em uma sessão, use o hook `useLocalMedia`, documentado na [mesma seção do README](https://github.com/runwayml/avatars-sdk-react#webcam--screen-sharing).

## Próximos passos {#next-steps}

- [Como criar a sua integração](/characters/integration): criação de sessões, rotas de servidor e uso do AvatarCall em um app real.
- [SDK React no GitHub](https://github.com/runwayml/avatars-sdk-react): exemplos, referência de hooks e registro de alterações de @runwayml/avatars-react.
