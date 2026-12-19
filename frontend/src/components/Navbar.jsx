import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import styles from './Navbar.module.css';

const links = [
  { to: '/#explore', label: 'Explore' },
  { to: '/organize', label: 'Organize Hackathon' },
  { to: '/about', label: 'About us' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  return (
    <header className={styles.nav}>
      <Link to="/" className={styles.brand} aria-label="HackHub home">
        <img src="/images/logo.png" alt="" width="76" height="76" />
        <span>HackHub</span>
      </Link>

      <nav id="main-menu" className={`${styles.links} ${open ? styles.open : ''}`} aria-label="Main">
        {links.map((l) => (
          <NavLink key={l.label} to={l.to} onClick={() => setOpen(false)}>{l.label}</NavLink>
        ))}
      </nav>

      <div className={styles.actions}>
        {user ? (
          <>
            <button className={styles.login} onClick={logout}>Log out</button>
            <span className={`${styles.signup} ${styles.who}`} title={user.name}>{user.name.split(' ')[0]}</span>
          </>
        ) : (
          <>
            <Link to="/login" className={styles.login}>Log in</Link>
            <Link to="/signup" className={styles.signup}>Sign Up</Link>
          </>
        )}
        <button className={styles.burger} aria-label="Menu" aria-expanded={open} aria-controls="main-menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
