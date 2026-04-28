import React from 'react';

export default function ScoreRing({ score = 0, size = 'md', className = '' }) {
  const sizeMap = {
    sm: { radius: 24, strokeWidth: 4, font: '14px' },
    md: { radius: 36, strokeWidth: 6, font: '20px' },
    lg: { radius: 50, strokeWidth: 8, font: '28px' }
  };
  
  const { radius, strokeWidth, font } = sizeMap[size];
  const normalizedRadius = radius - strokeWidth * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div 
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: radius * 2, height: radius * 2 }}
    >
      <svg
        height={radius * 2}
        width={radius * 2}
        className="transform -rotate-90"
      >
        <circle
          stroke="var(--bg-pale)"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke="var(--cyan)"
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference + ' ' + circumference}
          style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.5s ease-in-out' }}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
      </svg>
      <div 
        className="absolute inset-0 flex items-center justify-center"
        style={{ color: 'var(--text-heading)', fontWeight: '700', fontSize: font, fontFamily: 'var(--font-mono)' }}
      >
        {score}
      </div>
    </div>
  );
}
