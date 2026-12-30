---
outdated: true
title: Characters
summary: Um personagem que fala, ao vivo ou em um vídeo.
type: model
makes: realtime
added: 2026-08-06
updated: 2026-12-30
related:
  - /characters/quickstart: Converse com um personagem em poucos minutos
  - /guides/pricing#characters: Quanto custa uma sessão
---

```facts
ID do modelo: `gwm1_avatars`
Preço: US$ 0,02 para começar, depois US$ 0,02 a cada 6 segundos
Criado por: Runway
```

::playground

## O que faz {#what-it-does}

- [Uma conversa ao vivo](/characters) com uma pessoa no seu site.
- Um vídeo do personagem lendo seu roteiro ou seguindo sua gravação.

Uma sessão ao vivo dura de 10 segundos a 30 minutos. A pessoa vê e ouve o personagem, e ele responde.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Roteiro | Até 5.000 caracteres |
| Sessão ao vivo | De 10 segundos a 30 minutos |
| Personalidade | Até 10.000 caracteres |
| Ferramentas | Até 20 |

## Preço {#price}

| | |
| --- | --- |
| Sessão ao vivo | 2 créditos para começar, depois 2 a cada 6 segundos |
| Vídeo | 1 crédito por 3 segundos, com mínimo de 2 |
| Roteiro escrito | Mais 1 crédito por 50 caracteres |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Runway. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### Crie um vídeo {#make-a-video}

::sample avatar-video

### Inicie uma sessão ao vivo {#start-a-live-session}

::sample create-realtime-session
