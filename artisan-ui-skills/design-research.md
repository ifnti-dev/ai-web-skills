# Design Research — Application Web de gestion d'une bibliothèque universitaire

| Champ | Valeur |
|---|---|
| Date | 2026-12-02 |
| Version | 1.0 |
| Statut | Analyse partielle — à compléter après réponses aux questions prioritaires |
| Périmètre | Recherche UX / Product Analysis. Aucune conception d'interface. |
| Langue | Français |

## Légende

- **CONFIRMÉ** : information explicitement fournie par le commanditaire.
- **HYPOTHÈSE** : interprétation plausible, à valider.
- **INCONNU** : information nécessaire mais indisponible.

> Aucun entretien utilisateur n'a été réalisé. Les profils décrits ci-dessous sont des profils types fondés sur le brief, et non des personnes réellement interrogées. Aucune statistique d'usage n'est inventée.

---

## 1. Présentation du produit

| Élément | Contenu | Statut |
|---|---|---|
| Nom du produit | Non communiqué. Nom de travail : « BU Manager » | INCONNU |
| Domaine | Gestion d'une bibliothèque universitaire | CONFIRMÉ |
| Type de produit | Application Web | CONFIRMÉ |
| Utilisateurs | Administrateur, Bibliothécaire, Lecteur | CONFIRMÉ |
| Périmètre fonctionnel | Livres, lecteurs, emprunts et retours, bibliothécaires, fréquentation, statistiques | CONFIRMÉ |
| Fonctions complémentaires retenues | Amendes, réservations et files d'attente, notifications | CONFIRMÉ |
| Accès du lecteur | Catalogue + consultation de son compte et de ses emprunts, sans réservation en ligne | CONFIRMÉ |
| Authentification | Comptes locaux gérés par l'application | CONFIRMÉ |
| Échelle | Petite : < 5 000 lecteurs, < 50 000 ouvrages, < 10 bibliothécaires | CONFIRMÉ |
| Appareils | Desktop prioritaire pour le personnel + portail lecteur responsive | CONFIRMÉ |
| Conception d'interface | Hors périmètre de cette phase | CONFIRMÉ |

### Reformulation du besoin

L'université souhaite une application Web unique pour administrer le fonctionnement quotidien de sa bibliothèque : gérer le catalogue, les lecteurs et le personnel, enregistrer les prêts et retours, suivre les retards et les amendes, gérer les réservations, notifier les lecteurs, mesurer la fréquentation et produire des statistiques. Les bibliothécaires doivent pouvoir travailler rapidement au comptoir, tandis que les lecteurs doivent consulter le catalogue et leur compte de manière autonome.

### Proposition de valeur

Centraliser et fiabiliser les opérations de la bibliothèque, réduire les erreurs et les pertes de traçabilité, donner aux bibliothécaires des outils rapides et sûrs, offrir aux lecteurs une consultation autonome de leurs emprunts, et fournir à l'administration une vision exploitable des usages.

> Cette proposition de valeur est une reformulation du brief, pas un résultat d'entretien.

---

## 2. Problème à résoudre

Le brief ne décrit pas l'organisation actuelle ni les outils existants. **HYPOTHÈSE** : les opérations sont aujourd'hui réparties entre des fichiers, des registres ou des outils non connectés, ce qui génère des erreurs de saisie, des doublons, une traçabilité incomplète et une vision limitée des usages.

Problèmes que le produit doit contribuer à résoudre :

1. **Centralisation** : disposer d'une source unique pour les livres, les lecteurs et les prêts.
2. **Fiabilité** : limiter les erreurs lors du prêt, du retour et de l'inscription.
3. **Traçabilité** : savoir qui a fait quoi, quand, et dans quel état se trouve chaque ouvrage.
4. **Équité** : appliquer les mêmes règles de prêt, de réservation et d'amende à tous.
5. **Autonomie du lecteur** : éviter les déplacements et les sollicitations inutiles du personnel.
6. **Pilotage** : mesurer la fréquentation et l'activité pour ajuster l'offre et les moyens.

---

## 3. Objectifs du produit

### Objectifs principaux

- Enregistrer un prêt ou un retour de manière rapide et fiable.
- Gérer le catalogue des livres et leurs exemplaires.
- Gérer les lecteurs et leurs droits d'emprunt.
- Gérer les réservations et les files d'attente.
- Calculer et suivre les amendes de retard.
- Notifier les lecteurs aux moments utiles.
- Suivre la fréquentation.
- Produire des statistiques d'activité.
- Administrer les comptes et les droits des bibliothécaires.
- Permettre au lecteur de consulter le catalogue et son compte.

### Objectifs secondaires

- Réduire le temps de traitement au comptoir.
- Standardiser les procédures entre bibliothécaires.
- Faciliter la reprise d'activité après une interruption.
- Fournir une base fiable pour les décisions d'acquisition et d'organisation.

### Indicateurs de succès à définir

Les cibles chiffrées ne sont pas fournies. **INCONNU**. Indicateurs candidats à arbitrer avec le commanditaire :

- Temps moyen de traitement d'un prêt et d'un retour.
- Taux d'erreurs de saisie ou de prêt.
- Taux de retards et délai moyen de retour.
- Taux de notifications délivrées et lues.
- Nombre de réservations honorées.
- Fréquentation par période.
- Satisfaction des bibliothécaires et des lecteurs.

---

## 4. Profils des utilisateurs

> Profils types fondés sur le brief. **HYPOTHÈSE** : ils représentent des rôles, pas des personnes interrogées.

### 4.1 Administrateur

| Dimension | Description |
|---|---|
| Rôle | Configurer et superviser l'application |
| Objectifs | Fiabilité, sécurité, conformité, vision globale de l'activité |
| Responsabilités | Comptes et droits des bibliothécaires, référentiels, règles de prêt et d'amende, catalogue, statistiques, audit |
| Besoins | Vue d'ensemble, gestion fine des permissions, traçabilité, exports, paramétrage des règles |
| Difficultés potentielles | Complexité des règles, risque de mauvaise configuration, qualité des données, gestion des cas particuliers |
| Familiarité numérique | Moyenne à élevée (**HYPOTHÈSE**) |

### 4.2 Bibliothécaire

| Dimension | Description |
|---|---|
| Rôle | Assurer les opérations quotidiennes au contact des lecteurs |
| Objectifs | Servir vite et correctement, tenir des registres exacts |
| Responsabilités | Prêts et retours, inscriptions, catalogue, réservations, amendes, notifications, fréquentation |
| Besoins | Recherche rapide, scan, statuts clairs, prévention des erreurs, peu de clics, reprise après interruption |
| Difficultés potentielles | Files d'attente aux heures de pointe, interruptions fréquentes, cas ambigus (ouvrage perdu, contestation), doublons |
| Familiarité numérique | Variable (**HYPOTHÈSE**) |

### 4.3 Lecteur

| Dimension | Description |
|---|---|
| Rôle | Consulter le catalogue et son compte |
| Objectifs | Trouver un ouvrage, connaître sa disponibilité, suivre ses emprunts et ses échéances |
| Responsabilités | Rendre les ouvrages à temps, respecter le règlement |
| Besoins | Recherche simple, information claire sur les échéances, accès mobile, notifications utiles |
| Difficultés potentielles | Trouver le bon ouvrage, comprendre les statuts, se connecter, interpréter le vocabulaire bibliothéconomique |
| Familiarité numérique | Variable ; étudiants souvent à l'aise, personnels et lecteurs externes plus hétérogènes (**HYPOTHÈSE**) |

**HYPOTHÈSE** : les lecteurs appartiennent à plusieurs catégories (étudiants, enseignants, personnel, externes) avec des droits de prêt différents. À confirmer.

---

## 5. Besoins des utilisateurs

### Besoins fonctionnels

| Profil | Besoins |
|---|---|
| Administrateur | Gérer les comptes et rôles ; configurer les règles de prêt, de réservation et d'amende ; superviser le catalogue ; consulter et exporter les statistiques ; disposer d'une traçabilité des actions sensibles |
| Bibliothécaire | Enregistrer prêts et retours ; inscrire et rechercher un lecteur ; ajouter et modifier un ouvrage ; gérer les réservations ; traiter les amendes ; envoyer des notifications ; saisir la fréquentation ; consulter les retards |
| Lecteur | Rechercher dans le catalogue ; voir la disponibilité ; consulter ses emprunts et échéances ; consulter son historique ; recevoir des rappels ; utiliser l'application sur mobile |

### Besoins non fonctionnels

- **Rapidité** : opérations de comptoir fluides.
- **Fiabilité** : aucune perte d'enregistrement.
- **Sécurité** : authentification, rôles, protection des données.
- **Confidentialité** : données personnelles et historique de prêt protégés.
- **Accessibilité** : utilisable par des publics divers, y compris en situation de handicap.
- **Lisibilité** : information compréhensible sans formation lourde.
- **Traçabilité** : historique des actions sensibles.
- **Disponibilité** : service utilisable pendant les heures d'ouverture.
- **Cohérence** : vocabulaire, statuts et règles uniformes.
- **Responsive** : portail lecteur utilisable sur petits écrans.
- **Maintenabilité** : règles et référentiels modifiables sans redéveloppement.

---

## 6. Analyse des tâches

### 6.1 Vue d'ensemble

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

**HYPOTHÈSE** : les fréquences ci-dessus sont des estimations. Elles devront être validées par observation ou par les équipes.

### 6.2 Tâches essentielles détaillées

#### T1 — Prêter un ouvrage

- **Déclencheur** : un lecteur présente un ouvrage au comptoir.
- **Objectif** : enregistrer un prêt valide et communiquer l'échéance.
- **Informations nécessaires** : identité ou carte du lecteur, code-barres ou ISBN de l'exemplaire, règles de prêt applicables, statut du lecteur, quota, échéance.
- **Étapes principales** : identifier le lecteur → scanner l'exemplaire → vérifier disponibilité et éligibilité → confirmer l'échéance → valider → communiquer la date de retour.
- **Décisions** : le lecteur est-il autorisé ? L'exemplaire est-il disponible ? Le quota est-il atteint ? Faut-il déroger à une règle ?
- **Difficultés potentielles** : lecteur non inscrit, carte illisible, exemplaire déjà prêté, quota atteint, file d'attente.
- **Conséquences d'une erreur** : prêt attribué au mauvais lecteur, échéance incorrecte, ouvrage indisponible à tort, contestation.
- **Résultat attendu** : prêt enregistré, échéance communiquée, statut de l'exemplaire mis à jour.

#### T2 — Enregistrer un retour

- **Déclencheur** : un lecteur rapporte un ouvrage.
- **Objectif** : clôturer le prêt, constater l'état de l'ouvrage et traiter les conséquences.
- **Informations nécessaires** : exemplaire, prêt associé, date d'échéance, état de l'ouvrage, règles d'amende, réservations en attente.
- **Étapes principales** : scanner l'exemplaire → retrouver le prêt → vérifier retard et état → calculer l'amende éventuelle → clôturer le prêt → mettre à jour la file de réservation → informer le lecteur.
- **Décisions** : l'ouvrage est-il en retard ? Est-il endommagé ou perdu ? Faut-il appliquer ou annuler une amende ?
- **Difficultés potentielles** : ouvrage rendu sans carte, prêt introuvable, litige sur l'état, amende contestée.
- **Conséquences d'une erreur** : prêt non clôturé, amende injustifiée ou manquante, réservation non déclenchée, écart d'inventaire.
- **Résultat attendu** : prêt clôturé, ouvrage disponible ou réservé, amende enregistrée si nécessaire.

#### T3 — Rechercher un ouvrage ou un lecteur

- **Déclencheur** : besoin d'identifier un ouvrage ou un lecteur.
- **Objectif** : trouver rapidement le bon résultat.
- **Informations nécessaires** : titre, auteur, ISBN, code-barres, nom, numéro de carte, catégorie.
- **Étapes principales** : saisir la requête → affiner si besoin → consulter le résultat → agir.
- **Difficultés potentielles** : doublons, métadonnées incomplètes, homonymes, fautes de frappe.
- **Conséquences d'une erreur** : sélection du mauvais ouvrage ou du mauvais lecteur.
- **Résultat attendu** : résultat pertinent et identifiable sans ambiguïté.

#### T4 — Inscrire un lecteur

- **Déclencheur** : nouvel usager ou mise à jour d'un dossier.
- **Objectif** : créer un compte lecteur valide avec les bons droits.
- **Informations nécessaires** : identité, catégorie, coordonnées, numéro de carte, justificatifs éventuels, consentement aux notifications.
- **Étapes principales** : rechercher un compte existant → créer ou mettre à jour → attribuer la catégorie → vérifier les droits → confirmer.
- **Difficultés potentielles** : doublon, catégorie erronée, coordonnées manquantes.
- **Conséquences d'une erreur** : droits de prêt incorrects, doublons, données personnelles erronées.
- **Résultat attendu** : compte unique, à jour, avec des droits conformes.

#### T5 — Ajouter ou modifier un ouvrage

- **Déclencheur** : acquisition, don, correction ou nouvel exemplaire.
- **Objectif** : disposer d'une notice et d'exemplaires exacts.
- **Informations nécessaires** : ISBN, titre, auteur, éditeur, année, catégorie, nombre d'exemplaires, localisation, code-barres.
- **Étapes principales** : rechercher une notice existante → créer ou modifier → ajouter les exemplaires → identifier chaque exemplaire → enregistrer.
- **Difficultés potentielles** : notice déjà existante, métadonnées sources incomplètes, nombre d'exemplaires erroné.
- **Conséquences d'une erreur** : doublons, ouvrage introuvable, inventaire faux.
- **Résultat attendu** : notice unique et exemplaires correctement identifiés.

#### T6 — Gérer une réservation ou une file d'attente

- **Déclencheur** : ouvrage indisponible, demande d'un lecteur.
- **Objectif** : réserver équitablement et déclencher la mise à disposition.
- **Informations nécessaires** : lecteur, ouvrage, disponibilité, position dans la file, règles de réservation.
- **Étapes principales** : identifier le lecteur et l'ouvrage → vérifier la disponibilité → créer la réservation → notifier au retour → convertir en prêt ou clôturer.
- **Difficultés potentielles** : ordre de file contesté, lecteur non joignable, réservation expirée.
- **Conséquences d'une erreur** : injustice, réservation perdue, ouvrage bloqué.
- **Résultat attendu** : réservation enregistrée, ordre respecté, lecteur informé.

#### T7 — Traiter une amende

- **Déclencheur** : retard, perte ou détérioration.
- **Objectif** : appliquer la bonne sanction et enregistrer le règlement.
- **Informations nécessaires** : prêt concerné, nombre de jours de retard, barème, mode de paiement, motif d'annulation éventuel.
- **Étapes principales** : consulter l'amende → vérifier le calcul → encaisser ou annuler → enregistrer → remettre un justificatif.
- **Difficultés potentielles** : contestation, paiement partiel, absence de règle claire.
- **Conséquences d'une erreur** : litige, écart de caisse, perte de confiance.
- **Résultat attendu** : amende justifiée et règlement tracé.

#### T8 à T16 — Points de vigilance

- **T8** : distinguer clairement les retards, les relances déjà envoyées et les actions à mener.
- **T9** : tracer les notifications envoyées, leur déclencheur et leur résultat.
- **T10** : définir ce qui est mesuré avant de collecter (voir section 13).
- **T11** : éviter qu'un bibliothécaire puisse s'attribuer des droits excessifs.
- **T12** : permettre le filtrage par période, catégorie, site ou agent.
- **T13** : toute modification de règle doit être explicite et historisée.
- **T14** : le lecteur doit comprendre ses échéances sans connaître le vocabulaire interne.
- **T15** : l'historique doit être consultable sans exposer inutilement les données personnelles.
- **T16** : les exports doivent respecter les droits d'accès.

---

## 7. Parcours utilisateurs principaux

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

**NOTE** : la réservation en ligne par le lecteur est exclue par la réponse 1B. Toute réservation est donc supposée traitée par le personnel. Voir section 13.

### Parcours D — Administration d'un bibliothécaire et consultation des statistiques (administrateur)

| Étape | Action | Objectif | Point de contact | Difficulté éventuelle | Besoin d'information | Opportunité |
|---|---|---|---|---|---|---|
| 1 | Accéder à l'administration | Gérer les accès | Application | Droits mal compris | Rôles disponibles | Vocabulaire explicite |
| 2 | Créer ou modifier un compte | Donner les bons droits | Application | Sur-autorisation | Périmètre du rôle | Principe du moindre privilège |
| 3 | Vérifier | Contrôler l'accès | Application | Oubli de révocation | Journal des actions | Historique visible |
| 4 | Consulter les statistiques | Piloter l'activité | Tableau de bord | Indicateurs ambigus | Période, définitions | Définitions accessibles |
| 5 | Exporter | Partager un rapport | Application | Format inadapté | Format attendu | Export paramétrable |

---

## 8. Contexte d'utilisation

### Environnement

- **Personnel** : comptoir de prêt, bureau, arrière-boutique, éventuellement plusieurs postes partagés.
- **Lecteurs** : sur le campus, en bibliothèque ou à distance.
- **Ambiance** : bruit, files d'attente, interruptions fréquentes aux heures de pointe.

### Conditions d'utilisation

- Utilisation intensive pendant les périodes de cours et d'examens (**HYPOTHÈSE**).
- Postes fixes pour le personnel, appareils personnels pour les lecteurs.
- Dépendance au réseau informatique de l'université.
- Besoin de reprendre une tâche interrompue sans perdre les données saisies.

### Appareils

- Desktop pour les bibliothécaires et l'administrateur.
- Smartphone et tablette pour le portail lecteur.
- Scanner de codes-barres au comptoir (**HYPOTHÈSE**).
- Imprimante pour justificatifs éventuels (**INCONNU**).

### Accessibilité

- Public universitaire divers : étudiants, enseignants, personnel, lecteurs externes.
- **HYPOTHÈSE** : obligation ou volonté d'atteindre un niveau d'accessibilité de type WCAG 2.2 AA / RGAA.
- Besoins : navigation clavier, compatibilité lecteurs d'écran, contraste suffisant, zoom, libellés explicites, langage clair.

### Connexion et performance

- Réseau campus, qualité variable (**HYPOTHÈSE**).
- Mode hors ligne non demandé. **INCONNU** : faut-il prévoir une continuité de service en cas de coupure ?
- Attente implicite de réactivité au scan et à la recherche.

### Contraintes organisationnelles

- Plusieurs bibliothécaires, horaires et rôles différents.
- Procédures à harmoniser.
- Besoin de formation initiale courte et d'aide contextuelle.
- Support et maintenance à définir.

---

## 9. Plateforme et environnement cible

| Élément | Décision | Statut |
|---|---|---|
| Type | Application Web responsive | CONFIRMÉ |
| Priorité | Desktop pour le personnel, mobile pour le lecteur | CONFIRMÉ |
| Navigateurs | Navigateurs modernes (Chrome, Firefox, Edge, Safari) | HYPOTHÈSE |
| Tailles d'écran personnel | Desktop, à partir de 1280 px | HYPOTHÈSE |
| Tailles d'écran lecteur | De 360 px à 1440 px | HYPOTHÈSE |
| Authentification | Comptes locaux | CONFIRMÉ |
| Gestion des sessions | À définir (durée, verrouillage, déconnexion) | INCONNU |
| Périphériques | Clavier, souris, scanner de codes-barres | HYPOTHÈSE |
| Interaction tactile | Portail lecteur | HYPOTHÈSE |
| Application native | Non demandée | CONFIRMÉ par le brief « application Web » |

### Implications

- La conception doit être **responsive**, avec une priorité claire : efficacité sur desktop pour le personnel, simplicité sur mobile pour le lecteur.
- Les comptes locaux imposent de traiter la politique de mot de passe, la réinitialisation, la révocation et la gestion des rôles.
- L'intégration d'un scanner de type « clavier » est probable mais doit être confirmée.
- Aucune fonctionnalité native de type Desktop (fenêtres multiples, notifications système, mode hors ligne) n'est acquise.

---

## 10. Contraintes fonctionnelles et techniques

### 10.1 Contraintes fonctionnelles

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

- Réservation en ligne par le lecteur : exclue par la réponse 1B, mais la fonction réservation existe (réponse 3B). **Contradiction à lever.**
- Import / export du catalogue : non retenu (3D non sélectionné). **À confirmer**, notamment pour la reprise de données initiales.
- Prêt inter-bibliothèques : non retenu (3F non sélectionné).
- Notifications SMS : non précisé. La réponse 3E mentionne les notifications sans canal. **INCONNU**.
- Gestion des acquisitions et du budget : non mentionnée.
- Gestion des périodiques, thèses ou ressources numériques : non mentionnée.
- Site web public de la bibliothèque : non mentionné.

### 10.2 Contraintes techniques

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

### 10.3 Contraintes matérielles

- Postes informatiques au comptoir et au bureau.
- Scanner de codes-barres (**HYPOTHÈSE**).
- Imprimante (**INCONNU**).
- Réseau campus (**HYPOTHÈSE**).
- Appareils personnels des lecteurs.

### 10.4 Contraintes ergonomiques

- Priorité à la vitesse et à la sécurité des opérations de comptoir.
- Réduction du nombre d'étapes et des risques de mauvais clic.
- Reprise après interruption.
- Vocabulaire métier maîtrisé par le personnel, mais à traduire pour les lecteurs.
- Courbe d'apprentissage courte pour les bibliothécaires.

### 10.5 Contraintes organisationnelles

- Rôles et responsabilités à formaliser.
- Plusieurs agents, possibles rotations.
- Procédures de litige, de perte et de dommage à définir.
- Besoin de traçabilité pour les contrôles internes.
- Formation et support à prévoir.

### 10.6 Contraintes réglementaires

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

## 11. Exigences UX

| ID | Exigence | Priorité | Justification |
|---|---|---|---|
| UX-01 | Les opérations de prêt et de retour doivent être réalisables avec un minimum d'étapes et permettre le scan comme mode principal. | Must | Fréquence et criticité au comptoir |
| UX-02 | Les erreurs doivent être prévenues et récupérables : détection des doublons, confirmation des actions sensibles, possibilité d'annuler avant validation. | Must | Conséquences fortes des erreurs |
| UX-03 | La recherche doit être rapide et tolérante : titre, auteur, ISBN, code-barres, nom, numéro de carte. | Must | Cœur des tâches T1 à T7 |
| UX-04 | Les statuts doivent être explicites et cohérents : disponible, emprunté, réservé, en retard, perdu, endommagé. | Must | Éviter les mauvaises décisions |
| UX-05 | Chaque profil doit voir uniquement les actions autorisées, avec un vocabulaire de permissions compréhensible. | Must | Sécurité et clarté des rôles |
| UX-06 | Chaque action doit produire un retour clair : succès, échec, conséquence, prochaine étape. | Must | Confiance et récupération |
| UX-07 | Le lecteur doit pouvoir consulter le catalogue et ses échéances sans connaissance du vocabulaire interne. | Must | Autonomie et réduction des sollicitations |
| UX-08 | Les notifications doivent être compréhensibles, tracées et paramétrables. | Should | Éviter les rappels inutiles ou manquants |
| UX-09 | Les statistiques doivent être filtrables par période et par dimension pertinente, avec des définitions accessibles. | Should | Pilotage fiable |
| UX-10 | L'application doit viser un niveau d'accessibilité WCAG 2.2 AA / RGAA. | Must | Public divers, cadre probable |
| UX-11 | Le portail lecteur doit être utilisable sur mobile. | Must | Réponse 5A |
| UX-12 | Les temps de réponse perçus doivent rester courts pour la recherche et le scan. | Should | Confort au comptoir |
| UX-13 | Le vocabulaire, les dates et les formats doivent être cohérents dans toute l'application. | Must | Réduction des ambiguïtés |
| UX-14 | Les données personnelles collectées doivent être minimales et leur usage explicite. | Must | RGPD |
| UX-15 | Les actions sensibles doivent être tracées : amendes, annulations, suppressions, changements de droits. | Should | Audit et confiance |
| UX-16 | Une aide contextuelle et des messages d'erreur actionnables doivent être prévus. | Should | Formation courte |
| UX-17 | L'interface doit permettre de reprendre une tâche interrompue sans perdre la saisie en cours. | Should | Contexte de comptoir |
| UX-18 | L'impression de justificatifs doit être possible si le besoin est confirmé. | Could | Usage à valider |

---

## 12. Hypothèses à valider

| ID | Hypothèse | Impact si fausse | Moyen de validation |
|---|---|---|---|
| H1 | Les opérations actuelles sont manuelles ou fragmentées. | Le problème et les priorités changent. | Entretien avec le responsable |
| H2 | Le personnel travaille sur des postes fixes avec scanner de codes-barres. | Le parcours de prêt/retour change. | Observation au comptoir |
| H3 | Chaque bibliothécaire dispose d'un compte nominatif avec des droits différenciés. | Modèle de permissions à revoir. | Entretien administration |
| H4 | Les règles de prêt varient selon la catégorie de lecteur, avec quotas et renouvellements. | Complexité du paramétrage et des parcours. | Règlement intérieur |
| H5 | Les amendes sont calculées au jour avec un plafond et réglées au comptoir. | Calcul, encaissement et traçabilité à revoir. | Règlement intérieur |
| H6 | Les réservations sont créées et gérées par le personnel, sans réservation en ligne par le lecteur. | Contradiction 1B/3B ; parcours lecteur à revoir. | Question prioritaire Q1 |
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

---

## 13. Informations manquantes

| ID | Information manquante | Pourquoi elle est importante | Question précise |
|---|---|---|---|
| M1 | Qui crée et gère les réservations ? | La réponse 1B exclut la réservation en ligne, mais 3B inclut les réservations. Cela détermine le parcours lecteur et les droits. | « Les réservations sont-elles créées uniquement par les bibliothécaires au comptoir, ou le lecteur peut-il réserver lui-même depuis son compte ? » |
| M2 | Que signifie « suivi des fréquentations » ? | Le mode de collecte et les statistiques en dépendent. | « Mesurez-vous les entrées physiques, les connexions, les prêts, ou plusieurs de ces éléments ? Avec quel dispositif ? » |
| M3 | Règles de prêt | Durées, quotas, renouvellements, blocages. | « Quelles sont les durées, quotas et conditions de renouvellement par catégorie de lecteur ? » |
| M4 | Règles d'amende | Calcul, plafond, paiement, annulation. | « Quel est le barème, existe-t-il un plafond, et comment les amendes sont-elles encaissées ou annulées ? » |
| M5 | Catégories de lecteurs | Droits et parcours d'inscription. | « Quelles catégories de lecteurs existent et quels droits ont-elles ? » |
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

> Tant que ces réponses ne sont pas disponibles, la recherche reste partielle et ne doit pas servir de base définitive à la conception d'interface.

---

## 14. Sources documentaires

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

**Méthodes appliquées dans cette phase** : analyse du brief, analyse des tâches, analyse des profils, analyse du contexte, analyse de plateforme, documentation des hypothèses et des informations manquantes. Aucun entretien, aucune observation et aucun test utilisateur n'ont été réalisés.

---

## 15. Contrôle qualité et passage aux autres Skills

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

Une fois les questions prioritaires traitées, ce document pourra être transmis à :

- `creative-direction`
- `design-innovation`
- `design-system`
- `web-design`

Ces Skills devront utiliser les sections 4 à 11 comme fondation, et ne pas considérer les hypothèses de la section 12 comme des faits.
