import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import av1 from '../../assets/testimonials/testimonial-1.jpeg';
import av2 from '../../assets/testimonials/testimonial-2.jpeg';
import av3 from '../../assets/testimonials/testimonial-3.jpeg';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Head of Talent Acquisition',
    avatar: av1,
    stars: 5,
    text: "ResumeRadar completely changed how we screen candidates. We discovered hidden gems that our old ATS would have filtered out. It's like having a senior recruiter review every single resume.",
  },
  {
    name: 'James Mitchell',
    role: 'Engineering Manager',
    avatar: av2,
    stars: 5,
    text: "The bias-blind mode is a game-changer. We've built a significantly more diverse engineering team since switching. The contextual matching catches skills that keyword scanning completely misses.",
  },
  {
    name: 'Aisha Johnson',
    role: 'HR Director',
    avatar: av3,
    stars: 5,
    text: "From 200 resumes to a curated shortlist in under 5 minutes — with full explanations for every ranking. I can actually justify my hiring decisions with data now. Absolutely recommend.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function TestimonialsSection() {
  return (
    <section id="testimonials" style={{ background: 'var(--bg-base)', padding: '100px 0' }}>
      <div className="container">
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 4vw, 2.75rem)',
            color: 'var(--text-heading)', marginBottom: '16px',
          }}>
            Trusted by{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--primary)' }}>Hiring Teams</span>{' '}
            Worldwide
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto' }}>
            See what recruiters and hiring managers are saying about ResumeRadar.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '28px',
        }}>
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              style={{
                background: 'white',
                borderRadius: 'var(--radius-xl)',
                padding: '32px',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'box-shadow 0.3s ease',
              }}
            >
              {/* Stars */}
              <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
                {Array.from({ length: t.stars }).map((_, si) => (
                  <Star key={si} size={18} fill="var(--primary)" color="var(--primary)" />
                ))}
              </div>

              {/* Quote */}
              <p style={{
                fontSize: '0.95rem', color: 'var(--text-body)',
                lineHeight: 1.7, flex: 1, marginBottom: '24px',
                fontStyle: 'italic',
              }}>
                "{t.text}"
              </p>

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <img
                  src={t.avatar}
                  alt={t.name}
                  style={{
                    width: '48px', height: '48px', borderRadius: '50%',
                    objectFit: 'cover', border: '2px solid var(--border)',
                  }}
                />
                <div>
                  <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-heading)' }}>{t.name}</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #testimonials .container > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
