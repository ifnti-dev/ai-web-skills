import React from 'react';

/**
 * BfChamp - Champ de saisie component
 * Champ de formulaire avec label, erreur, aide, et attributs ARIA.
 * Label toujours associé au champ via for/id et aria-describedby.
 */
const BfChamp = ({ label, type = 'text', placeholder, valeur, onChange, erreur, aide }) => {
  return (
    <div className="bf-champ">
      <label className="bf-champ-label" for="champ">{label}</label>
      <input
        id="champ"
        type={type}
        value={valeur}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={label}
        aria-describedby={erreur ? 'champ-erreur' : undefined}
      />
      {erreur && (
        <p
          id="champ-erreur"
          role="alert"
          className="text-rouge-600 text-sm"
        >
          {erreur}
        </p>
      )}
      {aide && <p className="text-sm text-toile-600">{aide}</p>}
    </div>
  );
};

BfChamp.defaultProps = {
  type: 'text',
  placeholder: '',
  valeur: '',
  onChange: () => {},
  erreur: undefined,
  aide: undefined,
};

export default BfChamp;
