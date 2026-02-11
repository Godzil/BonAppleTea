import React from 'react';
import { ConversationTurn, Personality } from '../types';
import { AudioPlayer } from './AudioPlayer';
import { generateConversationAudio } from '../services/geminiService';

interface ConversationDisplayProps {
  conversation: ConversationTurn[];
  personality: Personality;
}

export const ConversationDisplay: React.FC<ConversationDisplayProps> = ({ conversation, personality }) => {
  if (!conversation || conversation.length === 0) return null;

  const handleGenerateAudio = async () => {
    return await generateConversationAudio(conversation, personality.voiceName);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 animate-fade-in-up delay-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Overheard Conversation
        </h3>
        <AudioPlayer onPlayRequest={handleGenerateAudio} label="Listen to Discussion" />
      </div>

      <div className="space-y-4">
        {conversation.map((turn, index) => {
          const isPersonality = turn.speaker === 'Personality';
          return (
            <div 
              key={index} 
              className={`flex gap-3 ${isPersonality ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`
                flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm
                ${isPersonality ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-600'}
              `}>
                {isPersonality ? personality.icon : '👤'}
              </div>
              <div className={`
                max-w-[80%] p-3 rounded-2xl text-sm
                ${isPersonality 
                  ? 'bg-orange-50 dark:bg-orange-900/20 text-orange-900 dark:text-orange-100 rounded-tr-none' 
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-tl-none'
                }
              `}>
                <p className="font-semibold text-xs mb-1 opacity-50">
                   {isPersonality ? personality.name : 'Stranger'}
                </p>
                <p>{turn.text}</p>
                {turn.translation && (
                  <p className="mt-2 pt-2 border-t border-black/10 dark:border-white/10 text-xs italic opacity-70">
                    {turn.translation}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};