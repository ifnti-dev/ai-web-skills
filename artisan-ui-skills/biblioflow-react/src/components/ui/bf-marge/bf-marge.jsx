import React from 'react';

/**
 * BfMarge - Marge d'annotation/component
 * Zone latérale ou inférieure affichant des annotations, retards,
 * dommages ou exceptions par rapport à la fiche de registre.
 * Toujours associé couleur + forme + libellé texte.
 */
const BfMarge = ({ contenu, provenance, classe }) => {
  const baseClasses = 'px-2 py-1 text-sm caption visible border-t border-toile-200 bg-toile-50/20 mt-2 mb-2';

  return (
    <aside className={baseClasses} aria-label={provenance}>
      <span className="sr-only">{provenance}</span>
      {contenu}
    </aside>
  );
};

BfMarge.defaultProps = {
  contenu: '',
  provenance: 'Marge',
};

export default BfMarge;
