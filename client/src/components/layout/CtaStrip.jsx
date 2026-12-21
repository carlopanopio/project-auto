import styles from './CtaStrip.module.css';

/** A one-line booking prompt placed between sections, so visitors don't have to hunt for the calendar. */
export default function CtaStrip({ text = 'Want this for your business?' }) {
  function goToContact(e) {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <aside className={styles.strip} aria-label="Book a call">
      <div className={`container ${styles.inner}`}>
        <p className={styles.text}>{text}</p>
        <a className="btn btn-primary" href="#contact" onClick={goToContact}>
          Book a free 30-min call
        </a>
      </div>
    </aside>
  );
}
