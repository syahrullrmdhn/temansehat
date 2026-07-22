import React from 'react';

export default function LoadingSpinner({ text = 'Memuat...' }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px]" role="status" aria-label={text}>
      <div className="relative w-10 h-10">
        <div className="absolute inset-0 rounded-full border-4 border-slate-200" />
        <div className="absolute inset-0 rounded-full border-4 border-t-ts-primary border-r-transparent border-b-transparent border-l-transparent animate-spin" />
      </div>
      <p className="mt-4 text-xs font-bold text-slate-400 tracking-wider uppercase">{text}</p>
    </div>
  );
}
