import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import t1 from '../../assets/templates/template-1.jpeg';
import t2 from '../../assets/templates/template-2.jpeg';
import t3 from '../../assets/templates/template-3.jpeg';
import t4 from '../../assets/templates/template-4.jpeg';

const templates = [
  {
    img: t1,
    title: 'Business Analyst',
    desc: 'Craft a data-driven resume for analyst roles — optimized for ATS systems and Fortune 500 recruiters.',
    tag: 'Business & Finance',
  },
  {
    img: t2,
    title: 'Software Engineer',
    desc: 'Showcase your tech stack, projects, and engineering impact with a modern developer-focused layout.',
    tag: 'Engineering & Tech',
  },
  {
    img: t3,
    title: 'Marketing Manager',
    desc: 'Highlight campaign wins, brand growth, and creative strategy with an elegant, content-rich template.',
    tag: 'Marketing & Creative',
  },
  {
    img: t4,
    title: 'UX Designer',
    desc: 'Present your design thinking, research skills, and portfolio work in a visually polished format.',
    tag: 'Design & Product',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function TemplatesSection() {
  return (
    <section id="templates" style={{ background: 'var(--bg-base)', padding: '100px 0' }}>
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
            📄 Resume Templates
          </div>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 4vw, 2.75rem)',
            color: 'var(--text-heading)',
            marginBottom: '16px',
          }}>
            Templates Ready to Use for{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--primary)' }}>Your Interviews</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '540px', margin: '0 auto' }}>
            Professionally designed, AI-optimized templates for every role and industry.
          </p>
        </motion.div>

        <div className="templates-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '24px',
        }}>
          {templates.map((t, i) => (
            <motion.div
              key={i}
              initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={fadeUp}
              className="template-card"
              style={{
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                background: 'white',
                border: '1px solid var(--border)',
                cursor: 'pointer',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
              }}
              whileHover={{ y: -8, boxShadow: 'var(--shadow-xl)' }}
            >
              {/* Resume Image — full display, no cropping */}
              <div style={{
                overflow: 'hidden',
                background: '#f5f0e8',
                padding: '16px 16px 0',
              }}>
                <img
                  src={t.img}
                  alt={`${t.title} resume template`}
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    borderRadius: '8px 8px 0 0',
                    transition: 'transform 0.4s ease',
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.03)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
              </div>

              {/* Content */}
              <div style={{ padding: '20px 20px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span style={{
                  display: 'inline-block',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  color: 'var(--primary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  marginBottom: '8px',
                }}>{t.tag}</span>

                <h3 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.2rem', fontWeight: 700,
                  color: 'var(--text-heading)', marginBottom: '8px',
                }}>{t.title}</h3>

                <p style={{
                  fontSize: '0.85rem', color: 'var(--text-body)',
                  lineHeight: 1.6, flex: 1, marginBottom: '16px',
                }}>
                  {t.desc}
                </p>

                <a
                  href="#"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                    fontSize: '0.85rem', fontWeight: 600, color: 'var(--orange)',
                    transition: 'gap 0.2s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.gap = '10px'}
                  onMouseLeave={(e) => e.currentTarget.style.gap = '6px'}
                >
                  Use Template <ArrowRight size={15} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .templates-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .templates-grid { grid-template-columns: 1fr !important; max-width: 360px; margin: 0 auto; }
        }
      `}</style>
    </section>
  );
}
