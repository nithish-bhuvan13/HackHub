import { useState } from 'react';
import styles from './Hero.module.css';

/* Drop your video at /public/videos/hero.mp4 (and optionally hero.webm).
   The still image stays as the poster and as the fallback if no video loads. */
export default function Hero() {
  const [playing, setPlaying] = useState(false);
  return (
    <section className={styles.hero} aria-label="HackHub hero">
      <img className={styles.still} src="/images/hero.jpg" alt="" />
      <video
        className={`${styles.video} ${playing ? styles.on : ''}`}
        poster="/images/hero.jpg"
        autoPlay muted loop playsInline preload="auto"
        onPlaying={() => setPlaying(true)}
        onError={() => setPlaying(false)}
      >
        <source src="/videos/hero.webm" type="video/webm" />
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
    </section>
  );
}
