import { useEffect, useState } from 'react';
import { getServices } from '../lib/api.js';
import styles from './Services.module.css';

const SERVICE_TAGS = {
  'GoHighLevel Custom Setup & Integrations': ['GoHighLevel', 'Webhooks', 'n8n', 'Make.com'],
  'Custom API & Payment Gateway Integration': ['REST API', 'PayMongo', 'Node.js', 'GCash', 'Maya'],
  'Workflow Automation Consulting': ['n8n', 'Make.com', 'Zapier', 'AI tools'],
  'QA & Integration Testing': ['Test Plans', 'JIRA', 'Edge cases', 'Load testing'],
  'Software Development': ['React', 'Node.js', 'Python', 'Docker', 'Railway'],
};

// Matches the live /api/services content so nothing jumps when it loads
const FALLBACK = [
  {
    "id": 1,
    "title": "GoHighLevel Custom Setup & Integrations",
    "description": "We build GoHighLevel setups that go far beyond the basics — full CRM buildouts, multi-step funnel sequences, membership portals, and advanced webhook automations across multiple systems. Most GHL consultants configure what's already there. We extend the platform with custom logic it wasn't built to handle natively."
  },
  {
    "id": 2,
    "title": "Custom API & Payment Gateway Integration",
    "description": "GoHighLevel doesn't natively connect to every payment gateway, database, or legacy system your business runs on. We build the bridge — PayMongo, GCash, Maya, Stripe, and virtually any service with an API. Every integration includes error handling, retry logic, and data validation so nothing breaks silently at 2am."
  },
  {
    "id": 3,
    "title": "Workflow Automation Consulting",
    "description": "We start by mapping your current workflow and finding where manual work is eating your team's time. We use the right tool for each job — n8n for complex conditional logic, Make.com or Zapier for rapid deployment, and custom code where no-code falls short. You get a documented automation stack you understand and can maintain."
  },
  {
    "id": 4,
    "title": "QA & Integration Testing",
    "description": "Automations that aren't tested will eventually break at the worst possible time — during a payment, a client onboarding, or a live campaign. With 5+ years as a software test engineer in regulated energy-sector systems, we bring enterprise-grade QA to every integration: test plans, edge case coverage, JIRA-tracked issue resolution, and load testing."
  },
  {
    "id": 5,
    "title": "Software Development",
    "description": "When no-code platforms hit their ceiling, we build the custom solution — dashboards, APIs, data pipelines, and web applications. Full-stack capability across Node.js, Python, React, and more, backed by 15+ years of professional software engineering."
  }
];

export default function Services() {
  const [services, setServices] = useState(FALLBACK);

  useEffect(() => {
    getServices().then((data) => { if (data.length) setServices(data); }).catch(() => {});
  }, []);

  return (
    <section id="services" className="section">
      <div className={`container ${styles.grid}`} data-split>
        <div className={styles.head} data-sticky>
          <p className="eyebrow">Services</p>
          <h2 className="h2">What we do</h2>
          <p className={`lede ${styles.sub}`}>
            Most GHL consultants are marketers who learned the platform.
            We're software engineers who chose to specialise in it — which means
            we can build things others can't touch.
          </p>
        </div>

        <div className={styles.list}>
          {services.map((s) => (
            <article key={s.id} className={styles.item}>
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.desc}>{s.description}</p>
              {(SERVICE_TAGS[s.title] || []).length > 0 && (
                <div className="tags">
                  {SERVICE_TAGS[s.title].map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
