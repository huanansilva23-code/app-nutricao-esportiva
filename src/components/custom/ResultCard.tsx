'use client';

import { ReactNode } from 'react';

interface ResultCardProps {
  icon: string;
  title: string;
  children: ReactNode;
  className?: string;
}

export default function ResultCard({ icon, title, children, className = '' }: ResultCardProps) {
  return (
    <div className={`bg-zinc-900 border border-zinc-800 rounded-2xl shadow-lg p-6 ${className}`}>
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">{icon}</span>
        <h3 className="text-xl font-bold text-gray-300">{title}</h3>
      </div>
      {children}
    </div>
  );
}
