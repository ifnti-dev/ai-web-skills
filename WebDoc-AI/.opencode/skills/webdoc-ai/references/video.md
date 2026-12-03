# Référence — Enregistrement de la vidéo

## Objectif

Produire une vidéo courte et compréhensible montrant comment naviguer dans le site et utiliser ses principales fonctionnalités accessibles.

## Préparation du scénario

1. Choisir les pages représentatives à partir des résultats d'exploration.
2. Définir un ordre logique : accueil, navigation, pages principales, fonctionnalités.
3. Prévoir des pauses suffisantes pour lire les contenus.
4. Éviter les pages contenant des données personnelles ou confidentielles.
5. Ne pas inclure d'action destructive ou transactionnelle.

## Enregistrement

- Utiliser l'enregistrement vidéo natif de Playwright lorsque disponible (`record_video_dir` sur le contexte navigateur).
- Configurer une taille de viewport cohérente.
- Enregistrer une session de démonstration dédiée si cela évite de mélanger exploration et vidéo.
- Naviguer réellement dans le navigateur ; ne pas simuler une vidéo.
- Si une interaction est protégée ou risquée, l'omettre et la signaler.
- Fermer proprement la page et le contexte pour finaliser l'écriture du fichier vidéo.

## Format et contrôle

- Préférer WebM si c'est le format natif disponible.
- Nommer le fichier `demonstration.webm` ou utiliser une extension correspondant au format réel.
- Vérifier que le fichier existe et que sa taille est supérieure à zéro.
- Si possible, vérifier sa durée et son ouverture avec un outil disponible.
- Ne jamais renommer un fichier dans une extension qui ne correspond pas à son format.
- Si aucun outil ne permet de vérifier la lecture, indiquer cette limite.

## Confidentialité

Ne pas enregistrer de mots de passe, jetons, données personnelles, conversations privées ou informations confidentielles. Masquer ou éviter ces zones avant l'enregistrement.
