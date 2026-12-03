# Référence — Exploration du site

## Objectif

Découvrir les pages et fonctionnalités utiles d'un site sans exploration infinie ni action risquée.

## Méthode

1. Ouvrir l'URL validée.
2. Attendre que la page soit suffisamment chargée.
3. Collecter l'URL finale, le titre, les textes visibles et les liens.
4. Repérer les menus, boutons, champs et formulaires.
5. Classer les liens : même origine, domaine autorisé, externe, interdit.
6. Ajouter à la file uniquement les destinations autorisées et non visitées.
7. Continuer jusqu'à la limite de pages ou de profondeur.
8. Fermer proprement le navigateur.

## Limites par défaut

À adapter à la configuration existante :
- profondeur maximale : 2 ;
- nombre maximal de pages : 20 ;
- délai maximal par navigation : 30 secondes ;
- une seule exploration à la fois par contexte navigateur.

Ne multiplie pas les requêtes inutilement. Évite les liens de déconnexion, suppression, paiement, achat, envoi ou modification.

## Découverte des fonctionnalités

Pour chaque page, identifier :
- navigation principale et secondaire ;
- actions visibles ;
- formulaires et champs ;
- tableaux, listes, filtres et recherches ;
- téléchargements et liens importants ;
- messages d'erreur ou états vides.

N'envoie pas de formulaire et ne modifie pas de données réelles sans accord explicite. Si un test est nécessaire, privilégie une action sans effet de bord ou un environnement de démonstration.

## Données à enregistrer

Conserver une structure exploitable par le générateur :
- `url`
- `title`
- `status` si disponible
- `description`
- `visible_text`
- `internal_links`
- `interactive_elements`
- `screenshot_path`
- `errors`
- `observations`

Ne conserve pas les cookies, mots de passe, jetons, en-têtes d'authentification ou données personnelles.
