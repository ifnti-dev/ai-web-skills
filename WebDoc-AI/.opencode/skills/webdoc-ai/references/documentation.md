# Référence — Génération de la documentation

## 1. Objectif

La documentation générée par WebDoc AI doit être un véritable guide d'utilisation destiné à une personne qui découvre le site web.

Elle ne doit pas être un rapport technique destiné aux développeurs.

L'objectif est de permettre à un utilisateur débutant de comprendre facilement :
- À quoi sert le site.
- Ce qu'il peut faire sur le site.
- Comment accéder aux différentes fonctionnalités.
- Comment utiliser chaque fonctionnalité étape par étape.
- Quels résultats il peut obtenir.

La documentation doit être rédigée en français simple, sauf demande contraire de l'utilisateur.

## 2. Principes de rédaction

Le guide doit respecter les règles suivantes :

- Utiliser des mots simples et des phrases courtes.
- Éviter le vocabulaire informatique compliqué.
- Expliquer les termes techniques lorsqu'ils sont indispensables.
- S'adresser directement au lecteur : « Cliquez sur... », « Ouvrez... », « Sélectionnez... ».
- Présenter les actions dans l'ordre où l'utilisateur doit les réaliser.
- Expliquer clairement où se trouvent les menus, boutons et liens.
- Indiquer ce qui se passe après chaque action.
- Utiliser des exemples simples lorsque cela facilite la compréhension.
- Éviter les longues descriptions et les répétitions.
- Ne pas recopier inutilement tout le contenu du site.
- Ne jamais inventer une fonctionnalité ou un résultat.

La documentation doit expliquer comment utiliser le site, et non comment son code informatique fonctionne.

## 3. Fiabilité des informations

Ne déduis pas le fonctionnement d'une action uniquement à partir de son apparence.

Distingue les trois situations suivantes :

- **Observé** : comportement réellement constaté pendant l'exploration.
- **Déduit** : fonctionnement probable, mais qui n'a pas été confirmé.
- **Non vérifié** : fonctionnalité inaccessible ou qui n'a pas pu être testée.

Une fonctionnalité déduite ou non vérifiée ne doit jamais être présentée comme une fonctionnalité confirmée.

Si une fonctionnalité nécessite une connexion ou des informations auxquelles l'exploration n'a pas accès, indique clairement cette limite.

## 4. Fichiers attendus

### `index.md`

Ce fichier constitue la page d'accueil de la documentation.

Il doit contenir :
- Le nom du site.
- Son adresse web (URL).
- La date de l'exploration.
- Une présentation courte du guide.
- Le nombre de pages explorées.
- Les liens vers les autres documents.
- Les principales limites de l'exploration.

### `presentation.md`

Présenter le site avec des mots simples.

Ce document doit expliquer :
- À quoi sert le site.
- À qui il semble s'adresser, si cela peut être identifié.
- Ce que l'utilisateur peut faire sur le site.
- Comment commencer à l'utiliser.
- Quelles sont les principales fonctionnalités observées.

Éviter les explications sur l'architecture technique du site.

### `navigation.md`

Expliquer comment se déplacer dans le site.

Présenter :
- La page d'accueil.
- Les menus principaux.
- Les différentes rubriques.
- Les liens importants.
- Les parcours de navigation les plus utiles.

Expliquer simplement où cliquer pour accéder aux différentes parties du site.

Ajouter des liens vers les fiches des pages correspondantes.

### `pages/<nom>.md`

Créer un document pour chaque page importante explorée.

Chaque fiche doit contenir :

1. **Nom de la page** : son titre et son adresse web.
2. **À quoi sert cette page ?** : expliquer son utilité.
3. **Que trouve-t-on sur cette page ?** : présenter les menus, boutons, liens et informations visibles.
4. **Que peut-on faire ?** : expliquer les fonctionnalités réellement observées.
5. **Comment utiliser cette page ?** : présenter les procédures étape par étape.
6. **Illustrations** : ajouter les captures d'écran pertinentes.
7. **Limites** : préciser les fonctionnalités non testées ou inaccessibles.

### `rapport.md`

Ce fichier est principalement destiné au suivi de l'exploration.

Il doit contenir :
- Un résumé de l'exécution.
- La liste des pages visitées.
- Les pages inaccessibles.
- Les fonctionnalités testées.
- Les erreurs rencontrées.
- Les fonctionnalités non vérifiées.
- La liste des livrables générés.
- Les vérifications finales.

Ne pas mélanger les détails techniques de ce rapport avec le guide destiné à l'utilisateur.

## 5. Présentation des fonctionnalités

Chaque fonctionnalité importante doit être expliquée sous forme d'une procédure simple.

Utiliser la structure suivante :

### Nom de la fonctionnalité

**À quoi sert-elle ?**

Expliquer en quelques phrases son utilité pour l'utilisateur.

**Comment l'utiliser ?**

Présenter les étapes dans l'ordre :

1. Ouvrez la page concernée.
2. Cliquez sur le menu ou le bouton indiqué.
3. Effectuez l'action demandée.
4. Vérifiez le résultat affiché.

**Quel résultat obtenir ?**

Expliquer ce qui se passe après les actions, uniquement si le résultat a réellement été observé.

**Illustration**

Ajouter une capture d'écran qui aide à comprendre la procédure.

Les étapes doivent être suffisamment détaillées pour qu'une personne débutante puisse les suivre sans demander d'aide.

Ne pas documenter comme procédure confirmée une action qui n'a pas été testée.

## 6. Captures d'écran et illustrations

Les captures d'écran doivent aider le lecteur à comprendre les explications.

Pour chaque capture :

- Choisir une image claire et lisible.
- Montrer la partie de la page concernée.
- Ajouter une légende simple.
- Indiquer les boutons, menus ou zones importantes.
- Placer l'image près de l'explication correspondante.
- Éviter les images inutiles ou répétitives.

Ne jamais exposer de mots de passe, données personnelles ou informations confidentielles dans les captures.

Une capture d'écran ne doit pas remplacer l'explication écrite de la procédure.

## 7. Organisation et présentation du guide final

Le guide destiné à l'utilisateur doit suivre une organisation logique :

1. Page de couverture.
2. Présentation du site.
3. Découverte de l'interface.
4. Présentation des menus et rubriques.
5. Explication des principales fonctionnalités.
6. Procédures d'utilisation étape par étape.
7. Captures d'écran et illustrations.
8. Conseils pratiques et difficultés courantes.
9. Limites de l'exploration.

Le document doit être agréable à lire, bien organisé et suffisamment illustré.

Utiliser :
- Des titres faciles à comprendre.
- Des paragraphes courts.
- Des listes numérotées pour les procédures.
- Des tableaux uniquement lorsqu'ils facilitent la lecture.
- Des captures d'écran accompagnées de légendes.

Éviter les pages trop chargées et les paragraphes trop longs.

## 8. Qualité et vérification finale

Avant de terminer la documentation, vérifier les points suivants :

- Le guide explique-t-il clairement à quoi sert le site ?
- Une personne débutante peut-elle comprendre les explications ?
- Les mots utilisés sont-ils simples ?
- Les principales fonctionnalités sont-elles présentées ?
- Chaque procédure est-elle expliquée étape par étape ?
- Les boutons et menus mentionnés existent-ils réellement ?
- Les étapes sont-elles présentées dans le bon ordre ?
- Les captures d'écran sont-elles utiles et lisibles ?
- Les résultats décrits ont-ils été observés ?
- Les fonctionnalités non vérifiées sont-elles signalées ?
- Le document ne contient-il pas de jargon technique inutile ?

Si une explication est difficile à comprendre pour un utilisateur débutant, la reformuler avant de générer le document final.

## 9. Livrable final

La documentation doit être générée au format PDF.

Le fichier final doit être nommé :

`guide-utilisation.pdf`

Il doit être enregistré dans le dossier de documentation du site exploré.

Les fichiers Markdown (`index.md`, `presentation.md`, `navigation.md` et les fiches de pages) peuvent servir de documents intermédiaires pour organiser le contenu.

Cependant, ils ne remplacent pas le PDF final demandé par l'utilisateur.

Le PDF doit être vérifié après sa génération afin de s'assurer qu'il s'ouvre correctement, que les textes sont lisibles et que les captures d'écran sont bien intégrées.
