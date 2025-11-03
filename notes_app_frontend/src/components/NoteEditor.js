import React, { useEffect, useState } from 'react';

// PUBLIC_INTERFACE
export default function NoteEditor({ initial, onSave, onCancel, saving }) {
  /** Editor for creating or editing a note, with basic validation. */
  const [title, setTitle] = useState(initial?.title || '');
  const [content, setContent] = useState(initial?.content || '');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setTitle(initial?.title || '');
    setContent(initial?.content || '');
  }, [initial]);

  function validate() {
    const errs = {};
    if (!title.trim()) errs.title = 'Title is required.';
    if (content.trim().length < 3) errs.content = 'Content should be at least 3 characters.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    onSave({ title, content });
  }

  return (
    <form className="card" onSubmit={handleSubmit} style={{ padding: 16 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        <div>
          <label htmlFor="title" className="helper">Title</label>
          <input
            id="title"
            className="input"
            placeholder="Enter title"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          {errors.title && <div className="helper" style={{ color: 'var(--color-error)' }}>{errors.title}</div>}
        </div>
        <div>
          <label htmlFor="content" className="helper">Content</label>
          <textarea
            id="content"
            className="textarea"
            placeholder="Write your note..."
            value={content}
            onChange={e => setContent(e.target.value)}
          />
          {errors.content && <div className="helper" style={{ color: 'var(--color-error)' }}>{errors.content}</div>}
        </div>
      </div>
      <div className="form-actions">
        <button type="button" className="btn ghost" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn" disabled={!!saving}>
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  );
}
