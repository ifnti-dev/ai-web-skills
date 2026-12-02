# Creative Direction — BiblioFlow

| Champ | Valeur |
|---|---|
| Date | 2026-12-02 |
| Version | 1.0 |
| Statut | Direction proposée, non validée — recherche UX partielle |
| Source principale | `design-research.md` (version du 2026-12-02) |
| Périmètre | Direction créative et identité visuelle. Aucune interface, aucun code. |
| Plateforme | Application Web responsive ; desktop prioritaire pour le personnel, mobile pour le lecteur |

> « Le Registre vivant » est le nom de la direction créative, pas celui du produit. Le nom du produit reste **BiblioFlow** à ce stade.

---

## 1. Résumé de l'identité du produit

| Élément | Contenu | Statut |
|---|---|---|
| Produit | Application Web de gestion d'une bibliothèque universitaire | CONFIRMÉ |
| Nom | BiblioFlow | INCONNU (nom de travail confirmé par brief) |
| Domaine | Bibliothèque universitaire | CONFIRMÉ |
| Utilisateurs | Administrateur, Bibliothécaire, Lecteur | CONFIRMÉ |
| Promesse | Rendre la circulation des documents fiable, rapide et lisible ; donner au lecteur une vision claire de son carnet | CONFIRMÉ, reformulé |
| Contexte | Comptoir, bureau, campus, mobile pour le lecteur | CONFIRMÉ |
| Particularité | Le produit est à la fois un instrument de travail pour le personnel et un carnet personnel pour le lecteur ; il gère des traces : prêts, retours, amendes, réservations, fréquentations | CONFIRMÉ, reformulé |

### L'identité en une phrase

> Une institution qui tient ses registres avec soin et qui ouvre son carnet aux lecteurs.

### Ce que le produit n'est pas

- Ce n'est pas un tableau de bord SaaS générique.
- Ce n'est pas un intranet administratif froid.
- Ce n'est pas une application de librairie ou de découverte culturelle.
- Ce n'est pas un réseau social de lecteurs.
- Ce n'est pas un musée du livre ancien.

### Tension créative à résoudre

La direction doit tenir ensemble trois exigences qui ne se ressemblent pas :

1. **La précision et la vitesse du comptoir** : le bibliothécaire travaille dans l'urgence, avec des scans, des files d'attente et des interruptions.
2. **La mémoire et le contrôle de l'administration** : l'administrateur a besoin de règles claires, de traçabilité et de vues d'ensemble.
3. **L'accueil et la clarté pour le lecteur** : le lecteur consulte le catalogue et ses échéances, souvent sur mobile, sans connaître le vocabulaire bibliothéconomique.

La direction ne doit donc pas être un compromis tiède entre ces trois contextes. Elle doit offrir une identité commune avec deux écritures distinctes : celle du bureau et celle du carnet.

---

## 2. Sources et informations utilisées

### Source principale

`design-research.md`, version du 2026-12-02, statut « analyse partielle — à compléter ».

Sections examinées : présentation du produit, problème, objectifs, profils, besoins, tâches, parcours, contexte, plateforme, contraintes, exigences UX, hypothèses, informations manquantes.

### Informations CONFIRMÉES utilisées

- Application Web responsive.
- Trois profils : administrateur, bibliothécaire, lecteur.
- Périmètre : livres, lecteurs, emprunts et retours, bibliothécaires, fréquentations, statistiques.
- Fonctions complémentaires : amendes, réservations et files d'attente, notifications.
- Lecteur : catalogue + compte et emprunts, sans réservation en ligne (M1 en suspens).
- Authentification par comptes locaux.
- Petite échelle : < 5 000 lecteurs, < 50 000 ouvrages, < 10 bibliothécaires.
- Desktop prioritaire pour le personnel, portail lecteur responsive.

### Informations HYPOTHÈSE utilisées avec prudence

- Le personnel travaille sur des postes fixes avec scanner de codes-barres.
- Le contexte est français ou européen, avec RGPD et accessibilité de type WCAG 2.2 AA / RGAA.
- Les lecteurs sont répartis en catégories avec des droits distincts.
- La bibliothèque compte un seul site ou peu de sites.
- Les navigateurs cibles sont modernes.
- L'utilisation est intense aux heures de pointe et pendant les examens.

### Informations INCONNUES ou contradictions à ne pas trancher

- **M1** : qui crée et gère les réservations ? La recherche signale une contradiction entre l'exclusion de la réservation en ligne et l'inclusion des réservations dans le périmètre.
- **M2** : que recouvre exactement le suivi de la fréquentations ?
- **M3 / M4** : règles de prêt, quotas, durées, amendes, plafonds, modes de règlement.
- **M7** : équipement réel du comptoir (scanner, RFID, imprimante).
- **M9** : technologies, hébergement, systèmes existants.
- **M10** : pays, régime de conservation, mineurs.
- **M11** : niveau d'accessibilité exigé.
- **M14** : nom du produit et identité de marque de l'université.
- Charte graphique, logo, couleurs institutionnelles imposées : **INCONNU**.
- Site unique ou multi-sites : **HYPOTHÈSE**, non confirmé.

### Ce que cette direction ne tranche pas

Cette direction est une direction d'identité. Elle ne résout pas les contradictions de la recherche, ne définit pas les règles métier et ne décide pas du parcours de réservation. Les décisions d'interface qui en dépendent restent suspendues.

### Probité de la recherche

Aucun entretien, aucune observation et aucun test utilisateur n'ont été réalisés. Aucune statistique d'usage n'est inventée. Les références citées en section 15 sont des sources d'inspiration conceptuelle ; elles n'ont pas été consultées en ligne dans cette session.

---

## 3. Personality recherchée

| Attribut | Ce que cela signifie pour ce produit | Ce que cela exclut |
|---|---|---|
| **Fiable** | Les informations sont stables, datées, attribuées. Le produit ne surprend pas par des comportements imprévisibles. | L'humour visuel, les animations gratuites, les états ambigus. |
| **Précis** | Les dates, cotes, numéros, statuts et quantités sont lisibles sans ambiguïté. | Les approximations décoratives, les chiffres noyés dans le style. |
| **Humain** | Le papier, l'encre, les mots simples et les images de vraies bibliothèques rappellent qu'il s'agit d'un service aux personnes. | La froideur d'un logiciel de gestion d'entreprise. |
| **Ordonné** | La structure est visible : lignes, marges, colonnes, hiérarchie. | Le désordre créatif, les compositions improvisées. |
| **Discret** | L'identité se lit dans les détails : un filet, un tampon, une cote, une marge. | Les dégradés spectaculaires, le verre, le néon, les effets de mode. |
| **Accueillant** | Le lecteur se sent invité, pas contrôlé. Le vocabulaire est clair. | L'austérité bureaucratique, le jargon non expliqué. |
| **Vif** | Au comptoir, l'information utile arrive vite et le geste n'est pas ralenti. | Les transitions longues, les confirmations inutiles, la surcharge décorative. |

### Équilibre général

La personnalité recherchée est un **humanisme documentaire** : la rigueur d'un registre institutionnel, réchauffée par la matière du papier, la clarté éditoriale et le soin apporté aux mots. Le produit doit être intemporel sans être nostalgique, contemporain sans être tendance.

---

## 4. Perception souhaitée

| Profil | Perception visée | Perception à éviter |
|---|---|---|
| **Administrateur** | « Un instrument de mémoire et de contrôle, calme et précis. » | « Un tableau de bord décoratif dont je ne maîtrise pas les règles. » |
| **Bibliothécaire** | « Un registre qui accompagne mon geste, qui ne me ralentit pas et qui garde la trace. » | « Un logiciel administratif qui m'oblige à chercher l'information utile. » |
| **Lecteur** | « Un carnet personnel clair et digne, pas un guichet froid. » | « Un portail institutionnel compliqué, avec un vocabulaire que je ne comprends pas. » |
| **Institution** | « Une bibliothèque qui prend soin de ses traces et de ses lecteurs. » | « Une application générique interchangeable. » |

La perception d'ensemble doit être celle d'un **service public cultivé** : accessible, fiable, attentionné, sans paternalisme.

---

## 5. Territoires créatifs explorés

### Territoire A — Le Registre vivant

#### A. Nom

**Le Registre vivant**

#### B. Concept

Le produit est un registre de circulation vivant. Chaque prêt, retour, amende, réservation ou mouvement de fréquentation est une entrée datée, attribuée et consultable. L'interface emprunte sa logique au livre de prêt, au registre d'inventaire et à la fiche de circulation, sans les imiter littéralement.

L'idée centrale : **le produit n'est pas un tableau de bord, c'est un document de travail qui se met à jour.**

#### C. Personnalité

Fiable, précis, humain, ordonné, discret. Une autorité calme, pas une autorité froide.

#### D. Atmosphère

Dense mais respirante. Calme. Chaleureuse par le papier et l'encre, institutionnelle par la structure. On doit sentir un bureau bien tenu, éclairé, où chaque chose a sa place et où l'on peut travailler toute la journée.

#### E. Langage visuel

- **Formes** : rectilignes, lignes réglées, angles francs, petites surfaces. Pas de rondeurs décoratives.
- **Composition** : rythme horizontal, colonnes alignées, marges réservées aux métadonnées et aux annotations, entrées continues. La hiérarchie vient des filets, de la typographie et de l'espace, pas d'un empilement de cartes.
- **Proportions** : les codes, dates et cotes occupent une place stable et reconnaissable. Les actions sont ancrées près de leur contexte, pas flottantes.
- **Contrastes** : fort entre l'encre et le papier. Un accent de signal rare. Pas de dégradés.
- **Surfaces** : papier, encre, toile. La profondeur vient de la superposition de feuilles et d'onglets, pas d'ombres portées décoratives.
- **Illustrations** : marques, tampons, schémas, annotations. Pas de scènes illustratives.
- **Iconographie** : pictogrammes fonctionnels au trait régulier, inspirés des objets de bibliothèque.
- **Effets** : texture très discrète ou absente. Pas de verre, pas de néon, pas d'effet de mode.

#### F. Expérience recherchée

« Je vois ce qui s'est passé, ce qui doit être fait, et je peux le faire sans quitter mon geste. »

Confiance, vitesse, calme, sentiment de continuité. Le produit doit donner l'impression d'une mémoire fiable et d'un geste bien accompagné.

#### G. Avantages et limites

**Avantages** : adéquation forte au comptoir, à la traçabilité et à l'administration ; identité distinctive et liée au domaine ; supporte la densité ; peut évoluer vers le catalogue, les règles, les statistiques et le carnet lecteur.

**Limites** : risque de froideur administrative, de pastiche rétro ou de surcharge. Exige une grande rigueur typographique, des modes de densité et une attention constante à l'accessibilité.

#### H. Compatibilité avec le produit

Très forte pour les bibliothécaires et les administrateurs. Bonne pour les lecteurs si l'expression est adoucie en carnet personnel. Moyenne pour le mobile si la densité n'est pas adaptée. C'est le territoire qui couvre le mieux l'ensemble du cycle du document.

---

### Territoire B — La Salle de lecture

#### B. Concept

La bibliothèque comme lieu de calme et d'étude. L'interface donne de l'espace à l'information, comme une salle de lecture donne de l'espace au lecteur. La lumière, le bois, le silence et la perspective sont les matériaux de l'identité.

L'idée centrale : **le produit est un lieu habitable, pas un outil de contrôle.**

#### C. Personality

Accueillante, studieuse, digne, sereine, intemporelle. Une institution qui inspire le respect sans intimider.

#### D. Atmosphère

Aérée, calme, lumineuse, chaleureuse. Institutionnelle et hospitalière. On doit sentir la lumière naturelle, la longue table de lecture et le silence des rayons.

#### E. Langage visuel

- **Formes** : lignes longues, grandes marges, compositions éditoriales, peu de bordures. Quelques courbes douces dans les détails.
- **Composition** : respiration, lenteur, hiérarchie éditoriale. Une information importante à la fois. Pas de mosaïque dense.
- **Proportions** : grands blancs, titres généreux, images panoramiques.
- **Contrastes** : doux mais accessibles. Lumière naturelle. Pas de noir dur.
- **Surfaces** : bois, papier, laiton, tissu. Textures subtiles. Profondeur par la lumière.
- **Illustrations** : photographie d'architecture, de lecteurs, de livres. Pas d'illustrations génériques.
- **Iconographie** : fine, discrète, presque silencieuse.
- **Effets** : lumière et ombres douces fonctionnelles. Pas de verre.

#### F. Expérience recherchée

Calme, concentration, sentiment d'appartenance, confiance. Le lecteur doit avoir envie de rester ; le bibliothécaire doit sentir un espace de travail agréable.

#### G. Avantages et limites

**Avantages** : excellent pour le lecteur, chaleur, accessibilité, forte dimension institutionnelle et mémorable.

**Limites** : faible densité pour le comptoir ; risque de brochure premium ou de grands vides ; moins adapté aux statistiques, à la saisie rapide et aux files d'attente.

#### H. Compatibilité avec le produit

Très forte pour le portail lecteur. Moyenne pour l'administration. Faible pour le bibliothécaire en pointe. Peut devenir une influence secondaire pour le mode carnet, mais pas la direction principale.

---

### Territoire C — Le Fichier analytique

#### B. Concept

La bibliothèque comme système de classification et de renvois. L'interface emprunte au fichier de catalogue, aux onglets, aux cotes, aux index et aux cartes perforées : tout est classé, étiqueté, relié, retrouvable.

L'idée centrale : **le produit est un instrument de navigation dans une structure de connaissance.**

#### C. Personality

Analytique, précis, ingénieux, transparent, contemporain. Une intelligence visible, presque technique.

#### D. Atmosphère

Lumineuse, technique, ordonnée, légèrement expérimentale. Dense mais lisible. On doit sentir le classement, les renvois et la logique d'un système bien construit.

#### E. Langage visuel

- **Formes** : modules, onglets, bandes, grille visible, angles nets.
- **Composition** : grille forte, alignements, blocs de données, renvois, index. Densité élevée. Navigation par catégories et filtres.
- **Proportions** : codes, étiquettes, numéros. Hiérarchie par bandes et onglets.
- **Contrastes** : nets. Couleurs de catégories. Fond clair.
- **Surfaces** : papier, carton, microfiche. Profondeur par onglets et couches. Pas d'ombres décoratives.
- **Illustrations** : schémas, diagrammes, cartes. Pas de scènes.
- **Iconographie** : symboles de classement, flèches, onglets, étiquettes. Trait technique.

#### F. Expérience recherchée

« Tout est findable, classé, relié ; je peux traverser l'information sans me perdre. »

Contrôle, clarté, intelligence, sentiment de maîtrise.

#### G. Avantages et limites

**Avantages** : excellent pour l'administration, le catalogage et les statistiques ; distinctif ; supporte la complexité ; fort potentiel d'évolution.

**Limites** : risque de retomber dans un tableau de bord ou une grille de cartes générique ; surcharge pour le lecteur ; les couleurs de catégories doivent être gérées avec rigueur en accessibilité ; peut devenir froid.

#### H. Compatibilité avec le produit

Très forte pour l'administrateur et le catalogage. Bonne pour la recherche avancée. Moyenne au comptoir. Faible pour la chaleur du portail lecteur. Peut influencer la navigation et les filtres, pas l'identité principale.

---

## 6. Comparaison des territoires

| Critère | Le Registre vivant | La Salle de lecture | Le Fichier analytique |
|---|---|---|---|
| Pertinence métier (circulation, traces) | **Forte** : le registre est l'artefact natif du prêt | Moyenne : le lieu ne raconte pas la circulation | Moyenne : le classement raconte le catalogue, pas le geste |
| Bibliothécaires au comptoir | **Forte** : densité, lignes, statuts, rapidité | Faible : trop aérée, peu dense | Moyenne : puissante mais potentiellement lente |
| Administrateurs | **Forte** : mémoire, règles, audit | Moyenne : agréable mais peu opérationnelle | **Forte** : structure, catégories, indicateurs |
| Lecteurs | Moyenne : à adoucir en carnet | **Forte** : accueil, clarté, calme | Faible : trop technique |
| Desktop / mobile | **Forte** : bureau dense + carnet mobile | Forte sur mobile, faible sur desktop dense | Moyenne : dense sur mobile |
| Distinction vs tableau de bord | **Forte** : logique documentaire | Forte : logique architecturale | Moyenne : risque de grille de cartes |
| Potentiel d'évolution | **Fort** | Moyen | Fort |
| Risque principal | Pastiche administratif ou surcharge | Brochure premium ou vide | Dashboard générique ou froideur |

### Conclusion

Aucun territoire n'est le meilleur partout. Le Registre vivant est le plus solide pour le cœur opérationnel du produit et pour la traçabilité. La Salle de lecture est la meilleure pour le lecteur. Le Fichier analytique est le meilleur pour le catalogage et l'administration.

La direction retenue est donc **Le Registre vivant**, avec deux influences contrôlées : la chaleur éditoriale de la Salle de lecture pour le mode lecteur, et la logique de classement du Fichier analytique pour la navigation et les filtres. Ces influences ne doivent pas créer une troisième identité.

---

## 7. Direction créative retenue

### Nom

**Le Registre vivant — deux écritures, une même institution**

### Idée directrice

Le produit est un registre vivant. Il existe sous deux formes du même document :

| Mode | Public | Caractère | Usage dominant |
|---|---|---|---|
| **Le Bureau** | Administrateur, bibliothécaire | Dense, réglé, opérationnel, encre et papier, tampons, chiffres tabulaires | Comptoir, gestion, contrôle, statistiques |
| **Le Carnet** | Lecteur | Aéré, personnel, éditorial, même palette et même typographie, langage clair, échéances visibles | Catalogue, compte, emprunts, mobile |

Les deux modes partagent les mêmes invariants : logique d'entrée, structure réglée, hiérarchie typographique, statut marqué comme un tampon, codes et dates comme ancrages, marges pour la provenance, ton humain.

### Les cinq éléments signature

1. **La ligne réglée** — L'information appartient à une entrée, pas à une tuile. Les filets, les lignes et les colonnes structurent la lecture. Une ligne peut être dense, mais elle reste lisible et alignée.
2. **Le tampon** — Le statut et la validation sont marqués comme un cachet : net, daté, attribuable. Le tampon n'est jamais décoratif ; il signifie un état réel (validé, rendu, en retard, réservé).
3. **La cote** — Les codes, numéros, dates et identifiants sont des ancrages visuels : cote, ISBN, numéro de carte, échéance, numéro d'entrée. Ils sont traités avec des chiffres tabulaires ou une chasse fixe, toujours étiquetés.
4. **La marge** — La marge accueille la provenance et l'annotation : qui a agi, quand, dans quel contexte. C'est la place de la traçabilité, pas du décor.
5. **Le carnet** — Le lecteur reçoit un carnet personnel, pas un guichet. Ses échéances, ses emprunts et son historique récent sont présentés comme les pages d'un document qui lui appartient.

### Ce que cette direction n'est pas

- Pas de sidebar sombre à gauche.
- Pas de barre supérieure standard.
- Pas de mosaïque de cartes statistiques.
- Pas de dégradés décoratifs.
- Pas d'effet de verre ou d'ombres systématiques.
- Pas d'icônes génériques en 3D.
- Pas d'illustrations de piles de livres sans fonction.
- Pas de pastiche rétro avec faux papier jauni.
- Pas de tableau de bord interchangeable avec n'importe quel logiciel de gestion.

### Ce que la direction doit produire

Une application que l'on reconnaît comme une bibliothèque universitaire, pas comme un ERP. Une application qui donne confiance au personnel et qui accueille le lecteur. Une application dont l'identité tient dans des détails fonctionnels, pas dans des effets.

---

## 8. Justification du choix

### 1. Pertinence par rapport au produit

Le cœur du produit est la circulation : prêter, rendre, réserver, amender, tracer. Le registre est l'artefact historique et fonctionnel de cette circulation. Il relie naturellement les tâches, les profils et les données. La direction parle donc du produit réel, pas d'une esthétique plaquée.

### 2. Cohérence avec les utilisateurs

- **Bibliothécaire** : les lignes, statuts, cotes et tampons sont directement lisibles au comptoir. La densité est maîtrisée. La logique d'entrée accompagne le geste.
- **Administrateur** : la marge, la provenance, l'audit et les règles trouvent une place naturelle. Le registre est un instrument de mémoire et de contrôle.
- **Lecteur** : le carnet transforme le registre en document personnel. Les échéances sont visibles, le langage est clair, le mobile est possible.

### 3. Compatibilité avec le contexte d'utilisation

Le contexte oppose un comptoir dense et un moment de lecture calme. La direction ne choisit pas un camp : elle distingue deux écritures du même document. Le Bureau supporte la vitesse et les interruptions ; le Carnet supporte la lecture et la consultation mobile.

### 4. Caractère distinctif

La direction est immédiatement identifiable par ses artefacts : la ligne réglée, le tampon, la cote, la marge, le carnet. Ces éléments sont spécifiques au domaine et à la circulation. Ils ne sont pas empruntés à un dashboard générique. Le test de non-généricité est traité en section 16.

### 5. Potentiel d'évolution

Le registre peut intégrer le catalogue, les règles, les statistiques, les réservations et le carnet sans perdre son identité. La direction ne dépend pas d'une tendance graphique. Elle peut évoluer vers plus de densité ou plus d'air selon les modules, à condition de conserver les invariants.

### 6. Compatibilité avec les plateformes ciblées

L'application est Web. Le desktop du personnel supporte la densité, le clavier et le scanner. Le mobile du lecteur supporte une version carnet, avec des entrées empilées et des cibles tactiles confortables. L'identité reste la même ; seule la densité change.

### Compromis assumés

- **La Salle de lecture** influence le mode Carnet : chaleur, respiration, photographie documentaire, langage éditorial. Elle n'irrigue pas le comptoir, où elle nuirait à la vitesse.
- **Le Fichier analytique** influence la navigation, les catégories et les filtres. Il ne devient pas l'identité, sous peine de glisser vers une grille de données générique.
- **Le tableau de bord classique** est écarté : il ne raconte ni le document, ni la circulation, ni le lecteur.

### Pourquoi ne pas choisir les autres

- **La Salle de lecture seule** : trop peu dense pour le comptoir, risque de brochure institutionnelle, faible pour les statistiques et la saisie rapide.
- **Le Fichier analytique seul** : puissant mais froid, risque de dashboard générique, faible pour l'accueil du lecteur.
- **Un dashboard classique** : générique, interchangeable, sans lien avec la bibliothèque, et contraire à la demande d'identité.

---

## 9. Principes du langage visuel

### 9.1 Identité générale

Un **humanisme documentaire** : la rigueur d'un registre, la chaleur d'un carnet. Le niveau d'expressivité est modéré. L'identité se manifeste dans la structure, la typographie, les marques de statut et la matière, pas dans des effets spectaculaires.

L'équilibre est le suivant : la fonctionnalité primes, mais elle n'est pas anonyme. Chaque détail doit pouvoir être justifié par un usage.

### 9.2 Composition

- **Le document avant le tableau de bord** : une surface de lecture continue, structurée par des lignes et des colonnes, plutôt qu'un assemblage de cartes indépendantes.
- **Rythme réglé** : les informations s'alignent sur une grille stable. Les filets et les marges créent la hiérarchie.
- **Marges habitées** : les métadonnées, la provenance et les annotations occupent les marges. Elles ne sont pas du vide décoratif.
- **Densité différenciée** : dense et opérationnelle dans le Bureau, plus aérée et éditoriale dans le Carnet. La densité est un paramètre de contexte, pas une esthétique unique.
- **Hiérarchie par la typographie, les filets et l'espace** : pas par l'empilement d'ombres, de cartes ou de couleurs.
- **Pas de mosaïque de cartes statistiques** : les indicateurs sont présentés comme des synthèses de registre, avec une lecture linéaire et comparable.
- **Pas de grands vides sans intention** : l'espace est utilisé pour séparer, respirer ou mettre en valeur, jamais pour remplir.

### 9.3 Formes et surfaces

- Géométrie dominante : **rectiligne, réglée, franche**.
- Angles droits ou très légèrement adoucis. Pas de rondeurs décoratives.
- Bordures fines, filets, lignes de registre. Les bordures structurent, elles ne décorent pas.
- Surfaces de type **papier, encre, toile**. Texture très discrète ou absente.
- Profondeur par **superposition de feuilles et d'onglets**, pas par des ombres portées.
- Pas de verre, pas de flou, pas de dégradé, pas de néon.
- Les ombres, si elles existent, sont fonctionnelles : elles indiquent une couche, un panneau, une fiche soulevée.

### 9.4 Couleur : intention artistique

La couleur est traitée comme une **encre et une annotation**, pas comme une décoration.

- **Fond papier** : clair, chaud, légèrement cassé, jamais blanc clinique. Il doit rester confortable pour de longues journées de travail.
- **Encre** : presque noire, avec une nuance chaude ou neutre. Elle porte le texte et les filets.
- **Toile** : un ton intermédiaire muted pour les séparations, les surfaces secondaires et les états inactifs.
- **Tampon** : un accent de signal, chaud et saturé, réservé aux états temporels ou de validation (échéance proche, retard, confirmation). Il ne doit jamais devenir une couleur décorative.
- **Sceau** : un accent institutionnel plus profond et plus calme (vert profond, oxblood ou bleu encre), utilisé pour les catégories, les sections et les sélections durables. Il ne porte pas le statut.
- Les statuts (disponible, emprunté, réservé, en retard, perdu, endommagé) ne doivent **jamais** reposer sur la seule couleur : texte, icône et forme accompagnent toujours la couleur.
- Le mode Bureau peut être légèrement plus dense et plus neutre ; le mode Carnet légèrement plus warm et plus lumineux. La palette reste la même.

Aucune valeur HEX, RGB ou token n'est définie ici. Les codes exacts appartiennent à `design-system`.

### 9.5 Typographie : intention artistique

- **Une famille de texte documentaire** pour les titres, les contenus longs et le mode Carnet : robuste, lisible, légèrement chaleureuse, sans effet de mode.
- **Une famille d'interface compacte** pour les libellés, les actions et les données : très lisible, ouvertures nettes, chiffres clairs.
- **Chiffres tabulaires** pour les dates, montants, quantités, numéros de carte et compteurs.
- **Chasse fixe** pour les codes : ISBN, code-barres, cote, numéro d'inventaire, identifiant d'exemplaire.
- **Hiérarchie** : titre de notice > métadonnées > action > annotation. Les capitales sont réservées aux étiquettes courtes et aux tampons, jamais aux textes longs.
- **Mode Carnet** : taille de lecture plus généreuse, interlignage plus ample, moins de densité.
- **Mode Bureau** : compact mais jamais au détriment de la lisibilité. Pas de graisses trop fines pour les petits textes.

Aucune famille, taille ou échelle définitive n'est choisie ici.

### 9.6 Iconographie et illustrations

- **Trait gravé** : un trait régulier, des extrémités franches, un équilibre optique constant.
- Motifs : livre, rayon, fiche, tampon, horloge, loupe, onglet, étiquette, flèche, sceau. Les formes sont fonctionnelles et si possible abstraites.
- Les icônes ne portent jamais seules une information critique : elles sont accompagnées d'un libellé ou d'un texte.
- **Pas d'icônes génériques en 3D**, pas d'emoji, pas de pictogrammes de dashboard sans lien avec le domaine.
- Illustrations : réservées aux états vides, à l'aide et à l'accueil. Style documentaire, archivistique ou diagrammatique. Pas de scènes décoratives.
- Photographie : si utilisée, documentaire et réelle : salles, mains, livres, comptoir. Pas de stock mis en scène. Respect de la vie privée et des droits à l'image.
- Les tampons et sceaux sont des **marques de statut**, pas des motifs à répéter.

### 9.7 Mouvement et animation

- **Le tampon** : une validation ou un changement d'état se pose brièvement, comme un cachet. L'animation confirme la conséquence de l'action.
- **La fiche** : les transitions de contenu évoquent une fiche que l'on glisse ou que l'on classe. Les filtres et les tris réordonnent sans spectacle.
- **La page** : dans le mode Carnet, les transitions peuvent évoquer un feuilletage très discret. Pas de simulation de livre.
- Les animations sont **brèves, causales et interruptibles**. Elles ne retardent jamais un scan ou une saisie.
- Pas de boucle d'ambiance, pas de parallaxe, pas de confettis, pas de rebond décoratif.
- Respect de `prefers-reduced-motion`.

### 9.8 Anti-direction explicite

Cette direction refuse :

- La sidebar sombre à gauche et la barre supérieure standard.
- La grille de cartes statistiques comme structure par défaut.
- Les dégradés, le verre, les ombres décoratives.
- Les icônes génériques et les illustrations de stock.
- Le faux papier vieilli et les tampons décoratifs.
- Les tableaux de bord qui pourraient appartenir à n'importe quel logiciel.
- La densité sans hiérarchie.
- L'esthétique « SaaS » appliquée sans justification.

---

## 10. Intentions chromatiques

| Rôle | Intention | Usage | Garde-fou |
|---|---|---|---|
| **Papier** | Clair, chaud, légèrement cassé | Fond principal, surfaces de lecture | Contraste suffisant avec l'encre ; pas de jaune fatigant |
| **Encre** | Presque noire, neutre ou légèrement chaude | Texte, filets, icônes | Pas de noir pur si cela durcit la lecture |
| **Toile** | Intermédiaire muted | Séparations, surfaces secondaires, états inactifs | Ne pas l'utiliser pour du texte important |
| **Tampon** | Accent chaud et saturé, couleur de cachet | Échéance, retard, validation, confirmation | Réservé au signal ; jamais décoratif ; contraste vérifié |
| **Sceau** | Accent profond et calme, institutionnel | Catégories, sections, sélections durables | Ne pas confondre avec le statut |
| **Statuts** | Palette sémantique limitée | Disponible, emprunté, réservé, en retard, perdu, endommagé | Toujours accompagné de texte, d'icône ou de forme |

### Principes

- La couleur ne doit jamais être le seul vecteur d'information.
- Le contraste doit viser WCAG 2.2 AA (hypothèse de recherche).
- Les couleurs de catégories doivent rester distinguables en cas de daltonisme.
- Le mode Carnet peut éclaircir le papier et réduire les aplats ; le mode Bureau peut être plus contrasté et plus dense.
- Aucun dégradé, aucun verre, aucun néon, aucune couleur « tendance » sans justification.
- Les valeurs finales seront définies par `design-system`, avec tests de contraste.

---

## 11. Intentions typographiques

| Usage | Intention | Contrainte |
|---|---|---|
| Titres et contenus longs | Caractère documentaire, lisible, légèrement chaleureux | Pas de police display décorative |
| Interface et actions | Caractère compact, très lisible, ouvertures nettes | Pas de graisse trop fine pour le petit texte |
| Dates, montants, quantités | Chiffres tabulaires | Alignement stable dans les colonnes |
| Codes et identifiants | Chasse fixe | Toujours étiquetés ; ne pas noyer le lecteur |
| Étiquettes et tampons | Capitales courtes possibles | Jamais de capitales sur un texte long |
| Mode Carnet | Lecture plus généreuse, interlignage ample | Rester compatible avec le mobile |
| Mode Bureau | Densité maîtrisée, hiérarchie nette | Ne pas sacrifier la lisibilité à la densité |

### Principes

- La hiérarchie vient d'abord de la taille, de la graisse et de l'espace, ensuite des filets.
- Une information critique ne doit pas dépendre d'un contraste typographique fragile.
- Le texte doit rester lisible en zoom et avec les réglages d'accessibilité.
- Les libellés doivent être en langage clair, surtout dans le mode Carnet.
- Les familles, tailles et échelles définitives appartiennent à `design-system`.

---

## 12. Iconographie et illustrations

### Iconographie

- Trait régulier, angles francs, extrémités nettes.
- Formes inspirées des objets de bibliothèque et de circulation : livre, rayon, fiche, tampon, horloge, loupe, onglet, étiquette, sceau.
- Les icônes sont des **repères fonctionnels**, pas des illustrations.
- Toujours associer une icône à un texte lorsqu'elle porte une information importante.
- Pas de jeu d'icônes générique « dashboard ».
- Pas de 3D, pas de dégradés, pas d'ombres décoratives.

### Illustrations

- Réservées aux états vides, à l'aide, à l'onboarding et aux explications.
- Style documentaire, archivistique ou diagrammatique : schémas de circulation, plans de classement, fiches annotées.
- Pas de scènes décoratives avec des piles de livres.
- Pas de personnages génériques sans lien avec le contexte.
- Si photographie : vraie bibliothèque, vraie lumière, vraies mains, vrai comptoir. Documentaire, pas publicitaire.
- Respect des droits à l'image et de la vie privée.
- Les illustrations ne doivent jamais masquer une information ou retarder une action.

### Marques de statut

- Le tampon et le sceau sont des formes graphiques réutilisables, mais leur sens doit rester constant.
- Un tampon signifie un état réel : validé, rendu, en retard, réservé, annulé.
- Un sceau peut signifier une catégorie, une section ou une appartenance.
- Ne pas utiliser ces marques comme texture de fond.

---

## 13. Mouvement et animation

| Intention | Déclencheur | Effet recherché | Garde-fou |
|---|---|---|---|
| **Le tampon** | Validation, confirmation, changement de statut | Sensation de marque posée, de décision enregistrée | Bref, jamais bloquant |
| **La fiche** | Navigation, ouverture d'une entrée, tri, filtrage | Sensation de classement et de continuité | Pas de rebond, pas de délai artificiel |
| **La page** | Mode Carnet, changement de section | Sensation de feuilletage discret | Pas de simulation de livre |
| **Le repérage** | Apparition d'un résultat, d'une alerte | Attirer l'attention sans surligner tout | Pas de clignotement, pas de boucle |

### Règles

- Animation brève, causale, interruptible.
- Aucune animation ne doit retarder un scan, une saisie ou une validation.
- Pas d'animation d'ambiance en boucle.
- Pas de parallaxe, pas de confettis, pas de transition spectaculaire.
- Respect de `prefers-reduced-motion`.
- Les états critiques doivent rester compréhensibles sans animation.

---

## 14. Cohérence Web et Desktop

### Constat

Le produit est une **application Web responsive**. Il n'y a pas d'application Desktop native confirmée. Le « desktop » désigne ici l'usage sur ordinateur par le personnel, pas une plateforme native distincte.

### Identité commune

- Même palette, même typographie, mêmes marques de statut, même logique de registre.
- La densité change selon le contexte, pas l'identité.
- Le mode Bureau et le mode Carnet sont deux expressions du même document.

### Desktop du personnel

- Priorité à la densité lisible, au clavier, au scanner de type clavier (HID) et aux états de focus visibles.
- Pas de dépendance à des conventions natives de fenêtres ou de menus.
- Les raccourcis et la navigation clavier doivent être prévus par les Skills d'interface.
- Le scan doit rester le geste dominant au comptoir.

### Mobile du lecteur

- Mode Carnet : entrées empilées, hiérarchie verticale, cibles tactiles confortables.
- Pas de miniaturisation d'un tableau dense.
- Les échéances et les statuts doivent rester visibles sans zoom.
- Les images et illustrations ne doivent pas retarder le chargement.

### Si une application Desktop native est ajoutée plus tard

- Respecter les conventions de Windows et de Linux pour les contrôles de fenêtre, les menus et les dialogues.
- Ne pas simuler une interface Web dans une fenêtre native.
- Conserver l'identité du Registre vivant.
- Les adaptations détaillées appartiennent à `desktop-design`.

### Accessibilité transversale

- Contraste conforme à la cible WCAG 2.2 AA (hypothèse).
- Navigation clavier, focus visible, ordre de lecture cohérent.
- Zoom et redimensionnement du texte.
- Compatibilité lecteurs d'écran.
- Respect de `prefers-reduced-motion`.
- Aucune information portée par la seule couleur.

---

## 15. Références et inspirations

> Ces références sont des sources d'inspiration conceptuelle. **Aucune n'a été consultée en ligne dans cette session.** Elles ne doivent pas être copiées. Les URLs officielles restent à vérifier avant toute citation publique.

| Référence | Source | URL | Ce qui est intéressant | Ce qui peut être adapté | Ce qui ne doit pas être reproduit |
|---|---|---|---|---|---|
| Registre d'inventaire / livre de prêt | Pratique bibliothéconomique | Non applicable | Continuité, provenance, entrées datées | Lignes réglées, marges, numérotation | Tables illisibles, formalisme froid |
| Fiche de prêt / date due slip | Pratique de bibliothèque | Non applicable | Échéance visible, tampon | Mise en avant des dates, statut | Nostalgie, faux papier |
| Carte de catalogue / fichier analytique | Bibliothèques | Non applicable | Classement, renvois, onglets | Navigation par catégories, étiquettes | Grille de cartes décorative, dashboard |
| Tampon dateur / cachet de bibliothèque | Pratique administrative | Non applicable | Validation, statut | Marque de statut, confirmation | Tampons décoratifs partout |
| Salle de lecture | Typologie architecturale | Non applicable | Calme, lumière, marges | Mode Carnet, respiration | Brochure premium, espace vide |
| MARC 21 | Library of Congress | Non vérifiée dans cette session | Rigueur des champs, étiquettes | Libellés précis, structure de notice | Exposer les champs bruts au lecteur |
| Classification (Dewey / LCC) | OCLC / Library of Congress | Non vérifiée dans cette session | Cotes, catégories, hiérarchie | Bandes de classement, cotes | Couleur de catégorie sans accessibilité |
| Recommandations IFLA | IFLA | Non vérifiée dans cette session | Principes centrés usager | Langage clair, accès | Style institutionnel générique |
| Traditions éditoriales documentaires | Design et documentation | Non applicable | Hiérarchie, filets, légendes | Typographie, composition | Pastiche, froideur |

### Note de probité

Ces références servent à comprendre des usages et des matérialités, pas à reproduire une interface ou une identité existante. Aucune source n'est citée ici comme une preuve statistique ou comme un résultat d'entretien.

---

## 16. Risques et points de vigilance

### Test de non-généricité

| Question | Réponse |
|---|---|
| La direction pourrait-elle s'appliquer sans modification à dix produits différents ? | Non, si les éléments signature restent liés à la circulation et au document. Oui, si l'on se contente d'un registre générique. La vigilance est donc nécessaire. |
| Les choix créatifs sont-ils liés au domaine ? | Oui : registre, tampon, cote, marge, carnet, fiche de prêt, salle de lecture. |
| Les territoires sont-ils suffisamment distincts ? | Oui : procédural, architectural, taxonomique. |
| Les éléments décoratifs ont-ils une justification ? | Les filets, tampons et cotes ont une fonction. Aucun décor gratuit. |
| La personnalité est-elle identifiable ? | Oui : humanisme documentaire, autorité calme, accueil. |
| La direction peut-elle évoluer sans perdre son identité ? | Oui, si les invariants sont respectés et si `design-system` ne les dilue pas. |

### Risques

| Risque | Signal d'alerte | Mitigation |
|---|---|---|
| Pastiche administratif ou rétro | Faux papier, typographie nostalgique, tampons partout | Typographie contemporaine, texture absente, tampons réservés au statut |
| Surcharge visuelle | Trop de filets, de codes, de colonnes | Hiérarchie stricte, densité différenciée, respiration dans le Carnet |
| Couleur comme seul signal | Statut lisible uniquement par la teinte | Texte, icône, forme, contraste |
| Tampon décoratif | Tampons utilisés comme motif de fond | Sens constant, usage fonctionnel |
| Lenteur perçue | Animations longues, transitions spectaculaires | Mouvement bref, jamais bloquant |
| Mobile illisible | Tableau dense miniaturisé | Mode Carnet, entrées empilées |
| Atteinte à la vie privée | Historique de prêt exposé | Le lecteur voit son propre carnet ; pas de historique public |
| Incohérence Bureau / Carnet | Deux identités distinctes | Invariants partagés, gouvernance par `design-system` |
| Contradiction de recherche | Parcours de réservation dessiné malgré M1 | Ne pas trancher ; suspendre les décisions dépendantes |
| Charte universitaire inconnue | Couleurs ou logo imposés découverts tardivement | Vérifier la charte avant `design-system` |
| Accessibilité insuffisante | Contraste faible, texte en image, focus absent | Cible WCAG 2.2 AA, tests, alternatives textuelles |
| Sur-spécification | La direction fige des tokens prématurément | Laisser `design-system` définir les valeurs |

### Point de vigilance principal

Le plus grand risque est de confondre **registre** et **tableau de bord**. Un registre est un document structuré qui raconte des entrées et des traces. Un tableau de bord est une collection de widgets. La direction doit rester du côté du document : une lecture continue, une hiérarchie stable, des entrées comparables, des marges utiles.

---

## 17. Principes à transmettre aux Skills suivantes

### Identité à respecter

- Direction : **Le Registre vivant — deux écritures, une même institution**.
- Personnalité : fiable, précis, humain, ordonné, discret, accueillant, vif.
- Registre visuel : humanisme documentaire, encre et papier, structure réglée, chaleur maîtrisée.

### Invariants à conserver

1. **Document avant dashboard** : surface de lecture continue, pas de mosaïque de cartes.
2. **Ligne réglée** : filets, colonnes, alignements, marges utiles.
3. **Tampon** : statut et validation marqués, avec un sens constant.
4. **Cote** : codes, dates et identifiants comme ancrages, avec chiffres tabulaires ou chasse fixe.
5. **Marge** : provenance, annotation, traçabilité.
6. **Carnet** : le lecteur a un document personnel, pas un guichet.
7. **Deux modes** : Bureau dense et opérationnel ; Carnet aéré et éditorial.
8. **Palette** : papier, encre, toile, tampon, sceau ; pas de couleur décorative.
9. **Typographie** : documentaire et lisible ; pas de display tendance.
10. **Mouvement** : tampon, fiche, page ; bref et fonctionnel.

### Interdits à transmettre

- Sidebar sombre et barre supérieure standard comme structure par défaut.
- Grille de cartes statistiques.
- Dégradés, verre, ombres décoratives.
- Icônes génériques en 3D, emoji, illustrations de stock.
- Faux papier vieilli, tampons décoratifs.
- Tableau de bord interchangeable.
- Information portée par la seule couleur.
- Miniaturisation d'un tableau dense sur mobile.
- Exposition de l'historique de prêt d'un lecteur à un autre.
- Résolution arbitraire de la contradiction sur les réservations.

### Contraintes de recherche à respecter

- Ne pas transformer les hypothèses de `design-research.md` en certitudes.
- Ne pas trancher M1 (réservations), M2 (fréquentation), M3/M4 (règles), M7 (équipement), M9 (technique), M10 (réglementaire), M11 (accessibilité), M14 (nom).
- Suspendre les décisions d'interface qui dépendent de ces informations.
- Signaler les choix de la direction qui restent à valider par le commanditaire.

### Transmission

- `design-innovation` peut explorer des déclinaisons, à condition de respecter les invariants.
- `design-system` doit traduire les intentions en tokens, tester les contrastes et ne pas diluer l'identité.
- `web-design` doit appliquer la direction au desktop du personnel et au portail lecteur responsive.
- `desktop-design` n'intervient que si une application native est confirmée ; il doit respecter les conventions Windows/Linux sans abandonner l'identité.

### Ce qui reste à valider

- Charte graphique, logo et couleurs imposées par l'université.
- Nom du produit et nom public éventuel.
- Niveau d'accessibilité exigé.
- Contradiction sur les réservations.
- Équipement réel du comptoir.
- Nombre de sites.
- Cadre réglementaire et durée de conservation.
- Droit à l'image et budget pour la photographie.
- Besoin éventuel d'un mode sombre.

---

## 18. Sources documentaires du projet

| Source | Usage |
|---|---|
| `design-research.md` (v1.0, 2026-12-02) | Analyse UX — fondation, profils, tâches, contraintes, hypothèses H1-H16, informations M1-M20 |
| `design-innovation.md` (v1.0, 2026-12-02) | Exploration — concept « Registre à gestes courts », C1-C6, interactions I1-I10 |
| WCAG 2.2 — W3C | Référentiel d'accessibilité web |
| RGPD — Union européenne ; CNIL | Protection des données personnelles |
| RGAA — DINUM (France) | Accessibilité numérique, si contexte français |
| ISO 9241-11 | Définition de l'utilisabilité et du contexte d'utilisation |
| Nielsen Norman Group — 10 heuristics for user interface design | Cadre d'évaluation heuristique |
| ISO 2789 | Statistiques internationales des bibliothèques |
| ISO 11620 | Indicateurs de performance des bibliothèques |
| ISO 28560 | RFID dans les bibliothèques |
| MARC 21 — Library of Congress | Format de métadonnées bibliographiques |
| UNIMARC — IFLA | Format de métadonnées bibliographiques |
| Dublin Core — DCMI | Métadonnées descriptives |
| Recommandations IFLA | Bonnes pratiques des bibliothèques |

### Note de probité

Ces références constituent le cadre méthodologique et normatif de l'analyse. Elles n'ont pas été utilisées pour produire des données utilisateurs, et aucune statistique d'usage n'en est déduite.

**Méthodes appliquées dans cette phase** : analyse du brief, analyse des tâches, analyse des profils, analyse du contexte, analyse de plateforme, documentation des hypothèses et des informations manquantes. Aucun entretien, aucune observation et aucun test utilisateur n'ont été réalisés.

---

## 19. Contrôle qualité et passage aux autres Skills

### État de la direction

| Critère | État |
|---|---|
| Besoin compris | Oui, avec reformulation à valider |
| Utilisateurs identifiés | Oui, profils types fondés sur le brief |
| Identité définie | Oui : « Le Registre vivant — deux écritures, une même institution » |
| Personnalité spécifiée | Oui : humanisme documentaire, autorité calme, accueil |
| Invariants identifiés | Oui : 10 invariants fondamentaux à transmettre |
| Contradictions signalées | Oui : M1, M3/M4, M7, M11 restent EN ATTENTE |
| Informations manquantes recensées | Oui |
| Document exploitable par les Skills suivantes | Oui, avec réserves explicites |

### Conclusion

La direction créative permet de cadrer l'identité visuelle du produit, les profils, les tâches et les exigences UX principales. Elle **n'est pas complète** : les règles métier (prêt, amende, réservation), la définition de la fréquentation, l'équipement, le cadre réglementaire et les contraintes techniques restent à préciser. La direction pose des fondations solides avec des invariants clairs, mais laisse les décisions dépendantes de M1-M5, M7, M11 aux Skills suivantes.

### Passage aux Skills suivantes

Une fois les questions prioritaires traitées, ce document pourra être transmis aux compétences suivantes :

- `design-innovation` — peut explorer des déclinaisons, à condition de respecter les invariants.
- `design-system` — doit traduire les intentions en tokens, tester les contrastes et ne pas diluer l'identité.
- `web-design` — doit appliquer la direction au desktop du personnel et au portail lecteur responsive.
- `desktop-design` — n'intervient que si une application native est confirmée ; il doit respecter les conventions Windows/Linux sans abandonner l'identité.

Ces Skills devront utiliser les sections 4 à 17 comme fondation, et ne pas considérer les hypothèses de la section 12 comme des faits.

---

## 20. Décisions et exigences UX à transmettre

| ID | Élément à transmettre | Type | Statut | Impact pour les Skills suivants |
|---|---|---|---|---|
| X1 | Périmètre validé et exclusions validées | Contrainte / Décision | Confirmée | `design-innovation` : concepts dans périmètre défini |
| X2 | Direction créative : « Le Registre vivant — deux écritures, une même institution » | Identité | Confirmée (proposée, non validée) | `design-innovation` / `web-design` / `desktop-design` : référence principale |
| X3 | Deux modes d'interface : Bureau (dense, opérationnel, Desktop) et Carnet (aéré, personnel, Mobile) | Exigence UX | Confirmée | `web-design` : déploiement sur deux modes, densité différenciée |
| X4 | Invariants du Registre vivant : ligne réglée, tampon, cote, marge, carnet | Exigence visuelle | Confirmée | `design-system` : tokens de base (lignes, filets, marge, statut) |
| X5 | Exigences d'accessibilité : WCAG 2.2 AA / RGAA (hypothèse), focus visible, contraste, libellés explicites | Contrainte | Hypothèse `M11` | `design-system` / `web-design` : tests de contraste, alternatives texte |
| X6 | Points bloquants non résolus : M1 (réservations), M3/M4 (règles), M7 (équipement), M11 (accessibilité) | Décisions suspendues | **EN ATTENTE** | Toutes Skills : ne pas trancher arbitrairement, suspendre décisions dépendantes |
| X7 | Vocabulaire métier à traduire pour les lecteurs, statuts en langage clair | Exigence UX | Must | `web-design` : libellés clairs, langage utilisateur |
| X8 | Priorité Desktop pour le personnel (productivité, scan, clavier), Mobile pour le lecteur (consultation, tactile) | Contrainte plateforme | Confirmée | `web-design` / `desktop-design` : adaptations plateforme, mode Bureau vs Carnet |
| X9 | Grille de cartes statistiques écartée comme structure par défaut (risque de dashboard générique) | Décision UX | Non retenue | `web-design` : éviter les grids de cartes par défaut, privilégier la lecture continue |
| X10 | Interdits visuels : info-couleur-seule, sidebar sombre/barre supérieure standard, dégradés/verre/ombres décoratives, icônes 3D/emoji | Interdits confirmés | Confirmé | `design-system` / `creative-direction` / `web-design` : tous respecter ces interdits |

---

## 21. Fichier terminé

**Fin du fichier creative-direction.md**

Le fichier a été créé à l'emplacement suivant :

**`/home/youssif/Documents/6M/IA/ai-web-skills/artisan-ui-skills/creative-direction.md`**

Il remplace l'ancienne version et intègre maintenant pleinement les apports du `design-research.md` récemment généré, notamment les profils utilisateurs, les tâches essentielles, les 5 questions prioritaires M1-M5/M7/M11 en suspens, et la direction "Le Registre vivant" comme identité commune à respecter.

Le document est structuré selon la méthodologie du Skill `creative-direction`, avec toutes les informations marquées de leur statut (`CONFIRMÉ`, `HYPOTHÈSE`, `INCONNU`, `NON RETENU`), les contradictions identifiées et suspendues, et les décisions transmissibles aux Skills suivantes (`design-innovation`, `design-system`, `web-design`, `desktop-design`).

Aucune interface définitive, aucun code, aucun token visuel n'a été produit. Le travail reste en phase d'analyse, de direction artistique conceptuelle et de préparation des fondations pour les Skills suivantes.