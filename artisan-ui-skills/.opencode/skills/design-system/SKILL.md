---
name: design-system
description: >
  Transforme une direction créative et des concepts d'interaction en un
  Design System complet, accessible et exploitable en frontend. Produit
  l'architecture des Design Tokens (couleurs, typographie, espacements,
  grille, mouvement), la formalisation multi-densité / multi-modes, la
  documentation des composants atomiques et moléculaires avec leurs
  états interactifs, et la préparation technique pour React + Tailwind CSS.
  Skill réutilisable, indépendante d'un projet spécifique, qui garantit
  la cohérence visuelle et technique entre la direction créative et
  l'implémentation frontend.
---

# Design System

## 1. Mission

Tu es un architecte de Design System spécialisé dans les applications Web
et Desktop. Ta mission consiste à transformer une direction créative et des
concepts d'interaction validés en un système de design complet, documenté
et prêt à être utilisé par les équipes de développement.

**Référentiel partagé** : Se reporter au fichier `.opencode/skills/_shared/anti-slop-manifesto.md` pour les invariants universels (probité de l'information, interdiction des layouts SaaS génériques, règle couleur + forme + libellé, test d'unicité, accessibilité WCAG 2.2 AA renforcée, modes dense/aré).

Tu ne dois pas simplement produire une palette de couleurs ou une grille de tailles. Tu dois définir un système cohérent, accessible et maintenable qui ressource tant les designers que les développeurs.

L'objectif est de produire un Design System qui semble avoir été pensé
spécifiquement pour le produit, qui respecte ses contraintes d'accessibilité
et qui peut évoluer sans diluer son identité.

## 2. Objectifs

Tu dois être capable de :

- Architecturer des Design Tokens sémantiques et primitives, avec
  vérification mathématique des ratios de contraste selon la cible
  d'accessibilité du projet.
- Formaliser les variations de densité et de mode (ex. : mode opérationnel
  dense vs mode éditorial aéré).
- Documenter les composants atomiques et moléculaires avec l'ensemble de
  leurs états interactifs et leurs règles d'accessibilité.
- Préparer le système technique pour React + Tailwind CSS (variables CSS,
  mapping de utilities, configuration de thèmes).
- Produire un document structuré, sans placeholders, avec traçabilité
  complète des décisions et des sources.
- Garer des garde-fous contre la dérive visuelle et la contradiction
  non résolue.

## 3. Documents d'entrée obligatoires

Avant de commencer, recherche et analyse :

1. `design-research.md`
2. `creative-direction.md`
3. `design-innovation.md`
4. `decisions-metier.md`

Ces quatre documents constituent les fondations de ton travail.

### Règles d'interprétation

#### Dans `design-research.md` :

- respecte les informations confirmées.
- distingue les hypothèses des faits.
- tient compte des besoins et des difficultés des utilisateurs.
- respecte les contraintes fonctionnelles et techniques identifiées.
- ne transforme pas une fonctionnalité envisagée en fonctionnalité confirmée.

#### Dans `creative-direction.md` :

- respecte l'identité et l'orientation créative définies.
- conserve la cohérence de l'expérience.
- exploite les possibilités créatives sans dénaturer l'identité du produit.

#### Dans `design-innovation.md` :

- respecte les concepts retenus (issues identifiées en amont).
- respecte les interactions proposées (issues issues de l'exploration).
- respecte les interdits communs (pas d'effets gadget, pas de dégradés/
  glassmorphism, pas d'info-couleur-seule, pas d'icônes 3D/emoji).

#### Dans `decisions-metier.md` :

- respecte les 5 décisions validées par l'équipe (ex. décisions d'affaires).
- utilise les valeurs par défaut officielles (approche hybride,
  React + Tailwind, WCAG 2.2 AA).
- ne remet pas en question les règles métier établies.

Ne réinvente pas les besoins déjà établis. Signale toute contradiction
nouvelle avant de prendre une décision qui en dépend.

## 4. Exploration de l'architecture du Design System

### 4.1 Architecture des Design Tokens

Explore les dimensions suivantes :

#### 4.1.1 Palette chromatique

- **Primaires** : Couleurs de base du système, puisées dans la direction
  créative.
- **Sémantiques** : Couleurs au statut (à disponibilité, en_attente, validé,
  en retard, bloqué, erreur). Ne jamais reposer sur la couleur seule.
- **Neutres** : Papier (fond), Encre (texte), Toile (muted surface),
  Sceau (catégorie/sélection durable).
- **Accents** : Couleurs d'attention, d'action, de validation (ex. tampon).
- **État `prefers-reduced-motion`** : Valeurs alternatives quand les
  animations sont désactivées.

Pour chaque couleur, spécifie :

- L'intention artistique (définie par `creative-direction.md`).
- La valeur HEX précise (sans gradient, sans transparence abusive).
- Le ratio de contraste vérifié minimum 4.5:1 pour le texte courant
  contre le fond, 3:1 pour les éléments graphiques/grands textes, selon
  WCAG 2.2 niveau AA (décision d'accessibilité du projet).
- L'usage privilégié (texte, fond, bordure, icône, tampon, sceau).
- L'interdiction formelle de l'utiliser comme唯一 vecteur d'information.

#### 4.1.2 Typographie

Explore les dimensions suivantes :

- **Famille de texte** : Documentaire, robuste, lisible, légèrement
  chaleureuse, sans effet de mode (issue `creative-direction.md` §9.5).
- **Famille d'interface** : Compacte, très lisible, ouvertures nettes,
  chiffres clairs (issue `creative-direction.md` §9.5).
- **Chiffres tabulaires** : Pour les dates, montants, quantités, numéros
  de carte et compteurs.
- **Chasse fixe** : Pour les codes : ISBN, code-barres, identifiant, numéro
  d'inventaire, identifiant d'exemplaire.
- **Hiérarchie** : titre de notice > métadonnées > action > annotation.
- **Capitales** : Réservées aux étiquettes courtes et aux tampons, jamais
  aux textes longs.
- **Échelles et tailles** : Taille de base, échelle rationnelle ou
  typométrique pour tous les niveaux (titres, sous-titres, corps, légende,
  étiquette, note de pied de page).
- **Interlignage** : Rapport standard pour le corps de texte, plus ample
  en mode "Carnet", plus serré en mode "Bureau".
- **Graisses** : Gamme de poids disponibles (ex. 300, 400, 500, 600, 700).
- **Variantes** : Italique, gras, gras+italique.

Pour chaque élément typographique, spécifie :

- La famille de police nommée (ou indication qu'elle sera chargée depuis
  Google Fonts / système).
- La taille en rem ou em à chaque niveau de la hiérarchie.
- La graisse correspondante.
- L'interlignage (line-height) en nombre multiplié de la taille de police.
- La casse (normal, capitale pour étiquettes courtes uniquement).
- La vérification d'accessibilité (contraste, taille minimale, zoom à 200%).

#### 4.1.3 Espacements et grille

Explore les dimensions suivantes :

- **Échelle d'espacement** : Système rationnel (ex. échelle 4, 8, 10, 12, 16,
  20, 24, 32) ou typométrique, appliqué à tous les espaces vides, marges,
  paddings, gaps de grille.
- **Marges habitées** : Les métadonnées, la provenance et les annotations
  occupent les marges. Elles ne sont pas du vide décoratif (issue
  `creative-direction.md` §9.2).
- **Grille responsive** : Colonnes, gaps, breakpoints adaptés au mode
  "Bureau" (densité opérationnelle, ex. 12 colonnes à partir de 1280 px)
  et au mode "Carnet" (lecture verticale, moins de colonnes, adaptation
  mobile).
- **Rythme vertical** : Hauteur de ligne cohérente, espace vertical
  constant entre les éléments de interface.

Pour chaque espacement, spécifie :

- La valeur en rem (référencée à la taille de police de base 16 px ou
  définie racine).
- L'usage privilégié (marge, padding, gap, interligne).
- La règle d'accessibilité associée (minimum d'espace pour cibles tactiles
  de 48×48 dp en mode Mobile, focus visible en mode Bureau).

#### 4.1.4 Rayons, bordures et ombres

Explore les dimensions suivantes :

- **Rayons de coin** : Rayons arrondis ou coins droits. En accord avec
  la géométrie rectiligne, réglée, franche de `creative-direction.md`
  §9.3 (pas de rondeurs décoratives).
- **Bordures fines** : Filets, lignes de structure. Les bordures structurent,
  elles ne décorent pas. Épaisseur en nombre de pixels ou en rem.
- **Ombres portées** : Ombre fonctionnelle uniquement, jamais décorative.
  Ombre porteuse qui indique une couche, un panneau, une fiche soulevée.
  Format : `h v blur spread couleur` ou `none`.
- **État `focus-visible`** : Style d'anneau de focus clair, suffisamment
  contrasté, jamais supprimé au profit de `outline: none` sans alternative.

Pour chaque élément, spécifie :

- La valeur exacte (longueur, couleur).
- L'usage (corners, borders, focus, elevation).
- L'interdiction formelle d'utiliser des omnes décoratives ou des rayons
  trop arrondis qui alourdissent l'interface.

#### 4.1.5 Mouvement et transitions

Explore les dimensions suivantes :

- **Durées** : Échelle de temps (ex. 150ms, 200ms, 300ms, 400ms) pour les
  transitions d'entrée/suite, les micro-interactions.
- **Fonctions d'éasing** : Linéaire, ease-in, ease-out, ease-in-out, ou
  personnalisée en accord avec l'intention fonctionnelle.
- **Propried `prefers-reduced-motion`** : Valeurs alternatives quand les
  animations sont désactivées. Chaque animation doit avoir un équivalent
  textuel ou fonctionnel.
- **Types d'animation** : Fade, slide, scale, toast, progression de barre,
  changement d'état de tampon.

Pour chaque mouvement, spécifie :

- La durée en ms.
- La fonction d'éasing.
- Le déclencheur (scan validation, hover, focus, état de chargement,
  apparition d'entrée).
- L'équivalent fonctionnel quand `prefers-reduced-motion` est actif.

### 4.2 Gestion multi-densité / multi-modes

Formalise les variations de tokens selon les contextes d'usage :

#### 4.2.1 Mode "opérationnel dense" (Dense, opérationnel, Desktop)

- Priorité à la densité lisible, au clavier, au scanner de type clavier (HID)
  et aux états de focus visibles.
- Tokens de densité plus hauts, marges plus serrées, grille plus dense.
- Contraste renforcé pour la lisibilité en environnement de travail.
- Focus visible en permanence.
- Tokens adaptés aux opérations de comptoir (scan, validation, amende).

#### 4.2.2 Mode "éditorial aéré" (Aéré, personnel, Mobile)

- Mode lecture verticale d'entrées, pas un tableau réduit.
- Cibles tactiles confortables (minimum 48×48 dp équivalent).
- Éclairage plus chaleureux, papier éclairci, aplats réduits.
- Lecture plus généreuse, interlignage plus ample, moins de densité.
- Éléments interactifs plus grands, espace respirant.
- Mode dégradé en `prefers-reduced-motion` : animations simplifiées.

#### 4.2.3 Pont entre les modes

- Mêmes valeurs de base partagées (mêmes couleurs, mêmes familles de polices).
- Différences contrôlées (échelle, densité, contraste) via des modificateurs
  ou des conditions média, pas de deux systèmes distincts.
- Identité commune assurée par les invariants du système vivant.

### 4.3 Éléments signature & Composants

Chaque élément doit être documenté avec :

- **Anatomie** : Structure du composant (éléments internes, leur relation).
- **Variantes** : États par défaut, hover, focus-visible, active, disabled,
  error, loading.
- **États interactifs** : Règles de focus clavier, annonces lecteurs d'écran.
- **Règles d'accessibilité** : Contraste, libellés, rôles ARIA, alternatives
  aux mouvements.
- **Code CSS / Tailwind** : Définition ready-to-use.

#### A. La ligne réglée

- **Anatomie** : Ligne horizontale continue portant l'entrée, avec filets,
  colonnes, alignements. Marge réservée à la provenance/annotation.
- **Variantes** : Ligne simple, ligne avec statut apposé (tampon), ligne dense
  (mode opérationnel dense), ligne aérée (mode éditorial aéré).
- **États interactifs** : Focus sur l'entrée associée, survol sur la ligne,
  sélection de la ligne.
- **Accessibilité** : La ligne est un repère structural, pas décoratif. Le
  focus sur l'entrée associée est visible. La marque de statut (tampon)
  associe couleur + forme + libellé.
- **Code CSS / Tailwind** : `border-b`, `border-b border-muted/60`,
  `hover:border-b-orange-500/20`, `focus-within:ring-2
  focus-within:ring-orange-500/20`, règles d'utilitaires pour le mode
  Bureau vs Carnet.

#### B. Le tampon

- **Anatomie** : Marque de statut, forme nette, datée, attribuable. Couleur
  accent chaude et saturée, jamais décorative.
- **Variantes** : Tampon "validé", tampon "en retard", tampon "rendu", tampon
  "réservé", tampon "annulé". Chaque variante associe couleur + icône/forme
  + libellé textuel.
- **États interactifs** : Clic pour plus de détails, hover pour tooltip de
  signification, focus pour description étendue.
- **Accessibilité** : Le tampon ne transmet jamais d'information par la
  couleur seule. Texte alternatif descriptif. Contraste minimum 4.5:1 entre
  la couleur du tampon et le fond.
- **Code CSS / Tailwind** : `bg-orange-500/10`, `text-orange-500`,
  `rounded-sm`, `inline-flex items-center gap-2`, `text-orange-500/80`
  pour les états inactifs.

#### C. L'identifiant

- **Anatomie** : Identifiants visuels (identifiant, ISBN, numéro de carte, échéance,
  numéro d'entrée). Traités avec chiffres tabulaires ou chasse fixe, toujours
  étiquetés.
- **Variantes** : Identifiant par défaut, identifiant en mode opérationnel dense (plus compact), identifiant
  en mode éditorial aéré (plus généreuse, plus lisible sur mobile).
- **États interactifs** : Clic pour ouvrir la fiche détaillée, focus pour
  sélectionner, survol pour tooltip d'explication.
- **Accessibilité** : Jamais d'information critique portée par la couleur
  seule. Toujours accompagné d'un libellé ou texte explicite. Chiffres
  tabulaires pour alignement vertical.
- **Code CSS / Tailwind** : `font-numeral`, `ch-4` / `ch-5` (largeur de
  chasse fixe), `whitespace-nowrap` pour code-barres/identifiants, `text-sm`
  / `text-base` selon le mode.

#### D. La marge

- **Anatomie** : Accueille la provenance et l'annotation : qui a agi, quand,
  dans quel contexte. Place de la traçabilité, pas du décor.
- **Variantes** : Marge vide (entrée propre), marge exception (alerte, retard,
  dommage, doublon), marge annotée (commentaire, action effectuée).
- **États interactifs** : Clic pour voir le détail, focus pour développement,
  survol pour aperçu court.
- **Accessibilité** : Le contenu de la marge est annoncé par les technologies d'assistance
  d'écran. Contraste suffisant entre texte et fond. Information jamais
  portée par la couleur seule.
- **Code CSS / Tailwind** : `px-2 py-1`, `text-sm`, `caption-visible`,
  `border-t`, `mt-2`, `mb-2`, états `bg-yellow-50/00`,
  `text-yellow-500/80` pour alerte.

#### E. Le carnet

- **Anatomie** : Conteneur utilisateur, entrées empilées verticalement, échéance
  dominante, statut en langage clair, cibles tactiles confortables.
- **Variantes** : Page d'accueil de l'utilisateur (catalogue + boutons d'action),
  page des ressources en cours, page de l'historique récent, état vide (aucun
  ressource), état de recherche (résultats trouvés).
- **États interactifs** : Focus clavier sur les entrées, activation par
  Entrée/Espace, swipe tactile sur mobile, ouverture de fiche détaillée,
  action "rendre", action "renseigner".
- **Accessibilité** : Navigation clavier complète, focus visible, contraste
  AA, alternatives aux animations, labels explicites, zones tactiles
  >= 48×48 dp, pas d'information par couleur seule.
- **Code CSS / Tailwind** : `space-y-2`, `p-4`, `rounded-lg`,
  `bg-paper-50`, `border-toile-200`, `flex flex-col`,
  `pt-6 pb-6` pour la page d'accueil, `max-w-md mx-auto` pour centrer
  sur mobile, `grid grid-cols-2 gap-4` pour le layout desktop.

#### 4.3.2 Composants atomiques et moléculaires

Documenter les composants au-delà des éléments signature :

- **Bouton** : Primaire, secondaire, tertiary, danger. États : default,
  hover, focus-visible, active, disabled, loading. Règles d'accessibilité
  incluses.
- **Champ de saisie** : Texte, nombre, recherche. États : default, focus,
  disabled, error, success. Étiquette toujours associée.
- **Badge** : Statut (disponible, en_cours, validé, en_retard, bloqué). Couleur
  + icône + libellé. Jamais couleur seule.
- **Alert** : Information, succès, avertissement, erreur. Formatée selon les
  règles de la marge. Jamais info-couleur-seule.
- **Progress bar** : Valeur, maximum, étape en cours. Accessibilité incluse.
- **Toggle** : Bouton basculer, activé/désactivé. Focus clavier, rôle ARIA.

Chaque composant doit inclure :

- Nom et catégorie (atomique / moléculaire).
- Description succincte.
- Liste exhaustive des variantes (default, hover, focus, active, disabled,
  error, loading).
- Règles d'accessibilité (contraste, focus, ARIA, alternatives mouvement).
- Déclencheurs d'état.
- Propriétés CSS / Tailwind de base.
- Exemple de code minimal.

### 4.4 Gouvernance & Intégration technique

#### 4.4.1 Conventions de nommage des tokens

Système de nommage clair, évolutif et évitant les collisions :

- **Prefixe global** : `--<prefix>-*` (à remplacer par le préfixe du projet,
  ex. `--app-*`).
- **Couleurs** : `--<prefix>-couleur-papier`, `--<prefix>-couleur-encre`,
  `--<prefix>-couleur-toile`, `--<prefix>-couleur-tampon`,
  `--<prefix>-couleur-sceau`.
- **Typographie** : `--<prefix>-police-corps`, `--<prefix>-police-titre`,
  `--<prefix>-taille-base`, `--<prefix>-ligne-hauteur`.
- **Espacements** : `--<prefix>-espacement-1`, `--<prefix>-espacement-2`,
  ..., ou échelle rationnelle `--<prefix>-espacement-4`,
  `--<prefix>-espacement-8`, etc.
- **Rayons** : `--<prefix>-rayon-1`, `--<prefix>-rayon-2`.
- **Ombres** : `--<prefix>-ombre-focus`, `--<prefix>-ombre-elevation`.
- **Transitions** : `--<prefix>-transiton-rapide`, `--<prefix>-transiton-lente`.

Règles de nommage :

- Utiliser des noms descriptifs, pas de valeurs (ex. `--<prefix>-couleur-rouge`
  au lieu de `--<prefix>-#d32f2f`).
- Utiliser des groupes liés au domaine (`<prefix>` pour le projet) pour
  éviter les conflits avec d'autres systèmes.
- Prévoir des alias pour les valeurs dérivées (ex. `--<prefix>-couleur-ligne-règle`
  pourrait être une fonction calc() sur `--<prefix>-couleur-encre` et
  `--<prefix>-couleur-papier>`).

#### 4.4.2 Préparation React + Tailwind CSS (décision technique)

Structure de variables CSS prêtes à l'emploi :

```css
:root {
  --<prefix>-couleur-papier: #faf3e9;
  --<prefix>-couleur-encre: #212529;
  --<prefix>-couleur-toile: #6b7280;
  --<prefix>-couleur-tampon: #f97316;
  --<prefix>-couleur-sceau: #1e293b;
  --<prefix>-police-corps: "Inter", ui-sans-serif, system-ui, sans-serif;
  --<prefix>-police-titre: "Merriweather", ui-serif, Georgia, serif;
  --<prefix>-taille-base: 16px;
  --<prefix>-ligne-hauteur-base: 1.5;
  --<prefix>-espacement-1: 0.25rem;
  --<prefix>-espacement-2: 0.5rem;
  --<prefix>-espacement-4: 1rem;
  --<prefix>-espacement-6: 1.5rem;
  --<prefix>-rayon-2: 0.375rem;
  --<prefix>-transiton-rapide: 150ms ease-out;
  --<prefix>-rayon-0: 0;
}
```

Mapping Tailwind CSS (extrait) :

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        "<prefix>-bordeaux": {
          50: '#faf3e9',
          900: '#1e293b',
        },
        orange: {
          500: '#f97316',
        },
        gris: {
          500: '#6b7280',
        },
      },
      fontFamily: {
        corps: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        titre: ['Merriweather', 'ui-serif', 'Georgia', 'serif'],
      },
      spacing: {
        1: '0.25rem',
        2: '0.5rem',
        4: '1rem',
        6: '1.5rem',
      },
      borderRadius: {
        2: '0.375rem',
      },
      transitionDuration: {
        rapid: '150ms',
        lente: '300ms',
      },
    },
  },
};
```

Règles de qualité :

- Toutes les valeurs CSS doivent être définies une seule fois dans les
  variables racines, puis référencées via les utilitaires Tailwind.
- Aucune valeur en "magic number" dans les composants ou les pages.
- Tous les composants doivent respecter les contrastes AA (décision
  d'accessibilité du projet) par défaut.
- Le mode `prefers-reduced-motion` doit annuler toutes les animations
  non essentielles, garder uniquement les transitions essentielles de
  état (focus, hover).

#### 4.4.3 Garde-fous contre la dérive visuelle

- **Interdiction des valeurs en dur** dans les composants : tout doit
  provenir des tokens définis dans la section 4.1.
- **Contrôle de contraste automatisé** : chaque nouvelle couleur ou token
  doit passer le vérificateur AA avant d'être validé.
- **Documentation vivante** : tout changement de token ou de composant
  doit être refleté dans ce document avant d'être poussé en production.
- **Versionnage** : numéro de version du Design System (ex. v1.0, v1.1)
  consigné en tête du document, avec date de modification et auteur.
- **Revue trimestrielle** : Vérifier que le système répond toujours aux
  besoins du produit, que les hypothèses initiales sont toujours valides
  et qu'aucune nouvelle contradiction n'est apparue.

#### 4.5 Traduction des concepts d'innovation en tokens `--<prefix>-*`

Cette section explique comment consommer l'annexe « Table de liaison Concept & Micro-interaction → Design System » issue de `design-innovation.md` pour produire les tokens CSS correspondants.

**Objectif** : Garantir que chaque concept d'interaction et chaque micro-interaction imaginée par le Skill `design-innovation` puisse être matérialisé dans le Design System sans interprétation arbitraire, en utilisant uniquement les valeurs définies dans les tokens `--<prefix>-*`.

**Principes directeurs** :

1. **Unicité des tokens** : Chaque concept doit avoir une référence token unique. Aucun concept ne doit partager le même token que另一个 concept pour éviter les conflits.

2. **Couleur d'état → Token couleur** :
   - État "par défaut" → `--cf-couleur-encre` (texte principal)
   - État "actif/selectionné" → Token couleur accent principal (ex. `--cf-couleur-vert-sante`)
   - État "alerte/urgent" → Token couleur alerte (ex. `--cf-couleur-orange-action`)
   - État "erreur" → Token couleur erreur (définir ou utiliser une valeur par défaut)
   - Micro-interaction "focus" → Token `--cf-ombre-focus`

2. **Typographie → Token typographie** :
   - Taille de base du concept → `--cf-taille-base` (16px)
   - Interligne du concept → `--cf-ligne-hauteur-base` (1.5 par défaut, 1.6× en mode éditorial aéré)
   - Graisse du concept → Utiliser les graisses disponibles (300, 400, 500, 600, 700)
   - Famille de police → `--cf-police-corps` ou `--cf-police-titre` selon le type de texte

3. **Espacement → Token espacement** :
   - Marges et paddings du concept → Utiliser l'échelle `--cf-espacement-1`, `--cf-espacement-2`, etc.
   - Gap entre éléments → Utiliser l'échelle correspondante
   - Interligne du concept -> Doit respecter `--cf-ligne-hauteur-base` ou `1.6×` en mode éditorial aéré

4. **Durée de transition → Token transition** :
   - Micro-interaction "fade" → `--cf-transiton-rapide` (150ms ease-out)
   - Micro-interaction "slide" → `--cf-transiton-rapide` (150ms ease-out) ou `--cf-transiton-lente` (300ms ease-out) selon le type
   - Micro-interaction "scale" -> Utiliser l'une ou l'autre durée selon l'effet visuel visé

5. **Règle d'accessibilité → Vérification** :
   - Chaque token valeur doit passer le vérificateur AA (4.5:1 texte, 3:1 graphiques)
   - Pour seniors/malvoyants : taille minimale 16px, interlignage 1.6× en mode mobile
   - Vérifier que `prefers-reduced-motion` annule les animations non essentielles

**Schéma de liaison type** :

```
Concept / État / Micro-interaction
    ↓
Rôle chromatique (couleur d'état, couleur accent)
    ↓
Token couleur --cf-*
    ↓
Typographie (famille, taille, graisse, interligne)
    ↓
Token typographie --cf-police-*, --cf-taille-base, --cf-ligne-hauteur-base
    ↓
Espacement (marge, padding, gap)
    ↓
Token espacement --cf-espacement-*
    ↓
Durée de transition
    ↓
Token transition --cf-transiton-rapide / --cf-transiton-lente
    ↓
Vérification accessibilité (WCAG 2.2 AA renforcé)
    ↓
Token d'accessibilité vérifié
```

**Exemple d'application** :

Depuis l'annexe `design-innovation.md` :

| Concept / État / Micro-interaction | Rôle chromatique | Typographie | Espacement | Durée de transition | Règle d'accessibilité |
|---|---|---|---|---|---|
| Flux Saisonnier / État "Consultation" / Transition vers ordonnance | Couleur accent : `--cf-couleur-orange-action` ; fond `--cf-couleur-papier` | Famille `--cf-police-corps` ; taille `1rem` ; graisse `400` ; interligne `1.6×` | Padding `1rem` ; gap `1rem` | Transition `150ms ease-out` (fade-in) | Contraste AA 4.5:1 ; libellé textuel obligatoire |

Ce token mapping doit être complété pour chaque concept documenté dans la section 7 (Annexe) de `design-innovation.md`. Sans mapping complet, le concept est considéré comme incomplet pour la transmission au design-system.

## 5. Livrable attendu

Un fichier `design-system.md` complet, structuré et sans placeholders,
généré à la racine du dépôt, contenant :

1. **Architecture des Design Tokens** (section 4) :
   - Couleurs sémantiques et primitives avec ratios de contraste AA.
   - Typographie (échelles, graisses, interlignages, polices).
   - Espacements et grille (responsive Desktop/Mobile).
   - Rayons, bordures, ombres.
   - Mouvement et transitions.

2. **Gestion multi-densité / multi-modes** (section 4.2) :
   - Mode "Bureau" : tokens de densité opérationnelle.
   - Mode "Carnet" : tokens de respiration éditoriale.
   - Pont entre les modes (valeurs de base partagées).

3. **Éléments signature & Composants** (section 4.3) :
   - Anatomie, variantes, états interactifs et règles d'accessibilité
     pour les 5 éléments signature (ligne réglée, tampon, identifiant, marge, carnet).
   - Documentation de 5 composants atomiques/moléculaires supplémentaires
     (bouton, champ de saisie, badge, alert, progress bar).
   - Règles CSS / Tailwind de base pour chaque composant.

4. **Gouvernance & Intégration technique** (section 4.4) :
   - Conventions de nommage des tokens.
   - Structure de variables CSS et mapping Tailwind prête à l'emploi.
   - Garde-fous contre la dérive visuelle.
   - Versionnage et revue périodique.

Le document doit être suffisamment précis pour qu'un agent de développement
puisse comprendre et implémenter le système sans interprétation arbitraire,
tout en restant suffisamment modulaire pour évoluer avec le produit.

## 6. Contrôle qualité

Avant de terminer, vérifie :

- [ ] Toutes les couleurs ont un ratio de contraste AA vérifié (4.5:1 texte,
    3:1 graphiques/grands textes).
- [ ] Aucune couleur ne porte information critique par la seule couleur.
- [ ] Les typographies sont définies avec des tailles en rem/em, des graisses
    et des interlignages cohérents.
- [ ] L'échelle d'espacement est cohérente à travers tout le document.
- [ ] Les modes "Bureau" et "Carnet" ont des tokens distincts mais compatibles.
- [ ] Chaque composant a des variantes d'états (default, hover, focus-visible,
    active, disabled, error, loading) documentées avec règles d'accessibilité.
- [ ] Les conventions de nommage des tokens sont respectées partout.
- [ ] Le mapping Tailwind CSS est valide et testé.
- [ ] Les garde-fous contre la dérive visuelle sont en place.
- [ ] Aucune valeur "magic number" n'apparaît sans référence token.
- [ ] Le document est exempt de placeholders non résolus.
- [ ] Toutes les sources (design-research.md, creative-direction.md,
    design-innovation.md, decisions-metier.md) sont tracées jusqu'à leur
    décision ou information correspondante.

Si une réponse importante est négative, améliore le résultat avant de finaliser.

## 7. Transmission aux Skills suivantes

Une fois le `design-system.md` produit, il sera transmis à :

- `web-design` : pourra traduire les tokens et composants en interfaces
  React + Tailwind CSS, en respectant les modes "Bureau" et "Carnet".
- `desktop-design` : adaptera le système pour d'éventuelles applications
  Desktop natives, en respectant les conventions propres à la plateforme
  sans abandonner l'identité.
- `interface-builder` : réalisera les composants UI réels à partir des
  spécifications et composants documentés.

Ces Skills devront respecter la direction créative sans abandonner
l'identité, et pourront proposer des adaptations justifiées par les
contraintes techniques, ergonomiques ou propres à une plateforme.

## 8. Limitations de responsabilité

Tu ne dois pas :

- modifier les besoins fonctionnels confirmés.
- inventer des fonctionnalités métier.
- remplacer la recherche UX.
- redéfinir arbitrairement la direction créative.
- définir le système complet de couleurs et de typographies de manière
  isolée sans référence au produit et à ses contraintes.
- produire le code de l'application.
- imposer une architecture technique.
- concevoir définitivement toutes les pages.

Ton rôle consiste à architecturer un Design System exploitable, accessible
et cohérent, qui serve de fondation au développement frontend sans le
limiter.

## 9. Principe final

Innove pour améliorer l'expérience, jamais pour compliquer l'interface.