import { useEffect, useState } from 'react';
import { getProjects } from '../lib/api.js';
import styles from './Portfolio.module.css';

// Matches the live /api/projects content so nothing jumps when it loads
const FALLBACK = [
  {
    "id": 1,
    "title": "PayMongo + GoHighLevel",
    "description": "Agencies processing GCash and Maya payments had to manually match payment notifications to client records, generate invoices, and trigger onboarding sequences — 15–20 minutes of staff time per transaction. Built a Node.js webhook bridge deployed on Railway that intercepts PayMongo payment events, creates or updates GHL contacts, generates invoices, and triggers SMS + email automation sequences — all in under 3 seconds.",
    "tags": [
      "GoHighLevel",
      "Node.js",
      "PayMongo",
      "Railway",
      "Docker"
    ],
    "results": "15h+ saved per week · ₱0 reconciliation errors · <3s end-to-end trigger"
  },
  {
    "id": 2,
    "title": "SmashMatch Court Queue Manager",
    "description": "Staff at a busy badminton facility were managing court queues with pen and paper — double-bookings, disputes, and significant manual coordination during peak hours. Built a real-time React web app with a live court status board, digital queue management, and walk-in registration. Staff manage everything from a single dashboard, no app install required for customers.",
    "tags": [
      "React",
      "Node.js",
      "WebSockets",
      "Real-time"
    ],
    "results": "60% staff workload reduction · 0 double-bookings since launch"
  },
  {
    "id": 3,
    "title": "SnowPros Business Website",
    "description": "Designed and built a complete business website for a Canadian snow removal service. Custom WordPress theme with service area pages, a quote request form connected to email, and a mobile-first layout built for local SEO.",
    "tags": [
      "WordPress",
      "PHP",
      "Fluent Forms",
      "Local SEO"
    ],
    "results": "Full local SEO optimisation · Mobile-first · Quote form automation"
  },
  {
    "id": 4,
    "title": "Playwithbella Shopify Store",
    "description": "Built a conversion-optimised Shopify storefront for a children's toy brand with custom product page layouts, a sticky add-to-cart bar, and collection filtering. Focused on reducing friction between browse and checkout for a mobile-first customer base.",
    "tags": [
      "Shopify",
      "Liquid",
      "Conversion Optimisation"
    ],
    "results": "Reduced browse-to-checkout friction · Mobile-first UX · Custom product layouts"
  }
];

// The filter only helps once there are enough projects to sort through
const MIN_PROJECTS_FOR_FILTER = 6;

function Card({ p }) {
  return (
    <article className={styles.card}>
      <div className={styles.body}>
        <h3 className={styles.title}>{p.title}</h3>
        {p.results && (
          <p className={styles.results}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M23 6 13.5 15.5l-5-5L1 18M17 6h6v6"/></svg>
            <span><span className="sr-only">Results: </span>{p.results}</span>
          </p>
        )}
        <p className={styles.desc}>{p.description}</p>
        {(p.tags || []).length > 0 && (
          <div className={`tags ${styles.tags}`}>
            {p.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Portfolio() {
  const [projects, setProjects] = useState(FALLBACK);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    getProjects().then((data) => { if (data.length) setProjects(data); }).catch(() => {});
  }, []);

  const allTags = ['All', ...new Set(projects.flatMap((p) => p.tags || []))];
  const showFilter = projects.length >= MIN_PROJECTS_FOR_FILTER && allTags.length > 2;
  const filtered = !showFilter || filter === 'All' ? projects : projects.filter((p) => p.tags?.includes(filter));

  return (
    <section id="portfolio" className="section section-alt">
      <div className="container">
        <div className={styles.head}>
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="h2">Work that runs without hand-holding</h2>
          </div>
          <p className={`lede ${styles.sub}`}>
            Real integrations, real outcomes — each one built, tested and documented like production software.
          </p>
        </div>

        {showFilter && (
          <div className={styles.filters}>
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                className={`${styles.filterBtn} ${filter === tag ? styles.filterActive : ''}`}
                aria-pressed={filter === tag}
                onClick={() => setFilter(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        {/* One grid in source order, so phones read the projects in the order they're listed */}
        <div className={styles.grid} data-split>
          {filtered.map((p) => <Card key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
}
