---
title: Solução de problemas
summary: Dicas de depuração para integrações do Runway Avatars.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/reference#troubleshooting: Quando uma ferramenta não roda
  - /errors/errors: O que cada status HTTP significa
  - /errors/task-failures: O que cada código de falha significa
---

## Dicas de depuração {#debugging-tips}

### Ative o log detalhado {#enable-verbose-logging}

Adicione handlers de erro para obter informações detalhadas:

::sample choose-what-the-call-shows--components-calls-tsx

### Verifique o estado da sessão {#check-session-state}

Use o hook `useAvatarSession` para monitorar o estado da conexão:

::sample choose-what-the-call-shows--components-debuginfo-tsx

### Teste com uma configuração mínima {#test-with-minimal-setup}

Isole os problemas testando com a configuração mais simples possível.

```bash React:
npx degit runwayml/avatars-sdk-react/examples/nextjs-simple test-app
cd test-app
npm install
# Add your API key to .env
npm run dev
```

```bash Sem React:
npx degit runwayml/avatars-sdk-react/examples/vanilla-js test-app
cd test-app
npm install
# Add your API key to .env
npm run dev
```

Veja também [Não usa React?](/characters/integration#not-using-react) no guia de integração.

Se o exemplo funcionar, mas a sua integração não, compare as implementações para encontrar as diferenças.

### Webcam, compartilhamento de tela e permissões {#webcam-screen-share-and-permissions}

A webcam e a captura de tela exigem um [contexto seguro](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts) (HTTPS ou `localhost`). Em HTTP simples (exceto `localhost`), o navegador pode nem oferecer a captura da câmera ou da tela.

Para opções de componentes e exemplos, veja a seção [Webcam & Screen Sharing](https://github.com/runwayml/avatars-sdk-react/blob/main/README.md#webcam--screen-sharing) do README do SDK React e o [guia de integração](/characters/integration#webcam-and-screen-sharing).

## Como obter ajuda {#getting-help}

| Recurso | Descrição |
| - | - |
| [Portal do desenvolvedor](/console/keys) | Gerenciar avatares, ver logs, acessar o painel |
| [Repositório do SDK](https://github.com/runwayml/avatars-sdk-react) | Relatar bugs, ver exemplos, conferir versões |
| Suporte da conta | Fale com o seu gerente de conta da Runway |

Ao relatar problemas, inclua:

* Navegador e versão
* Versão do SDK (`npm list @runwayml/avatars-react` ou `npm list @runwayml/avatars`)
* Mensagens de erro do console do navegador
* ID da sessão (se disponível)
* Passos para reproduzir
