import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import statsImg from '../../assets/stats/stats-person.jpeg';

function useCounter(end, duration = 2000, suffix = '') {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, end, duration]);

  return { count, ref };
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function StatsSection() {
  const c1 = useCounter(40);
  const c2 = useCounter(32);
  const c3 = useCounter(3);

  return (
    <section style={{ background: 'var(--bg-base)', padding: '80px 0' }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '60px',
        alignItems: 'center',
      }}>
        {/* Left Image */}
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          style={{ position: 'relative' }}
        >
          <div style={{
            borderRadius: 'var(--radius-xl)',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-lg)',
            position: 'relative',
          }}>
            <img
              src={statsImg}
              alt="AI Resume Analysis"
              style={{ width: '100%', height: '450px', objectFit: 'cover' }}
            />
          </div>

          {/* Floating stat card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5 }}
            style={{
              position: 'absolute', top: '20px', right: '-20px',
              background: 'white', borderRadius: 'var(--radius-lg)',
              padding: '14px 18px', boxShadow: 'var(--shadow-lg)',
            }}
          >
            <p style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Resume Match Score</p>
            <p style={{ fontWeight: 700, color: 'var(--success)', fontSize: '0.9rem' }}>+42% improvement</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.5 }}
            style={{
              position: 'absolute', bottom: '80px', left: '-20px',
              background: 'white', borderRadius: 'var(--radius-lg)',
              padding: '14px 18px', boxShadow: 'var(--shadow-lg)',
            }}
          >
            <p style={{ fontWeight: 700, color: 'var(--text-heading)', fontSize: '0.9rem' }}>Build Time</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Under 5 minutes</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9, duration: 0.5 }}
            style={{
              position: 'absolute', bottom: '10px', right: '40px',
              background: 'white', borderRadius: 'var(--radius-lg)',
              padding: '14px 18px', boxShadow: 'var(--shadow-lg)',
            }}
          >
            <p style={{ fontWeight: 700, color: 'var(--text-heading)', fontSize: '0.9rem' }}>Interview Callbacks</p>
            <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--success)' }}>+18% increase</p>
          </motion.div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
        >
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 4vw, 2.75rem)',
            fontWeight: 700,
            color: 'var(--text-heading)',
            lineHeight: 1.15,
            marginBottom: '20px',
          }}>
            AI-Powered Interview{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--primary)' }}>Ready</span> Resumes
          </h2>

          <p style={{
            fontSize: '1rem',
            color: 'var(--text-body)',
            lineHeight: 1.7,
            marginBottom: '28px',
            maxWidth: '460px',
          }}>
            ResumeRadar helps recruiters optimize their screening with AI, improving visibility,
            relevance, and candidate engagement across every application.
          </p>

          <a
            href="#features"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 28px',
              border: '2px solid var(--orange)',
              borderRadius: 'var(--radius-full)',
              color: 'var(--orange)',
              fontWeight: 600,
              fontSize: '0.95rem',
              transition: 'all 0.2s',
              marginBottom: '48px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--orange)';
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--orange)';
            }}
          >
            <ArrowRight size={18} /> See How It Works
          </a>

          {/* Counter Stats */}
          <div style={{ display: 'flex', gap: '48px' }}>
            <div ref={c1.ref}>
              <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-heading)', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                {c1.count}%
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '6px' }}>Higher ATS match rate</p>
            </div>
            <div ref={c2.ref}>
              <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-heading)', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                {c2.count}%
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '6px' }}>More recruiter engagement</p>
            </div>
            <div ref={c3.ref}>
              <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-heading)', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                {c3.count}x
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '6px' }}>Faster resume creation</p>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 968px) {
          section > .container { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
        @media (max-width: 500px) {
          section > .container > div:last-child > div:last-child { flex-wrap: wrap; gap: 24px !important; }
        }
      `}</style>
    </section>
  );
}
