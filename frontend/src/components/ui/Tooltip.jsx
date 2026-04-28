import React, { useState } from 'react';

export default function Tooltip({ children, content }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div 
          className="absolute z-50 px-2 py-1 text-xs bottom-full mb-2 left-1/2 transform -translate-x-1/2"
          style={{
            backgroundColor: 'var(--text-heading)',
            color: 'var(--bg-base)',
            borderRadius: 'var(--radius-sm)',
            boxShadow: 'var(--shadow-md)',
            whiteSpace: 'nowrap'
          }}
        >
          {content}
          <div 
            className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 border-4 border-transparent"
            style={{ borderTopColor: 'var(--text-heading)' }}
          />
        </div>
      )}
    </div>
  );
}
