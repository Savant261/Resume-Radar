import React from 'react';

export default function Input({
  label,
  error,
  className = '',
  id,
  ...props
}) {
  const generatedId = id || `input-${Math.random().toString(36).substring(2, 9)}`;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label 
          htmlFor={generatedId} 
          style={{ color: 'var(--text-body)', fontSize: '14px', fontWeight: '500' }}
        >
          {label}
        </label>
      )}
      <input
        id={generatedId}
        style={{
          width: '100%',
          padding: '10px 14px',
          backgroundColor: 'var(--bg-base)',
          border: `1px solid ${error ? 'var(--danger)' : 'var(--border)'}`,
          borderRadius: 'var(--radius-sm)',
          color: 'var(--text-heading)',
          fontSize: '15px',
          outline: 'none',
          transition: 'border-color 0.2s',
        }}
        onFocus={(e) => {
          if (!error) e.target.style.borderColor = 'var(--primary)';
        }}
        onBlur={(e) => {
          if (!error) e.target.style.borderColor = 'var(--border)';
        }}
        {...props}
      />
      {error && (
        <span style={{ color: 'var(--danger)', fontSize: '13px', marginTop: '4px' }}>
          {error}
        </span>
      )}
    </div>
  );
}
