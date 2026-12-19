import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { fetchEvent, mockEvent } from '../api/events.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Pin, Calendar, Arrow, Check, Globe, Code, Flag } from '../components/Icons.jsx';
import styles from './EventPage.module.css';

const Bullets = ({ items }) => <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>;

function Banner({ e }) {
  if (e.banner) return <img className={styles.bannerImg} src={e.banner} alt={`${e.title} banner`} />;
  return (
    <div className={styles.bannerGen}>
      {e.poster.img && <img src={e.poster.img} alt="" />}
      <div><h2>{e.title}</h2><p>{e.organizer}</p></div>
    </div>
  );
}

export default function EventPage() {
  const { slug } = useParams();
  const [e, setE] = useState(null);
  const [fail, setFail] = useState('');   // '' | 'missing' | 'offline'
  const { user, registered, toggleRegistration } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true); setFail(''); setE(null);
    fetchEvent(slug, ctrl.signal)
      .then((ev) => { setE(ev); setLoading(false); })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        const local = err.status === 0 ? mockEvent(slug) : null;   // offline/dev fallback
        if (local) setE(local); else setFail(err.status === 0 ? 'offline' : 'missing');
        setLoading(false);
      });
    return () => ctrl.abort();
  }, [slug]);

  if (fail) {
    return (
      <section className={styles.missing}>
        <h1>{fail === 'offline' ? 'Can’t reach the server' : 'Hackathon not found'}</h1>
        <p>{fail === 'offline' ? 'Check that the backend is running and try again.' : 'This link may be old or mistyped.'}</p>
        <Link to="/#explore">Browse hackathons</Link>
      </section>
    );
  }
  if (!e) {
    return (
      <article className={styles.page} aria-busy="true">
        <div className={`${styles.skel} ${styles.skelBanner}`} />
        <div className={styles.body}>
          <div className={styles.main}><div className={styles.skelHead} aria-hidden="true"><i style={{ width: '88%' }} /><i style={{ width: '52%' }} /><b><i /><i /></b></div></div>
        </div>
      </article>
    );
  }

  const key = String(e.id ?? e.slug);
  const joined = registered.includes(key);
  const join = () => { if (e.closed) return; if (user) toggleRegistration(key); else navigate('/login', { state: { from: pathname } }); };
  const chips = e.chips || ['Beginner-friendly', ...e.tags].slice(0, 3);

  return (
    <article className={styles.page} aria-busy={loading}>
      {loading ? <div className={`${styles.skel} ${styles.skelBanner}`} /> : <Banner e={e} />}

      <div className={styles.body}>
        <div className={styles.main}>
          {loading ? (
            <div className={styles.skelHead} aria-hidden="true">
              <i style={{ width: '88%' }} /><i style={{ width: '52%' }} /><b><i /><i /></b>
            </div>
          ) : (
            <header className={styles.head}>
              <h1>{e.headline || e.title}</h1>
              <p className={styles.meta}>
                <span><Pin size={17} strokeWidth={2} />{e.venue}</span>
                <span><Calendar size={17} strokeWidth={2} />{e.when}</span>
              </p>
            </header>
          )}

          <div className={styles.sections}>
            {e.about && <section><h2>About {e.aboutTitle || e.title}</h2>{e.about.split(/\n{2,}/).map((t) => <p key={t}>{t}</p>)}</section>}
            {e.challenge?.length > 0 && <section><h2>The Challenge</h2>{e.challenge.map((t) => <p key={t}>{t}</p>)}</section>}
            {e.session?.length > 0 && <section><h2>Build Session</h2><Bullets items={e.session} /></section>}
            {e.submit?.length > 0 && <section><h2>What to Submit</h2><Bullets items={e.submit} /></section>}
          </div>
        </div>

        <aside className={styles.side}>
          <div className={styles.card}>
            <span className={styles.deadline}><i />{e.deadlineLabel || e.daysLeft.replace(' left', ' to deadline')}</span>
            <div className={styles.facts}>
              {e.prize ? <span><strong>{e.prize}</strong> Prize pool</span> : <span />}
              <span className={styles.mode}><Globe size={20} strokeWidth={1.6} />{e.mode}</span>
            </div>
            {chips.length > 0 && <ul className={styles.chips}>{chips.map((c) => <li key={c}><Code size={11} strokeWidth={2} />{c}</li>)}</ul>}
            <button className={`${styles.join} ${joined ? styles.joined : ''}`} onClick={join} aria-pressed={joined} disabled={e.closed}>
              {e.closed ? 'Registration closed' : joined ? <>Registered <Check size={24} /></> : <>Join Hackathon <Arrow size={24} /></>}
            </button>
          </div>

          <div className={`${styles.card} ${styles.elig}`}>
            <h2>Eligibility</h2>
            {e.eligibility.length > 0 && <ul>{e.eligibility.map((t) => <li key={t}>{t}</li>)}</ul>}
            <p>Questions? <a href={`mailto:organizer@hackhub.example?subject=${encodeURIComponent(e.title)}`}>contact Organizer</a></p>
          </div>
          <a className={styles.report} href={`mailto:support@hackhub.example?subject=${encodeURIComponent('Issue: ' + e.title)}`}><Flag size={14} />report an issue?</a>
        </aside>
      </div>
    </article>
  );
}
