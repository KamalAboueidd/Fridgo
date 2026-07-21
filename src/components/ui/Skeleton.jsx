import React from 'react';

export const Skeleton = ({ className = '' }) => {
  return (
    <div className={`animate-pulse rounded-lg bg-white/5 border border-white/5 ${className}`} />
  );
};

export const RecipeSkeleton = () => {
  return (
    <div className="glass-panel p-4 rounded-xl border-white/5 flex flex-col space-y-3">
      <Skeleton className="w-full h-36 rounded-lg" />
      <div className="flex justify-between items-center">
        <Skeleton className="w-1/2 h-5" />
        <Skeleton className="w-1/4 h-4" />
      </div>
      <Skeleton className="w-full h-12" />
      <div className="flex space-x-2 pt-1">
        <Skeleton className="w-16 h-6 rounded-full" />
        <Skeleton className="w-16 h-6 rounded-full" />
        <Skeleton className="w-16 h-6 rounded-full" />
      </div>
    </div>
  );
};

export const InventorySkeleton = () => {
  return (
    <div className="space-y-3">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-white/5 bg-white/[0.02]">
          <div className="flex items-center space-x-3">
            <Skeleton className="w-5 h-5 rounded-md" />
            <div className="space-y-2">
              <Skeleton className="w-28 h-4" />
              <Skeleton className="w-16 h-3" />
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Skeleton className="w-14 h-5 rounded-full" />
            <Skeleton className="w-6 h-6 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
};
