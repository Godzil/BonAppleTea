import React from 'react';
import { FireConfig } from './FireEffect';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  fireConfig: FireConfig;
  setFireConfig: (config: FireConfig) => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose, fireConfig, setFireConfig }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md border border-slate-200 dark:border-slate-700 overflow-hidden transform transition-all scale-100">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold font-brand text-slate-800 dark:text-slate-100">About</h2>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-4 mb-8">
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              <strong className="text-orange-500">Bone Apple Tea</strong> is a project dedicated to the fine art of malapropisms. 
              It uses the Google Gemini API to phonetically reconstruct your sentences into hilarious nonsense.
            </p>
            <p className="text-xs text-slate-500">
              Built with React 19, Tailwind CSS, and Google Gemini 1.5/2.0 Models.
            </p>
          </div>

          {/* Secret Settings Area */}
          <div className="bg-slate-100 dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
              <span>🛠️</span> Secret Settings
            </h3>
            
            {/* Toggle Fire */}
            <div className="flex items-center justify-between mb-4">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Enable "Old School" Fire
              </label>
              <input 
                type="checkbox" 
                checked={fireConfig.enabled}
                onChange={(e) => setFireConfig({ ...fireConfig, enabled: e.target.checked })}
                className="w-5 h-5 text-orange-500 rounded focus:ring-orange-500 border-gray-300 dark:border-slate-600 dark:bg-slate-700"
              />
            </div>

            {fireConfig.enabled && (
              <div className="space-y-4 animate-fade-in-up">
                 {/* Color Picker */}
                 <div>
                    <label className="block text-xs font-medium text-slate-500 mb-2">Flame Color</label>
                    <div className="flex gap-2">
                      {(['classic', 'blue', 'green', 'purple'] as const).map((mode) => (
                        <button
                          key={mode}
                          onClick={() => setFireConfig({ ...fireConfig, colorMode: mode })}
                          className={`
                            w-8 h-8 rounded-full border-2 transition-transform hover:scale-110
                            ${fireConfig.colorMode === mode ? 'border-white ring-2 ring-slate-400' : 'border-transparent'}
                          `}
                          style={{
                            backgroundColor: mode === 'classic' ? '#ff4500' : mode === 'blue' ? '#00bfff' : mode === 'green' ? '#32cd32' : '#9932cc'
                          }}
                          title={mode}
                        />
                      ))}
                    </div>
                 </div>

                 {/* Wind Slider */}
                 <div>
                    <div className="flex justify-between text-xs text-slate-500 mb-1">
                      <span>Wind Direction</span>
                      <span>{fireConfig.wind > 0 ? 'Right' : fireConfig.wind < 0 ? 'Left' : 'None'}</span>
                    </div>
                    <input 
                      type="range" 
                      min="-3" 
                      max="3" 
                      step="1"
                      value={fireConfig.wind}
                      onChange={(e) => setFireConfig({ ...fireConfig, wind: parseInt(e.target.value) })}
                      className="w-full h-2 bg-slate-300 dark:bg-slate-600 rounded-lg appearance-none cursor-pointer accent-orange-500"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                        <span>-3</span>
                        <span>0</span>
                        <span>3</span>
                    </div>
                 </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="bg-slate-50 dark:bg-slate-950 px-6 py-4 flex justify-end">
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 dark:bg-slate-700 text-white rounded-lg text-sm font-medium hover:bg-slate-800 dark:hover:bg-slate-600 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};