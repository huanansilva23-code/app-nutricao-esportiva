'use client';

import { ReactNode } from 'react';

interface QuizCardProps {
  title: string;
  children: ReactNode;
}

export default function QuizCard({ title, children }: QuizCardProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-lg p-6 sm:p-8 w-full max-w-2xl mx-auto">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-300 mb-6">
        {title}
      </h2>
      {children}
    </div>
  );
}
