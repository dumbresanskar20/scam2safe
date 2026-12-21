// Vite and Vercel proxy /api by default. Support standalone clients as well.
export const API_BASE = (import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE || "").replace(/\/+$/, "");
