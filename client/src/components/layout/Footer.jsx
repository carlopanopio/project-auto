import { LogoMark } from './Navbar.jsx';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.logo}>
          <LogoMark />
          AutomationHub
        </span>
        <p className={styles.copy}>© {year} AutomationHub.ph · Built for the future of work.</p>
        <div className={styles.actions}>
          <a className={styles.email} href="mailto:hello@automationhub.ph">hello@automationhub.ph</a>
          <a
            className="btn btn-primary"
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          >
            Book a free call
          </a>
        </div>
      </div>
    </footer>
  );
}
