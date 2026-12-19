import { useEffect, useState } from 'react';
import Hero from '../components/Hero.jsx';
import EventCard from '../components/EventCard.jsx';
import { Search, Chevron } from '../components/Icons.jsx';
import { fetchEvents, mockEvents } from '../api/events.js';
import styles from './Home.module.css';

export default function Home() {
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('soonest');

  const [list, setList] = useState([]);
  const [state, setState] = useState('loading'); // loading | ready | offline

  useEffect(() => {
    const ctrl = new AbortController();
    setState('loading');
    const t = setTimeout(async () => {
      try {
        setList(await fetchEvents({ keyword: q, sort }, ctrl.signal));
        setState('ready');
      } catch (err) {
        if (err.name === 'AbortError') return;
        setList(mockEvents({ keyword: q, sort }));   // offline/dev fallback
        setState('offline');
      }
    }, q ? 300 : 0);
    return () => { clearTimeout(t); ctrl.abort(); };
  }, [q, sort]);

  return (
    <>
      <Hero />
      <section id="explore" className={styles.explore}>
        <div className={styles.head}>
          <h1>Find a hackathon</h1>
          <div className={styles.controls}>
            <label className={styles.search}>
              <Search size={19} />
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, organizer or city..." aria-label="Search hackathons" />
            </label>
            <label className={styles.sort}>
              <span>Sort by</span>
              <span className={styles.select}>
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="soonest">Soonest</option>
                  <option value="popular">Most registered</option>
                  <option value="az">A to Z</option>
                </select>
                <Chevron size={16} />
              </span>
            </label>
          </div>
        </div>

        {state === 'loading' && !list.length ? (
          <p className={styles.empty} role="status">Loading hackathons…</p>
        ) : list.length ? (
          <>
            {state === 'offline' && <p className={styles.empty} role="status">Can’t reach the server. Showing sample events.</p>}
            <div className={styles.grid}>{list.map((e) => <EventCard key={e.id ?? e.slug} event={e} />)}</div>
          </>
        ) : (
          <p className={styles.empty}>No events found!</p>
        )}
      </section>
    </>
  );
}
