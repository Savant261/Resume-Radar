import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Screen Resumes', path: '/screen' },
    { name: 'Bias Report', path: '/bias-report' },
    { name: 'Talent Map', path: '/talent-map' },
    { name: 'Reports', path: '/reports' },
    { name: 'Pricing', path: '/pricing' },
  ];

  const usageCount = 12; // Placeholder for now
  const usageMax = 50;
  const usagePercent = (usageCount / usageMax) * 100;

  return (
    <aside 
      className="fixed inset-y-0 left-0 flex flex-col w-60 z-30"
      style={{
        backgroundColor: 'var(--bg-base)',
        borderRight: '1px solid var(--border)'
      }}
    >
      <div className="flex items-center justify-center h-16 border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-2">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="3" width="20" height="18" rx="2" stroke="var(--primary)" strokeWidth="2"/>
              <circle cx="9" cy="9" r="2" fill="var(--cyan)"/>
              <line x1="14" y1="9" x2="18" y2="9" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round"/>
              <line x1="6" y1="15" x2="18" y2="15" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          <span style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '1.1rem', fontFamily: 'var(--font-mono)' }}>
            ResumeRadar
          </span>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => `
              flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors
              ${isActive ? 'bg-[var(--primary-bg)] text-[var(--primary)]' : 'text-[var(--text-body)] hover:bg-[var(--bg-section)]'}
            `}
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t" style={{ borderColor: 'var(--border)' }}>
        <div className="mb-4">
          <div className="flex justify-between text-xs mb-1">
            <span style={{ color: 'var(--text-body)' }}>{usageCount} / {usageMax} resumes used</span>
          </div>
          <div className="w-full h-1.5 rounded-full" style={{ backgroundColor: 'var(--bg-pale)' }}>
            <div 
              className="h-full rounded-full" 
              style={{ width: `${usagePercent}%`, backgroundColor: 'var(--cyan)' }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white" style={{ backgroundColor: 'var(--primary-lt)' }}>
            JS
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate" style={{ color: 'var(--text-heading)' }}>Jane Smith</p>
            <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>jane@company.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
