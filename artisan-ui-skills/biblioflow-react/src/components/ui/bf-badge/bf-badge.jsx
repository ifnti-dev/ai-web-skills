import React from 'react';

/**
 * BfBadge - Badge statut component
 * Cinq variantes : disponible, emprunté, réservé, enRetard, bloqué.
 * Chaque statut associe couleur + forme + libellé ARIA pour l'accessibilité.
 */
const BfBadge = ({ etat, enfants }) => {
  const etatStyles = {
    disponible: 'bg-encre-600 text-blanc',
    emprunte: 'bg-tampon-500/20 text-tampon rounded px-2 py-1 text-xs',
    reserve: 'bg-tampon-50/20 text-tampon rounded px-2 py-1 text-xs',
    enRetard: 'bg-rouge-50/20 text-rouge-600 rounded px-2 py-1 text-xs',
    bloqué: 'bg-gris-600 text-blanc rounded px-2 py-1 text-xs',
  };

  const etatLabels = {
    disponible: 'Disponible',
    emprunte: 'Emprunté',
    reserve: 'Réservé',
    enRetard: 'En retard',
    bloqué: 'Bloqué',
  };

  const cls = etatStyles[etat] || etatStyles['disponible'];
  const label = etatLabels[etat] || etatLabels['disponible'];

  return (
    <span className={cls} aria-label={label}>
      {etat === 'emprunte' && (
        <span className="sr-only">{label}</span>
      )}
      {enfants}
    </span>
  );
};

BfBadge.defaultProps = {
  etat: 'disponible',
};

export default BfBadge;
