import React from 'react';

// PUBLIC_INTERFACE
export default function Fab({ onClick, label = 'Add note' }) {
  /** Floating action button for quick actions */
  return (
    <button className="fab" onClick={onClick} aria-label={label} title={label}>
      +
    </button>
  );
}
