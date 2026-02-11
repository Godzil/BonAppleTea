import React from 'react';
import { LANGUAGES, IDIOMS } from '../constants';

interface InputSectionProps {
  inputText: string;
  setInputText: (text: string) => void;
  inputLang: string;
  setInputLang: (lang: string) => void;
  outputLang: string;
  setOutputLang: (lang: string) => void;
  conversationLang: string;
  setConversationLang: (lang: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export const InputSection: React.FC<InputSectionProps> = ({
  inputText,
  setInputText,
  inputLang,
  setInputLang,
  outputLang,
  setOutputLang,
  conversationLang,
  setConversationLang,
  onGenerate,
  isLoading
}) => {
  const handleRandomIdiom = () => {
    const randomIndex = Math.floor(Math.random() * IDIOMS.length);
    setInputText(IDIOMS[randomIndex]);
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 mb-8 transition-colors duration-200">
      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <div className="flex-1">
          <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
            Input Language
          </label>
          <select
            value={inputLang}
            onChange={(e) => setInputLang(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-orange-500 focus:border-orange-500 block p-2.5 transition-colors duration-200"
          >
            {LANGUAGES.map((lang) => (
              <option key={`in-${lang.code}`} value={lang.name}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>
        
        <div className="flex items-center justify-center pt-6">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-slate-400 dark:text-slate-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
        </div>

        <div className="flex-1">
          <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
            Output Style (Language)
          </label>
          <select
            value={outputLang}
            onChange={(e) => setOutputLang(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-orange-500 focus:border-orange-500 block p-2.5 transition-colors duration-200"
          >
            {LANGUAGES.map((lang) => (
              <option key={`out-${lang.code}`} value={lang.name}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
            Conversation Language
          </label>
          <div className="flex flex-wrap gap-2">
            <button
               onClick={() => setConversationLang('English')}
               className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all ${conversationLang === 'English' ? 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-200 dark:border-orange-800' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-700'}`}
            >
              English
            </button>
            <button
               onClick={() => setConversationLang(inputLang)}
               className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all ${conversationLang === inputLang ? 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-200 dark:border-orange-800' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-700'}`}
            >
              Same as Input ({inputLang})
            </button>
            {inputLang !== outputLang && (
              <button
                onClick={() => setConversationLang(outputLang)}
                className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all ${conversationLang === outputLang ? 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-200 dark:border-orange-800' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-700'}`}
              >
                Same as Output ({outputLang})
              </button>
            )}
          </div>
      </div>

      <div className="relative">
        <div className="flex justify-between items-center mb-2">
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Text to transform
            </label>
            <button
            onClick={handleRandomIdiom}
            className="text-xs flex items-center gap-1 text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 font-medium transition-colors"
            >
            <span className="text-base">🎲</span> Surprise Me
            </button>
        </div>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Enter text here... e.g. 'Bon Appétit' or 'Knowledge is power'"
          className="w-full h-32 p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none text-lg text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 transition-all duration-200"
        />
        <div className="mt-4 flex justify-end">
          <button
            onClick={onGenerate}
            disabled={isLoading || !inputText.trim()}
            className={`
              flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-white shadow-lg transform transition-all duration-200
              ${isLoading || !inputText.trim() 
                ? 'bg-slate-300 dark:bg-slate-700 cursor-not-allowed shadow-none scale-95' 
                : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 hover:scale-105 hover:shadow-orange-200 dark:hover:shadow-orange-900/50'
              }
            `}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Cooking...
              </>
            ) : (
              <>
                <span>✨</span> Generate Magic
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};