/**
 * API base URL — automatically switches between:
 * - Local dev: http://localhost:3001  (when VITE_API_URL is set)
 * - Vercel production: /api  (relative path, handled by vercel.json rewrites)
 */
export const API_BASE = import.meta.env.VITE_API_URL || '/api';
