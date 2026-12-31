---
title: Niveaux d’utilisation et limites de l’API
summary: Comprendre les niveaux d’utilisation et les limites de débit de Runway Dev : quotas de requêtes, options de montée en charge et avantages de chaque niveau.
type: reference
updated: 2026-12-30
related:
  - /guides/limits: Que faire quand vous atteignez une limite
  - /usage/autobilling: L’effet du plafond de dépenses sur les paiements automatiques
  - /guides/enterprise: Aller au-delà du palier le plus élevé
---

Pour protéger notre API contre les abus et garantir un accès équitable à nos modèles, nous limitons le nombre de générations que vous pouvez créer. [Créez un compte](/sign-up) pour commencer.

## Niveaux d’utilisation {#usage-tiers}

Chaque projet Runway Dev est soumis à des limites fixées par son niveau. Elles s’appliquent par modèle et par projet. Au niveau 3, par exemple, votre projet peut lancer en même temps 5 générations Gen-4.5 et 5 générations Veo 3.1.

La plupart des modèles d’une même modalité partagent les mêmes limites de simultanéité, fixées par votre niveau et indiquées ci-dessous. Ruby, Enhance Frame Rate et les modèles d’agrandissement Magnific ont un tableau à part (avec des limites identiques entre eux). Eleven v4 a les mêmes limites qu’Eleven v3. Eleven v4 Turbo a les mêmes limites qu’Eleven v4. Eleven Music v2.5 a les mêmes limites qu’Eleven v4. ACE Music v1 a les mêmes limites qu’Eleven Music v2.5. Seedance 2.5 suit les limites vidéo à toutes les résolutions : les requêtes en 480p, 720p, 1080p et 4K comptent dans les mêmes limites de simultanéité et de générations quotidiennes Seedance 2.5 du projet, sans quota distinct pour la 4K. Seedance 2.6 a les mêmes limites vidéo que Seedance 2.5, comptées séparément pour Seedance 2.6. Ses requêtes en 720p, 1080p et 4K partagent un seul quota.

HappyWan Prime suit aussi les limites vidéo. Ses requêtes 4K en SDR et en HDR comptent dans les mêmes limites HappyWan Prime du projet que celles en 480p, 720p et 1080p. Lorsque votre projet atteint le critère de dépense du niveau suivant, il y passe automatiquement, sans délai d’attente.

| Palier | Palier 1 | Palier 2 | Palier 3 | Palier 4 | Palier 5 |
| --- | --- | --- | --- | --- | --- |
| Dépense mensuelle maximale | $100 | $500 | $2,000 | $20,000 | $100,000 |
| Comment l’atteindre | Par défaut | Dès 50 $ d’achats | Dès 100 $ d’achats | Dès 1 000 $ d’achats | Dès 5 000 $ d’achats |

**Limite de simultanéité, par modèle**

| Type de modèle | Palier 1 | Palier 2 | Palier 3 | Palier 4 | Palier 5 |
| --- | --- | --- | --- | --- | --- |
| Vidéo | 1 | 3 | 5 | 10 | 20 |
| Image | 2 | 3 | 5 | 10 | 20 |
| Agrandissement (Ruby, Enhance Frame Rate, Magnific) | 2 | 3 | 5 | 10 | 20 |
| Audio | 1 | 3 | 5 | 10 | 20 |
| Parole et musique | 1 | 3 | 5 | 10 | 20 |
| 3D | 1 | 3 | 5 | 10 | 20 |

**Nombre maximal de générations par jour, par modèle**

| Type de modèle | Palier 1 | Palier 2 | Palier 3 | Palier 4 | Palier 5 |
| --- | --- | --- | --- | --- | --- |
| Vidéo | 50 | 500 | 1,000 | 5,000 | 25,000 |
| Image | 200 | 1,000 | 2,000 | 10,000 | 30,000 |
| Agrandissement (Ruby, Enhance Frame Rate, Magnific) | 200 | 1,000 | 2,000 | 10,000 | 30,000 |
| Audio | 50 | 500 | 1,000 | 5,000 | 25,000 |
| Parole et musique | 50 | 1,000 | 2,000 | 10,000 | 30,000 |
| 3D | 50 | 500 | 1,000 | 5,000 | 25,000 |

Pour en savoir plus sur les niveaux personnalisés, obtenir des limites plus élevées ou une simultanéité garantie, envoyez une demande d’exception depuis la page Usage du portail développeur, une fois connecté. Ces avantages, parmi d’autres, relèvent des [partenariats entreprise](/).

## Détails {#details}

### Limite de simultanéité {#concurrency-limit}

Il s’agit du nombre *maximal* de tâches que l’API vous permet d’exécuter en même temps. Au-delà, vos tâches ont un `status` de `"THROTTLED"` : elles sont enregistrées sur nos serveurs, mais pas encore placées dans la file de traitement. Elles y entrent à peu près dans l’ordre où elles ont été envoyées.

Tous les modèles de génération vidéo partagent les mêmes limites de simultanéité, de même que tous les modèles de génération d’images. Runway Characters a les mêmes limites que Gen-4.5 et les autres modèles vidéo. Ruby (`ruby`), Enhance Frame Rate (`enhance_frame_rate`) et les modèles d’agrandissement Magnific ont entre eux les mêmes limites de simultanéité et quotidiennes : sélectionnez-les dans le tableau ci-dessus pour voir les valeurs par niveau. Eleven v4 (`eleven_v4`) a les mêmes limites de simultanéité et quotidiennes qu’Eleven v3. Eleven v4 Turbo (`eleven_v4_turbo`) a les mêmes limites qu’Eleven v4. Eleven Music v2.5 (`eleven_music_v2_5`) a les mêmes limites qu’Eleven v4. Fish Audio S2.1 Pro (`fish_s2_1_pro`) et Fish Audio Drama 3 (`fish_drama_3`) ont les mêmes limites qu’Eleven v4. ACE Music v1 (`ace_music_v1`) a les mêmes limites qu’Eleven Music v2.5. Pour une simultanéité sur mesure, écrivez à enterprise@runwayml.com.

Dans de rares cas, la simultanéité peut être inférieure au maximum selon la charge du système. Si une simultanéité garantie (minimale) vous intéresse, contactez-nous avec le formulaire de demande d’exception de la page Usage du portail développeur.

#### Exemple de limite de simultanéité {#concurrency-limit-example}

Pour vous aider à comprendre ces limites, voici un exemple avec des valeurs approximatives.

Supposons que vous vouliez générer 200 vidéos avec une limite de simultanéité de 5 :

1. Vous pouvez envoyer les 200 tâches vidéo en même temps.
2. Runway gère la file d’attente et les exécute rapidement par groupes de 5, dans l’ordre de création.
3. Les 5 premières vidéos sont prêtes en 15 secondes, puis la génération des vidéos 6 à 10 commence. Elles sont prêtes 15 secondes plus tard.
4. Les 200 vidéos sont terminées en moins de 10 minutes (15 secondes x 200 vidéos / 5 en simultané).

### Pas de limite de requêtes par minute {#no-maximum-requests-per-minute-limit}

Il n’y a **pas de limite de requêtes par minute**, tant que vous respectez votre nombre maximal de générations par jour.

Si vous envoyez plus de générations que votre limite de simultanéité ne le permet, notre API met les requêtes supplémentaires en file d’attente. Inutile d’ajouter une gestion du débit à votre intégration.

### Nombre maximal de générations par jour {#maximum-daily-generations}

C’est le nombre maximal de générations que vous pouvez créer sur une période glissante de 24 heures. La limite se renouvelle en continu selon l’heure de chaque requête, et non à une heure fixe.

Si vous la dépassez, votre requête de création de tâche reçoit une réponse `429 Too Many Requests`, qui indique que votre quota est dépassé.

### Dépense mensuelle maximale {#maximum-monthly-spend}

C’est le montant que votre projet peut dépenser en crédits sur une période de 30 jours. Vous ne pourrez pas acheter au-delà, et la facturation automatique limitera les recharges à votre dépense mensuelle restante.
