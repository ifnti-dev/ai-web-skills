import { useState, useEffect } from 'react';
import BfBouton from '@/components/ui/bf-bouton';
import BfLigne from '@/components/ui/bf-ligne';
import BfTampon from '@/components/ui/bf-tampon';
import BfCote from '@/components/ui/bf-cote';
import BfMarge from '@/components/ui/bf-marge';
import BfCarnet from '@/components/ui/bf-carnet';
import BfBadge from '@/components/ui/bf-badge';
import { mockBiblioData } from '@/data/mockBiblioData';

/**
 * App - Page racine BiblioFlow
 * Permet de basculer entre le mode Bureau (Desktop) et le mode Carnet (Mobile).
 * Affiche un catalogue de composants UI pour vérification visuelle.
 */
const App = () => {
  const [mode, setMode] = useState('bureau');

  // Charger le mode depuis localStorage au premier montage
  useEffect(() => {
    const modeEnregistré = localStorage.getItem('biblioflow-mode');
    if (modeEnregistré) {
      setMode(modeEnregistré);
    }
  }, []);

  const basculerMode = (m) => {
    setMode(m);
    localStorage.setItem('biblioflow-mode', m);
  };

  return (
    <div className="min-h-screen bg-paper-50">
      <header
        className="p-4 border-b border-toile-200 bg-blanc"
      >
        <h1 className="text-2xl font-titre font-medium tracking-tight">
          BiblioFlow
        </h1>
        <div className="flex items-center gap-4">
          <BfBouton
            variante="secondeaire"
            onClick={() => basculerMode('bureau')}
            ariaLabel="Mode Bureau"
          >
            Mode Bureau
          </BfBouton>
          <BfBouton
            variante="secondeaire"
            onClick={() => basculerMode('carnet')}
            ariaLabel="Mode Carnet"
          >
            Mode Carnet
          </BfBouton>
        </div>
      </header>

      <main className="p-4">
        {mode === 'bureau' && (
          <div className="space-y-6">
            <h2 className="text-xl font-medium font-titre">Mode Bureau — Poste de Comptoir</h2>

            {/* Exemple de Ligne Register avec statut */}
            <BfLigne
              statut={{ libelle: 'Fiche en cours', code: 'EN-COURS' }}
              isFocused
            >
              <div className="flex items-center gap-4">
                <BfCote cote="347.2/L12" ariaLabel="Cote de l'ouvrage" />
                <span className="flex-1">
                  <strong>Histoire de la littérature française</strong> –
                  <em>Jean-Pierre Moreau</em>
                </span>
                <BfTampon etat="disponible" ariaLabel="État : disponible">
                  Disponible
                </BfTampon>
              </div>
              <BfMarge provenance="Exceptions">
                <span className="sr-only">Exception :</span>
                Aucun retard ou anomalie à signaler.
              </BfMarge>
            </BfLigne>

            {/* Exemple de statut d'emprunt avec tampon ⚠ */}
            <BfLigne
              statut={{ libelle: 'Fiche en cours', code: 'EN-RETARD' }}
              isFocused
            >
              <div className="flex items-center gap-4">
                <BfCote cote="841.9/P91" ariaLabel="Cote de l'ouvrage" />
                <span className="flex-1">
                  <strong>La Recherche du temps perdu</strong> –
                  <em>Marcel Proust</em>
                </span>
                <BfTampon etat="enRetard" ariaLabel="État : en retard">
                  En retard
                </BfTampon>
              </div>
              <BfMarge provenance="Retard">
                <span className="sr-only">Retard :</span>
                5 jours de retard selon règle P3.
              </BfMarge>
            </BfLigne>

            {/* Exemple de badge de statut */}
            <div className="space-y-3">
              <BfBadge etat="disponible">Disponible</BfBadge>
              <BfBadge etat="emprunte">Emprunté ⚠</BfBadge>
              <BfBadge etat="reserve">Réservé</BfBadge>
              <BfBadge etat="enRetard">En retard</BfBadge>
              <BfBadge etat="bloqué">Bloqué</BfBadge>
            </div>

            {/* Exemple de boutons d'action */}
            <div className="mt-6">
              <BfBouton primaire>Valider prêt</BfBouton>
              <BfBouton secondaire>Annuler</BfBouton>
              <BfBouton danger>Supprimer</BfBouton>
              <BfBouton lien>Voir détails</BfBouton>
            </div>
          </div>
        )}

        {mode === 'carnet' && (
          <div className="space-y-6">
            <h2 className="text-xl font-medium font-titre">Mode Carnet — Mon Carnet</h2>

            {/* En-tête avec compteur d'emprunts */}
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Mon Carnet</h3>
              <span className="text-sm text-encre-600">
                {mockBiblioData.lecteurs.length} lecteur(s)
              </span>
            </div>

            {/* Liste des emprunts en cours */}
            <BfCarnet mode="desktop" titre="Mon Carnet">
              {/* Liste des emprunts */}
              <div className="space-y-3">
                {/* Emprunt 1 - Marie Dupont - 2 livres en cours */}
                <BfLigne
                  statut={{ libelle: '2 emprunts en cours', code: 'EN-COURS' }}
                  isFocused
                >
                  <div className="flex items-center gap-3">
                    <BfCote cote="347.2/L12" ariaLabel="Cote" />
                    <span className="flex-1">
                      <strong>Histoire de la littérature française</strong>
                    </span>
                    <BfTampon etat="emprunte" ariaLabel="État : emprunté">
                      Emprunté
                    </BfTampon>
                    <BfBouton
                      variante="lien"
                      size="sm"
                      ariaLabel="Rendre"
                    >
                      Rendre
                    </BfBouton>
                  </div>
                  <BfMarge provenance="Échéance">
                    <span className="sr-only">Échéance :</span>
                    Retour avant le 22 décembre 2026 (dans 12 jours)
                  </BfMarge>
                </BfLigne>

                {/* Emprunt 2 - Pierre Martin - Réservé, quota atteint */}
                <BfLigne
                  statut={{ libelle: 'Quota atteint', code: 'QUOTA' }}
                  isFocused
                >
                  <div className="flex items-center gap-3">
                    <BfCote cote="843.9/S12" ariaLabel="Cote" />
                    <span className="flex-1">
                      <strong>Le Petit Prince</strong>
                    </span>
                    <BfTampon etat="reserve" ariaLabel="État : réservé">
                      Réservé
                    </BfTampon>
                    <BfBouton
                      variante="lien"
                      size="sm"
                      ariaLabel="Voir détail"
                    >
                      Voir détail
                    </BfBouton>
                  </div>
                  <BfMarge provenance="Quota">
                    <span className="sr-only">Quota :</span>
                    3 livres max simultanés - atteint pour ce lecteur.
                  </BfMarge>
                </BfLigne>
              </div>
            </BfCarnet>

            {/* Réservations en cours (M1 - lecture seule) */}
            <div className="mt-6">
              <h3 className="font-medium text-encre-600 mb-3">
                Réservations en cours
              </h3>
              <p className="text-sm text-toile-600">
                Aucune réservation en cours pour le moment.
              </p>
            </div>

            {/* Historique des retours */}
            <div className="mt-6 p-3 bg-paper-50 border-toile-200 rounded-lg">
              <h3 className="font-medium text-encre-600 mb-3">
                Historique des retours
              </h3>
              <p className="text-sm text-toile-500">
                Dernier retour : <strong>Histoire de la littérature française</strong>
                il y a 3 jours.
              </p>
            </div>

            {/* Profil lecteur */}
            <div className="mt-6">
              <h3 className="font-medium text-encre-600 mb-3">
                Profil lecteur
              </h3>
              <p className="text-sm text-toile-600">
                Connecté en tant que : <strong>Marie Dupont</strong> (étudiant)
              </p>
              <BfToggle
                label="Notifications par email"
                checked
                onChange={() => {}}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
