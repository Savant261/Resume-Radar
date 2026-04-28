import React from 'react';
import { motion } from 'framer-motion';
import t1 from '../../assets/templates/template-1.jpeg';
import t2 from '../../assets/templates/template-2.jpeg';
import t3 from '../../assets/templates/template-3.jpeg';

const templates = [
  { img: t1, title: 'AI Resume Analyzer', desc: 'Smart scoring engine that reads context, not just keywords' },
  { img: t2, title: 'Bias-Free Review', desc: 'Redacted screening for truly merit-based hiring decisions' },
  { img: t3, title: 'Talent Mapping', desc: 'Visual candidate clustering for instant pipeline insights' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function TemplatesSection() {
  return (
    <section style={{ background: 'var(--bg-base)', padding: '100px 0' }}>
      <div className="container">
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <div style={{
            display: 'inline-flex', padding: '6px 16px',
            background: 'var(--orange-bg)', borderRadius: 'var(--radius-full)',
            fontSize: '0.85rem', fontWeight: 600, color: 'var(--orange)',
            marginBottom: '16px',
          }}>
            🎯 Use Cases
          </div>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 4vw, 2.75rem)',
            color: 'var(--text-heading)',
            marginBottom: '16px',
          }}>
            Trusted by{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--primary)' }}>Job Seekers</span>{' '}
            &amp; Recruiters
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto' }}>
            From individual job seekers to enterprise hiring teams.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '28px',
        }}>
          {templates.map((t, i) => (
            <motion.div
              key={i}
              initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={fadeUp}
              style={{
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                background: 'white',
                border: '1px solid var(--border)',
                cursor: 'pointer',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
              whileHover={{ y: -8, boxShadow: 'var(--shadow-xl)' }}
            >
              <div style={{ overflow: 'hidden', height: '240px' }}>
                <img
                  src={t.img}
                  alt={t.title}
                  style={{
                    width: '100%', height: '100%', objectFit: 'cover',
                    transition: 'transform 0.4s ease',
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
              </div>
              <div style={{ padding: '24px' }}>
                <h3 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.25rem', fontWeight: 700,
                  color: 'var(--text-heading)', marginBottom: '8px',
                }}>{t.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-body)', lineHeight: 1.6 }}>
                  {t.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          section > .container > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
