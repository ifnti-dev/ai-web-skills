# Référence — Sécurité et périmètre autorisé

## Autorisation

N'explorer que les sites pour lesquels l'utilisateur est autorisé à effectuer cette opération. Respecter les conditions d'utilisation, les règles d'accès et les limites de fréquence du site.

## URL et réseau

- Autoriser uniquement HTTP et HTTPS.
- Refuser localhost, les IP privées, loopback, link-local, multicast et les destinations internes.
- Vérifier les adresses IP après résolution DNS et au moment de la connexion.
- Revalider chaque redirection avant de la suivre.
- Empêcher les changements de domaine/origine non autorisés.
- Ne pas se fier uniquement à une validation textuelle de l'URL.
- Ne jamais ouvrir des URL `file:`, `ftp:`, `javascript:` ou autres schémas non autorisés.

## Actions interdites sans autorisation explicite

- achat, paiement ou réservation engageante ;
- envoi de message ou de formulaire réel ;
- création, modification ou suppression de compte ou de données ;
- publication de contenu ;
- changement de paramètres ayant un effet réel ;
- téléchargement ou ouverture de fichiers suspects.

## Authentification et protections

- Ne pas contourner CAPTCHA, paywall, MFA, contrôle d'accès ou mécanisme anti-bot.
- Ne pas chercher à extraire des identifiants.
- Ne pas demander à l'utilisateur de transmettre son mot de passe dans la conversation.
- Si une session authentifiée est indispensable, demander une méthode d'accès sûre et approuvée par l'utilisateur.

## Données collectées

- Collecter uniquement ce qui est nécessaire à la documentation.
- Exclure les secrets, cookies, jetons et données personnelles.
- Ne pas intégrer de données sensibles dans les captures ou vidéos.
- Respecter les limites de débit et arrêter en cas de comportement anormal.

En cas de doute sur une destination ou une action, ne pas l'exécuter ; expliquer le blocage et demander une autorisation ou une précision.


