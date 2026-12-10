# Référence — Enregistrement de la vidéo

## 1. Objectif

Produire une vidéo de démonstration claire et compréhensible montrant comment naviguer dans le site et utiliser ses principales fonctionnalités accessibles.

La vidéo ne doit pas être une simple succession de pages affichées.

Elle doit montrer de véritables interactions avec le site, notamment :
- Les clics sur les liens.
- Les clics sur les boutons.
- L'ouverture et la fermeture des menus.
- Le changement d'onglets.
- L'ouverture des différentes rubriques.
- Les interactions avec les éléments de l'interface.
- Les résultats visibles après chaque action.

L'objectif est de permettre à une personne qui découvre le site de comprendre visuellement comment l'utiliser.

## 2. Préparation du scénario

Avant de commencer l'enregistrement :

1. Examiner les résultats de l'exploration du site.
2. Choisir les pages les plus représentatives.
3. Identifier les liens, boutons et fonctionnalités intéressantes.
4. Préparer une liste des interactions à montrer.
5. Définir un ordre logique : accueil, navigation, pages principales et fonctionnalités.
6. Prévoir des pauses suffisantes pour permettre au spectateur de lire les contenus.
7. Éviter les pages contenant des données personnelles ou confidentielles.
8. Exclure les actions destructives ou transactionnelles.

Le scénario doit privilégier les fonctionnalités les plus utiles pour un utilisateur ordinaire.

## 3. Clics et interactions obligatoires

Pendant l'enregistrement, OpenCode doit utiliser Playwright pour effectuer de véritables clics sur les éléments interactifs du site.

### 3.1. Clics sur les liens

- Cliquer sur les principaux liens internes.
- Montrer la page qui s'ouvre après le clic.
- Attendre que la navigation soit terminée avant de continuer.
- Présenter les différentes rubriques accessibles.

### 3.2. Clics sur les boutons

Les boutons importants et sans risque doivent être réellement cliqués pendant la démonstration.

Exemples :
- Bouton permettant d'ouvrir un menu.
- Bouton permettant d'afficher des informations.
- Bouton permettant d'ouvrir une fenêtre.
- Bouton permettant de changer l'affichage.
- Bouton permettant d'accéder à une fonctionnalité.
- Bouton permettant d'afficher ou de masquer une section.

Après chaque clic :

1. Montrer le bouton concerné.
2. Effectuer le clic avec Playwright.
3. Attendre que le site réagisse.
4. Montrer le résultat obtenu.
5. Laisser suffisamment de temps pour comprendre le changement.

Un bouton ne doit pas être simplement montré à l'écran : lorsqu'il est pertinent et sans risque, il faut réellement cliquer dessus.

### 3.3. Autres interactions

Lorsque ces éléments existent, montrer également :
- L'ouverture et la fermeture des menus déroulants.
- Le changement d'onglet.
- L'ouverture des sections repliables.
- La sélection d'options sans soumettre de données.
- Le remplissage de champs de démonstration sans envoyer de formulaire réel.

### 3.4. Vérification des clics

Avant chaque interaction :

- Vérifier que l'élément existe.
- Vérifier qu'il est visible.
- Vérifier qu'il est activé.
- Vérifier qu'il correspond bien à l'action prévue.
- Vérifier que son utilisation ne présente pas de risque.

Privilégier les sélecteurs Playwright adaptés, comme `get_by_role()`, `get_by_text()` et `get_by_label()`.

Ne pas cliquer aveuglément sur tous les boutons du site.

Si un bouton ne fonctionne pas, est inaccessible ou présente un comportement incertain, ne pas insister. Signaler cette limite dans le rapport.

## 4. Attendre les résultats des interactions

La vidéo doit montrer ce qui se passe réellement après chaque clic.

Selon le type d'action :

- Pour un lien qui ouvre une autre page, attendre la navigation.
- Pour un bouton qui ouvre une fenêtre, attendre l'apparition de cette fenêtre.
- Pour un menu, attendre son ouverture.
- Pour un onglet, attendre le changement de contenu.
- Pour une action qui modifie l'affichage, attendre que le nouvel affichage soit visible.

Ne pas utiliser systématiquement une attente fixe après chaque clic.

Privilégier les conditions d'attente de Playwright qui permettent de vérifier que le résultat attendu est bien apparu.

## 5. Actions interdites sans autorisation

Ne jamais effectuer automatiquement les actions suivantes :

- Supprimer des données.
- Modifier définitivement des informations.
- Effectuer un paiement ou un achat.
- Envoyer un formulaire réel.
- Publier un contenu.
- Envoyer un message.
- Créer une transaction.
- Déclencher une opération irréversible.

Si un bouton peut déclencher une action de ce type, ne pas cliquer dessus sans autorisation explicite de l'utilisateur.

En cas de doute sur le comportement d'un bouton, l'omettre de la démonstration.

## 6. Enregistrement avec Playwright

- Utiliser l'enregistrement vidéo natif de Playwright lorsque disponible (`record_video_dir` sur le contexte navigateur).
- Configurer une taille de viewport cohérente.
- Prévoir une session de démonstration dédiée si cela évite de mélanger exploration et vidéo.
- Naviguer réellement dans le navigateur.
- Effectuer les clics et interactions pendant la session enregistrée.
- Ne pas simuler une vidéo à partir de captures d'écran.
- Fermer proprement les pages et le contexte pour finaliser l'écriture du fichier vidéo.

La vidéo doit montrer les interactions dans leur ordre réel.

## 7. Organisation de la démonstration

La vidéo doit suivre autant que possible cet ordre :

1. Présenter la page d'accueil.
2. Montrer les principaux menus.
3. Cliquer sur les liens importants.
4. Présenter les pages principales.
5. Cliquer sur les boutons utiles.
6. Montrer les résultats des interactions.
7. Présenter les fonctionnalités principales.
8. Terminer par un aperçu général du site.

Ne pas passer trop rapidement d'une page à une autre.

Éviter les longues périodes sans action et les déplacements inutiles.

## 8. Format et contrôle du fichier vidéo

Le livrable final demandé est obligatoirement un fichier MP4.

- Format : MP4.
- Codec vidéo recommandé : H.264.
- Pixel format recommandé : yuv420p.
- Nom du fichier : `demonstration.mp4`.

Playwright peut produire une vidéo au format WebM. Dans ce cas, convertir le fichier avec FFmpeg.

Exemple :

```bash
ffmpeg -y -i demonstration.webm \
  -c:v libx264 \
  -pix_fmt yuv420p \
  -c:a aac \
  -movflags +faststart \
  demonstration.mp4
```

Si la vidéo ne contient pas de piste audio, utiliser `-an` à la place des options audio.

Ne jamais simplement renommer un fichier WebM en MP4.

Après la génération :

- Vérifier que le fichier MP4 existe.
- Vérifier que sa taille est supérieure à zéro.
- Vérifier son format réel.
- Vérifier sa durée.
- Vérifier qu'il peut être ouvert et lu.
- Vérifier que les interactions principales sont bien visibles.

Si un outil de vérification n'est pas disponible, signaler cette limite.

Le fichier final doit être enregistré dans :

`video/demonstration.mp4`

## 9. Confidentialité

Ne pas enregistrer :
- Des mots de passe.
- Des jetons d'authentification.
- Des données personnelles.
- Des conversations privées.
- Des informations confidentielles.

Masquer ou éviter ces zones avant l'enregistrement.

Ne pas contourner les mécanismes de sécurité du site.

## 10. Résultat attendu

La vidéo finale doit montrer une véritable utilisation du site.

Elle doit permettre au spectateur de voir :
- Où cliquer.
- Quels boutons utiliser.
- Comment accéder aux différentes pages.
- Comment utiliser les principales fonctionnalités.
- Quels changements apparaissent après les interactions.

Une vidéo qui montre uniquement des pages sans réaliser les clics pertinents n'est pas considérée comme une démonstration complète.

Si certaines interactions n'ont pas pu être réalisées, les signaler clairement dans le rapport d'exploration.
