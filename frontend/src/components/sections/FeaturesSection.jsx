import React from 'react';
import { motion } from 'framer-motion';
import { Target, ShieldCheck, Search, Zap } from 'lucide-react';

import feat1 from '../../assets/features/feature-1.jpeg';
import feat2 from '../../assets/features/feature-2.jpeg';
import feat3 from '../../assets/features/feature-3.jpeg';
import feat4 from '../../assets/features/feature-4.jpeg';

const features = [
  {
    id: 'context',
    title: 'Contextual AI Matching',
    desc: 'Our engine reads the meaning behind experience. It captures the spirit of what candidates did — instantly mapping real-world achievements to your exact job requirements. No more losing great talent to keyword mismatches.',
    icon: <Target />,
    color: 'var(--primary)',
    img: feat1,
  },
  {
    id: 'bias',
    title: 'Bias-Blind Screening',
    desc: 'Automatically redacts names, genders, and universities from every resume. Evaluate purely on measurable merit — build diverse teams that actually perform, free from unconscious bias.',
    icon: <ShieldCheck />,
    color: 'var(--accent)',
    img: feat2,
  },
  {
    id: 'explain',
    title: 'Deep Explainability',
    desc: "We don't just give a score. Every candidate gets a detailed breakdown — section by section — showing exactly why they matched your role. Full transparency, zero black boxes.",
    icon: <Search />,
    color: 'var(--orange)',
    img: feat3,
  },
  {
    id: 'map',
    title: 'Talent Pool Mapping',
    desc: 'Visualize your entire candidate pipeline instantly. See how applicants cluster together based on complete experience profiles, spot hidden gems, and make data-driven hiring decisions.',
    icon: <Zap />,
    color: 'var(--primary)',
    img: feat4,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const slideFromLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const slideFromRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function FeaturesSection() {
  return (
    <section id="features" style={{ background: 'var(--bg-surface)', padding: '100px 0' }}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          style={{ textAlign: 'center', marginBottom: '80px' }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'var(--accent-bg)', padding: '6px 16px',
            borderRadius: 'var(--radius-full)', marginBottom: '16px',
            fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent)',
          }}>
            ✨ Core Platform
          </div>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 700,
            color: 'var(--text-heading)',
            maxWidth: '600px',
            margin: '0 auto 16px',
          }}>
            Features That Make{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--primary)' }}>ResumeRadar</span>{' '}
            Stand Out
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto' }}>
            Every feature is purpose-built to transform how you discover talent.
          </p>
        </motion.div>

        {/* Alternating Feature Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
          {features.map((feat, i) => {
            const isEven = i % 2 === 0;
            return (
              <motion.div
                key={feat.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                className="feature-row"
                style={{
                  display: 'grid',
                  gridTemplateColumns: isEven ? '45% 1fr' : '1fr 45%',
                  gap: '60px',
                  alignItems: 'center',
                }}
              >
                {/* Image Side — rendered first for even items */}
                {isEven && (
                  <motion.div variants={slideFromLeft}>
                    <div style={{
                      background: 'rgba(255,255,255,0.6)',
                      backdropFilter: 'blur(16px)',
                      WebkitBackdropFilter: 'blur(16px)',
                      border: '1px solid rgba(255,255,255,0.5)',
                      borderRadius: 'var(--radius-xl)',
                      padding: '16px',
                      boxShadow: 'var(--shadow-md)',
                      overflow: 'hidden',
                    }}>
                      <img
                        src={feat.img}
                        alt={feat.title}
                        style={{
                          width: '100%',
                          height: 'auto',
                          borderRadius: 'var(--radius-lg)',
                          display: 'block',
                        }}
                      />
                    </div>
                  </motion.div>
                )}

                {/* Text Side */}
                <motion.div variants={isEven ? slideFromRight : slideFromLeft}>
                  <div style={{
                    padding: isEven ? '0 0 0 8px' : '0 8px 0 0',
                  }}>
                    <div style={{
                      width: '52px', height: '52px', borderRadius: '14px',
                      background: `${feat.color}15`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      marginBottom: '24px',
                    }}>
                      {React.cloneElement(feat.icon, { size: 26, color: feat.color })}
                    </div>
                    <h3 style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.75rem',
                      fontWeight: 700,
                      color: 'var(--text-heading)',
                      marginBottom: '16px',
                    }}>
                      {feat.title}
                    </h3>
                    <p style={{
                      fontSize: '1rem',
                      color: 'var(--text-body)',
                      lineHeight: 1.7,
                      maxWidth: '460px',
                    }}>
                      {feat.desc}
                    </p>
                  </div>
                </motion.div>

                {/* Image Side — rendered second for odd items */}
                {!isEven && (
                  <motion.div variants={slideFromRight}>
                    <div style={{
                      background: 'rgba(255,255,255,0.6)',
                      backdropFilter: 'blur(16px)',
                      WebkitBackdropFilter: 'blur(16px)',
                      border: '1px solid rgba(255,255,255,0.5)',
                      borderRadius: 'var(--radius-xl)',
                      padding: '16px',
                      boxShadow: 'var(--shadow-md)',
                      overflow: 'hidden',
                    }}>
                      <img
                        src={feat.img}
                        alt={feat.title}
                        style={{
                          width: '100%',
                          height: 'auto',
                          borderRadius: 'var(--radius-lg)',
                          display: 'block',
                        }}
                      />
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .feature-row {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </section>
  );
}
