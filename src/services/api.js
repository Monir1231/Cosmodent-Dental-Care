// Base API wrapper for a future backend. No backend is connected in
// this demo, and nothing calls this on page load. Set VITE_API_URL
// in client/.env when a real API exists.
const API_URL = import.meta.env.VITE_API_URL || '';
export async function apiFetch(path, options = {}) {
  if (!API_URL) throw new Error('API is not configured yet (set VITE_API_URL).');
  const res = await fetch(`${API_URL}${path}`, { headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }, ...options });
  if (!res.ok) throw new Error(`API request failed: ${res.status}`);
  return res.json();
}
export default apiFetch;
