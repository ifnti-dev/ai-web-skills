/**
 * mockBiblioData.js - Donnees simulees reelles pour BiblioFlow
 * Catalogue d'ouvrages, profils lecteurs et regles parametrables.
 * Utilise par la page App.jsx et les composants UI en demonstration.
 *
 * Regles par defaut (decision M3/M4) :
 * - 3 livres maximum en emprunt simultane
 * - duree d'emprunt : 21 jours
 * - Blocage automatique en cas de retard
 */
export const mockBiblioData = {
  catalogue: [
    {
      id: 1,
      titre: 'Histoire de la litterature francaise',
      auteur: 'Jean-Pierre Moreau',
      isbn: '978-2-07-036526-5',
      cote: '347.2/L12',
      exemplaires: [
        { id: 1, etat: 'disponible', localisation: 'Rayon A' },
        { id: 2, etat: 'emprunte', localisation: 'Rayon B' }
      ]
    },
    {
      id: 2,
      titre: 'Les Miserables',
      auteur: 'Victor Hugo',
      isbn: '978-2-02-013701-5',
      cote: '840.00/H67',
      exemplaires: [
        { id: 3, etat: 'disponible', localisation: 'Rayon C' }
      ]
    },
    {
      id: 3,
      titre: 'Le Petit Prince',
      auteur: 'Antoine de Saint-Exupery',
      isbn: '978-2-08-145399-3',
      cote: '843.9/S12',
      exemplaires: [
        { id: 4, etat: 'disponible', localisation: 'Rayon A' },
        { id: 5, etat: 'reserve', localisation: 'Rayon D' }
      ]
    },
    {
      id: 4,
      titre: 'La Recherche du temps perdu',
      auteur: 'Marcel Proust',
      isbn: '978-2-07-035370-5',
      cote: '841.9/P91',
      exemplaires: [
        { id: 6, etat: 'enRetard', localisation: 'Rayon E' }
      ]
    },
    {
      id: 5,
      titre: 'LEtranger',
      auteur: 'Albert Camus',
      isbn: '978-2-02-011449-5',
      cote: '843.9/C12',
      exemplaires: [
        { id: 7, etat: 'disponible', localisation: 'Rayon A' }
      ]
    }
  ],
  lecteurs: [
    {
      id: 1,
      nom: 'Marie Dupont',
      categorie: 'etudiant',
      empruntsEnCours: 2,
      retards: 0,
      bloqué: false,
      profil: 'active'
    },
    {
      id: 2,
      nom: 'Pierre Martin',
      categorie: 'etudiant',
      empruntsEnCours: 3,
      retards: 2,
      bloqué: true,
      profil: 'quotaAtteint'
    },
    {
      id: 3,
      nom: 'Sophie Levesque',
      categorie: 'professeur',
      empruntsEnCours: 1,
      retards: 1,
      bloqué: false,
      profil: 'actif'
    }
  ],
  // Regles parametrables par defaut (decision M3/M4)
  reglesParametres: {
    quotaMax: 3,         // 3 livres maximum simultanés (M3/M4)
    dureePrêtJours: 21,  // 21 jours de prêt (M3/M4)
    blocageAutomatiqueRetard: true, // Blocage auto en cas de retard (M4)
    pénalitésRetardJours: 0.50,      // 0.50€ par jour de retard
    délaiAvertissementJours: 3       // Avertissement à J-3
  }
};