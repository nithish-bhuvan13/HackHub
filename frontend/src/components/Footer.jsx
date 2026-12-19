import { Link } from 'react-router-dom';
import { Arrow } from './Icons.jsx';
import styles from './Footer.module.css';

const links = [
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/terms', label: 'Terms and Conditions' },
];
const dots = Array.from({ length: 24 }, (_, i) => ({ c: i % 8, r: Math.floor(i / 8) }));

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.dots} aria-hidden="true">
        {dots.map((d) => <i key={`${d.c}-${d.r}`} style={{ left: `${4.58 + d.c * 12.74}%`, top: `${15.5 + d.r * 33.8}%` }} />)}
      </div>
      <div className={styles.brand}>
        <p className={styles.word}>HackHub</p>
        <p className={styles.tagline}>Your next big thing starts here.</p>
      </div>
      <nav className={styles.links} aria-label="Footer">
        {links.map((l) => (
          <Link key={l.to} to={l.to}>{l.label}<Arrow size={32} strokeWidth={1.7} /></Link>
        ))}
      </nav>
    </footer>
  );
}
