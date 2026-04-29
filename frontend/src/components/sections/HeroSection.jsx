import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroImg from '../../assets/hero/hero-main.jpeg';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }
  }),
};

export default function HeroSection() {
  return (
    <section
      style={{
        background: 'var(--bg-surface)',
        paddingTop: '120px',
        paddingBottom: '80px',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Decorative circles */}
      <div style={{
        position: 'absolute', top: '-60px', right: '-60px',
        width: '300px', height: '300px', borderRadius: '50%',
        background: 'var(--primary-bg)', opacity: 0.5, pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-40px', left: '-40px',
        width: '200px', height: '200px', borderRadius: '50%',
        background: 'var(--orange-bg)', opacity: 0.4, pointerEvents: 'none',
      }} />

      <div className="container">
        {/* ── Top: Centered Text Content ── */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px' }}>
          <motion.h1
            initial="hidden" animate="visible" variants={fadeUp} custom={0}
            style={{
              fontSize: 'clamp(1.25rem, 3.5vw, 3.15rem)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              lineHeight: 1.15,
              marginBottom: '20px',
              color: 'var(--text-heading)',
            }}
          >
            Build a Job-Winning{' '}
            <span style={{ color: 'var(--primary)', fontStyle: 'italic' }}>Resume</span>{' '}
            in Minutes with AI
          </motion.h1>

          <motion.p
            initial="hidden" animate="visible" variants={fadeUp} custom={1}
            style={{
              fontSize: '1.05rem',
              color: 'var(--text-body)',
              lineHeight: 1.7,
              maxWidth: '540px',
              margin: '0 auto 32px',
            }}
          >
            AI analyzes your experience, skills, and career goals to craft a highly detailed,
            ATS-friendly resume tailored to your job role.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial="hidden" animate="visible" variants={fadeUp} custom={2}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <button
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                padding: '14px 32px',
                background: 'var(--orange)',
                color: 'white',
                border: 'none',
                borderRadius: 'var(--radius-full)',
                fontWeight: 600,
                fontSize: '1rem',
                cursor: 'pointer',
                transition: 'background 0.2s, transform 0.2s',
                boxShadow: 'var(--shadow-md)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--orange-hover)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--orange)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <ArrowRight size={18} /> Build My Resume
            </button>
          </motion.div>
        </div>

        {/* ── Bottom: Centered Hero Image ── */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            position: 'relative',
            maxWidth: '900px',
            margin: '0 auto',
          }}
        >
          <div style={{
            borderRadius: 'var(--radius-xl)',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-xl)',
            position: 'relative',
          }}>
            <img
              src={heroImg}
              alt="Professional reviewing resumes with AI"
              style={{
                width: '100%',
                height: 'auto',
                aspectRatio: '16 / 10',
                objectFit: 'cover',
                display: 'block',
              }}
            />
            {/* Subtle bottom gradient */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              height: '30%',
              background: 'linear-gradient(transparent, rgba(0,0,0,0.08))',
              pointerEvents: 'none',
            }} />
          </div>

          {/* Floating card: Resume Score — top-left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            style={{
              position: 'absolute', top: '12%', left: '-40px',
              background: 'white', borderRadius: 'var(--radius-lg)',
              padding: '14px 18px', boxShadow: 'var(--shadow-lg)',
              display: 'flex', alignItems: 'center', gap: '10px',
            }}
          >
            <div style={{
              width: '36px', height: '36px', borderRadius: '8px',
              background: 'var(--orange-bg)', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              fontSize: '0.8rem', fontWeight: 800, color: 'var(--orange)',
            }}>92%</div>
            <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-heading)' }}>Resume Score</span>
          </motion.div>

          {/* Floating card: Ask AI — left-center */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            style={{
              position: 'absolute', bottom: '28%', left: '-30px',
              background: 'white', borderRadius: 'var(--radius-lg)',
              padding: '12px 18px', boxShadow: 'var(--shadow-lg)',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}
          >
            <span style={{ fontSize: '1rem' }}>✨</span>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-heading)' }}>Ask AI Coach Anything...</span>
          </motion.div>

          {/* Floating card: Skills — right side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.6 }}
            style={{
              position: 'absolute', top: '40%', right: '-40px',
              background: 'white', borderRadius: 'var(--radius-lg)',
              padding: '16px 20px', boxShadow: 'var(--shadow-lg)',
              minWidth: '180px',
            }}
          >
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              marginBottom: '12px',
            }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-heading)' }}>Skills</span>
              <span style={{
                fontSize: '0.7rem', fontWeight: 600, color: 'white',
                background: 'var(--orange)', padding: '4px 10px',
                borderRadius: 'var(--radius-full)',
              }}>+ Add Skill</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {['Management Skills', 'Analytical Thinking', 'Leadership'].map((skill) => (
                <div key={skill} style={{
                  padding: '6px 12px', borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border)', fontSize: '0.8rem',
                  color: 'var(--text-body)', fontWeight: 500,
                }}>{skill}</div>
              ))}
            </div>
          </motion.div>

          {/* Floating card: Interview Callbacks — bottom right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.9, duration: 0.6 }}
            style={{
              position: 'absolute', bottom: '8%', right: '10%',
              background: 'white', borderRadius: 'var(--radius-lg)',
              padding: '14px 18px', boxShadow: 'var(--shadow-lg)',
            }}
          >
            <p style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-heading)' }}>Interview Callbacks</p>
            <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--success)' }}>+18% increase</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Responsive overrides */}
      <style>{`
        @media (max-width: 768px) {
          .hero-floating-left { left: -10px !important; }
          .hero-floating-right { right: -10px !important; }
        }
        @media (max-width: 500px) {
          .container > div:last-child > div:not(:first-child) {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
