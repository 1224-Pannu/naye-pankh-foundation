import React from 'react';

export const SkeletonCard = () => {
  return (
    <div className="rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm p-4 flex flex-col gap-4">
      <div className="w-full h-48 rounded-xl shimmer" />
      <div className="w-1/3 h-4 rounded shimmer" />
      <div className="w-full h-6 rounded shimmer" />
      <div className="w-3/4 h-4 rounded shimmer" />
      <div className="flex justify-between items-center mt-2">
        <div className="w-1/3 h-8 rounded-lg shimmer" />
        <div className="w-1/4 h-4 rounded shimmer" />
      </div>
    </div>
  );
};

export const SkeletonText = ({ lines = 3 }) => {
  return (
    <div className="flex flex-col gap-2.5 w-full">
      {Array.from({ length: lines }).map((_, idx) => (
        <div
          key={idx}
          className="h-4 rounded shimmer"
          style={{ width: idx === lines - 1 ? '60%' : '100%' }}
        />
      ))}
    </div>
  );
};

export const SkeletonGrid = ({ count = 3 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <SkeletonCard key={idx} />
      ))}
    </div>
  );
};
