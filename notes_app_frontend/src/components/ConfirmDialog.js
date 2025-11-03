import React from 'react';

// PUBLIC_INTERFACE
export default function ConfirmDialog({ open, title = 'Confirm', message, onConfirm, onCancel }) {
  /** Lightweight confirm dialog rendered inline. */
  if (!open) return null;
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.25)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 16,
      zIndex: 50
    }}>
      <div className="card" role="dialog" aria-modal="true" style={{ maxWidth: 420, width: '100%', padding: 16 }}>
        <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 6 }}>{title}</div>
        <div className="helper" style={{ marginBottom: 14 }}>{message}</div>
        <div className="form-actions">
          <button className="btn ghost" onClick={onCancel}>Cancel</button>
          <button className="btn error" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
}
