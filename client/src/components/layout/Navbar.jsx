import { useState, useEffect, useRef } from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Live demos', href: '#demos' },
  { label: 'Process', href: '#process' },
  { label: 'Experience', href: '#experience' },
  { label: 'Credentials', href: '#certifications' },
];

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4"/>
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>
    </svg>
  );
}

export function LogoMark() {
  return (
    <svg className={styles.logoMark} viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="5" cy="11" r="3" fill="var(--color-accent)"/>
      <circle cx="17" cy="5" r="2.2" stroke="currentColor" strokeWidth="1.6"/>
      <circle cx="17" cy="17" r="2.2" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M7.6 9.6 14.8 5.9M7.6 12.4l7.2 3.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const headerRef = useRef(null);
  const { theme, toggle } = useTheme();

  // Highlight the section in view
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const ids = NAV_LINKS.map((l) => l.href);
    const targets = ids.map((id) => document.querySelector(id)).filter(Boolean);
    if (!targets.length) return undefined;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(`#${entry.target.id}`);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    const mq = window.matchMedia('(min-width: 961px)');
    const onChange = (e) => { if (e.matches) setMenuOpen(false); };
    // Close on a tap outside the header, or once the page scrolls a little
    const onPointer = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setMenuOpen(false);
    };
    const startY = window.scrollY;
    const onScroll = () => { if (Math.abs(window.scrollY - startY) > 40) setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    window.addEventListener('scroll', onScroll, { passive: true });
    mq.addEventListener('change', onChange);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
      window.removeEventListener('scroll', onScroll);
      mq.removeEventListener('change', onChange);
    };
  }, [menuOpen]);

  function scrollTo(href) {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // Keep the address shareable (e.g. /#portfolio) without a jump
    if (window.history?.replaceState) window.history.replaceState(null, '', href);
  }

  return (
    <header ref={headerRef} className={`${styles.nav} ${scrolled ? styles.navScrolled : ''} ${menuOpen ? styles.navOpen : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a className={styles.logo} href="/" aria-label="AutomationHub">
          <LogoMark />
          AutomationHub
        </a>

        <nav id="nav-links" className={styles.links} aria-label="Sections">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={active === link.href ? styles.linkActive : undefined}
              aria-current={active === link.href ? 'true' : undefined}
              onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className={`btn btn-primary ${styles.menuCta}`}
            onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
          >
            Book a free call
          </a>
        </nav>

        <div className={styles.right}>
          <button
            type="button"
            className="icon-btn"
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button type="button" className={`btn btn-primary ${styles.cta}`} aria-label="Book a free call" onClick={() => scrollTo('#contact')}>
            <span className={styles.ctaLong}>Book a free call</span>
            <span className={styles.ctaShort} aria-hidden="true">Book</span>
          </button>
          <button
            type="button"
            className={`icon-btn ${styles.menuBtn}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="nav-links"
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
