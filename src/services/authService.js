// Future admin auth stub — there is NO auth backend in this demo.
// Do not treat this as real login security. Wire these to a real
// backend (with server-side sessions/JWT) before any admin use.
export const authService = {
  isConfigured: () => Boolean(import.meta.env.VITE_API_URL),
  async login() { throw new Error('Admin login is not connected yet — demo only.'); },
  async logout() { return true; },
  getCurrentUser() { return null; },
};
export default authService;
