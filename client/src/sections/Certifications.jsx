import { useEffect, useState } from 'react';
import { getCertifications } from '../lib/api.js';
import styles from './Certifications.module.css';

const PROVIDER_ACCENT = {
  Anthropic:   '#d97a4a',
  Google:      '#4285f4',
  Atlassian:   '#2f6fe0',
  GoHighLevel: '#f9a825',
  ISO:         '#7d8a96',
};

function ProviderIcon({ provider }) {
  if (provider === 'Anthropic') return (
    <svg width="22" height="22" viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <polygon points="13,3 23,21 3,21" fill="#d97a4a" opacity="0.85" />
    </svg>
  );
  if (provider === 'Google') return (
    <svg width="22" height="22" viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <path d="M22 13.5c0-.7-.06-1.36-.17-2H13v3.78h5.04a4.3 4.3 0 01-1.87 2.82v2.34h3.02C21.02 18.65 22 16.25 22 13.5z" fill="#4285f4"/>
      <path d="M13 23c2.52 0 4.64-.84 6.19-2.26l-3.02-2.34c-.84.56-1.91.9-3.17.9-2.44 0-4.5-1.64-5.24-3.85H4.66v2.41A9.5 9.5 0 0013 23z" fill="#34a853"/>
      <path d="M7.76 15.45A5.7 5.7 0 017.46 13.5c0-.68.12-1.34.3-1.95V9.14H4.66A9.5 9.5 0 003.5 13.5c0 1.53.37 2.98 1.16 4.26l3.1-2.31z" fill="#fbbc05"/>
      <path d="M13 7.7c1.38 0 2.61.47 3.58 1.4l2.68-2.68A9.47 9.47 0 0013 4a9.5 9.5 0 00-8.34 4.94l3.1 2.41C8.5 9.14 10.56 7.7 13 7.7z" fill="#ea4335"/>
    </svg>
  );
  if (provider === 'Atlassian') return (
    <svg width="22" height="22" viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <path d="M5.5 20.5C8.2 15 10.5 11 13 7c2.5 4 4.8 8 7.5 13.5H5.5z" stroke="#2f6fe0" strokeWidth="2" fill="none" strokeLinejoin="round"/>
      <path d="M8.5 15.5C10 13 11.5 11 13 9c1.5 2 3 4 4.5 6.5H8.5z" fill="#2f6fe0" opacity="0.5"/>
    </svg>
  );
  if (provider === 'GoHighLevel') return (
    <svg width="22" height="22" viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="18" height="18" rx="4" stroke="#f9a825" strokeWidth="2"/>
      <path d="M9.5 13L13 9.5L16.5 13L13 16.5Z" fill="#f9a825"/>
    </svg>
  );
  if (provider === 'ISO') return (
    <svg width="22" height="22" viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <rect x="4" y="9" width="18" height="8" rx="2" stroke="#7d8a96" strokeWidth="2"/>
      <line x1="9" y1="9" x2="9" y2="5" stroke="#7d8a96" strokeWidth="2" strokeLinecap="round"/>
      <line x1="17" y1="9" x2="17" y2="5" stroke="#7d8a96" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
  return (
    <svg width="22" height="22" viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <circle cx="13" cy="13" r="8" stroke="#94a3b8" strokeWidth="2"/>
    </svg>
  );
}

const FALLBACK = [
  { id: 1,  title: 'GoHighLevel Certified Specialist',    provider: 'GoHighLevel', issued_date: null },
  { id: 2,  title: 'Claude 101',                          provider: 'Anthropic',   issued_date: 'Apr 2026' },
  { id: 3,  title: 'Introduction to Claude Cowork',       provider: 'Anthropic',   issued_date: 'Apr 2026' },
  { id: 4,  title: 'Claude Code in Action',               provider: 'Anthropic',   issued_date: 'Apr 2026' },
  { id: 5,  title: 'Claude Code 101',                     provider: 'Anthropic',   issued_date: 'Apr 2026' },
  { id: 6,  title: 'Agile with Atlassian Jira',           provider: 'Atlassian',   issued_date: null },
  { id: 7,  title: 'Python Programming',                  provider: 'Google',      issued_date: null },
  { id: 8,  title: 'Git & GitHub',                        provider: 'Google',      issued_date: null },
  { id: 9,  title: 'AI Prototyping (Google AI Studio)',   provider: 'Google',      issued_date: null },
  { id: 10, title: 'ISO/IEC 27001 & ISO 9001 Compliant Development', provider: 'ISO',     issued_date: null },
];

// Group courses by provider so short courses don't sit level with a platform certification
function groupByProvider(list) {
  const groups = [];
  const index = new Map();
  list.forEach((c) => {
    if (!index.has(c.provider)) {
      index.set(c.provider, groups.length);
      groups.push({ provider: c.provider, items: [] });
    }
    groups[index.get(c.provider)].items.push(c);
  });
  return groups;
}

const FEATURED_PROVIDER = 'GoHighLevel';

export default function Certifications() {
  const [certs, setCerts] = useState(FALLBACK);

  useEffect(() => {
    getCertifications().then((data) => { if (data.length) setCerts(data); }).catch(() => {});
  }, []);

  const featured = certs.filter((c) => c.provider === FEATURED_PROVIDER);
  const groups = groupByProvider(certs.filter((c) => c.provider !== FEATURED_PROVIDER));

  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className={styles.head}>
          <div>
            <p className="eyebrow">Credentials</p>
            <h2 className="h2">Certified on the platforms we ship on</h2>
          </div>
          <p className={`lede ${styles.sub}`}>
            Formal recognition from the platforms and providers we work with daily —
            from AI tooling to cloud infrastructure and agile delivery.
          </p>
        </div>

        <div className={styles.grid}>
          {featured.map((c) => (
            <div key={c.id} className={`${styles.card} ${styles.featured}`} style={{ '--c': PROVIDER_ACCENT[c.provider] }}>
              <div className={styles.top}>
                <span className={styles.provider}>{c.provider} · Certification</span>
                <ProviderIcon provider={c.provider} />
              </div>
              <h3 className={styles.featuredTitle}>{c.title}</h3>
              {c.issued_date && <span className={styles.date}>{c.issued_date}</span>}
            </div>
          ))}

          {groups.map((g) => {
            const dates = [...new Set(g.items.map((c) => c.issued_date).filter(Boolean))];
            const single = g.items.length === 1;
            return (
              <div key={g.provider} className={styles.card} style={{ '--c': PROVIDER_ACCENT[g.provider] || '#7d8a96' }}>
                <div className={styles.top}>
                  <span className={styles.provider}>
                    {g.provider}{single ? '' : ` · ${g.items.length} courses`}
                  </span>
                  <ProviderIcon provider={g.provider} />
                </div>
                {single ? (
                  <h3 className={styles.title}>{g.items[0].title}</h3>
                ) : (
                  <>
                    <h3 className="sr-only">{g.provider} courses</h3>
                    <ul className={styles.courses}>
                      {g.items.map((c) => <li key={c.id}>{c.title}</li>)}
                    </ul>
                  </>
                )}
                {dates.length === 1 && <span className={styles.date}>{dates[0]}</span>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
