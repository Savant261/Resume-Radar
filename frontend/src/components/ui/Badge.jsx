import React from 'react';

export default function Badge({ 
  children, 
  type = 'slate',
  className = '',
  ...props
}) {
  const typeStyles = {
    cyan: { backgroundColor: 'var(--cyan-bg)', color: 'var(--primary)' },
    violet: { backgroundColor: 'var(--violet-bg)', color: 'var(--violet)' },
    warning: { backgroundColor: 'var(--warning-bg)', color: 'var(--warning)' },
    success: { backgroundColor: 'var(--success-bg)', color: 'var(--success)' },
    danger: { backgroundColor: 'var(--danger-bg)', color: 'var(--danger)' },
    slate: { backgroundColor: 'var(--slate-bg)', color: 'var(--slate)' },
  };

  const style = {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '2px 8px',
    borderRadius: '9999px', // pill shape
    fontSize: '12px',
    fontWeight: '600',
    whiteSpace: 'nowrap',
    ...typeStyles[type]
  };

  return (
    <span style={style} className={className} {...props}>
      {children}
    </span>
  );
}
