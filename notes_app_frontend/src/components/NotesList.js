import React, { useMemo } from 'react';
import NoteCard from './NoteCard';

// PUBLIC_INTERFACE
export default function NotesList({ notes, query, setQuery, onOpen, onDelete }) {
  /** Grid list of notes with search input. */
  const filtered = useMemo(() => {
    const q = (query || '').toLowerCase();
    if (!q) return notes;
    return notes.filter(n =>
      (n.title || '').toLowerCase().includes(q) ||
      (n.content || '').toLowerCase().includes(q)
    );
  }, [notes, query]);

  return (
    <div>
      <div className="toolbar">
        <div className="search">
          <span className="search-icon">🔍</span>
          <input
            className="input"
            placeholder="Search notes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search notes"
          />
        </div>
        <div className="badge" title="Notes count">
          🗒️ {filtered.length}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card empty">
          No notes {query ? 'match your search' : 'yet'}. Create one to get started.
        </div>
      ) : (
        <div className="notes-grid">
          {filtered.map(n => (
            <NoteCard key={n.id} note={n} onOpen={onOpen} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
