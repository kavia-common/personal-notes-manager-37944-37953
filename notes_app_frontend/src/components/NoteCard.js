import React from 'react';

// PUBLIC_INTERFACE
export default function NoteCard({ note, onOpen, onDelete }) {
  /** Card to show a single note in the grid. */
  return (
    <div className="note-card" role="article" aria-label={note.title || 'Untitled note'}>
      <div className="note-title">{note.title || 'Untitled'}</div>
      <div className="note-meta">
        {note.updatedAt ? `Updated ${new Date(note.updatedAt).toLocaleString()}` : ''}
      </div>
      <div style={{
        color: '#374151',
        whiteSpace: 'pre-wrap',
        overflow: 'hidden',
        display: '-webkit-box',
        WebkitLineClamp: 4,
        WebkitBoxOrient: 'vertical',
        minHeight: 72
      }}>
        {note.content || ''}
      </div>
      <div className="note-actions">
        <button className="btn ghost" onClick={() => onOpen(note.id)} aria-label="Edit note">Edit</button>
        <button className="btn error" onClick={() => onDelete(note.id)} aria-label="Delete note">Delete</button>
      </div>
    </div>
  );
}
