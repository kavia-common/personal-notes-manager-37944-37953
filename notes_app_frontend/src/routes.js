import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import NotesListPage from './pages/NotesListPage';
import NoteEditorPage from './pages/NoteEditorPage';
import Header from './components/Header';

// PUBLIC_INTERFACE
export default function AppRoutes() {
  /** App routes with header and shared API online state */
  const [apiOnline, setApiOnline] = useState(true);

  return (
    <>
      <Header apiOnline={apiOnline} />
      <Routes>
        <Route path="/" element={<NotesListPage setApiOnline={setApiOnline} />} />
        <Route path="/notes/new" element={<NoteEditorPage setApiOnline={setApiOnline} />} />
        <Route path="/notes/:id" element={<NoteEditorPage setApiOnline={setApiOnline} />} />
      </Routes>
    </>
  );
}
