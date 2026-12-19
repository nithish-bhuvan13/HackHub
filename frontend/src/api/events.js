import { apiGet, ApiError } from './client.js';
import { mapEventFromApi } from './mapEvent.js';
import { events as mock } from '../data/events.js';

const SORTS = {
  soonest: { sortBy: 'startDate', direction: 'asc' },
  popular: { sortBy: 'registers', direction: 'desc' },
  az: { sortBy: 'eventName', direction: 'asc' },
};

/* Trim, drop empties, uppercase status, map the UI sort option. */
export function buildParams({ status, location, tag, keyword, sort } = {}) {
  const out = {};
  const put = (k, v) => { const t = typeof v === 'string' ? v.trim() : v; if (t) out[k] = t; };
  const st = String(status || '').trim().toUpperCase();
  if (st === 'OPEN' || st === 'CLOSED') out.status = st;
  put('location', location); put('tag', tag); put('keyword', keyword);
  Object.assign(out, SORTS[sort] || {});
  return out;
}

export async function fetchEvents(filters, signal) {
  const data = await apiGet('/api/home/events', { params: buildParams(filters), signal });
  return (Array.isArray(data) ? data : []).map((r) => mapEventFromApi(r));
}

export async function fetchEvent(id, signal) {
  return mapEventFromApi(await apiGet(`/api/home/event/${encodeURIComponent(id)}`, { signal }));
}

/* Offline/dev fallback only. Used when the backend is unreachable. */
export function mockEvents({ keyword, sort } = {}) {
  const s = (keyword || '').trim().toLowerCase();
  const list = mock.filter((e) => !e.hidden && (!s || [e.title, e.organizer, e.location].some((v) => v.toLowerCase().includes(s))));
  if (sort === 'popular') list.sort((a, b) => b.registered - a.registered);
  if (sort === 'az') list.sort((a, b) => a.title.localeCompare(b.title));
  return list;
}
export const mockEvent = (id) => mock.find((e) => e.slug === String(id));
export { ApiError };
