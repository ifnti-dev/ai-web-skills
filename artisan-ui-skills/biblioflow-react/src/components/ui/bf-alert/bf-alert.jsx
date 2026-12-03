import React from 'react';

/**
 * BfAlert - Alert component
 * Quatre variantes : information, succes, avertissement, erreur.
 * Chaque variante a ses couleurs propres mais respectent la palette officielle.
 */
const BfAlert = ({ variante = 'information', enfants, role = 'alert' }) => {
  const Alertes = {
    information: 'bg-paper-50 text-encre-600 border-toile-200',
    succes: 'bg-paper-50 text-vert-600 border-vert-200',
    avertissement: 'bg-orange-50 text-orange-600 border-orange-200',
    erreur: 'bg-rouge-50 text-rouge-600 border-rouge-200',
  };

  const cls = Alertes[variante] || Alertes['information'];

  return (
    <div
      role={role}
      className={cls}
    >
      {enfants}
    </div>
  );
};

BfAlert.defaultProps = {
  variante: 'information',
};

export default BfAlert;
