import React, { useState } from 'react';
import { ConversationTurn, Personality } from '../types';
import { AudioPlayer } from './AudioPlayer';
import { generateConversationAudio } from '../services/geminiService';
import { ChatInterface } from './ChatInterface';

interface ConversationDisplayProps {
  conversation: ConversationTurn[];
  personality: Personality;
}

export const ConversationDisplay: React.FC<ConversationDisplayProps> = ({ conversation, personality }) => {
  const [activeTab, setActiveTab] = useState<'generated' | 'chat'>('generated');

  if (!conversation && activeTab === 'generated') return null;

  const handleGenerateAudio = async () => {
    return await generateConversationAudio(conversation, personality.voiceName);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 animate-fade-in-up delay-100 overflow-hidden">
      {/* Tabs Header */}
      <div className="flex border-b border-slate-200 dark:border-slate-700">
        <button
          onClick={() => setActiveTab('generated')}
          className={`flex-1 py-4 text-sm font-medium text-center transition-colors ${
            activeTab === 'generated'
              ? 'bg-white dark:bg-slate-800 text-orange-600 dark:text-orange-400 border-b-2 border-orange-500'
              : 'bg-slate-50 dark:bg-slate-900 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
          }`}
        >
          Overheard Conversation
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 py-4 text-sm font-medium text-center transition-colors ${
            activeTab === 'chat'
              ? 'bg-white dark:bg-slate-800 text-orange-600 dark:text-orange-400 border-b-2 border-orange-500'
              : 'bg-slate-50 dark:bg-slate-900 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
          }`}
        >
          Chat with {personality.name}
        </button>
      </div>

      {/* Tab Content */}
      <div className="min-h-[300px]">
        {activeTab === 'generated' && (
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Transcript
              </h3>
              <AudioPlayer onPlayRequest={handleGenerateAudio} label="Listen to Discussion" />
            </div>

            <div className="space-y-4">
              {conversation && conversation.map((turn, index) => {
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
        )}

        {activeTab === 'chat' && (
          <ChatInterface personality={personality} />
        )}
      </div>
    </div>
  );
};