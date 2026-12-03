import React from 'react';

/**
 * BfToggle - Toggle activé/désactivé component
 * Bouton basculant avec label et input checkbox.
 * Focus visible via var(--bf-ombre-focus).
 * Accessible avec aria-checked et label for.
 */
const BfToggle = ({ label, checked, onChange }) => {
  return (
    <div className="bf-toggle">
      <input
        type="checkbox"
        id="toggle"
        checked={checked}
        onChange={onChange}
        className="bf-toggle-input"
        aria-checked={checked}
      />
      <label for="toggle" className="bf-toggle-label">
        {label}
      </label>
    </div>
  );
};

BfToggle.defaultProps = {
  checked: false,
};

export default BfToggle;
