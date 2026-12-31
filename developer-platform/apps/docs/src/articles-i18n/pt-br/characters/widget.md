---
title: Widget incorporado
summary: Adicione um personagem da Runway a qualquer site com uma única tag script: sem servidor, sem chave de API no cliente e sem React.
type: guide
updated: 2026-12-30
related:
  - /characters/integration: Crie sua própria chamada
  - /characters/create-your-own: Crie o personagem primeiro
---

O widget incorporado é a forma mais simples de colocar um personagem da Runway no seu site. Adicione uma única tag script ao HTML e os visitantes já podem iniciar uma conversa em vídeo: sem backend, sem React e sem gerenciar chaves de API no cliente.

::video k-a7wBVYQrw Incorpore um personagem ao seu site

**Links úteis:**

* [Portal do desenvolvedor](/console/keys)

## Quando usar o widget {#when-to-use-the-widget}

| | Widget | [React SDK](/characters/integration) |
| - | - | - |
| **Configuração** | Uma tag script | Rota de servidor + React |
| **Exige servidor** | Uma | Sim |
| **Personalização** | Configuração no portal | Controle total por código |
| **Ideal para** | Páginas de marketing e suporte | Apps personalizados, integrações |

Use o widget quando quiser a integração mais simples. Use o [SDK React](/characters/integration) quando precisar de controle total sobre a UI e o ciclo de vida da sessão.

> [!NOTE] Acesso público
> O widget é executado inteiramente no navegador, sem chave de API no servidor. A **lista de domínios permitidos** é a principal barreira de segurança. Ative o widget só para personagens que você pretende deixar acessíveis ao público.

## Configuração {#setup}

### 1. Abra o personagem {#1-open-your-character}

Acesse o [portal do desenvolvedor](/console/keys) e clique no personagem que quer incorporar.

![Página de detalhes do personagem no portal do desenvolvedor](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/widget/1-character-detail.webp)

### 2. Configure a aba Embed {#2-configure-the-embed-tab}

Acesse a aba **Embed**. Adicione pelo menos uma origem permitida (por exemplo, `http://localhost:3000` para desenvolvimento local) e ajuste os limites e o estilo ao seu site. Veja os detalhes de cada opção em [Configuração](#configuration), abaixo.

![Aba Embed com o código de incorporação, as origens permitidas e as opções de interface](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/widget/2-embed-tab-top.webp)

### 3. Veja a prévia e copie o código de incorporação {#3-preview-and-copy-the-embed-code}

Use **Preview** para conferir as alterações e copie a tag script mostrada no topo da página.

![Prévia do widget com o botão de abertura no canto inferior direito](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/widget/5-preview.webp)

### 4. Adicione a tag script ao seu site {#4-add-the-script-tag-to-your-site}

Cole o trecho no HTML do site, antes da tag de fechamento `</body>`:

::sample add-the-widget-to-a-site--widget-html

É só isso: recarregue a página e o botão do widget aparecerá no canto. Os visitantes podem clicar nele para começar uma conversa com o personagem.

## Configuração {#configuration}

Toda a configuração é feita na aba **Embed** do portal do desenvolvedor.

### Origens permitidas {#allowed-origins}

O widget só carrega nas origens que você permitir explicitamente. Adicione o domínio de produção (e os de staging ou prévia) na seção **Allowed origins**.

Solicitações de origens fora da lista são rejeitadas.

### Limites {#limits}

| Configuração | Descrição |
| - | - |
| **Max Duration** | Duração máxima da sessão em segundos (padrão: 120) |
| **Max Daily** | Número máximo de chamadas por dia |

### Interface {#interface}

Personalize a aparência do widget de acordo com a sua marca:

* **Icon** — use o ícone padrão ou envie uma imagem própria
* **Label** — mostre ou oculte um texto ao lado do ícone (por exemplo, "Precisa de ajuda?")
* **Colors** — defina a cor do ícone e do rótulo, a cor de fundo e as cores do CTA
* **CTA copy** — personalize o texto da chamada para ação (por exemplo, "Pergunte qualquer coisa")
* **Layout** — escolha entre a visualização compacta e a expandida, e se o widget já começa expandido
* **Video call** — escolha entre o formato circular e o de videochamada completa
* **Placement** — posicione o widget (por exemplo, no canto inferior direito)

### Opções {#options}

* **Share screen automatically** — quando ativada, a tela do visitante é compartilhada automaticamente com o personagem no início da chamada

## Solução de problemas {#troubleshooting}

* **O widget não carrega:** confirme que a origem da página está na lista **Allowed origins**. Ela precisa ser exatamente igual, incluindo protocolo e porta.
* **Posição da tag script:** a tag `<script>` deve vir antes da tag de fechamento `</body>` para que o conteúdo da página carregue primeiro.
* **Sem créditos:** confirme que a sua conta do Runway Dev tem créditos para que os visitantes possam iniciar uma chamada.

### Próximos passos {#next-steps}

- [Como criar a sua integração](/characters/integration): para ter controle total sobre a UI e o ciclo de vida da sessão, crie uma integração própria com o SDK React.
