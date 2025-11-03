/**
 * NotesService provides REST operations with graceful fallback to localStorage.
 * It auto-detects API base URL using:
 * 1) REACT_APP_API_BASE
 * 2) REACT_APP_BACKEND_URL
 * 3) same-origin fallback ('')
 *
 * Endpoints expected:
 *  - GET    /notes
 *  - GET    /notes/:id
 *  - POST   /notes
 *  - PUT    /notes/:id
 *  - DELETE /notes/:id
 */
import { getApiBaseUrl } from '../utils/env';

// Simple reachability check cache
let apiReachable = null;
let lastChecked = 0;
const CHECK_TTL = 10000; // 10s

const STORAGE_KEY = 'notes_local_fallback_v1';

function nowISO() {
  return new Date().toISOString();
}

function readLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const items = JSON.parse(raw);
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
}

function writeLocal(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

async function checkReachable() {
  const base = getApiBaseUrl();
  const ts = Date.now();
  if (apiReachable !== null && ts - lastChecked < CHECK_TTL) {
    return apiReachable;
  }
  lastChecked = ts;

  if (!base) {
    // Same-origin might still work; try a lightweight call to /health or /notes
    try {
      const res = await fetch('/health', { method: 'GET' });
      apiReachable = res.ok;
      return apiReachable;
    } catch {
      // try /notes as a second probe
      try {
        const res2 = await fetch('/notes', { method: 'GET' });
        apiReachable = res2.ok;
      } catch {
        apiReachable = false;
      }
      return apiReachable;
    }
  }

  try {
    const res = await fetch(`${base}/health`, { method: 'GET' });
    apiReachable = res.ok;
  } catch {
    try {
      const res2 = await fetch(`${base}/notes`, { method: 'GET' });
      apiReachable = res2.ok;
    } catch {
      apiReachable = false;
    }
  }
  return apiReachable;
}

// PUBLIC_INTERFACE
export async function isApiReachable() {
  /** Returns boolean indicating if backend API is reachable. */
  return checkReachable();
}

async function apiFetch(path, options = {}) {
  const base = getApiBaseUrl();
  const url = `${base}${path}`;
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    const error = new Error(`Request failed ${res.status} ${res.statusText} ${text}`);
    error.status = res.status;
    throw error;
  }
  if (res.status === 204) return null;
  return res.json();
}

// PUBLIC_INTERFACE
export async function getNotes() {
  /** Fetch list of notes, falling back to localStorage when backend not reachable. */
  if (await checkReachable()) {
    return apiFetch('/notes', { method: 'GET' });
  }
  return readLocal().sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
}

// PUBLIC_INTERFACE
export async function getNote(id) {
  /** Fetch a single note by id, with fallback to localStorage. */
  if (await checkReachable()) {
    return apiFetch(`/notes/${encodeURIComponent(id)}`, { method: 'GET' });
  }
  const all = readLocal();
  return all.find(n => String(n.id) === String(id)) || null;
}

// PUBLIC_INTERFACE
export async function createNote(data) {
  /** Create a note. When offline, write to localStorage with generated id. */
  const payload = {
    title: (data.title || '').trim(),
    content: (data.content || '').trim(),
    createdAt: nowISO(),
    updatedAt: nowISO(),
  };
  if (await checkReachable()) {
    return apiFetch('/notes', { method: 'POST', body: JSON.stringify(payload) });
  }
  const items = readLocal();
  const id = Date.now().toString(36);
  const newItem = { id, ...payload };
  items.unshift(newItem);
  writeLocal(items);
  return newItem;
}

// PUBLIC_INTERFACE
export async function updateNote(id, data) {
  /** Update a note. When offline, update in localStorage if exists. */
  const payload = {
    title: (data.title || '').trim(),
    content: (data.content || '').trim(),
    updatedAt: nowISO(),
  };
  if (await checkReachable()) {
    return apiFetch(`/notes/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(payload) });
  }
  const items = readLocal();
  const idx = items.findIndex(n => String(n.id) === String(id));
  if (idx >= 0) {
    items[idx] = { ...items[idx], ...payload };
    writeLocal(items);
    return items[idx];
  }
  // if missing, create it optimistically
  const newItem = { id, ...payload, createdAt: nowISO() };
  items.unshift(newItem);
  writeLocal(items);
  return newItem;
}

// PUBLIC_INTERFACE
export async function deleteNote(id) {
  /** Delete a note. When offline, delete from localStorage. */
  if (await checkReachable()) {
    await apiFetch(`/notes/${encodeURIComponent(id)}`, { method: 'DELETE' });
    return true;
  }
  const items = readLocal();
  const next = items.filter(n => String(n.id) !== String(id));
  writeLocal(next);
  return true;
}
