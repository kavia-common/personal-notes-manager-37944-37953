import React from 'react';

// PUBLIC_INTERFACE
export default function Header({ apiOnline }) {
  /** Header with brand and optional API status banner. */
  return (
    <div className="header">
      <div className="header-inner">
        <div className="brand">
          <div className="brand-badge">🗒️</div>
          <div>
            <div style={{ fontSize: 18 }}>Notes</div>
            <div className="helper">Ocean Professional</div>
          </div>
        </div>
        <div className="header-actions">
          {!apiOnline && (
            <div className="banner" role="status" aria-live="polite">
              API not configured. Using demo mode (localStorage).
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
