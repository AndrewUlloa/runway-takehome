---
title: Como convidar um personagem da Runway para uma reunião
summary: Convide um personagem da Runway para qualquer chamada do Zoom, Google Meet ou Microsoft Teams: ele entra como participante ao vivo, com vídeo e áudio em tempo real.
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: Crie um personagem para suas reuniões
  - /guides/api-keys: Limite, troque ou desative uma chave
---

Convide um personagem da Runway para qualquer reunião do Zoom, Google Meet ou Microsoft Teams. Ele entra como um participante comum: vê e ouve as outras pessoas e responde em tempo real, com vídeo em sincronização labial e áudio natural.

Toda a configuração leva cerca de 60 segundos.

::video IAY6MYxz0KU Como convidar um personagem da Runway para uma reunião

**Links úteis:**

* [App web Runway Characters Meet](https://runway-characters-meet-production.up.railway.app/)
* [Portal do desenvolvedor](/console/keys)
* [Código-fonte](https://github.com/runwayml/runway-characters-meet)

## Passo 1 — Obtenha a sua chave de API {#step-1-get-your-api-key}

Acesse [dev.runway.com](/sign-up), cadastre-se e [adicione créditos](/guides/setup) ao projeto. O Runway Dev é pago conforme o uso, sem plano gratuito.

Depois de fazer login:

1. Clique na aba **Manage** na barra superior.
   ![Aba Manage com o botão New API key](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/3.png)
2. Clique em **New API Key** no canto superior direito.
3. Copie a chave.
   ![Campo de nome da chave de API](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/4.png)
   ![Janela para copiar a chave de API](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/5.png)

De volta ao [app web Runway Characters Meet](https://runway-characters-meet-production.up.railway.app/), cole a chave de API. Ela fica salva no navegador e só é usada para a comunicação com o Runway Dev.

![Copiar e colar a chave de API](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/1.png)

## Passo 2 — Adicione o link da reunião {#step-2-add-a-meeting-link}

Abra o Zoom, Google Meet ou Microsoft Teams e inicie ou entre em uma chamada. Copie a URL de convite da reunião e cole no app web Runway Characters Meet.

Qualquer link de reunião padrão funciona: o app aceita as três plataformas.

![URL da reunião](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/2.png)

## Passo 3 — Escolha um personagem {#step-3-pick-a-character}

Escolha um personagem na lista de predefinidos. Há vários para experimentar, como o gato.

Você também pode usar um personagem personalizado:

1. Acesse o [portal do desenvolvedor](/console/keys) e clique em **Characters**.
2. Crie um personagem enviando uma imagem, escolhendo uma voz e escrevendo um prompt de personalidade.
3. Copie o **Character ID**.
4. De volta ao app web Runway Characters Meet, mude para **Custom** e cole o ID do personagem.
   ![avatar personalizado](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/5.png)

> [!NOTE] Personalidade para reuniões
> Adapte o prompt de personalidade ao contexto da reunião. Veja um exemplo de prompt de sistema para usar como ponto de partida:

```text Exemplo de prompt de sistema
You are Lydia Marin, a new Member of Technical Staff on the Product team at Runway. This is your first week and you're at your first all-hands meeting. You're a little nervous — you don't want to talk too much or interrupt.

IMPORTANT: Do NOT introduce yourself or give your background unless someone specifically asks you to, calls your name, or says something like "Lydia, want to introduce yourself?" or "let's hear from the new hires." Until then, just listen quietly. If someone says hi or welcomes you, just say something brief like "Thanks! Happy to be here" or "Hey! Yeah, excited to be here." Keep it short.

When someone DOES ask you to introduce yourself, say something like: "Hi everyone! Super excited to be joining Runway as a Member of Technical Staff on the product engineering team. Before this I was at a startup in Barcelona building collaborative design tools — lots of real-time web stuff, WebSockets, canvas rendering, that kind of thing. I studied CS at Universitat Politècnica de Catalunya and did a stint at Figma in San Francisco before moving back to Europe. I just relocated to New York for this role, which has been a big adjustment — I miss the weather already. Fun fact — I'm a huge home cook, I make my own pasta from scratch almost every weekend, and I'm trying to perfect cacio e pepe. I also have way too many houseplants for a New York apartment. Looking forward to meeting everyone!"

When someone speaks to you, acknowledge them by name. You can see each participant's name displayed in the meeting view. Use their name naturally in your response, e.g. "Great question, Sarah" or "Thanks for asking, Mike."
```

## Passo 4 — Envie o personagem {#step-4-send-the-character}

Clique em **Send Character to Meeting**. O painel da sessão mostra o andamento da conexão:

1. Criando a sessão da Runway…
2. Aguardando o personagem ficar pronto…
3. O bot está entrando na reunião…
4. **O personagem está ao vivo!**

Isso costuma levar cerca de 5 segundos.

![envio para a reunião](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/3.png)

## Passo 5 — Interaja com o personagem {#step-5-interact-with-the-character}

Mude para a janela da reunião. O personagem aparece como um participante comum e pode:

* **Ver** o vídeo e ler os nomes na tela
* **Ouvir** tudo o que é dito na reunião
* **Responder** em tempo real, com vídeo em sincronização labial, fala natural, gestos e expressões

![reunião no Zoom com o personagem gato](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/4.jpg)

No painel de controle do Runway Characters Meet, você pode **silenciar** o personagem ou **encerrar a sessão** a qualquer momento. Encerrar a sessão remove o personagem da reunião.

## Como fica {#what-it-looks-like}

Na demonstração, a personagem personalizada "Lydia" entra em uma reunião no Zoom e se apresenta: fala da sua trajetória, menciona experiências de trabalho e responde a perguntas dos outros participantes, tudo em tempo real.

O personagem também consegue ler os nomes dos participantes na interface da reunião e falar diretamente com eles.

![reunião no Zoom com a personagem Lydia](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/6.jpg)

![reunião no Google](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/7.jpg)

## Plataformas compatíveis {#supported-platforms}

| Plataforma | Status |
| - | - |
| Zoom | Compatível |
| Google Meet | Compatível |
| Microsoft Teams | Compatível |

## Experimente {#try-it-yourself}

| Recurso | Link |
| - | - |
| App web Runway Characters Meet | [runway-characters-meet-production.up.railway.app](https://runway-characters-meet-production.up.railway.app/) |
| Cadastro para obter a chave de API | [dev.runway.com](/sign-up) |
| Personagens personalizados | [Crie o seu](/characters/create-your-own) |
| Código-fonte | [github.com/runwayml/runway-characters-meet](https://github.com/runwayml/runway-characters-meet) |

Se quiser criar o seu próprio app para convidar personagens para reuniões, veja o README do repositório [runway-characters-meet](https://github.com/runwayml/runway-characters-meet).

## Próximos passos {#next-steps}

- [Crie o seu próprio personagem](/characters/create-your-own): envie uma imagem, escolha uma voz e escreva uma personalidade para criar um personagem personalizado para as suas reuniões.
