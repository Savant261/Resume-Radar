import React from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight } from 'lucide-react';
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

      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '60px',
        alignItems: 'center',
      }}>
        {/* Left Content */}
        <div>
          <motion.div
            initial="hidden" animate="visible" variants={fadeUp} custom={0}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'var(--primary-bg)', padding: '6px 16px',
              borderRadius: 'var(--radius-full)', marginBottom: '24px',
              fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary)',
            }}
          >
            🚀 AI-Powered Resume Screening
          </motion.div>

          <motion.h1
            initial="hidden" animate="visible" variants={fadeUp} custom={1}
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 3.75rem)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              lineHeight: 1.1,
              marginBottom: '24px',
              color: 'var(--text-heading)',
            }}
          >
            Build a Job-Winning{' '}
            <span style={{
              color: 'var(--primary)',
              fontStyle: 'italic',
            }}>
              Resume
            </span>{' '}
            in Minutes with AI
          </motion.h1>

          <motion.p
            initial="hidden" animate="visible" variants={fadeUp} custom={2}
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-body)',
              lineHeight: 1.7,
              maxWidth: '500px',
              marginBottom: '32px',
            }}
          >
            Upload a Job Description and resumes. Our AI reads between the lines to rank
            candidates by true experience and context, not just exact keyword matches.
          </motion.p>

          {/* Search Input */}
          <motion.div
            initial="hidden" animate="visible" variants={fadeUp} custom={3}
            style={{
              display: 'flex',
              gap: '0',
              maxWidth: '480px',
              marginBottom: '32px',
            }}
          >
            <div style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '14px 20px',
              background: 'white',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-full) 0 0 var(--radius-full)',
              boxShadow: 'var(--shadow-sm)',
            }}>
              <Search style={{ width: '20px', height: '20px', color: 'var(--text-muted)' }} />
              <input
                type="text"
                placeholder="Enter job title or paste JD..."
                style={{
                  border: 'none', outline: 'none', width: '100%',
                  fontFamily: 'var(--font-body)', fontSize: '0.95rem',
                  color: 'var(--text-heading)', background: 'transparent',
                }}
              />
            </div>
            <button
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '14px 28px',
                background: 'var(--orange)',
                color: 'white',
                border: 'none',
                borderRadius: '0 var(--radius-full) var(--radius-full) 0',
                fontWeight: 600,
                fontSize: '0.95rem',
                cursor: 'pointer',
                transition: 'background 0.2s',
              }}
              onMouseEnter={(e) => e.target.style.background = 'var(--orange-hover)'}
              onMouseLeave={(e) => e.target.style.background = 'var(--orange)'}
            >
              Get Started <ArrowRight size={18} />
            </button>
          </motion.div>

          {/* Mini stats */}
          <motion.div
            initial="hidden" animate="visible" variants={fadeUp} custom={4}
            style={{ display: 'flex', gap: '32px' }}
          >
            {[
              { num: '29K+', label: 'Resumes Screened' },
              { num: '97%', label: 'Accuracy Rate' },
              { num: '4 min', label: 'Avg. Screen Time' },
            ].map((s) => (
              <div key={s.label}>
                <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-heading)', fontFamily: 'var(--font-heading)' }}>{s.num}</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 60, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ position: 'relative' }}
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
                height: '520px',
                objectFit: 'cover',
                display: 'block',
              }}
            />
            {/* Overlay gradient */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              height: '40%',
              background: 'linear-gradient(transparent, rgba(0,0,0,0.15))',
              pointerEvents: 'none',
            }} />
          </div>

          {/* Floating card: Match Score */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            style={{
              position: 'absolute', top: '24px', right: '-20px',
              background: 'white', borderRadius: 'var(--radius-lg)',
              padding: '16px 20px', boxShadow: 'var(--shadow-lg)',
              minWidth: '180px',
            }}
          >
            <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>Resume Match Score</p>
            <p style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--success)' }}>+42% improvement</p>
          </motion.div>

          {/* Floating card: Build Time */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            style={{
              position: 'absolute', bottom: '100px', left: '-30px',
              background: 'white', borderRadius: 'var(--radius-lg)',
              padding: '16px 20px', boxShadow: 'var(--shadow-lg)',
            }}
          >
            <p style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-heading)' }}>Build Time</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Under 5 minutes</p>
          </motion.div>

          {/* Floating card: Interview Callbacks */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.6 }}
            style={{
              position: 'absolute', bottom: '20px', right: '40px',
              background: 'white', borderRadius: 'var(--radius-lg)',
              padding: '16px 20px', boxShadow: 'var(--shadow-lg)',
            }}
          >
            <p style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-heading)' }}>Interview Callbacks</p>
            <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--success)' }}>+18% increase</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 968px) {
          section > .container {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
        @media (max-width: 500px) {
          section > .container > div:first-child > div:last-child {
            flex-wrap: wrap;
            gap: 16px !important;
          }
        }
      `}</style>
    </section>
  );
}
