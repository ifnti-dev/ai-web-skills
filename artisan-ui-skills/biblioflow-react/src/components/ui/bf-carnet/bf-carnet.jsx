import React from 'react';

/**
 * BfCarnet - Conteneur mode carnet/lecteur
 * Conteneur vertical empilé pour le mode Carnet (mobile) ou Desktop.
 * Adapte l'interlignage, l'espacement et la densité selon le mode.
 * Utilise les tokens --bf-* du Design System.
 */
const BfCarnet = ({ enfants, mode = 'mobile', titre = 'Mon Carnet' }) => {
  const carnetClasses = [
    'space-y-4',
    'p-4',
    'bg-paper-50',
    'border-toile-200',
    'rounded-lg',
    mode === 'desktop' && 'flex flex-col',
  ]
    .filter(c => c) // filter out undefined
    .join(' ');

  return (
    <section
      className={carnetClasses}
      aria-labelledby="carnet-titre"
    >
      <h2
        id="carnet-titre"
        className="font-medium"
      >
        {titre}
      </h2>
      {enfants}
    </section>
  );
};

BfCarnet.defaultProps = {
  mode: 'mobile',
  titre: 'Mon Carnet',
};

export default BfCarnet;
