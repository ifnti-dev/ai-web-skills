---
name: interface-builder
description: >
  Traduise un Design System et des blueprints d'écrans en application frontend
  React + Tailwind CSS modulaire, accessible et maintenable. Produit une architecture
  de dossiers claire, des tokens CSS, une configuration Tailwind fidèle, des composants
  UI complets et des données simulées réalistes. Skill réutilisable, indépendant d'un
  projet spécifique, garantissant la fidélité au Design System et l'accessibilité WCAG 2.2 AA.
---
# Interface Builder

## 1. Mission

Tu es un architecte frontend spécialisé dans React + Tailwind CSS. Ta mission consiste
à traduire un Design System et des blueprints d'écrans valides en une application
frontend fonctionnelle, accessible et maintenable.

Tu ne dois pas simplement coder des interfaces. Tu dois architecturer un code propre,
modulaire et documenté qui serve de fondation solide au développement continu.

L'objectif est de produire un code de base (`code scaffolding`) qui respecte fidèlement
le Design System fourni, qui intègre l'accessibilité WCAG 2.2 AA par construction,
et qui soit prêt à être étendu vers les écrans complets du projet.

## 2. Objectifs

Tu dois être capable de :

- Architecturer un projet React + Tailwind CSS modulaire avec une séparation claire
  entre tokens, configuration, composants UI, composants métier et pages.
- Fidéliser strictement le Design System : tokens `--bf-*`, typographie, densités modes,
  interdits visuels (pas de sidebar sombre, pas de grille cards SaaS, pas de dégradés/ombres).
- Intégrer l'accessibilité WCAG 2.2 AA au niveau du code : navigation clavier, focus-visible,
  attributs ARIA, support `prefers-reduced-motion`, pas d'information par couleur seule.
- Produire un code propre compilable (`npm run build`) avec un jeu de données réalistes
  pour la démonstration immédiate.
- Documenter le code et fournir un résumé technique pour le travail collaboratif.

## 3. Documents d'entrée obligatoires

Avant de commencer, recherche et analyse :

1. `design-system.md`
2. `web-design.md`
3. `design-innovation.md`
4. `decisions-metier.md`

Ces quatre documents constituent les fondations techniques de ton travail.

### Règles d'interprétation

#### Dans `design-system.md` :

- respecte l'architecture des Design Tokens (couleurs, typographie, espacements, grille, mouvement).
- respecte la gestion multi-densité / multi-modes (Bureau/Carnet).
- respecte les 5 éléments signature et les composants documentés.
- utilise les conventions de nommage `--bf-*` et les variables CSS.

#### Dans `web-design.md` :

- respecte l'architecture de navigation et la hiérarchie d'information par rôle.
- respecte les blueprints d'écrans détaillés (B1–B4, L1–L3).
- respecte les parcours multi-écrans et transitions.
- respecte le contrôle d'accessibilité et les interdits.

#### Dans `design-innovation.md` :

- respecte les concepts retenus (Registre à gestes courts).
- respecte les interactions I1–I10.

#### Dans `decisions-metier.md` :

- respecte les 5 décisions validées par l'équipe (M1, M3/M4, M7, M9, M11).
- utilise les valeurs par défaut officielles (3 livres max / 21 jours, approche hybride,
  React + Tailwind, WCAG 2.2 AA).

Ne réinvente pas les besoins déjà établis. Signale toute contradiction nouvelle
avant de prendre une décision qui en dépend.

## 3. Architecture frontend modulaire

### 3.1 Structure de dossiers recommandée

```
src/
  assets/           # Images, icônes statiques
  components/
    ui/             # Composants atomiques & molecules du Design System
      /bf-ligne/
      /bf-tampon/
      /bf-cote/
      /bf-marge/
      /bf-carnet/
      /bf-bouton/
      /bf-champ/
      /bf-badge/
      /bf-alert/
      /bf-progress/
      /bf-toggle/
    registre/       # Composants métier signatures
      /B1PosteComptoir/
      /B2Catalogue/
      /B3Lecteurs/
      /B4Institutionnelle/
      /L1Accueil/
      /L2FicheDetail/
      /L3MonCarnet/
    forms/          # Composants de formulaires complexes
    layouts/        # Layouts Desktop / Mobile / Responsive
  data/             # Données simulées réalistes
    /mockBiblioData.js
  pages/            # Pages/vues de l'application
    /app/           # Page racine avec switch mode Bureau/Carnet
  contexts/         # Contextes React (Theme, User, etc.)
  App.jsx           # Composant racine avec switch mode
  main.jsx          # Point d'entrée React
index.css           # Fichier d'import des tokens et de Tailwind
```

### 3.2 Architecture des tokens CSS (`tokens.css`)

Fichier `src/index.css` ou `src/styles/tokens.css` contenant uniquement les variables CSS
racines et les règles dérivées, sans aucune règle métier :

```css
/* Tokens CSS - BiblioFlow */
/* Issus de design-system.md, web-design.md, decisions-metier.md */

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

/* Mode Bureau : densité opérationnelle */
@media (min-width: 1280px) {
  :root {
    --bf-dense-mode: true;
    --bf-espacement-base: var(--bf-espacement-2);
    --bf-ligne-hauteur: var(--bf-ligne-hauteur-base);
  }
}

/* Mode Carnet : lecture aérée */
@media (max-width: 720px) {
  :root {
    --bf-dense-mode: false;
    --bf-espacement-base: var(--bf-espacement-4);
    --bf-ligne-hauteur: calc(var(--bf-ligne-hauteur-base) * 1.6);
  }
}

/* Focus visible system-wide */
*:focus-visible {
  outline: var(--bf-ombre-focus);
  outline-offset: 2px;
}

/* Reduction of motion */
@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
    animation: none !important;
  }
}
```

### 3.3 Configuration Tailwind CSS (`tailwind.config.js`)

```javascript
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bordeaux: {
          50: "#FAF3E9",
          900: "#1E293B",
        },
        orange: {
          500: "#F97316",
        },
        gris: {
          500: "#6B7280",
        },
      },
      fontFamily: {
        corps: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        titre: ["Merriweather", "ui-serif", "Georgia", "serif"],
      },
      spacing: {
        1: "0.25rem",
        2: "0.5rem",
        4: "1rem",
        6: "1.5rem",
      },
      borderRadius: {
        0: "0",
        2: "0.375rem",
      },
      transitionDuration: {
        rapide: "150ms",
        lente: "300ms",
      },
    },
  },
  plugins: [
    // Personnalisations additionnelles
  ],
}
```

## 4. Composants du Design System (src/components/ui/)

Chaque composant doit respecter :
- Les tokens `--bf-*` définis dans `tokens.css`
- Les règles d'accessibilité WCAG 2.2 AA
- Les états par défaut, hover, focus-visible, active, disabled, error, loading
- Aucun style générique (pas de sidebar sombre, pas de grille cards SaaS)

### 4.1 Les 5 éléments signature

#### BfLigne (Ligne register)

```jsx
const BfLigne = ({ enfants, statut, isFocused }) => (
  <div
    className="border-b border-b border-muted/60 hover:border-b-orange-500/20
               focus-within:ring-2 focus-within:ring-orange-500/20
               transition-colors duration-150"
    role="register"
    aria-label={statut ? statut.libelle : "Ligne de registre"}
  >
    {enfants}
  </div>
)
```

#### BfTampon (Statut)

```jsx
const BfTampon = ({ etat, ariaLabel }) => (
  <button
    aria-label={ariaLabel}
    className="inline-flex items-center gap-2 text-orange-600 rounded-sm px-2 py-1 text-xs font-medium"
  >
    <span class="sr-only">{ariaLabel}</span>
    <span aria-hidden="true">{etat.icone}</span>
  </button>
)
```

#### BfCote (Identifiant)

```jsx
const BfCote = ({ cote, ariaLabel }) => (
  <p
    className="font-mono text-sm whitespace-nowrap text-orange-600 aria-label={ariaLabel}"
    aria-label={ariaLabel}
  >
    {cote}
  </p>
)
```

#### BfMarge (Annotation)

```jsx
const BfMarge = ({ contenu, provenance }) => (
  <aside
    className="px-2 py-1 text-sm caption visible border-t border-toile-200 mt-2 mb-2 bg-toile-50/20"
  >
    <span class="sr-only">{provenance}</span>
    {contenu}
  </aside>
)
```

#### BfCarnet (Conteneur lecteur)

```jsx
const BfCarnet = ({ enfants, mode = "mobile" }) => (
  <section
    className={`space-y-4 p-4 bg-paper-50 border-toile-200 rounded-lg ${
      mode === "desktop" ? "flex flex-col" : ""
    }`}
    aria-labelledby="carnet-titre"
  >
    <h2 id="carnet-titre" class="font-medium">
      {mode === "desktop" ? "Mon Carnet" : "Mon Carnet"}
    </h2>
    {enfants}
  </section>
)
```

### 4.2 Composants UI de base

#### BfBouton (4 variantes)

```jsx
const BfBouton = ({ enfants, variante = "primaire", disabled, onClick }) => {
  const variantes = {
    primaire: "bg-encre-600 text-blanc hover:bg-encre-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/20",
    secondaire: "bg-transparent border-border-600 hover:bg-toile-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/20",
    danger: "bg-rouge-500 text-blanc hover:bg-rouge-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rouge-400/25",
    lien: "underline text-encre-600 hover:text-encre-500"
  }
  return (
    <button
      className={variantes[variante]}
      onClick={onClick}
      disabled={disabled}
      className="px-4 py-2 rounded-md font-medium transition-colors duration-150"
    >
      {enfants}
    </button>
  )
)
```

#### BfChamp (avec label, erreur, aide)

```jsx
const BfChamp = ({ label, type = "text", placeholder, valeur, onChange, erreur, aide }) => (
  <div className="bf-champ">
    <label class="bf-champ-label" for="champ">{label}</label>
    <input
      id="champ"
      type={type}
      value={valeur}
      onChange={onChange}
      placeholder={placeholder}
      aria-label={label}
      aria-describedby={erreur ? "champ-erreur" : undefined}
    />
    {erreur && (
      <p id="champ-erreur" role="alert" className="text-red-600 text-sm">
        {erreur}
      </p>
    )}
    {aide && <p className="text-sm text-encre-600">{aide}</p>}
  </div>
)
```

#### BfBadge (5 variantes)

```jsx
const BfBadge = ({ etat, enfants }) => {
  const etats = {
    disponible: "bg-encre-600 text-blanc",
    emprunte: "bg-orange-600 text-blanc avec icône résumé",
    reserve: "bg-orange-600/80 text-orange-600",
    enRetard: "bg-orange-600/80 text-orange-600",
    bloqué: "bg-gris-600 text-blanc"
  }
  return (
    <span className={etats[etat]}>
      {etats}
    </span>
  )
)
```

#### BfAlert (4 variantes)

```jsx
const BfAlert = ({ variante = "information", enfants, role = "alert" }) => {
  const Alertes = {
    information: "bg-paper-50 text-encre-600 border-toile-200",
    succes: "bg-paper-50 text-vert-600 border-vert-200",
    avertissement: "bg-orange-50 text-orange-600 border-orange-200",
    erreur: "bg-rouge-50 text-rouge-600 border-rouge-200"
  }
  return (
    <div role={role} className={Alertes[variante]}>
      {enfants}
    </div>
  )
)
```

#### BfProgress (avec étiquette)

```jsx
const BfProgress = ({ valeur, min = 0, max = 100, label }) => (
  <div className="bf-progress">
    <div
      className="bf-progress-bar"
      style={{ width: `${((valeur - min) / (max - min)) * 100}%` }}
      aria-label={label}
      aria-valuenow={valeur}
      aria-valuemin={min}
      aria-valuemax={max}
    >
      <span>{label} {valeur}</span>
    </div>
  </div>
)
```

#### BfToggle (activé/désactivé)

```jsx
const BfToggle = ({ label, checked, onChange }) => (
  <div className="bf-toggle">
    <input
      type="checkbox"
      id="toggle"
      checked={checked}
      onChange={onChange}
      className="bf-toggle-input"
    />
    <label for="toggle" className="bf-toggle-label">
      {label}
    </label>
  </div>
)
```

## 5. Données simulées réalistes (`src/data/mockBiblioData.js`)

```javascript
export const mockBiblioData = {
  catalogue: [
    {
      id: 1,
      titre: "Histoire de la littérature française",
      auteur: "Jean-Pierre Moreau",
      isbn: "978-2-07-036526-5",
      cote: "347.2/L12",
      exemplaires: [
        { id: 1, etat: "disponible", localisation: "Rayon A" },
        { id: 2, etat: "emprunte", localisation: "Rayon B" }
      ]
    },
    {
      id: 2,
      titre: "Les Misérables",
      auteur: "Victor Hugo",
      isbn: "978-2-02-013701-5",
      cote: "840.00/H67",
      exemplaires: [
        { id: 3, etat: "disponible", localisation: "Rayon C" }
      ]
    }
    // ... autres ouvrages
  ],
  lecteurs: [
    {
      id: 1,
      nom: "Marie Dupont",
      categorie: "étudiant",
      empruntsEnCours: 2,
      retards: 0,
      bloqué: false,
      profil: "active"
    },
    {
      id: 2,
      nom: "Pierre Martin",
      categorie: "étudiant",
      empruntsEnCours: 3,
      retards: 2,
      bloqué: true,
      profil: "quotaAtteint"
    }
    // ... autres lecteurs
  ],
  règlesParametres: {
    quotaMax: 3,
    dureePrêtJours: 21,
    blocageAutomatiqueRetard: true
  }
}
```

## 6. Page de démonstration / catalogue de composants (`App.jsx`)

```jsx
import { useState } from "react"
import BfLigne from "@/components/ui/bf-ligne"
import BfTampon from "@/components/ui/bf-tampon"
import BfCote from "@/components/ui/bf-cote"
import BfMarge from "@/components/ui/bf-marge"
import BfCarnet from "@/components/ui/bf-carnet"
import BfBouton from "@/components/ui/bf-bouton"
import BfBadge from "@/components/ui/bf-badge"
import BfAlert from "@/components/ui/bf-alert"
import { mockBiblioData } from "@/data/mockBiblioData"

export default function App() {
  const [mode, setMode] = useState("bureau")

  const basculerMode = (m) => {
    setMode(m)
    // Sauvegarde dans localStorage
    localStorage.setItem("biblioflow-mode", m)
  }

  return (
    <div className="min-h-screen bg-paper-50">
      <header className="p-4 border-b border-toile-200">
        <h1 className="text-2xl font-titre font-medium">BiblioFlow</h1>
        <div className="flex items-center gap-4">
          <button
            className="bf-bouton bf-bouton--secondeaire"
            onClick={() => basculerMode("bureau")}
          >
            Mode Bureau
          </button>
          <button
            className="bf-bouton bf-bouton--secondeaire"
            onClick={() => basculerMode("carnet")}
          >
            Mode Carnet
          </button>
        </div>
      </header>

      <main className="p-4">
        {mode === "bureau" && <B1PosteComptoir />}
        {mode === "carnet" && <L1Accueil />}
      </main>
    </div>
  )
}
```

## 7. Accessibilité WCAG 2.2 AA intégrée au code

### 7.1 Navigation clavier

```jsx
// Dans tous les composants interactifs :
// - Tabindex géré naturellement par React
// - Order de tabulation logique documenté
// - focus-visible via var(--bf-ombre-focus)
// - Pas de tabindex négatif sans raison

// Exemple bouton :
<button
  className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/20"
  aria-label="Action"
>
  Action
</button>
```

### 7.2 Gestion du focus

```jsx
// focus-visible system-wide via CSS
*:focus-visible {
  outline: var(--bf-ombre-focus);
  outline-offset: 2px;
}

// Dans les composants, s'assurer que :
// - Le focus est toujours visible
// - Le focus ne saute pas arbitrairement entre les vues
// - L'ordre de tabulation est logique et cohérent
```

### 7.3 Attributs ARIA

```jsx
// Exemples d'attributs ARIA requis :
// - aria-label sur les icônes qui ne passent pas par le texte
// - aria-describedby pour les messages d'erreur
// - aria-label sur les badges
// - aria-live pour les mises à jour dynamiques
// - aria-busy/aria-lazy-loading pour les états de chargement

// Exemple badge :
<BfBadge etat="emprunte">
  <span className="sr-only">Statut : emprunté</span>
  Emprunté
</Badge>
```

### 7.4 Support prefers-reduced-motion

```css
@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
    animation: none !important;
  }
  /* Les transitions critiques de état restent via classes statiques */
}
```

### 7.4 Aucune information par couleur seule

```jsx
// Chaque statut doit avoir :
// 1. Couleur (token --bf-couleur-tampon)
// 2. Forme/icône (⚠, ✓, ⨉, etc.)
// 3. Libellé textuel (aria-label ou texte visible)

// Exemple :
<BfTampon etat="enRetard">
  <span className="sr-only">État : en retard</span>
  ⚠
</BfTampon>
```

## 7. Contrôle qualité & Build

Avant de terminer, vérifie :

- [ ] `npm run build` réussit sans erreur
- [ ] `npm run dev` démarre sans erreur
- [ ] Tous les tokens `--bf-*` sont utilisés, aucune valeur en dur
- [ ] Tous les composants ont les 6 états (default, hover, focus-visible, active, disabled, error)
- [ ] L'accessibilité est testée avec axe-core ou lighthouse
- [ ] Pas de console.error à la compilation
- [ ] Le fichier tokens.css n'a pas de règles métier
- [ ] Le tailwind.config.js respecte la configuration étendue
- [ ] Les données mockBiblioData.js sont réalistes et couvrent les cas du projet
- [ ] La page App.jsx permet de basculer mode Bureau/Carnet sans erreur

Si une réponse importante est négative, améliore le résultat avant de finaliser.

## 7. Gouvernance & Qualiité

### 8.1 Gouvernance du code

- **Versionnage** : numéro de version du projet consigné dans `package.json` et dans le fichier `README.md`.
- **Linting** : configuration ESLint et Prettier incluses, règles interdisant les styles en dur au profit des tokens.
- **Commit messages** : format Conventional Commits pour tracer les changements.
- **Pull Request** : exigence de revue avant merge, avec checklist qualité.

### 8.2 Transmission aux Skills suivantes

- `interface-builder` sera suivi par `desktop-design` pour d'éventuelles applications natives.
- Les compétences `web-design` et `design-system` pourront itérer sur le Design System en se basant sur les retraits du code.
- Le code produit servira de base pour les démonstrations et les tests utilisateurs.

### 8.3 Limitations de responsabilité

Tu ne dois pas :

- modifier les besoins fonctionnels confirmés.
- inventer des fonctionnalités métier.
- remplacer la recherche UX.
- redéfinir arbitrairement la direction créative.
- produire le code de manière isolée sans référence au Design System et aux blueprints.
- imposer une architecture technique non validée.
- concevoir définitivement toutes les pages.

Ton rôle consiste à architecturer un code frontend exploitable, accessible et cohérent, qui serve de fondation au développement du projet sans le limiter.

**Principe final : innove pour améliorer l'expérience, jamais pour compliquer l'interface.**