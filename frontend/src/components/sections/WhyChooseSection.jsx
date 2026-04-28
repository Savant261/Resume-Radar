import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import whyImg from '../../assets/why-choose/why-choose-main.jpeg';

function useCounter(end, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  useEffect(() => {
    if (!isInView) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setCount(Math.floor(p * end));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, end, duration]);
  return { count, ref };
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function WhyChooseSection() {
  const c1 = useCounter(650);
  const c2 = useCounter(88);

  return (
    <section id="why-choose" style={{
      background: 'var(--bg-dark)',
      padding: '100px 0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative glow */}
      <div style={{
        position: 'absolute', top: '-100px', right: '-100px',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'var(--primary)', opacity: 0.05, pointerEvents: 'none',
      }} />

      <div className="container">
        {/* Header */}
        <motion.div
          initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            color: 'var(--text-light)',
            fontSize: 'clamp(2rem, 4vw, 2.75rem)',
            marginBottom: '16px',
          }}>
            Why Choose{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--primary-lt)' }}>ResumeRadar</span>?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '500px', margin: '0 auto', fontSize: '1.05rem' }}>
            Trusted by hiring teams to make smarter, faster, and fairer decisions.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center',
        }}>
          {/* Left: Stats & Content */}
          <motion.div
            initial="hidden" whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
          >
            {/* Metrics row */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '24px',
              marginBottom: '40px',
            }}>
              <div style={{
                background: 'rgba(255,255,255,0.06)',
                borderRadius: 'var(--radius-lg)',
                padding: '24px',
                textAlign: 'center',
                border: '1px solid rgba(255,255,255,0.08)',
              }}>
                <p style={{
                  fontSize: '0.75rem', fontWeight: 600,
                  color: 'var(--primary-lt)', textTransform: 'uppercase',
                  letterSpacing: '1px', marginBottom: '8px',
                }}>Founded</p>
                <p style={{
                  fontSize: '1.8rem', fontWeight: 800,
                  color: 'var(--text-light)', fontFamily: 'var(--font-heading)',
                }}>2021</p>
              </div>

              <div ref={c1.ref} style={{
                background: 'rgba(255,255,255,0.06)',
                borderRadius: 'var(--radius-lg)',
                padding: '24px',
                textAlign: 'center',
                border: '1px solid rgba(255,255,255,0.08)',
              }}>
                <p style={{
                  fontSize: '0.75rem', fontWeight: 600,
                  color: 'var(--primary-lt)', textTransform: 'uppercase',
                  letterSpacing: '1px', marginBottom: '8px',
                }}>Resumes Processed</p>
                <p style={{
                  fontSize: '1.8rem', fontWeight: 800,
                  color: 'var(--text-light)', fontFamily: 'var(--font-heading)',
                }}>{c1.count.toLocaleString()}K+</p>
              </div>

              <div ref={c2.ref} style={{
                background: 'rgba(255,255,255,0.06)',
                borderRadius: 'var(--radius-lg)',
                padding: '24px',
                textAlign: 'center',
                border: '1px solid rgba(255,255,255,0.08)',
              }}>
                <p style={{
                  fontSize: '0.75rem', fontWeight: 600,
                  color: 'var(--primary-lt)', textTransform: 'uppercase',
                  letterSpacing: '1px', marginBottom: '8px',
                }}>Satisfaction</p>
                <p style={{
                  fontSize: '1.8rem', fontWeight: 800,
                  color: 'var(--text-light)', fontFamily: 'var(--font-heading)',
                }}>{c2.count}%</p>
              </div>
            </div>

            <p style={{
              color: 'rgba(255,255,255,0.7)',
              fontSize: '1rem', lineHeight: 1.7,
              marginBottom: '28px',
            }}>
              Since 2021, we've helped hiring teams discover hidden talent that traditional
              ATS systems overlook. Our contextual AI doesn't just match keywords — it
              understands the story behind every resume.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Zero-retention data policy', 'No technical setup required', 'Works with any job description'].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    width: '20px', height: '20px', borderRadius: '50%',
                    background: 'var(--primary-lt)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    fontSize: '11px', color: 'white', fontWeight: 700, flexShrink: 0,
                  }}>✓</div>
                  <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem' }}>{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8 }}
          >
            <div style={{
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-xl)',
            }}>
              <img
                src={whyImg}
                alt="Team reviewing candidates"
                style={{ width: '100%', height: '480px', objectFit: 'cover' }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 968px) {
          #why-choose .container > div:last-child { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          #why-choose .container > div:last-child > div:first-child > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
