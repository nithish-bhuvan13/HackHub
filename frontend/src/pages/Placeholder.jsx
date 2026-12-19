import { Link, useParams } from 'react-router-dom';

export default function Placeholder({ title }) {
  const { slug } = useParams();
  return (
    <section style={{ minHeight: '60vh', display: 'grid', placeContent: 'center', gap: 16, textAlign: 'center', padding: 24 }}>
      <h1 style={{ margin: 0, fontSize: 48, fontWeight: 700, letterSpacing: '-0.03em' }}>{title}{slug ? `: ${slug}` : ''}</h1>
      <p style={{ margin: 0, color: 'var(--muted)' }}>This page is built in a later step.</p>
      <Link to="/" style={{ textDecoration: 'underline', textUnderlineOffset: 6 }}>Back to home</Link>
    </section>
  );
}
