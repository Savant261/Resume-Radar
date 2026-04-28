import React from 'react';

export default function Card({ children, className = '', style = {}, ...props }) {
  const defaultStyle = {
    backgroundColor: 'var(--bg-base)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-sm)',
    padding: '20px 24px',
    ...style
  };

  return (
    <div style={defaultStyle} className={className} {...props}>
      {children}
    </div>
  );
}
