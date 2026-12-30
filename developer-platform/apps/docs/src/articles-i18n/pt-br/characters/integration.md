---
outdated: true
title: Crie uma integração
summary: Coloque um personagem no seu app. Seu servidor inicia a chamada e o navegador entra nela.
type: guide
updated: 2026-12-30
related:
  - /characters/screens: Deixe o personagem ver uma câmera ou tela
  - /characters/tools: Deixe o personagem fazer coisas
  - /characters/troubleshooting: Resolva uma chamada que não funciona
---

## Como as partes se encaixam {#how-the-parts-fit}

```states
# O navegador
Pedir: A pessoa inicia uma chamada
# Seu servidor
Criar: Fazer uma sessão com sua chave
Esperar: Verificar até ela ficar pronta
Conectar: Obter os dados da chamada uma vez
# A chamada
Entrar: O navegador conecta e eles conversam
```

Sua chave fica no servidor. O navegador só recebe dados que valem para uma chamada.

> [!WARNING] Guarde a chave no servidor
> Se uma chave chegar a um navegador ou repositório público, [troque-a](/guides/api-keys) na hora.

## Instale os pacotes {#install-the-packages}

::sample install-the-characters-packages--react

No servidor, defina `RUNWAYML_API_SECRET` com sua [chave de API](/console/keys).

## Adicione a rota do servidor {#add-the-server-route}

Esta rota cria uma sessão, espera por ela e retorna o que o navegador precisa. Ela é para Next.js, mas os mesmos passos funcionam em qualquer servidor.

::sample add-a-character-to-a-next-js-app--app-api-avatar-session-route-ts

Antes de publicar, verifique quem está pedindo. Sem isso, quem achar a rota pode iniciar chamadas que você paga.

Salve o ID da sessão nos seus registros. Você precisa dele depois para [ler a chamada](/characters/concepts#read-a-call-afterwards).

## Mostre a chamada {#show-the-call}

`AvatarCall` conecta e desenha a chamada inteira para você.

::sample add-a-character-to-a-next-js-app--app-page-tsx

Troque `customer-service` pelo ID do [seu próprio personagem](/characters/create-your-own).

### Deixe as pessoas compartilharem a tela {#let-people-share-their-screen}

::sample add-a-character-to-a-next-js-app--app-screen-share-page-tsx

[Câmera e tela](/characters/screens) mostra outras formas de fazer isso.

### Crie seu próprio design {#design-it-yourself}

Use `AvatarSession` quando quiser seus próprios botões e layout. `useAvatarSession` informa o estado da chamada, e `useLocalMedia` liga e desliga o microfone e a câmera.

::sample add-a-character-to-a-next-js-app--components-customavatarui-tsx

## Sem React {#without-react}

Instale o pacote básico. Ele funciona com Svelte, Vue ou uma página comum.

::sample install-the-characters-packages--without-react

Mantenha a mesma rota do servidor. No navegador, `streamTo` entra na chamada e mostra o personagem em um elemento de vídeo.

::sample add-a-character-without-react--main-ts

Para conectar primeiro e escolher o elemento de vídeo depois, chame `connect` com as credenciais e então `streamTo` na sessão.

## Navegadores {#browsers}

| | |
| --- | --- |
| Chrome | 74 ou mais recente |
| Edge | 79 ou mais recente |
| Firefox | 78 ou mais recente |
| Safari | 14.1 ou mais recente |

As pessoas precisam permitir o microfone. A câmera só precisa de permissão se você a usar.
