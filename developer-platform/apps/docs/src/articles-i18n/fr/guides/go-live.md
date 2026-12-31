---
title: Liste de contrôle avant la mise en production
summary: Préparez votre intégration Runway Dev pour la production. Consultez notre liste de contrôle sur la sécurité, les performances et les bonnes pratiques avant le lancement.
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: Les limites de chaque palier
  - /usage/autobilling: Ne manquez jamais de crédits
  - /errors/errors: Quelles erreurs relancer
---

Avant la mise en ligne, vérifiez soigneusement que tout est en ordre. Cette liste rassemble des points auxquels vous ne penseriez peut-être pas.

## 1. Gérer votre utilisation {#1-manage-your-usage}

### Passer au niveau supérieur {#tier-up}

Les limites de votre projet dépendent des [niveaux](/usage/tiers). Si vous avez peu testé ou ajouté peu de crédits, votre niveau peut ne pas permettre assez de générations par jour ou de [générations simultanées](/usage/tiers#concurrency-limit) pour répondre à la demande de vos utilisateurs.

Pour passer au niveau supérieur, il faut ajouter des crédits et attendre un délai défini par le niveau. Si vous avez une estimation du nombre de générations, visez un niveau qui autorise ce volume quotidien.

### Configurer la facturation automatique {#set-up-autobilling}

Assurez-vous d’avoir configuré la facturation automatique pour votre projet. Elle évite que votre intégration se retrouve à court de crédits. Pour la configurer, ajoutez un moyen de paiement, puis indiquez le seuil en dessous duquel votre solde est rechargé et le nombre de crédits à ajouter.

Pour en savoir plus, consultez la [documentation sur la facturation automatique](/usage/autobilling).

## 2. Tester votre intégration {#2-test-your-integration}

Vérifiez que vous avez testé votre intégration en profondeur. Elle doit pouvoir supporter différents types d’échecs, comme les erreurs `429 Too Many Requests` (limite de débit atteinte) et `503 Service Unavailable` (interruption de service).

La liste complète des erreurs figure sur [notre page des erreurs](/errors/errors).

### Vérifier la validation de votre intégration {#check-your-integrations-validation}

Consultez aussi la [documentation de l’API](/api) pour vous assurer que les entrées transmises sont validées. Par exemple, un `promptImage` désignant une image trop grande ou un codec non pris en charge provoque une erreur `400 Bad Request`. Testez des entrées variées pour ne manquer aucun cas particulier.

Toutes les URL transmises doivent respecter les consignes de la [documentation sur les entrées](/assets/inputs).

## 3. Sécuriser votre intégration {#3-secure-your-integration}

Il est important de sécuriser votre intégration pour éviter tout usage abusif de votre clé. Voici quelques étapes essentielles.

Si vous découvrez qu’une clé a été stockée de façon non sécurisée, désactivez-la immédiatement depuis l’onglet API Keys du portail développeur.

### Stocker votre clé en lieu sûr {#ensure-your-key-is-stored-securely}

N’inscrivez jamais votre clé API en dur dans votre application. Chargez-la depuis un stockage sécurisé (comme un gestionnaire de secrets) ou depuis des variables d’environnement définies de façon sécurisée.

Vérifiez bien que votre clé n’est pas stockée dans votre code : toute personne ayant accès au code source (ou à une copie) pourrait en abuser. Vous pouvez facilement la rechercher avec `git grep` :

::sample find-a-leaked-key--git

Méthodes de stockage recommandées :

* [HashiCorp Vault](https://www.hashicorp.com/products/vault)
* [AWS Secrets Manager](https://aws.amazon.com/secrets-manager/)
* [Google Cloud Secret Manager](https://cloud.google.com/secret-manager)
* [Azure Key Vault](https://azure.microsoft.com/en-us/services/key-vault/)
* [Variables d’environnement Render](https://docs.render.com/configure-environment-variables)
* [Variables de configuration Heroku](https://devcenter.heroku.com/articles/config-vars)

### Ne plus partager les clés {#stop-sharing-keys}

Créez autant de clés API que nécessaire et révoquez-les lorsqu’elles ne servent plus. Si vous avez un environnement de préproduction, créez-lui une clé distincte de celle de production. Si des développeurs testent sur leur machine, chacun doit avoir sa propre clé.

Toute clé partagée entre plusieurs personnes ou environnements doit être désactivée et remplacée.

## 4. Surveiller votre intégration {#4-monitor-your-integration}

Pour diagnostiquer les problèmes, il est important de savoir comment votre intégration se comporte en production. Voici quelques indicateurs à mesurer :

1. **Taux d’erreur de l’API** : certaines erreurs sont normales (comme `404 Not Found` lors de requêtes idempotentes de suppression de tâches), mais vérifiez que vous n’en recevez pas en production. Une erreur comme `429 Too Many Requests` indique que votre intégration a été temporairement bloquée après avoir atteint une limite.
2. **Nombre de requêtes API** : sachez combien de requêtes votre intégration effectue par jour. Vous comprendrez ainsi combien de crédits vous utilisez et à quel point vous approchez des limites de votre niveau.
3. **Nombre de tâches ralenties** : vous pouvez traiter sans risque les tâches `THROTTLED` comme des tâches `PENDING`, mais leur trop grand nombre peut indiquer que votre intégration approche de sa limite de génération.

Pour répartir l’utilisation des crédits par équipe, environnement ou campagne, étiquetez chaque requête et regroupez le rapport d’utilisation par étiquette. Consultez [Étiquettes de requête](/usage/request-tags).

### Vérifier que vous recevez nos e-mails {#ensure-youre-receiving-emails}

Les e-mails concernant votre intégration sont envoyés à l’adresse utilisée pour votre inscription au portail développeur. Vérifiez que cette adresse est consultée et que les e-mails de Runway ne sont pas classés comme indésirables. Vous recevrez des messages sur les prélèvements automatiques et leurs échecs : si vous les manquez, votre intégration peut se retrouver à court de crédits.

### Éviter la suspension du compte {#avoid-account-suspension}

Runway [modère les requêtes dangereuses](/api-details/moderation). Un trop grand nombre de requêtes modérées entraîne la suspension du compte.

Assurez-vous que votre cas d’usage ne relève pas de [nos catégories modérées](/api-details/moderation#moderated-content-categories). Si nécessaire, mettez en place une modération de contenu avant d’envoyer des requêtes à Runway.
