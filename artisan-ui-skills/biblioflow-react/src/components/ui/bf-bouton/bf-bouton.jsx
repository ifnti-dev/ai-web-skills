import React from 'react';

/**
 * BfBouton - Bouton component (4 variantes)
 * Quatre variantes : primaire, secondaire, danger, lien.
 * Toutes avec focus-visible via var(--bf-ombre-focus).
 * Respecte les règles WCAG : aria-label, disabled état géré.
 */
const BfBouton = ({ enfants, variante = 'primaire', disabled, onClick, ariaLabel }) => {
  const variantesStyles = {
    primaire: 'bg-encre-600 text-blanc hover:bg-encre-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tampon-500/20 px-4 py-2 rounded-md font-medium transition-colors duration-150',
    secondaire: 'bg-transparent border-border-600 hover:bg-toile-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tampon-500/20 px-4 py-2 rounded-md font-medium transition-colors duration-150',
    danger: 'bg-rouge-500 text-blanc hover:bg-rouge-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rouge-400/25 px-4 py-2 rounded-md font-medium transition-colors duration-150',
    lien: 'underline text-encre-600 hover:text-encre-500'
  };

  const cls = variantesStyles[variante] || variantesStyles['primaire'];

  return (
    <button
      type="button"
      className={cls}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {enfants}
    </button>
  );
};

BfBouton.defaultProps = {
  variante: 'primaire',
  disabled: false,
  ariaLabel: undefined,
};

export default BfBouton;
