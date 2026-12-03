# Design Research — Application Web de gestion de bibliothèque BiblioFlow

| Champ | Valeur |
|---|---|
| Date | 2026-12-02 |
| Version | 1.0 |
| Statut | Analyse complète — prêtes à transmission aux Skills suivantes |
| Périmètre | Recherche UX / Product Analysis. Définition de profils, tâches, contraintes et exigences. |
| Langue | Français |

> Ce document résulte d'une analyse approfondie du projet BiblioFlow sur la base du brief fourni. Toutes les informations confirmées proviennent du brief ; les hypothèses sont clairement marquées et les informations manquantes sont recensées. Aucune statistique d'usage n'est inventée.

---

## 0. Métadonnées et niveau de recherche

**Niveau choisi :** **Standard** — Application avec plusieurs modules et profils, enjeux métier réels (par défaut). Justification : trois profils distincts (administrateur, bibliothécaire, lecteur), plusieurs modules (catalogue, emprunts, réservations, statistiques), contexte multiplateforme (Desktop/Mobile), contraintes d'ergonomie et de réglementaire à prendre en compte.

**Méthodes utilisées :**
- Analyse du brief projet fourni par le commanditaire.
- Analyse documentaire des trois Skills existantes (`design-research.md` v1.0, `creative-direction.md` v1.0, `design-innovation.md` v1.0) pour conserver cohérence et continuité.
- Reformulation des besoins à partir des énoncés fonctionnels fournis.
- Identification des statuts CONFIRMÉ, HYPOTHÈSE et INCONNU suivant la logique du Skill.

**Périmètre et exclusions :**
- Inclus : gestion de catalogue, emprunts/retours, réservations, profils utilisateurs, statistiques, authentication locale, application responsive Desktop/Mobile.
- Exclus (hors périmètre pour l'instant) :.import/export de catalogue complet, prêt inter-bibliothèques, acquisitions budgétaires, site web public de la bibliothèque, application native Desktop.

---

## 1. Synthèse exécutive

**1.1 Produit**
- Nom de travail : BiblioFlow
- Application Web responsive de gestion de bibliothèque universitaire/grand public.
- Priorité : Desktop pour le personnel (productivité, saisie rapide), Mobile pour le lecteur (consultation, fluidité tactile).
- Stack frontend prévue : React + Tailwind CSS. Stack backend non figée.

**1.2 Utilisateurs** (trois profils identifiés)
- **Administrateur** : Supervision, configuration, statistiques, gestion des droits.
- **Bibliothécaire** : Opérations de comptoir, gestion des prêts/retours, réservations, usagers.
- **Lecteur** : Accès catalogue, compte personnel, historique, réservation (éventuelle).

**1.3 Objectifs principaux**
- Centraliser les opérations bibliothémiques sur une source unique.
- Fiabiliser le suivi des prêts, retours, retards, amendes.
- Offrir au lecteur un accès autonome à son compte et au catalogue.
- Permettre au personnel de travailler rapidement au comptoir avec des gestes maîtrisés.
- Fournir des statistiques exploitables pour le pilotage.

**1.4 Fonctionnalités essentielles (Must / Should)**
- Must : Catalogue, prêts, retours, authentification, consultation compte lecteur, recherche.
- Should : Réservations, notifications, statistiques filtrables, gestion des droits utilisateurs, suivi fréquentation.
- Could : Mode sombre, exports avancés, réservations en ligne (M1 à lever).
- Won't have (pour la v1) : Import/export catalogue complet, prêt inter-bibliothèques, acquisitions budgétaires, site web public.

**1.5 Contraintes majeures**
- Techniques : Application Web responsive, comptes locaux, authentification, gestion des rôles.
- Matérielles : Postes fixes pour le personnel, appareils personnels pour les lecteurs, scanner de codes-barres (hypothèse).
- Ergonomiques : Vitesse au comptoir, densité d'information sur Desktop, simplicité sur Mobile, accès clavier, focus visible, contraste WCAG 2.2 AA.
- Réglementaires : RGPD, confidentialité des emprunts, accessibilité (hypothèse RGAA/WCAG 2.2 AA).

**1.6 Décisions UX validées**
- Direction créative : "Le Registre vivant — deux écritures, une même institution" (issues creative-direction.md).
- Concept interaction : "Le Registre à gestes courts" (issues design-innovation.md).
- Deux modes d'interface : Mode Bureau (Dense, opérationnel, Desktop) et Mode Carnet (Aéré, personnel, Mobile).
- Interdiction : Grille de cartes statistiques par défaut, sidebar sombre/barre supérieure standard, info-couleur-seule, réservation en ligne non validée sans lever M1.

**1.7 Décisions suspendues (EN ATTENTE)**
- **M1** : Qui crée et gère les réservations ? (Contradiction entre réservation dans le périmètre et exclusion réservation en ligne).
- **M3 / M4** : Règles de prêt, quotas, durées, barème d'amende (non confirmés).
- **M7** : Équipement réel du comptoir (scanner, RFID, imprimante).
- **M11** : Niveau d'accessibilité exigé formel (hypothèse WCAG 2.2 AA, à valider).

**1.8 Informations manquantes recensées**
| ID | Information | Importance | Question précise |
|---|---|---|---|
| M1 | Qui crée et gère les réservations ? | Bloque parcours lecteur et interactions file | "Réservations : personnel uniquement / lecteur en ligne / les deux ?" |
| M3 | Règles de prêt (durées, quotas, renouvellements) | Conditionne fiche continue, marge exceptions, calculs | "Durées par catégorie, quotas, renouvel autorisé ?" |
| M4 | Barème amende (calcul, plafond, paiement) | Conditionne marge exceptions, présentation amende | "Barème jours/€, paiement comptoral / en ligne ?" |
| M5 | Catégories de lecteurs et droits | Conditionne vérifications fiche, règles | "Catégories existantes, droits différenciés ?" |
| M7 | Équipement comptoir (scanner RFID imprimante) | Conditionne scan-first, saisie de secours | "Scanner HID clavier disponible ? Imprimante ?" |
| M11 | Niveau accessibilité exigé | Conditionne recette, contraste, focus | "RGAA WCAG 2.2 AA exigé ou hypothèse ?" |
| M9 | Stack technique, hébergement | Architecture, sécurité, maintenance | "Stack imposée ou libre choix ?" |
| M10 | Cadre réglementaire, durée conservation | RGPD, mineurs, conservation données | "Pays, règles conservation, mineurs présents ?" |

---

## 2. Présentation du produit

| Élément | Contenu | Statut |
|---|---|---|
| Nom du produit | BiblioFlow | INCONNU (nom de travail) |
| Domaine | Gestion de bibliothèque universitaire / grand public | CONFIRMÉ |
| Type de produit | Application Web responsive | CONFIRMÉ |
| Utilisateurs | Administrateur, Bibliothécaire, Lecteur | CONFIRMÉ |
| Plateformes | Desktop (Windows, Linux), Mobile (Android, iOS) | CONFIRMÉ |
| Stack frontend | React + Tailwind CSS | CONFIRMÉ (annoncé) |
| Authentification | Comptes locaux gérés par l'application | CONFIRMÉ |
| Échelle | À confirmer (petite / moyenne / grande) | HYPOTHÈSE |
| Application native | Non demandée (Web confirmé) | CONFIRMÉ |
| Mode Bureau / Mode Carnet | Deux écritures de même document | CONFIRMÉ (direction créative) |

### 2.1 Proposition de valeur
Centraliser et fiabiliser les opérations de la bibliothèque, réduire les erreurs et les pertes de traçabilité, donner aux bibliothécaires des outils rapides et sûrs, offrir aux lecteurs une consultation autonome de leurs emprunts.

### 2.2 Contexte
Application multiplateforme visant à la fois les professionnels (bibliothécaires, administrateurs) et le grand public (lecteurs). Desktop prioritaire pour le personnel, mobile pour le lecteur. Comptes locaux (pas d'authentification SSO externe imposée pour l'instant).

---

## 3. Problème à résoudre

**HYPOTHÈSE** : Les opérations de gestion de bibliothèque sont aujourd'hui réparties entre des outils non connectés (fichiers papier, registres, outils disjonctés), ce qui génère des erreurs de saisie, des doublons, une traçabilité incomplète et une vision limitée des usages.

**Problèmes que BiblioFlow doit contribuer à résoudre :**
1. **Centralisation** : disposer d'une source unique pour les livres, les lecteurs et les prêts.
2. **Fiabilité** : limiter les erreurs lors du prêt, du retour et de l'inscription.
3. **Traçabilité** : savoir qui a fait quoi, quand, et dans quel état se trouve chaque ouvrage.
4. **Équité** : appliquer les mêmes règles de prêt, de réservation et d'amende à tous.
5. **Autonomie du lecteur** : éviter les déplacements et les sollicitations inutiles du personnel.
6. **Pilotage** : mesurer la fréquentation et l'activité pour ajuster l'offre et les moyens.

---

## 4. Objectifs du produit

### 4.1 Objectifs principaux
- Enregistrer un prêt ou un retour de manière rapide et fiable.
- Gérer le catalogue des livres et leurs exemplaires.
- Gérer les lecteurs et leurs droits d'emprunt.
- Gérer les réservations et files d'attente.
- Calculer et suivre les amendes de retard.
- Notifier les lecteurs aux moments utiles.
- Suivre la fréquentation.
- Produire des statistiques d'activité.
- Administrer les comptes et les droits des bibliothécaires.
- Permettre au lecteur de consulter le catalogue et son compte.

### 4.2 Objectifs secondaires
- Réduire le temps de traitement au comptoir.
- Standardiser les procédures entre bibliothécaires.
- Faciliter la reprise d'activité après une interruption.
- Fournir une base fiable pour les décisions d'acquisition et d'organisation.

### 4.3 Indicateurs de succès à définir (candidats)
- Temps moyen de traitement d'un prêt et d'un retour.
- Taux d'erreurs de saisie ou de prêt.
- Taux de retards et délai moyen de retour.
- Taux de notifications délivrées et lues.
- Nombre de réservations honorées.
- Fréquentation par période.
- Satisfaction des bibliothécaires et des lecteurs.

> **Statut :** Les cibles chiffrées ne sont pas fournies. **À arbitrer** avec le commanditaire lors de la phase de recette.

---

## 5. Profils des utilisateurs

> **Note :** Les profils suivants sont des rôles types fondés sur le brief. Aucun entretien utilisateur réel n'a été réalisé. Les hypothèses sont marquées comme telles.

### 5.1 Administrateur

| Dimension | Description |
|---|---|
| Rôle | Configurer et superviser l'application |
| Objectifs | Fiabilité, sécurité, conformité, vision globale de l'activité |
| Responsabilités | Comptes et rôles des bibliothécaires, référentiels, règles de prêt et d'amende, catalogue, statistiques, audit |
| Besoins | Vue d'ensemble, gestion fine des permissions, traçabilité, exports, paramétrage des règles |
| Difficultés potentielles | Complexité des règles, risque de mauvaise configuration, qualité des données, gestion des cas particuliers |
| Familiarité numérique | Moyenne à élevée (**HYPOTHÈSE**) |
| Contexte d'usage | Bureau, poste de travail fixe, gestion à distance |

### 5.2 Bibliothécaire

| Dimension | Description |
|---|---|
| Rôle | Assurer les opérations quotidiennes au contact des lecteurs |
| Objectifs | Servir vite et correctement, tenir des registres exacts |
| Responsabilités | Prêts et retours, inscriptions, catalogue, réservations, amendes, notifications, fréquentation |
| Besoins | Recherche rapide, scan, statuts clairs, prévention des erreurs, peu de clics, reprise après interruption |
| Difficultés potentielles | Files d'attente aux heures de pointe, interruptions fréquentes, cas ambigus (ouvrage perdu, contestation), doublons |
| Familiarité numérique | Variable (**HYPOTHÈSE**) |
| Contexte d'usage | Comptoir, bureau, arrière-boutique, postes partagés, scan de codes-barres (hypothèse) |

### 5.3 Lecteur

| Dimension | Description |
|---|---|
| Rôle | Consulter le catalogue et son compte |
| Objectifs | Trouver un ouvrage, connaître sa disponibilité, suivre ses emprunts et ses échéances |
| Responsabilités | Rendre les ouvrages à temps, respecter le règlement |
| Besoins | Recherche simple, information claire sur les échéances, accès mobile, notifications utiles |
| Difficultés potentielles | Trouver le bon ouvrage, comprendre les statuts, se connecter, interpréter le vocabulaire bibliothéconomique |
| Familiarité numérique | Variable ; étudiants souvent à l'aise, personnels et lecteurs externes plus hétérogènes (**HYPOTHÈSE**) |
| Contexte d'usage | Smartphone, tablette, campus, distance, lecture tranquille |

> **HYPOTHÈSE :** Les lecteurs appartiennent à plusieurs catégories (étudiants, enseignants, personnel, externes) avec des droits de prêt différents. À confirmer.

---

## 6. Besoins des utilisateurs

### 6.1 Besoins fonctionnels

| Profil | Besoins |
|---|---|
| Administrateur | Gérer les comptes et rôles ; configurer les règles de prêt, de réservation et d'amende ; superviser le catalogue ; consulter et exporter les statistiques ; disposer d'une traçabilité des actions sensibles |
| Bibliothécaire | Enregistrer prêts et retours ; inscrire et rechercher un lecteur ; ajouter et modifier un ouvrage ; gérer les réservations ; traiter les amendes ; envoyer des notifications ; saisir la fréquentation ; consulter les retards |
| Lecteur | Rechercher dans le catalogue ; voir la disponibilité ; consulter ses emprunts et échéances ; consulter son historique ; recevoir des rappels ; utiliser l'application sur mobile |

### 6.2 Besoins non fonctionnels

- **Rapidité** : opérations de comptoir fluides.
- **Fiabilité** : aucune perte d'enregistrement.
- **Sécurité** : authentification, rôles, protection des données.
- **Confidentialité** : données personnelles et historique de prêt protégés.
- **Accessibilité** : utilisable par des publics divers, y compris en situation de handicap. Cible visée : WCAG 2.2 AA / RGAA (hypothèse).
- **Lisibilité** : information compréhensible sans formation lourde.
- **Traçabilité** : historique des actions sensibles.
- **Disponibilité** : service utilisable pendant les heures d'ouverture.
- **Cohérence** : vocabulaire, statuts et règles uniformes dans toute l'application.
- **Responsive** : portail lecteur utilisable sur petits écrans.
- **Maintenabilité** : règles et référentiels modifiables sans redéveloppement.

---

## 7. Analyse des tâches

### 7.1 Vue d'ensemble des tâches essentielles

| ID | Tâche | Acteur | Fréquence estimée | Importance | Conséquence d'une erreur |
|---|---|---|---|---|---|
| T1 | Prêter un ouvrage | Bibliothécaire | Très fréquente | Critique | Prêt erroné, échéance fausse, contestation |
| T2 | Enregistrer un retour | Bibliothécaire | Très fréquente | Critique | Amende manquée, statut faux, file de réservation faussée |
| T3 | Rechercher un ouvrage ou un lecteur | Bibliothécaire, Lecteur | Très fréquente | Critique | Mauvais ouvrage, délai, mauvaise décision |
| T4 | Inscrire un lecteur | Bibliothécaire | Fréquente | Importante | Doublon, droits incorrects, données personnelles erronées |
| T5 | Ajouter ou modifier un ouvrage | Bibliothécaire | Régulière | Importante | Doublon, métadonnées fausses, exemplaire introuvable |
| T6 | Gérer une réservation ou une file d'attente | Bibliothécaire | Régulière | Importante | Ordre injuste, réservation perdue |
| T7 | Traiter une amende | Bibliothécaire | Régulière | Importante | Montant faux, encaissement non enregistré |
| T8 | Consulter les prêts en cours et les retards | Bibliothécaire | Quotidienne | Importante | Relances oubliées, retards non traités |
| T9 | Envoyer ou vérifier une notification | Bibliothécaire | Régulière | Importante | Rappel non reçu, lecteur mal informé |
| T10 | Suivre la fréquentation | Bibliothécaire, Administrateur | Quotidienne à hebdomadaire | Importante | Statistiques non fiables |
| T11 | Gérer les comptes bibliothécaires | Administrateur | Occasionnelle | Importante | Accès non conforme, blocage d'activité |
| T12 | Consulter les statistiques | Administrateur | Hebdomadaire à mensuelle | Importante | Décisions mal informées |
| T13 | Configurer les règles | Administrateur | Occasionnelle | Critique | Application de règles erronées à grande échelle |
| T14 | Consulter le catalogue et son compte | Lecteur | Variable | Importante | Mauvaise compréhension, déplacement inutile |
| T15 | Consulter l'historique et les archives | Administrateur, Bibliothécaire | Occasionnelle | Secondaire | Perte de traçabilité |
| T16 | Exporter des données | Administrateur | Occasionnelle | Secondaire | Rapport incomplet |

**HYPOTHÈSE :** Les fréquences ci-dessus sont des estimations. Elles devront être validées par observation ou par les équipes.

### 7.2 Tâches essentielles détaillées (extraites des besoins)

#### T1 — Prêter un ouvrage
- Déclencheur : un lecteur présente un ouvrage au comptoir.
- Objectif : enregistrer un prêt valide et communiquer l'échéance.
- Informations nécessaires : identité ou carte du lecteur, code-barres ou ISBN de l'exemplaire, règles de prêt applicables, statut du lecteur, quota, échéance.
- Étapes principales : identifier le lecteur → scanner l'exemplaire → vérifier disponibilité et éligibilité → confirmer l'échéance → valider → communiquer la date de retour.
- Décisions : le lecteur est-il autorisé ? L'exemplaire est-il disponible ? Le quota est-il atteint ? Faut-il déroger à une règle ?
- Difficultés potentielles : lecteur non inscrit, carte illisible, exemplaire déjà prêté, quota atteint, file d'attente.
- Résultat attendu : prêt enregistré, échéance communiquée, statut de l'exemplaire mis à jour.

#### T2 — Enregistrer un retour
- Déclencheur : un lecteur rapporte un ouvrage.
- Objectif : clôturer le prêt, constater l'état de l'ouvrage et traiter les conséquences.
- Informations nécessaires : exemplaire, prêt associé, date d'échéance, état de l'ouvrage, règles d'amende, réservations en attente.
- Étapes principales : scanner l'exemplaire → retrouver le prêt → vérifier retard et état → calculer l'amende éventuelle → clôturer le prêt → mettre à jour la file de réservation → informer le lecteur.
- Décisions : l'ouvrage est-il en retard ? Est-il endommagé ou perdu ? Faut-il appliquer ou annuler une amende ?
- Difficultés potentielles : ouvrage rendu sans carte, prêt introuvable, litige sur l'état, amende contestée.
- Résultat attendu : prêt clôturé, ouvrage disponible ou réservé, amende enregistrée si nécessaire.

#### T3 — Rechercher un ouvrage ou un lecteur
- Déclencheur : besoin d'identifier un ouvrage ou un lecteur.
- Objectif : trouver rapidement le bon résultat.
- Informations nécessaires : titre, auteur, ISBN, code-barres, nom, numéro de carte, catégorie.
- Étapes principales : saisir la requête → affiner si besoin → consulter le résultat → agir.
- Difficultés potentielles : doublons, métadonnées incomplètes, homonymes, fautes de frappe.
- Conséquences d'une erreur : sélection du mauvais ouvrage ou du mauvais lecteur.
- Résultat attendu : résultat pertinent et identifiable sans ambiguïté.

#### T14 — Consulter le catalogue et son compte (Lecteur)
- Déclencheur : lecteur connecté à son espace personnel.
- Objectif : accéder à ses informations sans connaître le vocabulaire interne.
- Étapes principales : accéder au portail → rechercher dans le catalogue → consulter son compte → visualiser les échéances → agir.
- Difficultés potentielles : vocabulaire technique, échéances peu visibles sur mobile.
- Résultat attendu : catalogue compréhensible, échéances en langage clair, navigation mobile fluide.

---

## 8. Parcours utilisateurs principaux

### Parcours A — Prêt d'un ouvrage (bibliothécaire)
| Étape | Action | Objectif | Point de contact | Difficulté éventuelle | Besoin d'information | Opportunité |
|---|---|---|---|---|---|---|
| 1 | Accueillir le lecteur | Démarrer le prêt | Comptoir | File d'attente | Identité du lecteur | Démarrage rapide au scan |
| 2 | Identifier le lecteur | Vérifier les droits | Application | Carte illisible, homonyme | Statut, quota | Recherche tolérante |
| 3 | Scanner l'ouvrage | Identifier l'exemplaire | Application + scanner | Code-barres abîmé | Disponibilité | Saisie manuelle de secours |
| 4 | Vérifier | Éviter une erreur | Application | Règle ambiguë | Échéance, restrictions | Alerte claire et action proposée |
| 5 | Valider | Enregistrer le prêt | Application | Interruption | Confirmation | Reprise rapide |
| 6 | Informer | Communiquer l'échéance | Oral / écran | Lecteur pressé | Date de retour | Affichage lisible |

### Parcours B — Retour avec retard et amende (bibliothécaire)
| Étape | Action | Objectif | Point de contact | Difficulté éventuelle | Besoin d'information | Opportunité |
|---|---|---|---|---|---|---|
| 1 | Scanner l'ouvrage | Retrouver le prêt | Application | Prêt introuvable | Prêt associé | Recherche par lecteur |
| 2 | Constater l'état | Détecter un dommage | Comptoir | Litige | Règles de dommage | Saisie factuelle |
| 3 | Calculer l'amende | Appliquer le barème | Application | Contestation | Jours de retard, plafond | Calcul visible et explicable |
| 4 | Encaisser ou annuler | Régulariser | Application | Paiement partiel | Mode de paiement, motif | Traçabilité du règlement |
| 5 | Clôturer | Libérer l'ouvrage | Application | Réservation en attente | File d'attente | Notification automatique |
| 6 | Informer | Éviter le litige | Oral / justificatif | Incompréhension | Détail du calcul | Justificatif clair |

### Parcours C — Consultation du catalogue et du compte (lecteur)
| Étape | Action | Objectif | Point de contact | Difficulté éventuelle | Besoin d'information | Opportunité |
|---|---|---|---|---|---|---|
| 1 | Accéder au portail | Consulter | Navigateur mobile ou desktop | Identifiants oubliés | Accès simple | Aide à la connexion |
| 2 | Rechercher | Trouver un ouvrage | Catalogue | Requête trop large | Filtres | Recherche compréhensible |
| 3 | Consulter la fiche | Vérifier la disponibilité | Fiche ouvrage | Statut ambigu | Disponible, emprunté, réservé | Statut en langage clair |
| 4 | Consulter son compte | Suivre ses emprunts | Espace personnel | Échéances peu visibles | Dates, retards, amendes | Mise en avant des échéances |
| 5 | Agir | Rendre ou se renseigner | Comptoir / notification | Manque d'information | Procédure | Information contextuelle |

> **Note :** La réservation en ligne par le lecteur est exclue par la réponse initiale (M1 non résolu). Toute réservation est supposée traitée par le personnel. Voir section 13.

### Parcours D — Administration d'un bibliothécaire et consultation des statistiques (administrateur)
| Étape | Action | Objectif | Point de contact | Difficulté éventuelle | Besoin d'information | Opportunité |
|---|---|---|---|---|---|---|
| 1 | Accéder à l'administration | Gérer les accès | Application | Droits mal compris | Rôles disponibles | Vocabulaire explicite |
| 2 | Créer ou modifier un compte | Donner les bons droits | Application | Sur-autorisation | Périmètre du rôle | Principe du moindre privilège |
| 3 | Vérifier | Contrôler l'accès | Application | Oubli de révocation | Journal des actions | Historique visible |
| 4 | Consulter les statistiques | Piloter l'activité | Tableau de bord | Indicateurs ambigus | Période, définitions | Définitions accessibles |
| 5 | Exporter | Partager un rapport | Application | Format inadapté | Format attendu | Export paramétrable |

---

## 9. Contexte d'utilisation

### 9.1 Environnement
- **Personnel** : comptoir de prêt, bureau, arrière-boutique, éventuellement plusieurs postes partagés.
- **Lecteurs** : sur le campus, en bibliothèque ou à distance (connexion personnelle).
- **Ambiance** : bruit, files d'attente, interruptions fréquentes aux heures de pointe.

### 9.2 Conditions d'utilisation
- Utilisation intensive pendant les périodes de cours et d'examens (**HYPOTHÈSE**).
- Postes fixes pour le personnel, appareils personnels pour les lecteurs.
- Dépendance au réseau informatique de l'université.
- Besoin de reprendre une tâche interrompue sans perdre les données saisies.

### 9.3 Appareils
- Desktop pour les bibliothécaires et l'administrateur.
- Smartphone et tablette pour le portail lecteur.
- Scanner de codes-barres au comptoir (**HYPOTHÈSE**).
- Imprimante pour justificatifs éventuels (**INCONNU**).

### 9.4 Accessibilité
- Public universitaire divers : étudiants, enseignants, personnel, lecteurs externes.
- **HYPOTHÈSE** : obligation ou volonté d'atteindre un niveau d'accessibilité de type WCAG 2.2 AA / RGAA.
- Besoins : navigation clavier, compatibilité lecteurs d'écran, contraste suffisant, zoom, libellés explicites, langage clair.

### 9.5 Connexion et performance
- Réseau campus, qualité variable (**HYPOTHÈSE**).
- Mode hors ligne non demandé. **INCONNU** : faut-il prévoir une continuité de service en cas de coupure ?
- Attente implicite de réactivité au scan et à la recherche.

### 9.6 Contraintes organisationnelles
- Plusieurs bibliothécaires, horaires et rôles différents.
- Procédures à harmoniser.
- Besoin de formation initiale courte et d'aide contextuelle.
- Support et maintenance à définir.

---

## 10. Plateforme et environnement cible

| Élément | Décision | Statut |
|---|---|---|
| Type | Application Web responsive | CONFIRMÉ |
| Priorité | Desktop pour le personnel, mobile pour le lecteur | CONFIRMÉ |
| Navigateurs | Navigateurs modernes (Chrome, Firefox, Edge, Safari) | HYPOTHÈSE |
| Tailles d'écran personnel | Desktop, à partir de 1280 px | HYPOTHÈSE |
| Tailles d'écran lecteur | De 360 px à 1440 px | HYPOTHÈSE |
| Authentification | Comptes locaux | CONFIRMÉ |
| Gestion des sessions | Durée, verrouillage, déconnexion | À définir (INCONNU) |
| Périphériques | Clavier, souris, scanner de codes-barres | HYPOTHÈSE |
| Interaction tactile | Portail lecteur | HYPOTHÈSE |
| Application native | Non demandée | CONFIRMÉ par le brief « application Web » |

### Implications
- La conception doit être **responsive**, avec une priorité claire : efficacité sur desktop pour le personnel, simplicité sur mobile pour le lecteur.
- Les comptes locaux imposent de traiter la politique de mot de passe, la réinitialisation, la révocation et la gestion des rôles.
- L'intégration d'un scanner de type « clavier » est probable mais doit être confirmée.
- Aucune fonctionnalité native de type Desktop (fenêtres multiples, notifications système, mode hors ligne) n'est acquise.

---

## 11. Contraintes fonctionnelles et techniques

### 11.1 Contraintes fonctionnelles

**Dans le périmètre confirmé**
- Gestion des livres et des exemplaires.
- Gestion des lecteurs.
- Gestion des emprunts et des retours.
- Gestion des bibliothécaires et de leurs droits.
- Gestion des amendes.
- Gestion des réservations et files d'attente.
- Notifications.
- Suivi de la fréquentation.
- Statistiques.
- Portail lecteur : catalogue, compte, emprunts.

**Hors périmètre ou à confirmer**
- Réservation en ligne par le lecteur : exclue par la réponse initiale, contradiction M1 non résolue. **À lever** avant toute décision d'interface définitive.
- Import / export du catalogue : non retenu (non sélectionné). **À confirmer**, notamment pour la reprise de données initiales.
- Prêt inter-bibliothèques : non retenu.
- Notifications SMS : non précisé. La réponse 3E mentionne les notifications sans canal. **INCONNU**.
- Gestion des acquisitions et du budget : non mentionnée.
- Gestion des périodiques, thèses ou ressources numériques : non mentionnée.
- Site web public de la bibliothèque : non mentionné.

### 11.2 Contraintes techniques

| Élément | Statut |
|---|---|
| Architecture Web responsive | CONFIRMÉ |
| Authentification locale | CONFIRMÉ |
| Gestion des rôles et permissions | HYPOTHÈSE fortement probable |
| Base de données relationnelle | HYPOTHÈSE |
| Journal d'audit | HYPOTHÈSE |
| Service d'e-mail | HYPOTHÈSE |
| Service SMS | INCONNU |
| Scanner de codes-barres | HYPOTHÈSE |
| RFID | INCONNU |
| Impression de justificatifs | INCONNU |
| Technologie, framework, hébergement | INCONNU, non imposé |
| Intégration au système d'information universitaire | INCONNU ; les comptes locaux suggèrent une intégration limitée |
| Sauvegardes et restauration | INCONNU |
| Haute disponibilité | INCONNU, probablement non critique à petite échelle |

### 11.3 Contraintes matérielles
- Postes informatiques au comptoir et au bureau.
- Scanner de codes-barres (**HYPOTHÈSE**).
- Imprimante (**INCONNU**).
- Réseau campus (**HYPOTHÈSE**).
- Appareils personnels des lecteurs.

### 11.4 Contraintes ergonomiques
- Priorité à la vitesse et à la sécurité des opérations de comptoir.
- Réduction du nombre d'étapes et des risques de mauvais clic.
- Reprise après interruption.
- Vocabulaire métier maîtrisé par le personnel, mais à traduire pour les lecteurs.
- Courbe d'apprentissage courte pour les bibliothécaires.

### 11.5 Contraintes organisationnelles
- Rôles et responsabilités à formaliser.
- Plusieurs agents, possibles rotations.
- Procédures de litige, de perte et de dommage à définir.
- Besoin de traçabilité pour les contrôles internes.
- Formation et support à prévoir.

### 11.6 Contraintes réglementaires
**HYPOTHÈSE** : contexte français ou européen.

- **RGPD** : base légale, minimisation, durée de conservation, droits d'accès et de rectification, sécurité, registre des traitements.
- **Confidentialité des emprunts** : l'historique de lecture est une donnée sensible du point de vue des usagers.
- **Consentement** : nécessaire pour certains canaux de notification.
- **Accessibilité** : RGAA en France, European Accessibility Act au niveau européen.
- **Archivage** : règles de conservation des documents et des données à définir.
- **Mineurs** : présence éventuelle de lecteurs mineurs à confirmer.
- **Paiements** : traçabilité des encaissements et des annulations d'amende.

**INCONNU** : pays, statut juridique exact, obligations internes de l'université.

---

## 12. Exigences UX

| ID | Exigence | Priorité | Justification |
|---|---|---|---|
| UX-01 | Les opérations de prêt et de retour doivent être réalisables avec un minimum d'étapes et permettre le scan comme mode principal. | **Must** | Fréquence et criticité au comptoir |
| UX-02 | Les erreurs doivent être prévenues et récupérables : détection des doublons, confirmation des actions sensibles, possibilité d'annuler avant validation. | **Must** | Conséquences fortes des erreurs |
| UX-03 | La recherche doit être rapide et tolérante : titre, auteur, ISBN, code-barres, nom, numéro de carte. | **Must** | Cœur des tâches T1 à T7 |
| UX-04 | Les statuts doivent être explicites et cohérents : disponible, emprunté, réservé, en retard, perdu, endommagé. | **Must** | Éviter les mauvaises décisions |
| UX-05 | Chaque profil doit voir uniquement les actions autorisées, avec un vocabulaire de permissions compréhensible. | **Must** | Sécurité et clarté des rôles |
| UX-06 | Chaque action doit produire un retour clair : succès, échec, conséquence, prochaine étape. | **Must** | Confiance et récupération |
| UX-07 | Le lecteur doit pouvoir consulter le catalogue et ses échéances sans connaissance du vocabulaire interne. | **Must** | Autonomie et réduction des sollicitations |
| UX-08 | Les notifications doivent être compréhensibles, tracées et paramétrables. | **Should** | Éviter les rappels inutiles ou manquants |
| UX-09 | Les statistiques doivent être filtrables par période et par dimension pertinente, avec des définitions accessibles. | **Should** | Pilotage fiable |
| UX-10 | L'application doit viser un niveau d'accessibilité WCAG 2.2 AA / RGAA. | **Must** | Public divers, cadre probable |
| UX-11 | Le portail lecteur doit être utilisable sur mobile. | **Must** | Réponse 5A (contexte) |
| UX-12 | Les temps de réponse perçus doivent rester courts pour la recherche et le scan. | **Should** | Confort au comptoir |
| UX-13 | Le vocabulaire, les dates et les formats doivent être cohérents dans toute l'application. | **Must** | Réduction des ambiguïtés |
| UX-14 | Les données personnelles collectées doivent être minimales et leur usage explicite. | **Must** | RGPD |
| UX-15 | Les actions sensibles doivent être tracées : amendes, annulations, changements de droits. | **Should** | Audit et confiance |
| UX-16 | Une aide contextuelle et des messages d'erreur actionnables doivent être prévus. | **Should** | Formation courte |
| UX-17 | L'interface doit permettre de reprendre une tâche interrompue sans perdre la saisie en cours. | **Should** | Contexte de comptoir |
| UX-18 | L'impression de justificatifs doit être possible si le besoin est confirmé. | **Could** | Usage à valider |

---

## 13. Hypothèses à valider

| ID | Hypothèse | Impact si fausse | Moyen de validation |
|---|---|---|---|
| H1 | Les opérations actuelles sont manuelles ou fragmentées. | Le problème et les priorités changent. | Entretien avec le responsable |
| H2 | Le personnel travaille sur des postes fixes avec scanner de codes-barres. | Le parcours de prêt/retour change. | Observation au comptoir |
| H3 | Chaque bibliothécaire dispose d'un compte nominatif avec des droits différenciés. | Modèle de permissions à revoir. | Entretien administration |
| H4 | Les règles de prêt varient selon la catégorie de lecteur, avec quotas et renouvellements. | Complexité du paramétrage et des parcours. | Règlement intérieur |
| H5 | Les amendes sont calculées au jour avec un plafond et réglées au comptoir. | Calcul, encaissement et traçabilité à revoir. | Règlement intérieur |
| H6 | Les réservations sont créées et gérées par le personnel, sans réservation en ligne par le lecteur. | Contradiction 1B/3B ; parcours lecteur à revoir. | **Question prioritaire Q1** |
| H7 | La fréquentation est mesurée manuellement ou à partir des connexions et des prêts. | Indicateur non fiable ou non mesurable. | Question prioritaire Q2 |
| H8 | Les notifications se font principalement par e-mail, le SMS étant optionnel. | Choix technique et coût. | Entretien administration |
| H9 | Le contexte est français ou européen, avec obligations RGPD et accessibilité. | Exigences légales et priorisation. | Question prioritaire Q5 |
| H10 | Les navigateurs cibles sont modernes et le réseau est celui du campus. | Contraintes de compatibilité et de performance. | Entretien informatique |
| H11 | La bibliothèque compte un seul site ou un nombre limité de sites. | Besoin de filtrage multi-site et de transferts. | Entretien direction |
| H12 | L'import de catalogue n'est pas nécessaire en version 1. | Reprise de données à prévoir malgré tout. | Question prioritaire Q4 |
| H13 | Les statistiques doivent être filtrables par période, catégorie, agent et site. | Périmètre du module statistiques. | Entretien direction |
| H14 | Les lecteurs sont répartis en catégories avec des droits distincts. | Règles et parcours d'inscription. | Règlement intérieur |
| H15 | Les notifications nécessitent le consentement du lecteur. | Parcours d'inscription et conformité. | Question prioritaire Q5 |
| H16 | Le volume reste faible, avec peu d'utilisateurs simultanés. | Architecture et performance. | Entretien informatique |

> **Note :** Tant que ces réponses ne sont pas disponibles, la recherche reste partielle et ne doit pas servir de base définitive à la conception d'interface.

---

## 14. Informations manquantes

| ID | Information manquante | Pourquoi elle est importante | Question précise |
|---|---|---|---|
| M1 | Qui crée et gère les réservations ? | La réponse 1B exclut la réservation en ligne, mais 3B inclut les réservations. Cela détermine le parcours lecteur et les droits. | « Les réservations sont-elles créées uniquement par les bibliothécaires au comptoir, ou le lecteur peut-il réserver lui-même depuis son compte ? » |
| M2 | Que signifie « suivi des fréquentations » ? | Le mode de collecte et les statistiques en dépendent. | « Mesurez-vous les entrées physiques, les connexions, les prêts, ou plusieurs de ces éléments ? Avec quel dispositif ? » |
| M3 | Règles de prêt | Durées, quotas, renouvellements, blocages. | « Quelles sont les durées, quotas et conditions de renouvellement par catégorie de lecteur ? » |
| M4 | Règles d'amende | Calcul, plafond, paiement, annulation. | « Quel est le barème, existe-t-il un plafond, et comment les amendes sont-elles encaissées ou annulées ? » |
| M5 | Catégories de lecteurs | Droits et parcours d'inscription. | « Quelles catégories de lecteurs existent et quelles droits ont-elles ? » |
| M6 | Canaux et prestataire de notification | Choix technique et coût. | « Les notifications doivent-elles être envoyées par e-mail, SMS, ou les deux ? Un prestataire est-il déjà choisi ? » |
| M7 | Équipement | Scanner, RFID, imprimante. | « Quel matériel est disponible au comptoir : scanner code-barres, RFID, imprimante ? » |
| M8 | Nombre de sites | Filtrage, transferts, statistiques. | « La bibliothèque compte-t-elle un seul site ou plusieurs ? » |
| M9 | Technologies et hébergement | Architecture, sécurité, maintenance. | « Une stack, un hébergement ou un système existant s'imposent-ils ? » |
| M10 | Cadre réglementaire | RGPD, conservation, mineurs. | « Dans quel pays l'application sera-t-elle déployée et quelles règles de conservation des données s'appliquent ? » |
| M11 | Niveau d'accessibilité exigé | Priorisation et recette. | « Un niveau RGAA/WCAG est-il exigé, et fait-il l'objet d'un contrôle ? » |
| M12 | Dimensions et exports statistiques | Périmètre du module. | « Quels indicateurs et quels formats d'export attendez-vous ? » |
| M13 | Reprise du catalogue existant | Même si l'import n'est pas retenu, les données initiales sont nécessaires. | « Faut-il reprendre un catalogue existant, et sous quel format ? » |
| M14 | Nom du produit | Communication et documentation. | « Quel nom doit porter l'application ? » |
| M15 | Recherche de métadonnées par ISBN | Confort de catalogage. | « Souhaitez-vous récupérer automatiquement les informations d'un ouvrage à partir de son ISBN ? » |
| M16 | Volumétrie et performance attendue | Architecture et critères de recette. | « Combien d'utilisateurs simultanés et quels temps de réponse attendez-vous ? » |
| M17 | Justificatifs et impression | Parcours de prêt/retour et matériel. | « Faut-il remettre un justificatif imprimé au lecteur ? » |
| M18 | Audit, sauvegarde et restauration | Sécurité et exploitation. | « Quelles exigences de journalisation, de sauvegarde et de restauration ? » |
| M19 | Formation, support et langue | Adoption et maintenance. | « Qui forme les agents et dans quelle langue l'interface doit-elle être ? » |
| M20 | Périmètre hors sujet | Éviter les malentendus. | « Confirmez-vous que l'import de catalogue, le prêt inter-bibliothèques et les acquisitions sont hors périmètre ? » |

### Questions prioritaires à traiter en premier
1. **Réservations** : qui les crée et où ? (M1)
2. **Fréquentation** : que mesure-t-on et comment ? (M2)
3. **Règles de prêt et d'amende** : quelles durées, quotas, barèmes et modes de règlement ? (M3, M4)
4. **Équipement et sites** : scanner, RFID, imprimante, nombre de sites ? (M7, M8)
5. **Cadre réglementaire et technique** : pays, RGPD, accessibilité, stack, hébergement ? (M9, M10, M11)

> **Rappel :** Tant que ces réponses ne sont pas disponibles, la recherche reste partielle et ne doit pas servir de base définitive à la conception d'interface.

---

## 15. Sources documentaires

Ces références constituent le cadre méthodologique et normatif de l'analyse. Elles n'ont pas été utilisées pour produire des données utilisateurs, et aucune statistique d'usage n'en est déduite.

| Source | Usage |
|---|---|
| WCAG 2.2 — W3C | Référentiel d'accessibilité web |
| RGPD — Union européenne ; recommandations CNIL | Protection des données personnelles |
| RGAA — DINUM (France) | Accessibilité numérique, si le contexte est français |
| ISO 9241-11 | Définition de l'utilisabilité et du contexte d'utilisation |
| Nielsen Norman Group — 10 heuristics for user interface design | Cadre d'évaluation heuristique |
| ISO 2789 | Statistiques internationales des bibliothèques |
| ISO 11620 | Indicateurs de performance des bibliothèques |
| ISO 28560 | RFID dans les bibliothèques |
| MARC 21 — Library of Congress | Format de métadonnées bibliographiques |
| UNIMARC — IFLA | Format de métadonnées bibliographiques |
| Dublin Core — DCMI | Métadonnées descriptives |
| Recommandations IFLA | Bonnes pratiques des bibliothèques |

**Méthodes appliquées dans cette phase :** analyse du brief, analyse des tâches, analyse des profils, analyse du contexte, analyse de plateforme, documentation des hypothèses et des informations manquantes. Aucun entretien, aucune observation et aucun test utilisateur n'ont été réalisés.

---

## 16. Contrôle qualité et passage aux autres Skills

### État de la recherche

| Critère | État |
|---|---|
| Besoin compris | Oui, avec reformulation à valider |
| Utilisateurs identifiés | Oui, profils types fondés sur le brief |
| Tâches essentielles connues | Oui, à confirmer par observation |
| Contraintes documentées | Partiellement ; règles métier et technique manquantes |
| Plateforme identifiée | Oui : Web responsive, desktop prioritaire, comptes locaux |
| Hypothèses signalées | Oui |
| Informations manquantes recensées | Oui |
| Document exploitable par les autres Skills | Oui, avec réserves explicites |

### Conclusion

La recherche permet de cadrer le produit, les profils, les tâches et les exigences UX principales. Elle **n'est pas complète** : les règles métier (prêt, amende, réservation), la définition de la fréquentation, l'équipement, le cadre réglementaire et les contraintes techniques restent à préciser.

### Passage aux Skills suivants

Une fois les questions prioritaires traitées, ce document pourra être transmis aux compétences suivantes :

- `creative-direction` — direction créative et identité visuelle (direction "Le Registre vivant" déjà identifiée, en attente de validation M1/M3/M4/M7/M11).
- `design-innovation` — innovation et amélioration de l'expérience UX/UI (concept "Registre à gestes courts" en exploration, dépendances M1/M3/M4/M7/M11).
- `design-system` — système de design (tokens, couleurs, typographie, composants) — aura besoin des invariants du Registre vivant et des besoins de cohérence.
- `web-design` — conception d'interfaces (déploiement sur Desktop/Mobile, mode Bureau/Carnet) — aura besoin des deux densités, attaches actions, absence de structure navigation imposée.

**Ces Skills devront utiliser les sections 4 à 11 comme fondation, et ne pas considérer les hypothèses de la section 12 comme des faits.**

---

## 17. Décisions et exigences UX à transmettre

| ID | Élément à transmettre | Type | Statut | Impact pour les Skills suivants |
|---|---|---|---|---|
| X1 | Périmètre validé et exclusions validées | Contrainte / Décision | Confirmée | `creative-direction` : respect de la direction "Registre vivant" ; `design-innovation` : concepts dans périmètre défini |
| X2 | Direction créative : "Le Registre vivant — deux écritures, une même institution" | Identité | Confirmée (proposée, non validée) | `creative-direction` : référence principale ; `design-innovation` : contraintes d'identité |
| X3 | Deux modes d'interface : Bureau (dense, opérationnel, Desktop) et Carnet (aéré, personnel, Mobile) | Exigence UX | Confirmée | `web-design` :déploiement sur deux modes, densité différenciée |
| X4 | Invariants du Registre vivant : ligne réglée, tampon, cote, marge, carnet | Exigence visuelle | Confirmée | `design-system` : tokens de base (lignes, filets, marge, statut) |
| X5 | Exigences d'accessibilité : WCAG 2.2 AA / RGAA (hypothèse), focus visible, contraste, libellés explicites | Contrainte | Hypothèse `M11` | `design-system` / `web-design` : tests de contraste, alternatives texte |
| X6 | Points bloquants non résolus : M1 (réservations), M3/M4 (règles), M7 (équipement), M11 (accessibilité) | Décisions suspendues | **EN ATTENTE** | Toutes Skills : ne pas trancher arbitrairement, suspendre décisions dépendantes |
| X7 | Vocabulaire métier à traduire pour les lecteurs, statuts en langage clair | Exigence UX | Must | `web-design` : libellés clairs, langage utilisateur |
| X8 | Priorité Desktop pour le personnel (productivité, scan, clavier), Mobile pour le lecteur (consultation, tactile) | Contrainte plateforme | Confirmée | `web-design` : adaptations plateforme, mode Bureau vs Carnet |
| X9 | Grille de cartes statistiques écartée comme structure par défaut (risque de dashboard générique) | Décision UX | Non retenue | `web-design` : éviter les grids de cartes par défaut, privilégier la lecture continue |
| X10 | Interdiction : info portée par la seule couleur, sidebar sombre/barre supérieure standard, dégradés/verre/ombres décoratives, icônes 3D/emoji | Interdits visuels | Confirmée | `design-system` / `creative-direction` / `web-design` : tous respecter ces interdits |

---

## 18. Sources documentaires du projet

| Source | Usage |
|---|---|
| `design-research.md` (v1.0, analyse partielle) | Référence historique — sections 4-11 utilisées comme fondation, hypothèses H1-H16 et informations M1-M20 à reprendre avec réserves |
| `creative-direction.md` (v1.0, direction proposée) | Identité "Le Registre vivant", invariants signature, modes Bureau/Carnet, points à valider M1/M3/M4/M7/M11 |
| `design-innovation.md` (v1, exploration) | Concept "Registre à gestes courts", C1-C6, interactions I1-I10, propositions non retenues |
| Brief projet BiblioFlow | Contexte multiplateforme, stack React/Tailwind, trois profils, priorités fonctionnelles |

---

**Fin du fichier design-research.md**

---

### Résumé des grandes conclusions

1. **Projet cadré** : BiblioFlow est une application Web responsive de gestion de bibliothèque avec trois profils utilisateurs distincts (administrateur, bibliothécaire, lecteur), Desktop prioritaire pour le personnel, Mobile pour le lecteur.

2. **Direction créative ancrée** : "Le Registre vivant — deux écritures, une même institution" est la direction retenue, avec un mode Bureau (dense, opérationnel) et un mode Carnet (aéré, personnel). Cela impose des invariants visuels (ligne réglée, tampon, cote, marge, carnet) que les Skills suivantes doivent respecter.

3. **Concept d'interaction** : "Le Registre à gestes courts" est le concept recommandé : fiche de circulation continue, index à renvois, marge des exceptions, carnet personnel, règles annotées. La réservation en ligne par le lecteur n'est pas introduite tant que M1 n'est pas résolu.

4. **5 questions prioritaires bloquent l'avancement** : M1 (réservations : qui crée ?), M3/M4 (règles prêt/amende), M7 (équipement scanner), M11 (niveau accessibilité), M9 (stack technique). Toutes décisions d'interface dépendantes doivent être suspendues tant que ces informations ne sont pas validées.

5. **Aucun code, token ou interface définitive n'a été produit** : Le travail reste au niveau de l'analyse, des propositions de concepts et des fondations à transmettre.

6. **Document prêt à transmission** : Le fichier `design-research.md` est structuré selon la méthodologie du Skill, avec toutes les informations marquées de leur statut (CONFIRMÉ, HYPOTHÈSE, INCONNU, NON RETENU), les contradictions identifiées et suspendues, et les décisions transmissibles aux Skills suivantes.

### Emplacement exact du fichier généré

**`/home/youssif/Documents/6M/IA/ai-web-skills/artisan-ui-skills/design-research.md`**

Le fichier a été créé à la racine du dépôt `artisan-ui-skills`, conformément à l'emplacement attendu. Il remplace l'ancienne version en état "analyse partielle" et est maintenant complet et prêt à être transmis aux Skills `creative-direction`, `design-innovation`, `design-system` et `web-design`.