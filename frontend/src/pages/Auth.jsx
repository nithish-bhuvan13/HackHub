import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { ArrowLeft, Mail, Lock, User, Eye, EyeOff, Github, Google } from '../components/Icons.jsx';
import styles from './Auth.module.css';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const API_BASE = 'http://localhost:8080/api/auth';

function Field({ id, label, icon, error, children }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <div className={`${styles.input} ${error ? styles.bad : ''}`}>
        <span className={styles.lead}>{icon}</span>
        {children}
      </div>
      {error && <p className={styles.error} role="alert">{error}</p>}
    </div>
  );
}

export default function Auth({ mode }) {
  const isLogin = mode === 'login';
  const { login } = useAuth();
  const navigate = useNavigate();
  const from = useLocation().state?.from || '/';
  const [v, setV] = useState({ name: '', email: '', password: '', role: 'participant', remember: false, terms: false });
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }); setErrors({ ...errors, [k]: '' }); };

  const finish = (user) => { login(user); navigate(from, { replace: true }); };

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!isLogin && v.name.trim().length < 2) err.name = 'Enter your full name.';
    if (!EMAIL.test(v.email)) err.email = 'Enter a valid email address.';
    if (v.password.length < 8) err.password = 'Use at least 8 characters.';
    if (!isLogin && !v.terms) err.terms = 'Accept the terms to continue.';
    setErrors(err);
    if (Object.keys(err).length) return;

    setBusy(true);
    try {
      const url = isLogin ? `${API_BASE}/login` : `${API_BASE}/register`;
      const body = isLogin
        ? { email: v.email, password: v.password }
        : { name: v.name.trim(), email: v.email, password: v.password, role: v.role.toUpperCase() };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        let message = isLogin ? 'Invalid email or password.' : 'Could not create account.';
        try {
          const data = await res.json();
          message = data.message || data.error || message;
        } catch {
          // response wasn't JSON — keep the default message
        }
        setErrors({ form: message });
        setBusy(false);
        return;
      }

      const data = await res.json();
      finish({
        name: data.name || (isLogin ? data.email : v.name.trim()),
        email: data.email || v.email,
        role: data.role || v.role,
        token: data.token,
      });
    } catch (err) {
      setErrors({ form: 'Could not reach the server. Is the backend running?' });
      setBusy(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.stage}>
        <Link to="/" className={styles.back} aria-label="Back to home"><ArrowLeft size={32} strokeWidth={1.5} /></Link>

        <section className={styles.left}>
          <p className={styles.eyebrow}>{['HACKATHONS', '/', 'TEAMS', '/', 'IDEAS', '/', 'IMPACT'].map((w, i) => <span key={i}>{w}</span>)}</p>
          <h1 className={styles.headline}>
            <span>Build together</span>
            <span>at <em>hackathons</em>.</span>
          </h1>
          <i className={styles.rule} />
          <img className={styles.photo} src="/images/auth-photo.png" alt="" />
        </section>

        <section className={styles.right}>
          <Link to="/" className={styles.logo} aria-label="HackHub home">
            <img src="/images/logo.png" alt="" width="62" height="62" /><span>HackHub</span>
          </Link>

          <div className={styles.tabs} role="tablist" aria-label="Account">
            <Link to="/login" role="tab" aria-selected={isLogin} className={isLogin ? styles.on : ''} state={{ from }}>Log in</Link>
            <Link to="/signup" role="tab" aria-selected={!isLogin} className={!isLogin ? styles.on : ''} state={{ from }}>Sign up</Link>
          </div>

          <h2 className={styles.title}>{isLogin ? 'Welcome back!' : 'Join HackHub!'}</h2>

          <form onSubmit={submit} noValidate>
            {!isLogin && (
              <Field id="name" label="Full name" icon={<User size={20} />} error={errors.name}>
                <input id="name" type="text" autoComplete="name" placeholder="Your name" value={v.name} onChange={set('name')} />
              </Field>
            )}
            <Field id="email" label="Email address" icon={<Mail size={20} />} error={errors.email}>
              <input id="email" type="email" autoComplete="email" placeholder="you@example.com" value={v.email} onChange={set('email')} />
            </Field>
            <Field id="password" label="Password" icon={<Lock size={20} />} error={errors.password}>
              <input id="password" type={show ? 'text' : 'password'} autoComplete={isLogin ? 'current-password' : 'new-password'} placeholder={isLogin ? 'Enter your password' : 'Create a password'} value={v.password} onChange={set('password')} />
              <button type="button" className={styles.eye} onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>
                {show ? <Eye size={20} /> : <EyeOff size={20} />}
              </button>
            </Field>

            {!isLogin && (
              <fieldset className={styles.role}>
                <legend>Join as</legend>
                {['participant', 'organizer'].map((r) => (
                  <label key={r} className={v.role === r ? styles.picked : ''}>
                    <input type="radio" name="role" value={r} checked={v.role === r} onChange={set('role')} />
                    {r === 'participant' ? 'Participant' : 'Organizer'}
                  </label>
                ))}
              </fieldset>
            )}

            {isLogin ? (
              <div className={styles.row}>
                <label className={styles.check}><input type="checkbox" checked={v.remember} onChange={set('remember')} /><i />Remember me</label>
                <Link to="/forgot-password" className={styles.forgot}>Forgot password?</Link>
              </div>
            ) : (
              <div className={styles.terms}>
                <label className={styles.check}>
                  <input type="checkbox" checked={v.terms} onChange={set('terms')} /><i />
                  <span>I agree to the <Link to="/terms">Terms and Conditions</Link></span>
                </label>
                {errors.terms && <p className={styles.error} role="alert">{errors.terms}</p>}
              </div>
            )}

            {errors.form && <p className={styles.error} role="alert">{errors.form}</p>}

            <button type="submit" className={styles.submit} disabled={busy}>{busy ? 'Please wait…' : isLogin ? 'Log in' : 'Create account'}</button>
          </form>

          <p className={styles.or}><span>Or continue with</span></p>
          <div className={styles.social}>
            <button type="button" onClick={() => finish({ name: 'GitHub user', email: '', role: v.role })}><Github size={24} />GitHub</button>
            <button type="button" onClick={() => finish({ name: 'Google user', email: '', role: v.role })}><Google size={22} />Google</button>
          </div>
        </section>
      </div>
    </div>
  );
}
