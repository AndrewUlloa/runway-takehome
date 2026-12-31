---
title: Crie os seus próprios personagens
summary: Crie o seu próprio personagem da Runway com apenas uma imagem e faça uma chamada de vídeo com ele em 5 minutos.
type: guide
updated: 2026-12-30
related:
  - /characters/custom-voice: Dê a ele uma voz própria
  - /characters/documents: Ensine sobre seu produto
  - /characters/concepts#creating-a-character: Faça o mesmo no código
---

Neste tutorial, vamos criar o nosso próprio personagem e fazer uma chamada de vídeo com ele em um app React.

Precisamos de apenas uma imagem do personagem e já podemos ligar para ele, sem treinamento.

::video mXsi2ViqWP0 Tutorial: crie os seus próprios personagens

**Links úteis:**

* [Conta do Runway Dev](/sign-up)
* [Modelo do SDK de avatares da Runway](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple)

## 1. Crie uma conta no Runway Dev {#1-create-a-runway-dev-account}

Crie uma conta em [dev.runway.com](/sign-up).

![Página de login do Runway Dev](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/1.png)

Ao fazer login, você verá a aba "Characters" na barra superior.

## 2. Crie o seu próprio personagem {#2-create-your-own-character}

Clique no botão "Create a Character".

![Aba Characters com o botão Create a Character](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/2.png)

![Formulário de criação de avatar](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/10.png)

### 2-1. Envie uma imagem do personagem {#2-1-upload-a-character-image}

Algumas dicas para escolher uma boa imagem:

* Use fotos frontais, de alta qualidade e bem iluminadas
* Garanta que o rosto esteja bem visível e centralizado
* Evite imagens com várias pessoas ou obstruções
* Recomendado: proporção 16:9

![Envio da imagem do personagem](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/11.png)

### 2-2. Escolha uma voz {#2-2-choose-a-voice}

Clique no botão "play" para ouvir cada opção de voz e selecione a que preferir. Também há opções para personalizar a voz.

### 2-3. Insira as instruções {#2-3-input-instructions}

Insira as "Instructions" do personagem. Por exemplo: "O seu nome é xxx, você trabalha no atendimento ao cliente de uma empresa chamada xxx. Você ajuda os usuários com as dúvidas deles."

![Campo de instruções](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/12.png)

### 2-4. Insira um script inicial (opcional) {#2-4-input-a-starting-script-optional}

Se quiser que o personagem diga algo no início de cada conversa, insira um "Starting script". Por exemplo: "Olá, meu nome é xxx, como posso ajudar?"

> [!NOTE] Substituições por chamada
> As instruções e o script inicial definidos aqui passam a ser os padrões de todas as sessões. Você pode substituí-los em cada chamada para incluir contexto específico do usuário, como o nome ou os dados da conta. Veja [Substituições por chamada](/characters/concepts#per-call-overrides).

### 2-5. Envie conhecimento (opcional) {#2-5-upload-knowledge-optional}

Se houver textos mais longos que o personagem precise conhecer, envie um arquivo `.txt`. Por exemplo, um arquivo `.txt` com as informações de produto que ele deve saber.

### 2-6. Crie o personagem {#2-6-create-the-character}

Clique em "Create Character".

Você verá uma página do personagem como esta. Copie o "Avatar ID". É um UUID com 32 dígitos hexadecimais (por exemplo, `8be4df61-93ca-11d2-aa0d-00e098032b8c`).

![Página do personagem mostrando o Avatar ID](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/13.png)

## 3. Use o personagem personalizado no seu app React {#3-use-the-custom-character-in-your-react-app}

Se ainda não fez isso, veja o [tutorial de início rápido anterior](/characters/quickstart) ou o [modelo de app React](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple) e siga as instruções do README para executar o app.

Com o app em execução, atualize o código em dois lugares:

**1.** Em `my-avatar-app/app/page.tsx`, troque o `id` de `MY_AVATAR` pelo ID do avatar que você acabou de criar. Se quiser, atualize também `name` ou `imageUrl`.

::sample add-a-character-to-a-next-js-app--lib-my-avatar-ts

**2.** Em `my-avatar-app/app/api/avatar/connect/route.ts`, altere o tipo do avatar para `"custom"`.

```ts TypeScript
const avatar = { type: "custom" as const, avatarId: avatarId };
```

Execute o app novamente: o seu personagem aparecerá na página e você poderá começar a conversar com ele.

![Personagem personalizado no app](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/14.png)

![Chamada de vídeo ativa com o personagem personalizado](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/15.png)

É só isso! Personagens personalizados têm inúmeras aplicações, e queremos muito ver os seus. Em caso de dúvidas, fale com o [suporte da Runway](https://help.runwayml.com/hc/en-us/requests/new).

## Próximos passos {#next-steps}

- [Adicione conhecimento ao seu personagem](/characters/documents): envie documentos para dar a ele conhecimento especializado.
