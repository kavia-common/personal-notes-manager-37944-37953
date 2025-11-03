import React, { useEffect, useState } from 'react';
import { getNotes, deleteNote, isApiReachable } from '../services/NotesService';
import NotesList from '../components/NotesList';
import Fab from '../components/Fab';
import ConfirmDialog from '../components/ConfirmDialog';
import { useNavigate } from 'react-router-dom';

// PUBLIC_INTERFACE
export default function NotesListPage({ setApiOnline }) {
  /** Notes listing page with search and FAB to add. */
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState([]);
  const [query, setQuery] = useState('');
  const [confirmId, setConfirmId] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function refresh() {
    setLoading(true);
    setError('');
    try {
      const online = await isApiReachable();
      setApiOnline(online);
      const data = await getNotes();
      setNotes(data || []);
    } catch (e) {
      setError(e.message || 'Failed to load notes');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleOpen(id) {
    navigate(`/notes/${encodeURIComponent(id)}`);
  }

  async function handleDelete(id) {
    // Optimistic UI: remove immediately
    const prev = notes;
    setNotes(prev.filter(n => String(n.id) !== String(id)));
    setConfirmId(null);
    try {
      await deleteNote(id);
    } catch {
      // Revert on error
      setNotes(prev);
      setError('Failed to delete note');
    }
  }

  return (
    <div className="container">
      {error && <div className="card" style={{ padding: 12, borderLeft: '4px solid var(--color-error)', marginBottom: 12 }}>{error}</div>}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ fontWeight: 800, fontSize: 22 }}>Your Notes</div>
        <button className="btn" onClick={() => navigate('/notes/new')}>New note</button>
      </div>
      {loading ? (
        <div className="card" style={{ padding: 16 }}>Loading…</div>
      ) : (
        <NotesList
          notes={notes}
          query={query}
          setQuery={setQuery}
          onOpen={handleOpen}
          onDelete={(id) => setConfirmId(id)}
        />
      )}
      <Fab onClick={() => navigate('/notes/new')} />
      <ConfirmDialog
        open={!!confirmId}
        title="Delete note?"
        message="This action cannot be undone."
        onCancel={() => setConfirmId(null)}
        onConfirm={() => handleDelete(confirmId)}
      />
    </div>
  );
}
