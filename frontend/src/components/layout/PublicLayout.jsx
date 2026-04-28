import React from 'react';
import Navbar from './Navbar';

export default function PublicLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg-base)' }}>
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
