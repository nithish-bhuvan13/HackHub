export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8080').replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(message, status) { super(message); this.status = status; }
}

/* Public GETs under /api/home/** need no Authorization header, so none is sent. */
export async function apiGet(path, { params, signal } = {}) {
  const qs = params ? new URLSearchParams(params).toString() : '';
  let res;
  try {
    res = await fetch(`${API_URL}${path}${qs ? `?${qs}` : ''}`, { headers: { Accept: 'application/json' }, signal });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new ApiError('Network error', 0);
  }
  if (!res.ok) throw new ApiError(`Request failed (${res.status})`, res.status);
  return res.json();
}
