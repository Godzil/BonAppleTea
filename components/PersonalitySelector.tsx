import React from 'react';
import { Personality, PersonalityId } from '../types';
import { PERSONALITIES } from '../constants';

interface PersonalitySelectorProps {
  selectedId: PersonalityId;
  onSelect: (id: PersonalityId) => void;
}

export const PersonalitySelector: React.FC<PersonalitySelectorProps> = ({ selectedId, onSelect }) => {
  return (
    <div className="mb-8">
      <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4 px-1">
        Choose a Personality
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {PERSONALITIES.map((p) => (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            className={`
              relative p-4 rounded-xl text-left transition-all duration-200 border-2
              flex items-start gap-4 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-400
              ${selectedId === p.id 
                ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-500 ring-1 ring-orange-500' 
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-orange-300 dark:hover:border-orange-500/50'
              }
            `}
          >
            <div className={`
              text-3xl p-2 rounded-lg transition-colors duration-200
              ${selectedId === p.id ? 'bg-orange-100 dark:bg-orange-500/20' : 'bg-slate-100 dark:bg-slate-700'}
            `}>
              {p.icon}
            </div>
            <div>
              <h4 className={`font-bold transition-colors duration-200 ${selectedId === p.id ? 'text-orange-900 dark:text-orange-100' : 'text-slate-800 dark:text-slate-200'}`}>
                {p.name}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed transition-colors duration-200">
                {p.description}
              </p>
            </div>
            {selectedId === p.id && (
              <div className="absolute top-2 right-2 w-3 h-3 bg-orange-500 rounded-full"></div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};