import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="flex justify-center items-center gap-3 mb-2">
        <span className="text-4xl">🍖</span>
        <span className="text-4xl">🍎</span>
        <span className="text-4xl">☕</span>
      </div>
      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mb-4 drop-shadow-sm">
        Bone Apple Tea
      </h1>
      <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-light transition-colors duration-200">
        Transform your text into phonetic masterpieces. <br className="hidden sm:inline" />
        Select a personality, choose your languages, and witness the confusion.
      </p>
    </header>
  );
};