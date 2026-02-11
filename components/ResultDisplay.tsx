import React, { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import { GenerationResult, PersonalityId } from '../types';
import { PERSONALITIES } from '../constants';
import { AudioPlayer } from './AudioPlayer';
import { generateSingleSpeakerAudio } from '../services/geminiService';

interface ResultDisplayProps {
  result: GenerationResult | null;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  if (!result) return null;

  const personality = PERSONALITIES.find(p => p.id === result.personality);
  
  const handleCopy = () => {
    navigator.clipboard.writeText(result.result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async () => {
    if (cardRef.current) {
      setIsDownloading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const dataUrl = await toPng(cardRef.current, {
          cacheBust: true,
          pixelRatio: 2,
          backgroundColor: 'transparent',
          skipAutoScale: true
        });
        
        const link = document.createElement('a');
        link.download = `bone-apple-tea-${Date.now()}.png`;
        link.href = dataUrl;
        link.click();
      } catch (err) {
        console.error('Failed to download image', err);
      } finally {
        setIsDownloading(false);
      }
    }
  };

  const handleGenerateAudio = async () => {
    if (!personality) throw new Error("Personality not found");
    return await generateSingleSpeakerAudio(result.result, personality.voiceName);
  };

  // Helper for Confusion Score
  const getConfusionVisuals = (score: number = 5) => {
      let color = 'bg-blue-500';
      let text = 'Mildly Confusing';
      let emoji = '🤨';

      if (score >= 8) {
          color = 'bg-red-500';
          text = 'Brain Melting';
          emoji = '🤯';
      } else if (score >= 5) {
          color = 'bg-orange-500';
          text = 'Visibly Shaken';
          emoji = '🥴';
      }

      return { color, text, emoji };
  };

  const confusion = getConfusionVisuals(result.confusionScore);

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* The Card Container that gets captured */}
      <div ref={cardRef} className="bg-gradient-to-br from-indigo-900 to-slate-900 p-1 rounded-2xl shadow-xl">
        <div className="bg-slate-900 rounded-xl p-6 sm:p-8 relative overflow-hidden">
          
          {/* Background decorative elements */}
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-white opacity-5 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-32 h-32 bg-orange-500 opacity-10 rounded-full blur-2xl"></div>

          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-2">
                    <span className="text-2xl">{personality?.icon}</span>
                    <span className="text-slate-400 text-sm font-medium uppercase tracking-widest">
                        {personality?.name} Output
                    </span>
                </div>
                {/* Confusion Badge */}
                {result.confusionScore && (
                    <div className="flex flex-col items-end">
                         <div className="flex items-center gap-1 bg-slate-800 rounded-full px-2 py-1 border border-slate-700">
                             <span className="text-xs text-slate-400 font-bold uppercase">Confusion Lvl</span>
                             <span className="text-sm">{confusion.emoji}</span>
                         </div>
                         <div className="w-24 h-1.5 bg-slate-800 rounded-full mt-1 overflow-hidden">
                             <div 
                                className={`h-full ${confusion.color} transition-all duration-1000`} 
                                style={{ width: `${(result.confusionScore / 10) * 100}%` }}
                             ></div>
                         </div>
                    </div>
                )}
            </div>

            <div className="mb-8">
              <p className="text-4xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-200 via-white to-orange-100 leading-tight brand-font">
                "{result.result}"
              </p>
              {result.transliteration && (
                <p className="text-slate-400 font-mono text-lg mt-3 italic opacity-80">
                  /{result.transliteration}/
                </p>
              )}
            </div>

            <div className="flex flex-col items-start gap-6 pt-6 border-t border-slate-700">
               <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Original Text</p>
                    <p className="text-slate-300 font-medium italic text-lg">"{result.original}"</p>
                  </div>
                   {result.explanation && (
                    <div>
                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Literal Translation</p>
                        <p className="text-slate-400 text-sm">
                            {result.explanation}
                        </p>
                    </div>
                )}
              </div>

               
               {result.validScenario && (
                 <div className="w-full bg-slate-800/80 p-4 rounded-lg border border-slate-700/50">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">💡</span>
                        <p className="text-slate-300 text-xs font-bold uppercase tracking-wider">When to actually use this:</p>
                    </div>
                   <p className="text-slate-200 text-sm leading-relaxed">
                     {result.validScenario}
                   </p>
                 </div>
               )}

               {result.monologue && (
                 <div className="w-full relative pl-4 border-l-2 border-orange-500/30">
                   <p className="text-orange-200/60 text-xs font-bold uppercase mb-1">{personality?.name} says:</p>
                   <p className="text-orange-100/90 text-sm italic">
                     "{result.monologue}"
                   </p>
                 </div>
               )}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 items-center">
          <div className="flex items-center">
             <AudioPlayer onPlayRequest={handleGenerateAudio} label="Read Aloud" />
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all
                bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700
              `}
            >
              {isDownloading ? (
                <svg className="animate-spin h-4 w-4 text-slate-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
              ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                  </svg>
              )}
              Download Image
            </button>

            <button
              onClick={handleCopy}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all
                ${copied 
                  ? 'bg-green-500/20 text-green-600 dark:text-green-400 border border-green-500/20' 
                  : 'bg-slate-900 text-white hover:bg-slate-800'
                }
              `}
            >
              {copied ? (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy Text
                </>
              )}
            </button>
          </div>
      </div>
    </div>
  );
};