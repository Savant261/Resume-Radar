import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ctaBg from '../../assets/cta/cta-bg.jpeg';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function CTASection() {
  return (
    <section style={{
      position: 'relative',
      padding: '120px 0',
      overflow: 'hidden',
    }}>
      {/* Background Image */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url(${ctaBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: 0,
      }} />
      {/* Overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'rgba(255, 255, 255, 0.75)',
        backdropFilter: 'blur(2px)',
        zIndex: 1,
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          style={{
            maxWidth: '640px',
            margin: '0 auto',
            textAlign: 'center',
          }}
        >
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 4.5vw, 3rem)',
            fontWeight: 700,
            color: 'var(--text-heading)',
            marginBottom: '20px',
            lineHeight: 1.15,
          }}>
            Stop Rejecting{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--primary)' }}>Great Talent</span>
          </h2>
          <p style={{
            fontSize: '1.05rem', color: 'var(--text-body)',
            lineHeight: 1.7, marginBottom: '36px',
            maxWidth: '480px', margin: '0 auto 36px',
          }}>
            Upgrade your screening today. Don't let the perfect candidate slip
            through perfectly imperfect keywords.
          </p>

          {/* Email Input */}
          <div style={{
            display: 'flex',
            gap: '0',
            maxWidth: '480px',
            margin: '0 auto',
          }}>
            <input
              type="email"
              placeholder="Enter your work email..."
              style={{
                flex: 1,
                padding: '16px 24px',
                border: '1px solid var(--border-strong)',
                borderRight: 'none',
                borderRadius: 'var(--radius-full) 0 0 var(--radius-full)',
                fontSize: '0.95rem',
                fontFamily: 'var(--font-body)',
                color: 'var(--text-heading)',
                outline: 'none',
                background: 'white',
              }}
            />
            <button
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '16px 28px',
                background: 'var(--orange)',
                color: 'white', border: 'none',
                borderRadius: '0 var(--radius-full) var(--radius-full) 0',
                fontWeight: 600, fontSize: '0.95rem',
                cursor: 'pointer', transition: 'background 0.2s',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => e.target.style.background = 'var(--orange-hover)'}
              onMouseLeave={(e) => e.target.style.background = 'var(--orange)'}
            >
              Start Free <ArrowRight size={18} />
            </button>
          </div>

          <p style={{
            fontSize: '0.8rem', color: 'var(--text-muted)',
            marginTop: '14px',
          }}>
            No credit card required • Free 14-day trial • Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
}
