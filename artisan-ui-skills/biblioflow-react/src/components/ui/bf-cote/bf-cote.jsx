import React from 'react';

/**
 * BfCote - Identifiant de cote/component
 * Affiche la cote d'un ouvrage avec les chiffres tabulaires requis.
 * Utilise la police Inter avec chiffres tabulaires.
 */
const BfCote = ({ cote, ariaLabel }) => {
  return (
    <p
      className="font-mono text-sm whitespace-nowrap text-tampon aria-label={ariaLabel}"
      aria-label={ariaLabel}
    >
      {cote}
    </p>
  );
};

BfCote.defaultProps = {
  ariaLabel: 'Cote de l\'ouvrage',
};

export default BfCote;
