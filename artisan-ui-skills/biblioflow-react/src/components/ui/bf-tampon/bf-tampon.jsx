import React from 'react';

/**
 * BfTampon - Composant de statut/indicateur
 * Affiche un statut (disponible, emprunté, réservé, en retard, bloqué)
 * avec couleur, forme et libellé requis par l'accessibilité WCAG 2.2 AA.
 */
const BfTampon = ({ etat, ariaLabel, children }) => {
  const etatClasses = {
    disponible: 'text-encre font-medium rounded-sm px-2 py-1 text-xs',
    emprunte: 'text-tampon font-medium rounded-sm px-2 py-1 text-xs',
    reserve: 'text-tampon/80 font-medium rounded-sm px-2 py-1 text-xs',
    enRetard: 'text-enretard font-medium rounded-sm px-2 py-1 text-xs',
    bloqué: 'text-sceau font-medium rounded-sm px-2 py-1 text-xs',
  };

  const etatLabels = {
    disponible: 'Disponible',
    emprunte: 'Emprunté',
    reserve: 'Réservé',
    enRetard: 'En retard',
    bloqué: 'Bloqué',
  };

  const cls = etatClasses[etat] || etatClasses['disponible'];
  const label = etatLabels[etat] || etatLabels['disponible'];

  return (
    <button
      type="button"
      className={cls}
      aria-label={ariaLabel || label}
    >
      <span className="sr-only">{label}</span>
      {children}
    </button>
  );
};

BfTampon.defaultProps = {
  etat: 'disponible',
  ariaLabel: 'Statut',
};

export default BfTampon;
