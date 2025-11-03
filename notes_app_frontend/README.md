# Notes App Frontend (Ocean Professional)

A lightweight React app for creating, viewing, editing, and deleting personal notes. It applies the Ocean Professional theme and supports a REST backend with localStorage fallback.

## Features
- Notes list with search/filter
- Create, edit, and delete notes (with confirmation)
- Optimistic UI for delete
- API auto-configuration via env variables
- Fallback to localStorage when backend is not reachable
- Modern Ocean Professional theme (blue primary, amber accents)

## Environment Variables
API base URL detection priority:
1. `REACT_APP_API_BASE`
2. `REACT_APP_BACKEND_URL`
3. Fallback: same-origin ('')

Example `.env`:
```
REACT_APP_API_BASE=https://your-backend.example.com
```

No new environment variables are required beyond the existing ones.

## Development
- `npm start` — start dev server
- `npm test` — run tests
- `npm run build` — production build

## Routes
- `/` — Notes list
- `/notes/new` — Create note
- `/notes/:id` — Edit note

## Backend API (expected)
- `GET /notes` — list notes
- `GET /notes/:id` — get note
- `POST /notes` — create note
- `PUT /notes/:id` — update note
- `DELETE /notes/:id` — delete note
- Optional `GET /health` for reachability probe

If the API is not reachable, the app displays a banner and uses localStorage for demo mode so the preview remains interactive.

## Theming
Styles are defined in `src/styles/theme.css` with CSS variables for easy customization, using subtle gradients, rounded corners, and smooth transitions as per the Ocean Professional style guide.
