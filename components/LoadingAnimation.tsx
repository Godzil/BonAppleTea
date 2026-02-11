import React from 'react';
import { PersonalityId } from '../types';

interface LoadingAnimationProps {
  personalityId: PersonalityId;
}

export const LoadingAnimation: React.FC<LoadingAnimationProps> = ({ personalityId }) => {
  const getConfig = () => {
    switch (personalityId) {
      case PersonalityId.CHEF:
        return {
          emoji: '🍳',
          secondary: '👨‍🍳',
          text: 'Cooking up the ingredients...',
          monologue: "Just a dash of phonetic oregano...",
          animation: 'animate-bounce',
          secondaryAnimation: 'animate-flip'
        };
      case PersonalityId.POET:
        return {
          emoji: '✒️',
          secondary: '📜',
          text: 'Composing a masterpiece...',
          monologue: "In the garden of vowels, I pick the strangest flowers...",
          animation: 'animate-pulse',
          secondaryAnimation: 'animate-float'
        };
      case PersonalityId.CORPORATE:
        return {
          emoji: '🤝',
          secondary: '💼',
          text: 'Synergizing the jargon...',
          monologue: "Circling back to align on the core competency of confusion...",
          animation: 'animate-pulse',
          secondaryAnimation: 'animate-shake'
        };
      case PersonalityId.CHAOTIC:
        return {
          emoji: '🌪️',
          secondary: '🤪',
          text: 'Destroying the dictionary...',
          monologue: "WORDS ARE JUST SOUNDS TRAPPED IN INK AAAAAH!",
          animation: 'animate-spin',
          secondaryAnimation: 'animate-wiggle'
        };
      case PersonalityId.MEME:
        return {
          emoji: '🐸',
          secondary: '🔥',
          text: 'Cooking the memes...',
          monologue: "Bro is literally regenerating the text fr fr...",
          animation: 'animate-bounce',
          secondaryAnimation: 'animate-bounce'
        };
      case PersonalityId.GRANDPARENT:
        return {
          emoji: '🧶',
          secondary: '🍪',
          text: 'Finding my reading glasses...',
          monologue: "Now where did I put that word? It was right here next to the hard candies...",
          animation: 'animate-pulse',
          secondaryAnimation: 'animate-rock'
        };
      case PersonalityId.FORMAL:
        return {
          emoji: '🎩',
          secondary: '🧐',
          text: 'Polishing the monocle...',
          monologue: "Indubitably, one must ensure the homophones are strictly proper.",
          animation: 'animate-pulse',
          secondaryAnimation: 'animate-float'
        };
      case PersonalityId.CLASSIC:
      default:
        return {
          emoji: '🍖',
          secondary: '🍎',
          text: 'Consulting the archives...',
          monologue: "Checking the dictionary... wait, that's a cookbook.",
          animation: 'animate-bounce',
          secondaryAnimation: 'animate-wiggle'
        };
    }
  };

  const config = getConfig();

  return (
    <div className="flex flex-col items-center justify-center py-12 animate-fade-in text-center px-4">
      <div className="relative mb-6">
        <div className={`text-6xl ${config.animation}`}>
          {config.emoji}
        </div>
        <div className={`text-4xl absolute -bottom-2 -right-4 ${config.secondaryAnimation}`}>
          {config.secondary}
        </div>
      </div>
      <p className="text-slate-500 dark:text-slate-400 font-bold text-lg animate-pulse mb-2">
        {config.text}
      </p>
      <p className="text-sm text-orange-500 dark:text-orange-400 italic max-w-md">
        "{config.monologue}"
      </p>
    </div>
  );
};