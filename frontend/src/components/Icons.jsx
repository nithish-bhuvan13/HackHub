const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };
const I = ({ size = 18, children, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...S} {...p}>{children}</svg>
);
export const Calendar = (p) => <I {...p}><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></I>;
export const Pin = (p) => <I {...p}><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></I>;
export const Users = (p) => <I {...p}><circle cx="9" cy="8" r="3.4"/><path d="M2.8 20c.4-3.5 3-5.5 6.2-5.5s5.8 2 6.2 5.5"/><path d="M15.5 4.8a3.3 3.3 0 0 1 0 6.4M18 14.8c1.9.7 3 2.4 3.2 5.2"/></I>;
export const Bookmark = ({ filled, ...p }) => <I {...p} fill={filled ? 'currentColor' : 'none'}><path d="M6.5 3.5h11v17L12 16.5l-5.5 4z"/></I>;
export const Arrow = (p) => <I {...p}><path d="M5 12h14M13 6l6 6-6 6"/></I>;
export const Search = (p) => <I {...p}><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></I>;
export const Chevron = (p) => <I {...p}><path d="m6 9 6 6 6-6"/></I>;
export const Moon = (p) => <I {...p}><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></I>;

const glyph = {
  clock: <><circle cx="12" cy="12" r="6.5"/><path d="M12 8.5V12l2.5 1.5"/></>,
  waves: <><path d="M5 9c2-2 3.5-2 5.5 0s3.5 2 5.5 0 2-1.5 3-1.5M5 13c2-2 3.5-2 5.5 0s3.5 2 5.5 0 2-1.5 3-1.5M5 17c2-2 3.5-2 5.5 0s3.5 2 5.5 0 2-1.5 3-1.5"/></>,
  bolt: <path d="M13 4 6.5 13.2H12L11 20l6.5-9.2H12z"/>,
  leaf: <><path d="M6 18C6 10 11 6 19 6c0 8-4 13-12 13"/><path d="M6 18c3-4 6-6.5 9-8"/></>,
  brain: <><path d="M9 5.5a3 3 0 0 0-3 3 3 3 0 0 0-1.5 5A3 3 0 0 0 9 18.5V5.5zM15 5.5a3 3 0 0 1 3 3 3 3 0 0 1 1.5 5 3 3 0 0 1-4.5 5V5.5z"/><path d="M9 11h-2M15 11h2"/></>,
  cube: <><path d="m12 3.5 7.5 4.2v8.6L12 20.5l-7.5-4.2V7.7z"/><path d="m4.5 7.7 7.5 4.2 7.5-4.2M12 12v8.5"/></>,
};
export const OrgIcon = ({ name, color }) => (
  <span className="org-icon" style={{ background: color }} aria-hidden="true">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{glyph[name]}</svg>
  </span>
);

export const Mail = (p) => <I {...p}><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m4 7.5 8 6 8-6"/></I>;
export const Lock = (p) => <I {...p}><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></I>;
export const User = (p) => <I {...p}><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c.6-3.8 3.7-6 7.5-6s6.9 2.2 7.5 6"/></I>;
export const Eye = (p) => <I {...p}><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></I>;
export const EyeOff = (p) => <I {...p}><path d="M3 3l18 18M10.6 5.7A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-3.2 3.9M6.6 7.1A16 16 0 0 0 2.5 12S6 18.5 12 18.5c1.5 0 2.8-.4 4-1M9.9 9.9a3 3 0 0 0 4.2 4.2"/></I>;
export const ArrowLeft = (p) => <I {...p}><path d="M19 12H5M11 6l-6 6 6 6"/></I>;
export const Check = (p) => <I {...p}><path d="m5 12.5 4.5 4.5L19 7.5"/></I>;
export const Flag = (p) => <I {...p}><path d="M5 21V4.5M5 5c4-2 6.5 2 11 0v8c-4.5 2-7-2-11 0"/></I>;
export const Globe = (p) => <I {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9S14.6 18.4 12 21c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/></I>;
export const Code = (p) => <I {...p}><path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5"/></I>;
export const Github = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.580.1.790-.250.79-.560v-2c-3.2.700-3.87-1.37-3.87-1.37-.520-1.33-1.28-1.69-1.28-1.69-1.04-.710.08-.700.08-.700 1.15.080 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.960.1-.740.4-1.25.730-1.54-2.55-.290-5.24-1.28-5.24-5.69 0-1.26.450-2.28 1.18-3.09-.120-.290-.510-1.46.110-3.04 0 0 .970-.310 3.17 1.18a10.9 10.9 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.630 1.58.230 2.75.110 3.04.740.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.67.410.36.780 1.06.780 2.14v3.17c0 .310.21.670.8.560A11.5 11.5 0 0 0 12 .5z"/></svg>
);
export const Google = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.150-3.09-.380-4.55H24v9.02h12.94c-.580 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
);
