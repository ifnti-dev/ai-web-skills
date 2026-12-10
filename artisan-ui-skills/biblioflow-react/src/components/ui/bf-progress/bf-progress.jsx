import React from 'react';

/**
 * BfProgress - Barre de progression component
 * Progression avec étiquette, valeurs aria-label/aria-valuenow/min/max.
 * Style sobre utilisant les tokens --bf-*.
 */
const BfProgress = ({ valeur, min = 0, max = 100, label }) => {
  const pourcentage = ((valeur - min) / (max - min)) * 100;

  return (
    <div className="bf-progress">
      <div
        className="bf-progress-bar"
        style={{ width: `${pourcentage}%` }}
        aria-label={label}
        aria-valuenow={valeur}
        aria-valuemin={min}
        aria-valuemax={max}
      >
        <span>{label} {valeur}</span>
      </div>
    </div>
  );
};

BfProgress.defaultProps = {
  min: 0,
  max: 100,
  label: 'Progression',
};

export default BfProgress;
