import React from 'react';

/**
 * BfLigne - Ligne register component
 * Composant atomique représentant une ligne du registre de circulation.
 * Utilise les tokens --bf-* du Design System.
 */
const BfLigne = ({ enfants, statut, isFocused }) => {
  const classes = [
    'border-b',
    'border-b',
    'border-toile-200',
    'hover:border-tampon-500/20',
    'transition-colors',
    'duration-150',
  ];

  return (
    <div
      className={classes.join(' ')}
      role="register"
      aria-label={statut ? statut.libelle : 'Ligne de registre'}
    >
      {enfants}
    </div>
  );
};

BfLigne.defaultProps = {
  statut: null,
  isFocused: false,
};

export default BfLigne;
