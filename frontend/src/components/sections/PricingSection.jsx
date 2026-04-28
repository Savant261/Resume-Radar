import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: '$20',
    period: '/month',
    desc: 'Perfect for individual recruiters getting started.',
    highlighted: false,
    features: [
      'Up to 50 resumes/month',
      'Single job description',
      'AI match scoring',
      'Basic explainability',
      'Email support',
    ],
  },
  {
    name: 'Professional',
    price: '$49',
    period: '/month',
    desc: 'For growing teams that need powerful screening.',
    highlighted: true,
    badge: 'Most Popular',
    features: [
      'Up to 500 resumes/month',
      'Unlimited job descriptions',
      'AI match scoring',
      'Deep explainability reports',
      'Bias-blind mode',
      'Candidate talent mapping',
      'Priority support',
    ],
  },
  {
    name: 'Premium',
    price: '$129',
    period: '/month',
    desc: 'Enterprise-grade screening for large organizations.',
    highlighted: false,
    features: [
      'Unlimited resumes',
      'Unlimited job descriptions',
      'Advanced AI models',
      'Full explainability suite',
      'Bias-blind mode',
      'Talent mapping & clustering',
      'API access',
      'Dedicated account manager',
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function PricingSection() {
  return (
    <section id="pricing" style={{ background: 'var(--bg-surface)', padding: '100px 0' }}>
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
            Simple, Transparent{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--primary)' }}>Pricing</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '460px', margin: '0 auto' }}>
            No hidden fees. Start free and scale as you grow.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '28px',
          alignItems: 'stretch',
        }}>
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={fadeUp}
              style={{
                background: plan.highlighted
                  ? 'linear-gradient(135deg, var(--bg-dark), var(--bg-dark-deep))'
                  : 'white',
                borderRadius: 'var(--radius-xl)',
                padding: '40px 32px',
                border: plan.highlighted ? 'none' : '1px solid var(--border)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                boxShadow: plan.highlighted ? 'var(--shadow-xl)' : 'var(--shadow-sm)',
              }}
              whileHover={{ y: -6 }}
            >
              {plan.badge && (
                <div style={{
                  position: 'absolute', top: '-14px', left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'var(--orange)',
                  color: 'white', fontSize: '0.75rem',
                  fontWeight: 700, padding: '6px 20px',
                  borderRadius: 'var(--radius-full)',
                  whiteSpace: 'nowrap',
                }}>{plan.badge}</div>
              )}

              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.5rem', fontWeight: 700,
                color: plan.highlighted ? 'var(--text-light)' : 'var(--text-heading)',
                marginBottom: '8px',
              }}>{plan.name}</h3>

              <p style={{
                fontSize: '0.9rem', lineHeight: 1.5,
                color: plan.highlighted ? 'rgba(255,255,255,0.6)' : 'var(--text-muted)',
                marginBottom: '24px',
              }}>{plan.desc}</p>

              <div style={{ marginBottom: '28px' }}>
                <span style={{
                  fontSize: '3rem', fontWeight: 800,
                  fontFamily: 'var(--font-heading)',
                  color: plan.highlighted ? 'var(--primary-lt)' : 'var(--text-heading)',
                }}>{plan.price}</span>
                <span style={{
                  fontSize: '1rem',
                  color: plan.highlighted ? 'rgba(255,255,255,0.5)' : 'var(--text-muted)',
                }}>{plan.period}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: 1, marginBottom: '32px' }}>
                {plan.features.map((f) => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '20px', height: '20px', borderRadius: '50%', flexShrink: 0,
                      background: plan.highlighted ? 'var(--primary-lt)' : 'var(--accent)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Check size={12} color="white" strokeWidth={3} />
                    </div>
                    <span style={{
                      fontSize: '0.9rem',
                      color: plan.highlighted ? 'rgba(255,255,255,0.8)' : 'var(--text-body)',
                    }}>{f}</span>
                  </div>
                ))}
              </div>

              <button
                style={{
                  width: '100%',
                  padding: '14px',
                  borderRadius: 'var(--radius-full)',
                  border: plan.highlighted ? 'none' : '2px solid var(--border-strong)',
                  background: plan.highlighted ? 'var(--orange)' : 'transparent',
                  color: plan.highlighted ? 'white' : 'var(--text-heading)',
                  fontWeight: 600, fontSize: '0.95rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  if (plan.highlighted) e.target.style.background = 'var(--orange-hover)';
                  else { e.target.style.background = 'var(--text-heading)'; e.target.style.color = 'white'; }
                }}
                onMouseLeave={(e) => {
                  if (plan.highlighted) e.target.style.background = 'var(--orange)';
                  else { e.target.style.background = 'transparent'; e.target.style.color = 'var(--text-heading)'; }
                }}
              >
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #pricing .container > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
