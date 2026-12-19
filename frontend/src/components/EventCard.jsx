import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Pin, Users, Bookmark, Arrow, Moon, OrgIcon } from './Icons.jsx';
import styles from './EventCard.module.css';

function Poster({ p, title }) {
  const [broken, setBroken] = useState(false);
  const hasImg = p.img && !broken;
  if (p.api && hasImg) {
    // Backend poster images are used as-is, with no text overlay.
    return <div className={styles.poster}><img src={p.img} alt={title} loading="lazy" onError={() => setBroken(true)} /></div>;
  }
  return (
    <div className={styles.poster} style={hasImg ? undefined : { background: 'linear-gradient(160deg,#1c2430,#0b0d10 70%)' }}>
      {hasImg && <img src={p.img} alt="" loading="lazy" onError={() => setBroken(true)} />}
      <div className={styles.copy}>
        {p.moon && <Moon size={18} />}
        <p className={p.script ? styles.script : styles.title} style={{ fontSize: p.size }}>
          {p.lines.map((l) => <span key={l}>{l}</span>)}
        </p>
        {p.sub && <p className={styles.sub}>{p.sub.map((l) => <span key={l}>{l}</span>)}</p>}
      </div>
      {p.tag && <p className={styles.tag}>{[].concat(p.tag).map((l) => <span key={l}>{l}</span>)}</p>}
      <span className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{title}</span>
    </div>
  );
}

export default function EventCard({ event: e }) {
  const [saved, setSaved] = useState(false);
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <Poster p={e.poster} title={e.title} />
        <div className={styles.info}>
          <div className={styles.status}>
            <span className={styles.chip}>{e.status}</span>
            {e.daysLeft !== e.status && <span className={styles.left}>{e.daysLeft}</span>}
            <button className={styles.save} aria-pressed={saved} aria-label={saved ? `Remove ${e.title} from saved` : `Save ${e.title}`} onClick={() => setSaved(!saved)}>
              <Bookmark size={20} filled={saved} />
            </button>
          </div>
          <h3 className={styles.name}>{e.title}</h3>
          <div className={styles.org}><OrgIcon name={e.icon} color={e.color} /><span>{e.organizer}</span></div>
          <p className={styles.meta}><Calendar size={18} /><span>{e.dateLabel}</span></p>
          <p className={styles.meta}><Pin size={18} /><span>{e.location}</span></p>
          <ul className={styles.tags}>{e.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>
      <div className={styles.bottom}>
        <span className={styles.reg}><Users size={20} />{e.registered} registered</span>
        <Link to={`/events/${e.id ?? e.slug}`} className={styles.view}>View event <Arrow size={18} /></Link>
      </div>
    </article>
  );
}
