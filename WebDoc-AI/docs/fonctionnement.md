# Fonctionnement de WebDoc AI

## 1. Entrée

L'utilisateur fournit une URL publique et accessible, par exemple :

```text
https://example.com
```

Il peut préciser les pages à privilégier, la profondeur d'exploration ou le scénario à enregistrer. En l'absence de précision, les valeurs par défaut du projet s'appliquent.

## 2. Validation

Avant d'ouvrir le navigateur, vérifier :
- que le schéma est HTTP ou HTTPS ;
- que l'hôte est valide ;
- que l'adresse ne cible pas localhost, une adresse privée, link-local ou une ressource interne ;
- que les redirections ne conduisent pas vers une destination interdite ;
- que les liens suivis respectent la politique de domaine configurée.

Une simple validation syntaxique ne suffit pas : les destinations doivent être contrôlées au moment de la navigation afin de limiter les risques SSRF et de redirection.

## 3. Exploration

Pour chaque page autorisée, collecter uniquement les informations utiles et visibles :
- URL finale ;
- titre de la page ;
- description et texte principal ;
- liens internes ;
- menus, boutons et formulaires visibles ;
- captures d'écran si elles sont utiles ;
- erreurs ou contenus inaccessibles.

Ne pas inventer le comportement d'une fonctionnalité à partir de son seul libellé. Une fonctionnalité doit être observée ou marquée comme non vérifiée.

## 4. Génération documentaire

Produire une documentation compréhensible par un utilisateur final :
- présentation générale du site ;
- plan des pages ;
- description de chaque page ;
- fonctionnalités observées ;
- procédures d'utilisation étape par étape ;
- captures d'écran pertinentes ;
- limites et éléments non vérifiés.

## 5. Vidéo

Enregistrer un parcours cohérent qui montre les principales pages et fonctionnalités accessibles sans action destructive. La vidéo doit être lisible, ne pas exposer de secrets et être sauvegardée avec un nom explicite.

Si une interaction nécessite une connexion, un compte ou une donnée privée, demander des instructions à l'utilisateur au lieu de contourner la protection.

## 6. Sortie

Chaque exploration doit disposer de son propre dossier dans `output/`, afin de ne pas mélanger les résultats de plusieurs sites. Voir `references/documentation.md` et `references/video.md` dans le skill pour les conventions de sortie.
