---
title: Início rápido
summary: Crie em 5 minutos um app React que faz chamadas de vídeo com um personagem da Runway.
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: Use seu próprio personagem
  - /characters/integration: Adicione uma chamada a um app que você já tem
---

Neste tutorial, vamos criar um app web em React que faz chamadas de vídeo com um personagem da Runway, em menos de 5 minutos.

::video IRxGEaap4Wc Tutorial de início rápido

**Links úteis:**

* [Conta do Runway Dev](/sign-up)
* [Modelo do SDK de avatares da Runway](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple)

## 1. Crie uma conta no Runway Dev {#1-create-a-runway-dev-account}

Crie uma conta em [dev.runway.com](/sign-up).

![Página de login do Runway Dev](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/1.png)

Ao fazer login, você verá a aba "Characters" na barra superior, com alguns personagens predefinidos. Vamos fazer uma chamada de vídeo com a personagem "Mina".

![Aba Characters mostrando a personagem Mina](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/2.png)

## 2. Crie uma nova chave de API {#2-create-a-new-api-key}

Acesse a aba **Manage** na barra superior e clique no botão **New API key** no canto superior direito.

![Aba Manage com o botão New API key](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/3.png)

Dê um nome à chave e copie-a para um local seguro. Depois de fechar o pop-up, o valor não ficará mais disponível. Se precisar, você pode criar uma nova chave.

![Campo de nome da chave de API](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/4.png)

![Janela para copiar a chave de API](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/5.png)

## 3. Adicione créditos {#3-add-credits}

Na aba **Manage**, clique em **Billing** na barra lateral esquerda e adicione créditos à conta.

![Página Billing](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/6.png)

![Adição de créditos](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/7.png)

## 4. Baixe o modelo de app React {#4-download-the-react-app-template}

No terminal, execute este comando para copiar o [modelo](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple) para o seu diretório local:

::sample start-from-a-characters-template--next-js

## 5. Instale os pacotes {#5-install-packages}

Confirme que você está usando **Node.js 18+** e instale as dependências:

```bash Terminal
npm install
```

## 6. Defina a sua chave de API {#6-set-your-api-key}

Copie o arquivo `.env.example` como `.env` e cole a sua chave de API:

::sample set-the-key-as-a-variable--env

## 7. Execute o app {#7-run-the-app}

```bash Terminal
npm run dev
```

O servidor inicia em [http://localhost:3000](http://localhost:3000/). Clique na personagem Mina para começar uma conversa.

![Tela de seleção de personagem](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/8.png)

![Chamada de vídeo ativa](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/9.png)

## Solução de problemas {#troubleshooting}

* **Erros de chave de API:**
  * Confirme que copiou a chave de API inteira. Ela começa com `key_`, seguido de 128 caracteres hexadecimais.
  * Confirme que a chave está ativa. Chaves desativadas são rejeitadas.
* **Sem créditos:** confirme que a sua conta do Runway Dev tem créditos antes de iniciar uma chamada.

## Próximos passos {#next-steps}

- [Crie os seus próprios personagens](/characters/create-your-own): crie o seu próprio personagem a partir de uma única imagem, sem treinamento.
