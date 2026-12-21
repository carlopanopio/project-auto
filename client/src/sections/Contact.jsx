import { useEffect, useState } from 'react';
import { useDocTheme } from '../hooks/useDocTheme.js';
import styles from './Contact.module.css';

const CALENDAR_URL = 'https://api.leadconnectorhq.com/widget/bookings/automationhubph-disc-call';

// After this long without the calendar loading, offer the booking page as a fallback
const SLOW_LOAD_MS = 8000;

export default function Contact() {
  const theme = useDocTheme();
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    if (loaded) return undefined;
    const timer = setTimeout(() => setSlow(true), SLOW_LOAD_MS);
    return () => clearTimeout(timer);
  }, [loaded]);

  return (
    <section id="contact" className={`section ${styles.contact}`} data-anchor>
      <div className={`layer ${styles.glow}`} data-speed="0.15" />
      <div className={`container ${styles.inner}`} data-split>
        <div className={styles.left}>
          <p className="eyebrow">Book a free call</p>
          <h2 className="h2">Let's map out your <span className="gradient-text">automation roadmap</span></h2>
          <p className={`lede ${styles.sub}`}>
            Pick a time that works for you. In 30 minutes we'll identify your biggest
            bottlenecks and walk through what's possible — no fluff, no lock-in.
          </p>
          <ul className={styles.meta}>
            <li>Free 30-minute call</li>
            <li>Fixed-price quotes</li>
          </ul>
          <p className={styles.email}>
            Prefer email? <a href="mailto:hello@automationhub.ph">hello@automationhub.ph</a>
          </p>
        </div>

        <div>
          <div className={styles.calendarWrapper} aria-busy={!loaded}>
            {!loaded && (
              <div className={styles.skeleton} aria-hidden="true">
                <p>Loading available times…</p>
                <i /><i /><i />
              </div>
            )}
            <iframe
              src={CALENDAR_URL}
              id="msgsndr-calendar"
              title="Book a free 30-minute call"
              scrolling="yes"
              onLoad={() => setLoaded(true)}
              className={`${styles.calendarFrame} ${theme === 'light' ? styles.light : ''}`}
            />
          </div>
          <p className={`${styles.fallback} ${slow && !loaded ? styles.fallbackSlow : ''}`} role={slow && !loaded ? 'status' : undefined}>
            {slow && !loaded ? 'The calendar is taking a while. ' : 'Calendar not showing? '}
            <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">Open the booking page</a>
          </p>
        </div>
      </div>
    </section>
  );
}
