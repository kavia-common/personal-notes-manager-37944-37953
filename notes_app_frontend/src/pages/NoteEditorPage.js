import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getNote, createNote, updateNote, isApiReachable } from '../services/NotesService';
import NoteEditor from '../components/NoteEditor';

// PUBLIC_INTERFACE
export default function NoteEditorPage({ setApiOnline }) {
  /** Page for creating a new note or editing an existing one. */
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = id === undefined || id === 'new';
  const [initial, setInitial] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      setError('');
      const online = await isApiReachable();
      setApiOnline(online);
      if (isNew) {
        setInitial({ title: '', content: '' });
        return;
      }
      try {
        const n = await getNote(id);
        if (!n) {
          setError('Note not found');
        }
        setInitial(n);
      } catch (e) {
        setError(e.message || 'Failed to load note');
      }
    }
    load();
  }, [id, isNew, setApiOnline]);

  async function handleSave(data) {
    setSaving(true);
    setError('');
    try {
      if (isNew) {
        const created = await createNote(data);
        navigate(`/`);
        return created;
      } else {
        await updateNote(id, data);
        navigate(`/`);
      }
    } catch (e) {
      setError(e.message || 'Failed to save note');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ fontWeight: 800, fontSize: 22 }}>{isNew ? 'New Note' : 'Edit Note'}</div>
        <button className="btn ghost" onClick={() => navigate('/')}>Back</button>
      </div>
      {error && <div className="card" style={{ padding: 12, borderLeft: '4px solid var(--color-error)', marginBottom: 12 }}>{error}</div>}
      {!initial ? (
        <div className="card" style={{ padding: 16 }}>Loading…</div>
      ) : (
        <NoteEditor initial={initial} onSave={handleSave} onCancel={() => navigate('/')} saving={saving} />
      )}
    </div>
  );
}
