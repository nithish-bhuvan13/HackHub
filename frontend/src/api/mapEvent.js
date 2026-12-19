const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const ICONS = ['clock', 'waves', 'bolt', 'leaf', 'brain', 'cube'];
const COLORS = ['#e0a95c', '#2a93c9', '#8a3fe0', '#6aae1e', '#7a3fd0', '#5a8a80'];

/* Parse "YYYY-MM-DD" by its parts so a timezone offset can never shift the day. */
const ymd = (s) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s ?? '').trim());
  return m ? { y: +m[1], m: +m[2], d: +m[3] } : null;
};

export function formatDateLabel(start, end) {
  const a = ymd(start); const b = ymd(end) || a;
  if (!a) return '';
  const mon = (x) => MONTHS[x.m - 1];
  if (a.y !== b.y) return `${a.d} ${mon(a)} ${a.y} – ${b.d} ${mon(b)} ${b.y}`;
  if (a.m !== b.m) return `${a.d} ${mon(a)} – ${b.d} ${mon(b)} ${b.y}`;
  return `${a.d} – ${b.d} ${mon(b)} ${b.y}`;
}

export const formatLongDate = (s) => { const a = ymd(s); return a ? `${a.d} ${LONG[a.m - 1]} ${a.y}` : ''; };

const parseDeadline = (s) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?/.exec(String(s ?? '').trim().replace(' ', 'T'));
  return m ? new Date(+m[1], +m[2] - 1, +m[3], +(m[4] ?? 23), +(m[5] ?? 59), +(m[6] ?? 59)) : null;
};

export function daysLeftLabel(deadline, status, now = new Date()) {
  if (status === 'CLOSED') return 'Closed';
  const dl = parseDeadline(deadline);
  if (!dl) return '';
  if (dl < now) return 'Closed';
  const day = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const n = Math.round((day(dl) - day(now)) / 86400000);
  if (n <= 0) return 'Ends today';
  return n === 1 ? '1 day left' : `${n} days left`;
}

const hash = (s) => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

const toList = (v) => {
  if (Array.isArray(v)) return v.map((x) => String(x).trim()).filter(Boolean);
  const t = typeof v === 'string' ? v.trim() : '';
  return t ? [t] : [];
};

export function mapEventFromApi(r, now = new Date()) {
  const closedByApi = String(r.registrationStatus || '').toUpperCase() === 'CLOSED';
  const left = daysLeftLabel(r.registrationDeadline, closedByApi ? 'CLOSED' : 'OPEN', now);
  const closed = closedByApi || left === 'Closed';
  const title = r.eventName || 'Untitled event';
  const organizer = (r.organizerName || '').trim() || 'Unknown Organizer';
  const h = hash(organizer);
  const location = r.location || '';
  return {
    id: r.id,
    slug: String(r.id),
    title,
    organizer,
    icon: ICONS[h % ICONS.length],            // fallback organizer logo until the backend sends one
    color: COLORS[h % COLORS.length],
    start: r.startDate, end: r.endDate,
    dateLabel: formatDateLabel(r.startDate, r.endDate),
    when: formatLongDate(r.startDate),
    location, venue: location,
    mode: /online|virtual/i.test(location) ? 'online' : 'offline',
    registered: Number.isFinite(r.registers) ? r.registers : 0,
    status: closed ? 'Closed' : 'Open',
    closed,
    daysLeft: closed ? 'Closed' : left,
    deadlineLabel: closed ? 'Registration closed' : left === 'Ends today' ? 'Ends today' : left.replace(' left', ' to deadline'),
    tags: Array.isArray(r.tags) ? r.tags.filter(Boolean) : [],
    chips: Array.isArray(r.tags) ? r.tags.filter(Boolean).slice(0, 4) : [],
    prize: r.prizePool ? String(r.prizePool) : '',
    about: r.description || '',
    eligibility: toList(r.eligibility),
    challenge: [], session: [], submit: [],   // not provided by the backend yet; sections hide when empty
    poster: { img: r.imgUrl || null, lines: [title], size: 26, api: true },
  };
}
