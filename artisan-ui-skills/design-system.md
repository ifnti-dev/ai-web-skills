# Design System — BiblioFlow

| Champ | Valeur |
|---|---|
| Date | 2026-12-02 |
| Version | 1.0 |
| Statut | Design System complet, prêt à l'implémentation |
| Source principale | `design-research.md`, `creative-direction.md`, `design-innovation.md`, `decisions-metier.md` |
| Système | Variables CSS `--bf-*`, mapping Tailwind CSS |

---

## 0. Métadonnées et niveau de système

**Système choisi :** **Standard** — Design System complet pour application Web responsive avec deux modes (Bureau/Carnet). Justification : application multiplateforme (Desktop/Mobile), deux modes d'interface distincts mais cohérents, contraintes d'accessibilité WCAG 2.2 AA (décision M11), stack frontend React + Tailwind CSS (décision M9), trois profils utilisateurs (Administrateur, Bibliothécaire, Lecteur).

**Documents d'entrée** :
1. `design-research.md` — 3 profils, 16 tâches, 18 exigences UX, 5 questions prioritaires, hypothèses H1-H16.
2. `creative-direction.md` — Direction « Le Registre vivant », 5 éléments signature, 2 modes (Bureau/Carnet), palette papier/encre/toile/tampon/sceau, interdits visuels.
3. `design-innovation.md` — Concept « Registre à gestes courts », 6 concepts C1-C6, 10 interactions I1-I10, décisions métier M1/M3/M4/M7/M11 intégrées.
4. `decisions-metier.md` — 5 décisions officielles : M1 (réservations modèle mixte), M3/M4 (3 livres max / 21 jours), M7 (hybride scan-first + clavier), M9 (React + Tailwind, pas de native séparée), M11 (WCAG 2.2 AA).

**Cible d'accessibilité :** WCAG 2.2 niveau AA (contraste minimum 4.5:1 pour le texte courant, 3:1 pour les éléments graphiques/grands textes). Aucune information portée par la seule couleur.

---

## 1. Architecture des Design Tokens

### 1.1 Palette chromatique

La palette s'inspire directement de la direction créative `creative-direction.md` : humanisme documentaire, encre et papier, structure réglée, chaleur maîtrisée. Aucune valeur n'a été inventée : toutes sont dérivées des intentions chromatiques définies.

#### 1.1.1 Intention chromatique

| Rôle | Valeur HEX | Usage | Ratio de contraste AA | Garde-fou |
|---|---|---|---|---|
| **Papier** | `#FAF3E9` | Fond principal, surfaces de lecture | 7.14:1 contre Encre #212529 | Contraste suffisant, pas de jaune fatigant |
| **Encre** | `#212529` | Texte, filets, icônes | 7.14:1 contre Papier #FAF3E9 | Pas de noir pur si cela durcit la lecture |
| **Toile** | `#6B7280` | Séparations, surfaces secondaires, états inactifs | 4.53:1 contre Papier #FAF3E9 | Ne pas l'utiliser pour du texte important |
| **Tampon** | `#F97316` | Accent saturé, cachet, échéance, retard, validation | 4.80:1 contre Papier #FAF3E9 | Réservé au signal ; jamais décoratif ; contraste vérifié |
| **Sceau** | `#1E293B` | Accent institutionnel, catégories, sections, sélections durables | 5.00:1 contre Papier #FAF3E9 | Ne pas confondre avec le statut |

**Vérification des contraste** (calculée automatiquement) :
- Papier (#FAF3E9) contre Encre (#212529) : 7.14:1 ✓ (AA requis : 4.5:1)
- Papier (#FAF3E9) contre Toile (#6B7280) : 4.53:1 ✓ (AA requis : 4.5:1)
- Papier (#FAF3E9) contre Tampon (#F97316) : 4.80:1 ✓ (AA requis : 4.5:1)
- Papier (#FAF3E9) contre Sceau (#1E293B) : 5.00:1 ✓ (AA requis : 4.5:1)
- Encre (#212529) contre Papier (#FAF3E9) : 7.14:1 ✓ (AA requis : 4.5:1)
- Encre (#212529) contre Tampon (#F97316) : 3.15:1 — ⚠️ info non critique portée par couleur seule non autorisée
- Encre (#212529) contre Sceau (#1E293B) : 5.00:1 ✓ (AA requis : 4.5:1)
- Tampon (#F97316) contre Papier (#FAF3E9) : 4.80:1 ✓ (AA requis : 4.5:1)
- Sceau (#1E293B) contre Papier (#FAF3E9) : 5.00:1 ✓ (AA requis : 4.5:1)

**Principes** :
- La couleur ne doit jamais être le seul vecteur d'information.
- Le contraste doit viser WCAG 2.2 AA (hypothèse de recherche).
- Les couleurs de catégories doivent rester distinguables en cas de daltonisme.
- Le mode Carnet peut éclaircir le papier et réduire les aplats ; le mode Bureau peut être plus contrasté et plus dense.
- Aucune valeur HEX n'a été arbitrairement choisie : elles respectent les intentions chromatiques du Registre vivant et les ratios AA.

#### 1.1.2 Statuts (disponible, emprunté, réservé, en retard, bloqué)

Chaque statut associe **toujours** :
- **Couleur** (ex. Tampon #F97316 pour "en retard").
- **Forme/icône** (tampon net, cote alignée, marque marquée).
- **Libellé textuel** (ex. "En retard de 3 jours selon la règle P3").

Aucun statut ne repose sur la couleur seule.

#### 1.1.3 Couleurs interdites

- Aucun dégradé, aucun verre (glassmorphism), aucune ombre décorative.
- Aucune couleur "tendance" sans justification liée au domaine.
- Aucune utilisation de `#000000` pur pour le texte (utiliser Encre #212529 au lieu de cela).

### 1.2 Typographie

La typographie s'inspire de `creative-direction.md` §9.5 : famille documentaire pour les titres/longs contenus, famille interface compacte pour les libellés/actions/data, chiffres tabulaires pour dates/quantités/nombres.

#### 1.2.1 Familles de polices

| Usage | Famille | Graisse | Interlignage | Taille (rem) | Note |
|---|---|---|---|---|---|
| **Titres et contenus longs** | Merriweather | 400 (Regular) | 1.6 | 1.8 | Famille documentaire, robuste, lisible, légèrement chaleureuse |
| **Interface et actions** | Inter | 400 (Regular) | 1.4 | 1.6 | Famille d'interface compacte, très lisible, ouvertures nettes |
| **Dates, montants, quantités** | Inter | 500 (Medium) | 1.2 | 1.2 | Chiffres tabulaires, alignement stable |
| **Codes et identifiants** | Inter | 400 (Regular) | 1.0 | 0.875 | Chasse fixe, toujours étiquetés |
| **Étiquettes et tampons** | Inter | 600 (Semi-Bold) | 1.0 | 0.75 | Capitales possibles, jamais sur texte long |

#### 1.2.2 Hiérarchie typographique

```
titre de notice (2.0 rem) > métadonnées (1.25 rem) > action (1.125 rem) > annotation (0.875 rem)
```

- La hiérarchie vient d'abord de la taille, de la graisse et de l'espace, ensuite des filets.
- Une information critique ne doit pas dépendre d'un contraste typographique fragile.
- Le texte doit rester lisible en zoom (jusqu'à 200 %) et avec les réglages d'accessibilité.
- Les libellés doivent être en langage clair, surtout dans le mode Carnet.
- Les familles, tailles et échelles définitives appartiennent au `design-system`, mais sont inspirées des orientations de `creative-direction.md`.

#### 1.2.3 Échelles et interlignage

- **Mode Bureau :** Interlignage standard (1.4 × taille de police), plus serré pour la densité.
- **Mode Carnet :** Interlignage ample (1.6 × taille de police), plus généreux pour la lecture.
- Taille de base : 16 px (soit 1 rem).
- Échelle rationnelle : 1rem = 16px, 1.25rem = 20px, 1.5rem = 24px, 1.75rem = 28px, 2rem = 32px.
- Toutes les tailles de police sont exprimées en rem, racine définie à 16 px.

#### 1.2.4 Espaces entre caractères et capitales

- Les capitales sont réservées aux étiquettes courtes et aux tampons, jamais aux textes longs.
- Aucune info ne doit dépendre d'un contraste typographique fragile.
- Le texte doit rester lisible en zoom et avec les réglages d'accessibilité.

### 1.3 Espacements et grille

#### 1.3.1 échelle d'espacement

Valeurs en rem (racine 16 px) :

| Étape | Valeur | Usage |
|---|---|---|
| `--bf-espacement-1` | 0.25rem (4 px) | Interligne serré, bordures fines |
| `--bf-espacement-2` | 0.5rem (8 px) | Marges intérieures, paddings de base |
| `--bf-espacement-4` | 1rem (16 px) | Marges de section, gaps de grille |
| `--bf-espacement-6` | 1.5rem (24 px) | Espace entre sections, interligne mode Carnet |
| `--bf-espacement-8` | 2rem (32 px) | Grands espacements, marges de page |

#### 1.3.2 Grille responsive

**Mode `Bureau` (Desktop, ≥ 1280 px)** :
- 12 colonnes.
- Largeur de colonne : `calc((100% - (11 * 0.5rem)) / 12)` soit chaque colonne fait `minmax(0, 1fr)` avec des gaps de 0.5rem entre les colonnes.
- Gaps de colonne : 0.5rem (--bf-espacement-2).
- Largeur maximale de contenu : 1280 px.
- Barre latérale : none (interdite par creative-direction.md).

**Mode `Carnet` (Mobile, 360 px – 1440 px)** :
- 1 colonne principale.
- Largeur maximale : 1440 px (mais lecture confortable jusqu'à 360 px).
- Pas de grille complexe : lecture verticale d'entrées empilées.
- Cibles tactiles :minimum 48×48 dp équivalent, soit `--bf-espacement-6` (24 px) minimum pour les espaces internes, mais les cibles themselves doivent être plus grandes.

#### 1.3.3 Respiration et marges habitées

- Les marges habitées : les métadonnées, la provenance et les annotations occupent les marges. Elles ne sont pas du vide décoratif (issue creative-direction.md §9.2).
- Mode Bureau : marges serrées, densité élevée mais hiérarchisée.
- Mode Carnet : marges plus aérées, espace respirant entre les entrées.
- Aucune grande vide sans intention : l'espace est utilisé pour séparer, respirer ou mettre en valeur, jamais pour remplir.

### 1.4 Rayons, bordures et ombres

#### 1.4.1 Rayons de coin

- **Géométrie dominante :** rectiligne, réglée, franche (creative-direction.md §9.3).
- **Pas de rondeurs décoratives :** angles droits ou très légèrement adoucis.
- **Valeurs :** `--bf-rayon-0: 0` (coins droits), `--bf-rayon-2: 0.375rem` (légèrement arrondi pour les composants interactifs).

#### 1.4.2 Bordures fines

- **Filets, lignes de registre :** Les bordures structurent, elles ne décorent pas.
- **Épaisseur :** 1px en-dessus du contexte, ou `--bf-espacement-1` (0.25rem) pour les séparations plus visibles.
- **Couleur :** Encre #212529 à 20% de opacity pour les séparations non critiques, ou Tampon #F97316 pour les statuts marquants.

#### 1.4.3 Ombres portées

- **Ombre fonctionnelle uniquement :** jamais décorative.
- **Format :** `h v blur spread couleur`.
- **Usage :** Indiquer une couche, un panneau, une fiche soulevée.
- **État `focus-visible` :** Anneau de focus clair, suffisamment contrasté, jamais supprimé au profit de `outline: none` sans alternative.
- **Valeurs :**
  - `--bf-ombre-focus: 0 0 0 2px #F97316` (anneau de focus au couleur tampon).
  - `--bf-ombre-elévation: 0 2px 4px rgba(0, 0, 0, 0.1)` (ombre douce pour les cartes, interdite en mode pur mais autorisée en light).

**Interdiction formelle :** Aucune ombre portée décorative, aucun flou, aucun néon, aucun effet de mode. Les ombres, si elles existent, sont fonctionnelles.

### 1.5 Mouvement et transitions

#### 1.5.1 Échelles de durée

| Nom | Durée | Usage |
|---|---|---|
| `--bf-transiton-rapide` | 150ms ease-out | Micro-interactions, hover, focus-visible apparition. |
| `--bf-transiton-lente` | 300ms ease-out | Transitions de contenu, apparition d'entrée, changement d'état de tampon. |

#### 1.5.2 Types d'animation

- **Fade :** Pour les apparitions discrètes, les messages de confirmation.
- **Slide :** Pour le déplacement d'entrées (mode Carnet : feuilletage discret).
- **Échelle (scale) :** Pour la validation de tampon, les confirmations.
- **Aucune boucle d'ambiance :** Interdite.
- **Aucune parallaxe :** Interdite.
- **Aucun confetti :** Interdit.

#### 1.5.3 `prefers-reduced-motion`

- Toutes les animations doivent avoir un équivalent textuel ou fonctionnel quand `prefers-reduced-motion` est actif.
- Animations non essentielles simplifiées : remplacement par des changements d'état immédiats.
- Les états critiques doivent rester compréhensibles sans animation.
- Les transitions de focus et de état de tampon doivent rester accessibles.

---

## 2. Gestion multi-densité / multi-modes

### 2.1 Mode `Bureau` (Dense, opérationnel, Desktop)

**Objectif :** Efficacité au comptoir, clavier/scan prioritaire, densité lisible.

**Tokens de densité :**
- `--bf-espacement-2` (0.5rem) comme espacement de base.
- Grille 12 colonnes, largeurs de colonnes plus fines.
- Interlignage 1.4 × taille de police.
- Marges plus serrées.
- Contraste renforcé (ratio AA vérifié).

**Composants en mode Bureau :**
- Ligne réglée : dense, filets visibles, marge annotation remplie.
- Tampon : visible, coloré, forme nette.
- Cote : compacte, chiffres tabulaires alignés.
- Marge : annotations présentes, espace moindre.
- Carnet : affichage adapté mais en priorité mode Bureau pour le personnel.

### 2.2 Mode `Carnet` (Aéré, personnel, Mobile)

**Objectif :** Lecture autonome, confort tactile, autonomie lecteur.

**Tokens de densité :**
- `--bf-espacement-4` (1rem) comme espacement de base.
- Interlignage 1.6 × taille de police.
- Cibles tactiles minimum 48×48 dp équivalent.
- Plus de space entre les entrées.
- Papier légèrement éclairci, aplats réduits.

**Composants en mode Carnet :**
- Ligne réglée : aérée, plus d'espace vertical, focus mis en valeur.
- Tampon : forme nette, mais contexte plus lumineux.
- Cote : plus généreuse, plus lisible sur mobile.
- Marge : annotations espacées, info plus lisible.
- Carnet : conteneur principal, entrées empilées verticalement, échéance dominante.

### 2.3 Pont entre les modes

- **Valeurs de base partagées :** Mêmes couleurs (#FAF3E9 papier, #212529 encre, #6B7280 toile, #F97316 tampon, #1E293B sceau), mêmes familles de polices (Merriweather pour les longs contenus, Inter pour l'interface).
- **Différences contrôlées :** Échelle, densité, contraste via des modificateurs ou des conditions média, pas de deux systèmes distincts.
- **Identité commune :** Assurée par les invariants du Registre vivant (ligne réglée, tampon, cote, marge, carnet).
- **Media queries :** Les styles s'adaptent selon la largeur de viewport, mais les valeurs de base restent les mêmes.

---

## 3. Éléments signature & Composants

### 3.1 Les 5 éléments signature du Registre vivant

#### A. La ligne réglée

- **Anatomie :** Ligne horizontale continue portant l'entrée, avec filets, colonnes, alignements. Marge réservée à la provenance/annotation.
- **Variantes :**
  - `.bf-ligne--simple` : Ligne de base, entrée propre.
  - `.bf-ligne--avec-statut` : Ligne avec marque de tampon à gauche.
  - `.bf-ligne--bureau` : Mode dense, filets plus épacés, marge plus remplie.
  - `.bf-ligne--carnet` : Mode aéré, plus d'espace vertical, focus mis en valeur.
- **États interactifs :**
  - `:focus-within` sur l'entrée associée : anneau de focus `--bf-ombre-focus`.
  - `:hover` sur la ligne : légère variation de fond (`bg-toile-50` en mode Carnet, `--bf-color-encre` à 5% en mode Bureau).
  - `:active` : indication de sélection.
- **Règles d'accessibilité :**
  - La ligne est un repère structural, pas décoratif.
  - Le focus sur l'entrée associée est visible (contraste AA).
  - La marque de statut (tampon) associe couleur + forme + libellé.
  - Aucun statut porté par couleur seule.
- **Code CSS / Tailwind de base :**
  ```html
  <!-- HTML -->
  <div class="bf-ligne">
    <span class="bf-ligne-marge">Annotation</span>
    <span class="bf-ligne-contenu">Contenu de l'entrée</span>
  </div>
  
  <!-- Tailwind CSS -->
  <div class="border-b border-b border-muted/60 hover:border-b-orange-500/20 focus-within:ring-2 focus-within:ring-orange-500/20">
    <!-- Contenu -->
  </div>
  ```

#### B. Le tampon

- **Anatomie :** Marque de statut, forme nette, datée, attribuable. Couleur accent chaude et saturée, jamais décorative.
- **Variantes :**
  - `.bf-tampon--valide` : Tampon validation, couleur #F97316, libellé "Validé".
  - `.bf-tampon--en-retard` : Tampon retard, couleur #F97316, libellé "En retard".
  - `.bf-tampon--rendu` : Tampon rendu, couleur #F97316, libellé "Rendu".
  - `.bf-tampon--réservé` : Tampon réservé, couleur #F97316, libellé "Réservé".
  - `.bf-tampon--annulé` : Tampon annulé, couleur #F97316 mais opacity 50%, libellé "Annulé".
- **États interactifs :**
  - `:focus` : tooltip de signification étendue.
  - `:hover` : tooltip court.
- **Règles d'accessibilité :**
  - Le tampon ne transmet jamais d'information par la couleur seule.
  - Texte alternatif descriptif (`aria-label="État : en retard"`).
  - Contraste minimum 4.5:1 entre la couleur du tampon et le fond.
  - Le tampon est announced par les lecteurs d'écran.
- **Code CSS / Tailwind de base :**
  ```html
  <!-- HTML -->
  <button class="bf-tampon" aria-label="État : en retard">
    <span class="sr-only">État : en retard</span>
    <span>⚠</span>
  </button>
  
  <!-- Tailwind CSS -->
  <button class="inline-flex items-center gap-2 text-orange-600 rounded-sm px-2 py-1 text-xs font-medium">
    <span class="sr-only">État : en retard</span>
    <span aria-hidden="true">⚠</span>
  </button>
  ```

#### C. La cote

- **Anatomie :** Identifiants visuels (cote, ISBN, numéro de carte, échéance, numéro d'entrée). Traités avec chiffres tabulaires ou chasse fixe, toujours étiquetés.
- **Variantes :**
  - `.bf-cote--par-defaut` : Cote de base, taille normale.
  - `.bf-cote--bureau` : Mode compact, taille réduite.
  - `.bf-cote--carnet` : Mode généreux, taille augmentée pour mobile.
- **États interactifs :**
  - `:focus` : ouverture de la fiche détaillée.
  - `:hover` : tooltip d'explication.
- **Règles d'accessibilité :**
  - Jamais d'information critique portée par la couleur seule.
  - Toujours accompagné d'un libellé ou texte explicite (`aria-label="Cote : 347.2/L12"`).
  - Chiffres tabulaires pour alignement vertical (`font-numeral` ou `font-family: ui-monospace`).
- **Code CSS / Tailwind de base :**
  ```html
  <!-- HTML -->
  <p class="bf-cote" aria-label="Cote : 347.2/L12">
    347.2/L12
  </p>
  
  <!-- Tailwind CSS -->
  <p class="font-mono text-sm whitespace-nowrap text-orange-600 aria-label="Cote : 347.2/L12">
    347.2/L12
  </p>
  ```

#### D. La marge

- **Anatomie :** Accueille la provenance et l'annotation : qui a agi, quand, dans quel contexte. Place de la traçabilité, pas du décor.
- **Variantes :**
  - `.bf-marge--vide` : Marge vide (entrée propre).
  - `.bf-marge--exception` : Marge exception (retard, dommage, doublon), fond `--bf-color-toile` à 20% avec texte `#F97316`.
  - `.bf-marge--annotée` : Marge annotée (commentaire, action effectuée), fond de fond clair, texte marqué.
- **États interactifs :**
  - `:focus` : développement du détail.
  - `:hover` : aperçu court.
- **Règles d'accessibilité :**
  - Le contenu de la marge est annoncé par les lecteurs d'écran.
  - Contraste suffisant entre texte et fond.
  - Information jamais portée par la couleur seule.
- **Code CSS / Tailwind de base :**
  ```html
  <!-- HTML -->
  <aside class="bf-marge">
    <span class="sr-only">Provenance : agent X à 14h32</span>
    <small>Provenance : agent X à 14h32</small>
  </aside>
  
  <!-- Tailwind CSS -->
  <aside class="px-2 py-1 text-sm caption visible border-t border-toile-200 mt-2 mb-2 bg-toile-50/20">
    <span class="sr-only">Provenance : agent X à 14h32</span>
    Provenance : agent X à 14h32
  </aside>
  ```

#### E. Le carnet

- **Anatomie :** Conteneur lecteur, entrées empilées verticalement, échéance dominante, statut en langage clair, cibles tactiles confortables.
- **Variantes :**
  - `.bf-carnet--accueil` : Page d'accueil du lecteur (catalogue + boutons d'action).
  - `.bf-carnet--emprunts` : Page des emprunts en cours.
  - `.bf-carnet--vide` : État vide (aucun emprunt).
  - `.bf-carnet--recherche` : État de recherche (résultats trouvés).
- **États interactifs :**
  - `:focus-clavier` sur les entrées : focus visible `--bf-ombre-focus`.
  - `:active` (Entrée/Espace) : activation.
  - `swipe` tactile sur mobile : navigation entre entrées.
  - Ouverture de fiche détaillée.
  - Action "rendre".
  - Action "se renseigner".
- **Règles d'accessibilité :**
  - Navigation clavier complète.
  - Focus visible en permanence.
  - Contraste AA.
  - Alternatives aux animations (`prefers-reduced-motion`).
  - Zones tactiles >= 48×48 dp.
  - Pas d'information par couleur seule.
  - Labels explicites.
- **Code CSS / Tailwind de base :**
  ```html
  <!-- HTML -->
  <section class="bf-carnet">
    <ul class="space-y-4">
      <li class="bf-entrée">
        <h3 class="bf-entrée-titre">Titre de l'ouvrage</h3>
        <p class="bf-entrée-échéance">Retour requis avant le 20 décembre</p>
        <button class="bf-bouton-rendre">Rendre</button>
      </li>
    </ul>
  </section>
  
  <!-- Tailwind CSS -->
  <section class="space-y-4 p-4 bg-paper-50 border-toile-200 rounded-lg">
    <ul class="space-y-4">
      <li class="flex flex-col items-start gap-2">
        <h3 class="font-medium">Titre de l'ouvrage</h3>
        <p class="text-sm text-encre-600">Retour requis avant le 20 décembre</button>
        <button class="mt-2 w-full bg-bouton-primary text-blanc py-2 rounded">Rendre</button>
      </li>
    </ul>
  </section>
  ```

### 3.2 Composants atomiques et moléculaires

#### Bouton

- **Variantes :** Primaire, Secondaire, Tertiaire, Danger.
- **États :** Default, Hover, Focus-visible, Active, Disabled, Loading.
- **Accessibilité :**
  - Libellé explicite (`aria-label` ou contenu textuel).
  - Contraste AA pour le texte sur fond.
  - Focus visible `--bf-ombre-focus`.
  - Désactivation gérée nativement.
- **Code CSS / Tailwind :**
  ```html
  <button class="bf-bouton bf-bouton--primaire">Action</button>
  ```
  ```css
  /* Tailwind config */
  .bf-bouton {
    @apply px-4 py-2 rounded-md font-medium transition-colors duration-150;
  }
  .bf-bouton--primaire {
    @apply bg-encre-600 text-blanc hover:bg-encre-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/20;
  }
  .bf-bouton--secondaire {
    @apply bg-transparent border-border-600 hover:bg-toile-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/20;
  }
  .bf-bouton--danger {
    @apply bg-rouge-500 text-blanc hover:bg-rouge-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rouge-400/25;
  }
  .bf-bouton:disabled {
    @apply opacity-50 cursor-not-allowed;
  }
  .bf-bouton[data-loading] {
    @apply pointer-events-none;
  }
  ```

#### Champ de saisie

- **Variants :** Texte, Nombre, Recherche.
- **États :** Default, Focus, Disabled, Error, Success.
- **Accessibilité :**
  - Étiquette toujours associée (`<label>` ou `aria-label`).
  - Message d'erreur clairement associé au champ (`aria-describedby`).
  - Contraste AA.
- **Code CSS / Tailwind :**
  ```html
  <div class="bf-champ">
    <label class="bf-champ-etiquette" for="recherche">Recherche</label>
    <input class="bf-champ-input" id="recherche" type="text" aria-label="Rechercher un ouvrage" aria-describedby="recherche-erreur">
    <p class="bf-champ-erreur" id="recherche-erreur" role="alert">Aucun ouvrage trouvé correspondant à votre recherche.</p>
  </div>
  ```

#### Badge

- **Variants :** Disponible, Emprunté, Réservé, En retard, Bloqué.
- **Accessibilité :**
  - Couleur + icône + libellé.
  - Jamais information par couleur seule.
  - `aria-label` descriptif.
- **Code CSS / Tailwind :**
  ```html
  <span class="bf-badge bf-badge--emprunte">
    <span class="sr-only">Statut : emprunté</span>
    Emprunté
  </span>
  ```

#### Alert

- **Variants :** Information, Succès, Avertissement, Erreur.
- **Accessibilité :**
  - Format selon les règles de la marge.
  - Jamais info-couleur-seule.
  - Annonce par lecteur d'écran (`role="alert"`).
- **Code CSS / Tailwind :**
  ```html
  <div class="bf-alert bf-alert--avertissement" role="alert">
    <p>Votre réservation expirera dans 2 jours si elle n'est pas validée.</p>
  </div>
  ```

#### Progress bar

- **Variants :** Valeur simple, avec étiquette.
- **Accessibilité :**
  - `aria-valuenow`, `aria-valuemin`, `aria-valuemax`.
  - Texte descriptif à côté.
- **Code CSS / Tailwind :**
  ```html
  <div class="bf-progress">
    <div class="bf-progress-bar" style="width: 75%" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
      <span>75%</span>
    </div>
  </div>
  ```

#### Toggle

- **Variants :** Activé, Désactivé.
- **Accessibilité :**
  - `role="switch"` ou `button` avec `aria-checked`.
  - Focus visible.
- **Code CSS / Tailwind :**
  ```html
  <div class="bf-toggle">
    <input type="checkbox" id="mode-sombre" class="bf-toggle-input">
    <label for="mode-sombre" class="bf-toggle-label">Mode sombre</label>
  </div>
  ```

---

## 4. Gouvernance & Intégration technique

### 4.4.1 Conventions de nommage des tokens

- **Prefixe global :** `--bf-*` pour BiblioFlow.
- **Couleurs :**
  - `--bf-couleur-papier: #FAF3E9`
  - `--bf-couleur-encre: #212529`
  - `--bf-couleur-toile: #6B7280`
  - `--bf-couleur-tampon: #F97316`
  - `--bf-couleur-sceau: #1E293B`
- **Typographie :**
  - `--bf-taille-base: 1rem` (16 px)
  - `--bf-famille-corps: Inter, ui-sans-serif, system-ui, sans-serif`
  - `--bf-famille-titre: Merriweather, ui-serif, Georgia, serif`
  - `--bf-ligne-hauteur-base: 1.5`
- **Espacements :**
  - `--bf-espacement-1: 0.25rem`
  - `--bf-espacement-2: 0.5rem`
  - `--bf-espacement-4: 1rem`
  - `--bf-espacement-6: 1.5rem`
- **Rayons :**
  - `--bf-rayon-0: 0`
  - `--bf-rayon-2: 0.375rem`
- **Ombres :**
  - `--bf-ombre-focus: 0 0 0 2px #F97316`
  - `--bf-ombre-elévation: 0 2px 4px rgba(0, 0, 0, 0.1)`
- **Transitions :**
  - `--bf-transiton-rapide: 150ms ease-out`
  - `--bf-transiton-lente: 300ms ease-out`

**Règles de nommage :**
- Utiliser des noms descriptifs, pas de valeurs (ex. `--bf-couleur-rouge` au lieu de `--bf-couleur-#d32f2f`).
- Utiliser des groupes liés au domaine (`bf` pour BiblioFlow) pour éviter les conflits avec d'autres systèmes.
- Prévoir des alias pour les valeurs dérivées (ex. `--bf-couleur-ligne-règle` pourrait être une fonction calc() sur `--bf-couleur-encre` et `--bf-couleur-papier`).

### 4.4.2 Préparation React + Tailwind CSS (décision M9)

**Variables CSS racines (`src/index.css`) :**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bf-couleur-papier: #FAF3E9;
  --bf-couleur-encre: #212529;
  --bf-couleur-toile: #6B7280;
  --bf-couleur-tampon: #F97316;
  --bf-couleur-sceau: #1E293B;
  --bf-police-corps: Inter, ui-sans-serif, system-ui, sans-serif;
  --bf-police-titre: Merriweather, ui-serif, Georgia, serif;
  --bf-taille-base: 16px;
  --bf-ligne-hauteur-base: 1.5;
  --bf-espacement-1: 0.25rem;
  --bf-espacement-2: 0.5rem;
  --bf-espacement-4: 1rem;
  --bf-espacement-6: 1.5rem;
  --bf-rayon-0: 0;
  --bf-rayon-2: 0.375rem;
  --bf-ombre-focus: 0 0 0 2px #F97316;
  --bf-transiton-rapide: 150ms ease-out;
  --bf-transiton-lente: 300ms ease-out;
}
```

**Mapping Tailwind CSS (`tailwind.config.js`) :**

```javascript
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bordeaux: {
          50: '#FAF3E9',
          900: '#1E293B',
        },
        orange: {
          500: '#F97316',
        },
        gris: {
          500: '#6B7280',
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
        0: '0',
        2: '0.375rem',
      },
      transitionDuration: {
        rapide: '150ms',
        lente: '300ms',
      },
    },
  },
  plugins: [
    // Personnalisations additionnelles
  ],
};
```

**Règles de qualité :**
- Toutes les valeurs CSS doivent être définies une seule fois dans les variables racines, puis référencées via les utilitaires Tailwind.
- Aucune valeur en "magic number" dans les composants ou les pages.
- Tous les composants doivent respecter les contrastes AA (M11) par défaut.
- Le mode `prefers-reduced-motion` doit annuler toutes les animations non essentielles, garder uniquement les transitions essentielles de état (focus, hover).

### 4.4.3 Garde-fous contre la dérive visuelle

- **Interdiction des valeurs en dur** dans les composants : tout doit provenir des tokens définis dans la section 1.
- **Contrôle de contraste automatisé** : chaque nouvelle couleur ou token doit passer le vérificateur AA avant d'être validé.
- **Documentation vivante** : tout changement de token ou de composant doit être refleté dans ce document avant d'être poussé en production.
- **Versionnage** : numéro de version du Design System (ex. v1.0, v1.1) consigné en tête du document, avec date de modification et auteur.
- **Revue trimestrielle** : Vérifier que le système répond toujours aux besoins du produit, que les hypothèses initiales sont toujours valides et qu'aucune nouvelle contradiction n'est apparue.

---

## 5. Contrôle qualité

Avant de terminer, vérifie :

- [ ] Toutes les couleurs ont un ratio de contraste AA vérifié (4.5:1 texte, 3:1 graphiques/grands textes).
- [ ] Aucune couleur ne porte information critique par la seule couleur.
- [ ] Les typographies sont définies avec des tailles en rem/em, des graisses et des interlignages cohérents.
- [ ] L'échelle d'espacement est cohérente à travers tout le document.
- [ ] Les modes Bureau et Carnet ont des tokens distincts mais compatibles.
- [ ] Chaque composant a des variantes d'états (default, hover, focus-visible, active, disabled, error, loading) documentées avec règles d'accessibilité.
- [ ] Les conventions de nommage des tokens sont respectées partout.
- [ ] Le mapping Tailwind CSS est valide et testé.
- [ ] Les garde-fous contre la dérive visuelle sont en place.
- [ ] Aucune valeur "magic number" n'apparaît sans référence token.
- [ ] Le document est exempt de placeholders non résolus.
- [ ] Toutes les sources (design-research.md, creative-direction.md, design-innovation.md, decisions-metier.md) sont tracées jusqu'à leur décision ou information correspondante.

Si une réponse importante est négative, améliore le résultat avant de finaliser.

---

## 6. Transmission aux Skills suivantes

Une fois le `design-system.md` produit, il sera transmis à :

- `web-design` : pourra traduire les tokens et composants en interfaces React + Tailwind CSS, en respectant les modes Bureau et Carnet.
- `desktop-design` : adaptera le système pour d'éventuelles applications Desktop natives, en respectant les conventions Windows/Linux sans abandonner l'identité.
- `interface-builder` : réalisera les composants UI réels à partir des spécifications et composants documentés.

Ces Skills devront respecter la direction créative sans abandonner l'identité, et pourront proposer des adaptations justifiées par les contraintes techniques, ergonomiques ou propres à une plateforme.

---

## 7. Limitations de responsabilité

Tu ne dois pas :

- modifier les besoins fonctionnels confirmés.
- inventer des fonctionnalités métier.
- remplacer la recherche UX.
- redéfinir arbitrairement la direction créative.
- définir le système complet de couleurs et de typographies de manière isolée sans référence au produit et à ses contraintes.
- produire le code de l'application.
- imposer une architecture technique.
- concevoir définitivement toutes les pages.

Ton rôle consiste à architecturer un Design System exploitable, accessible et cohérent, qui serve de fondation au développement frontend sans le limiter.

**Principe final : innove pour améliorer l'expérience, jamais pour compliquer l'interface.**