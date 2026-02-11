import React, { useState } from 'react';
import { Header } from './components/Header';
import { PersonalitySelector } from './components/PersonalitySelector';
import { InputSection } from './components/InputSection';
import { ResultDisplay } from './components/ResultDisplay';
import { ConversationDisplay } from './components/ConversationDisplay';
import { LoadingAnimation } from './components/LoadingAnimation';
import { AboutModal } from './components/AboutModal';
import { FireConfig } from './components/FireEffect';
import { generateBoneAppleTea } from './services/geminiService';
import { GenerationResult, PersonalityId } from './types';
import { PERSONALITIES } from './constants';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [inputLang, setInputLang] = useState('English');
  const [outputLang, setOutputLang] = useState('English');
  const [conversationLang, setConversationLang] = useState('English');
  const [selectedPersonalityId, setSelectedPersonalityId] = useState<PersonalityId>(PersonalityId.CLASSIC);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Easter Egg States
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [fireConfig, setFireConfig] = useState<FireConfig>({
    enabled: false,
    wind: 0,
    colorMode: 'classic'
  });

  const handleGenerate = async () => {
    if (!inputText.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const personality = PERSONALITIES.find(p => p.id === selectedPersonalityId) || PERSONALITIES[0];
      
      const responseString = await generateBoneAppleTea(
        inputText, 
        inputLang, 
        outputLang,
        conversationLang,
        personality
      );
      
      const parsedData = JSON.parse(responseString);

      setResult({
        original: inputText,
        result: parsedData.malapropism,
        personality: selectedPersonalityId,
        transliteration: parsedData.transliteration,
        explanation: parsedData.explanation,
        monologue: parsedData.monologue,
        conversation: parsedData.conversation,
        validScenario: parsedData.validScenario,
        confusionScore: parsedData.confusionScore
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const currentPersonality = PERSONALITIES.find(p => p.id === selectedPersonalityId) || PERSONALITIES[0];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20 transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Header 
          onOpenAbout={() => setIsAboutOpen(true)} 
          fireConfig={fireConfig}
        />
        
        <main className="space-y-8">
          <PersonalitySelector 
            selectedId={selectedPersonalityId} 
            onSelect={setSelectedPersonalityId} 
          />
          
          <InputSection
            inputText={inputText}
            setInputText={setInputText}
            inputLang={inputLang}
            setInputLang={setInputLang}
            outputLang={outputLang}
            setOutputLang={setOutputLang}
            conversationLang={conversationLang}
            setConversationLang={setConversationLang}
            onGenerate={handleGenerate}
            isLoading={isLoading}
          />

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 rounded-md animate-fade-in">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700 dark:text-red-300">
                    {error}
                  </p>
                </div>
              </div>
            </div>
          )}

          {isLoading && <LoadingAnimation personalityId={selectedPersonalityId} />}
          
          <ResultDisplay result={result} />

          {result && result.conversation && (
            <ConversationDisplay 
              conversation={result.conversation}
              personality={currentPersonality}
            />
          )}
        </main>
      </div>

      <footer className="text-center mt-20 text-slate-400 dark:text-slate-500 text-sm">
        <p>Powered by Google Gemini</p>
      </footer>

      <AboutModal 
        isOpen={isAboutOpen} 
        onClose={() => setIsAboutOpen(false)}
        fireConfig={fireConfig}
        setFireConfig={setFireConfig}
      />
    </div>
  );
};

export default App;