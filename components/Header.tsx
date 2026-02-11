import React from 'react';
import { FireEffect, FireConfig } from './FireEffect';

interface HeaderProps {
  onOpenAbout: () => void;
  fireConfig: FireConfig;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAbout, fireConfig }) => {
  return (
    <header className="relative text-center py-8 px-4 sm:px-6 lg:px-8">
      {/* About Button - Absolute Top Right */}
      <button 
        onClick={onOpenAbout}
        className="absolute top-4 right-4 sm:top-8 sm:right-8 p-2 text-slate-400 hover:text-orange-500 transition-colors z-50"
        title="About & Secrets"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />
        </svg>
      </button>

      {/* Emojis - Higher Z-index to stay above fire */}
      <div className="flex justify-center items-center gap-3 mb-2 relative z-30">
        <span className="text-4xl">🍖</span>
        <span className="text-4xl">🍎</span>
        <span className="text-4xl">☕</span>
      </div>
      
      {/* Container for Title and Fire */}
      <div className="relative inline-block mb-4">
        <FireEffect config={fireConfig} />
        <h1 className="relative z-10 text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 drop-shadow-sm">
          Bone Apple Tea
        </h1>
      </div>

      <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-light transition-colors duration-200">
        Transform your text into phonetic masterpieces. <br className="hidden sm:inline" />
        Select a personality, choose your languages, and witness the confusion.
      </p>
    </header>
  );
};