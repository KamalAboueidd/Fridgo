import React from 'react';

export default function Spinner({ size = 'md', text = 'Analyzing...' }) {
  const ringSizes = {
    sm: 'w-5 h-5 border-2',
    md: 'w-7 h-7 border-2',
    lg: 'w-10 h-10 border-2',
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 space-y-2.5">
      <div
        className={`rounded-full border-white/15 border-t-accent animate-spin ${ringSizes[size] || ringSizes.md}`}
      />
      {text && (
        <p className="text-xs font-medium text-darkMuted">
          {text}
        </p>
      )}
    </div>
  );
}
