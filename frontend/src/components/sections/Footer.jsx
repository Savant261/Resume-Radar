import React from 'react';
import { Radar } from 'lucide-react';
import { Link } from 'react-router-dom';

const footerLinks = {
  Product: ['Features', 'Pricing', 'Use Cases', 'Changelog'],
  Company: ['About', 'Blog', 'Careers', 'Contact'],
  Resources: ['Documentation', 'API Reference', 'Privacy Policy', 'Terms of Service'],
};

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--gray-900)',
      padding: '60px 0 32px',
      color: 'rgba(255,255,255,0.6)',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          gap: '40px',
          marginBottom: '48px',
        }}>
          {/* Brand */}
          <div>
            <Link to="/" style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              marginBottom: '16px',
            }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--primary), var(--primary-lt))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Radar style={{ width: '20px', height: '20px', color: 'white' }} />
              </div>
              <span style={{
                fontFamily: 'var(--font-heading)', fontWeight: 700,
                fontSize: '1.25rem', color: 'white',
              }}>ResumeRadar</span>
            </Link>
            <p style={{
              fontSize: '0.9rem', lineHeight: 1.6, maxWidth: '280px',
              color: 'rgba(255,255,255,0.5)',
            }}>
              AI-powered resume screening that understands context, removes bias, and finds
              the talent your keywords miss.
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 style={{
                color: 'white', fontSize: '0.9rem', fontWeight: 700,
                fontFamily: 'var(--font-body)', marginBottom: '16px',
                textTransform: 'uppercase', letterSpacing: '0.5px',
              }}>{title}</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    style={{
                      fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--primary-lt)'}
                    onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.5)'}
                  >{link}</a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.1)',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>
            © {new Date().getFullYear()} ResumeRadar. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            {['Twitter', 'LinkedIn', 'GitHub'].map((s) => (
              <a
                key={s}
                href="#"
                style={{
                  fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--primary-lt)'}
                onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.4)'}
              >{s}</a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer .container > div:first-child {
            grid-template-columns: 1fr 1fr !important;
            gap: 32px !important;
          }
        }
        @media (max-width: 480px) {
          footer .container > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
