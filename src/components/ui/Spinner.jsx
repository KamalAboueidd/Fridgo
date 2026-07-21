import React from 'react';
import { ChefHat } from 'lucide-react';

export default function Spinner({ size = 'md', text = 'Loading...' }) {
  const sizeClasses = {
    sm: 'w-6 h-6 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-14 h-14 text-lg',
  };

  const ringSizes = {
    sm: 'w-8 h-8 border-2',
    md: 'w-14 h-14 border-4',
    lg: 'w-20 h-20 border-4',
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 space-y-4">
      <div className="relative flex items-center justify-center">
        {/* Animated spin ring */}
        <div className={`border-accent/20 border-t-accent rounded-full animate-spin ${ringSizes[size]}`} />
        
        {/* Centered Chef Icon */}
        <div className="absolute inset-0 flex items-center justify-center animate-pulse">
          <ChefHat className={`text-accent ${size === 'sm' ? 'w-4 h-4' : size === 'md' ? 'w-6 h-6' : 'w-10 h-10'}`} />
        </div>
      </div>
      
      {text && (
        <p className="text-[10px] font-mono font-bold tracking-widest text-accent uppercase animate-pulse">
          {text}
        </p>
      )}
    </div>
  );
}
