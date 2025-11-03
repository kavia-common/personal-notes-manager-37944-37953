export function getApiBaseUrl() {
  // Priority: REACT_APP_API_BASE, REACT_APP_BACKEND_URL, same-origin
  const envBase =
    process.env.REACT_APP_API_BASE ||
    process.env.REACT_APP_BACKEND_URL ||
    '';

  // Normalize: if provided, strip trailing slash
  const normalized = envBase.replace(/\/+$/, '');

  // Same-origin fallback (empty string means fetch('/api/...') hits same origin)
  return normalized;
}
