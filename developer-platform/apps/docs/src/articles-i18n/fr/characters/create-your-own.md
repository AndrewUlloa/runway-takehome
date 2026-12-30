---
outdated: true
title: Avatars personnalisés
summary: Créez un personnage à partir d’une image, puis appelez-le depuis l’exemple d’application.
type: guide
updated: 2026-12-30
related:
  - /characters/custom-voice: Lui donner sa propre voix
  - /characters/documents: Lui apprendre votre produit
  - /characters/concepts#create-an-avatar: Faire la même chose en code
---

## Créer le personnage {#create-the-character}

Dans le portail développeur, ouvrez **Characters** et choisissez **Create a Character**. Remplissez ensuite le formulaire :

1. **Picture.** Utilisez une photo ou un dessin net d’un seul visage, de face, bien éclairé. Une image large convient le mieux.
2. **Voice.** Écoutez-en quelques-unes et choisissez.
3. **Instructions.** Dites qui est le personnage, à quoi il aide et ce qu’il ne doit pas faire.
4. **Starting script.** Écrivez ses premiers mots, si vous voulez qu’il parle en premier.
5. **Knowledge.** Ajoutez un fichier `.txt` avec les faits qu’il doit connaître. C’est aussi facultatif.

Choisissez **Create Character**. La page du personnage affiche son **Avatar ID**. Copiez-le.

> [!WARNING] Personnes réelles
> Demandez l’accord d’une personne avant d’utiliser son visage ou sa voix.

### Des instructions pour commencer {#instructions-you-can-start-from}

```text Instructions
You are Ada, the help desk assistant for a bike shop.
Answer questions about orders, repairs and opening hours.
Keep each answer to two sentences, and ask one question at a time.
If you don't know something, say so and offer to pass it to a person.
```

## L’utiliser dans l’exemple d’application {#use-it-in-the-sample-app}

Lancez d’abord l’application du [guide de démarrage Characters](/characters/quickstart). Modifiez ensuite deux choses :

1. Dans `app/page.tsx`, mettez l’ID, le nom et l’image de votre avatar à la place de ceux de l’exemple.
2. Dans `app/api/avatar/connect/route.ts`, réglez le `type` de l’avatar sur `custom`.

Voici les deux ensemble :

::sample add-a-character-to-a-next-js-app--lib-my-avatar-ts

Relancez l’application. Votre personnage est sur la page, prêt pour un appel.

## Le modifier plus tard {#change-it-later}

Ouvrez le personnage dans le portail développeur, ou [mettez-le à jour en code](/api/avatars). Les nouveaux appels utilisent les modifications. Pour ne changer qu’un appel, [envoyez la modification avec la session](/characters/concepts#change-it-for-one-call).
