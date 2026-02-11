import React, { useState, useEffect, useRef } from 'react';
import { Chat, GenerateContentResponse } from "@google/genai";
import { Personality } from '../types';
import { createChatSession } from '../services/geminiService';

interface ChatInterfaceProps {
  personality: Personality;
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

const MAX_TURNS = 40;

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ personality }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [turnCount, setTurnCount] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reset chat when personality changes
    try {
        const chat = createChatSession(personality);
        setChatSession(chat);
        setMessages([{ role: 'model', text: `*A wild ${personality.name} appears!*` }]);
        setTurnCount(0);
    } catch (e) {
        console.error("Failed to init chat", e);
    }
  }, [personality]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isStreaming]);

  const handleSend = async () => {
    if (!input.trim() || !chatSession || isStreaming || turnCount >= MAX_TURNS) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setTurnCount(prev => prev + 1);
    setIsStreaming(true);

    try {
        // Add a placeholder for the model response
        setMessages(prev => [...prev, { role: 'model', text: '' }]);
        
        const resultStream = await chatSession.sendMessageStream({ message: userMsg });
        
        let fullText = "";
        
        for await (const chunk of resultStream) {
            const c = chunk as GenerateContentResponse;
            if (c.text) {
                fullText += c.text;
                setMessages(prev => {
                    const newMsgs = [...prev];
                    newMsgs[newMsgs.length - 1] = { role: 'model', text: fullText };
                    return newMsgs;
                });
            }
        }
    } catch (error) {
        console.error("Chat error:", error);
        setMessages(prev => [...prev, { role: 'model', text: "*Coughs* ... sorry, I lost my train of thought." }]);
    } finally {
        setIsStreaming(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[500px] bg-slate-50 dark:bg-slate-900 rounded-b-xl border-t border-slate-200 dark:border-slate-700">
      
      {/* Turn Counter */}
      <div className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-xs text-center text-slate-500 border-b border-slate-200 dark:border-slate-700">
        Turns remaining: {MAX_TURNS - turnCount}
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`
              max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed
              ${msg.role === 'user' 
                ? 'bg-orange-500 text-white rounded-br-none' 
                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-bl-none shadow-sm'
              }
            `}>
              {msg.role === 'model' && (
                 <p className="text-xs font-bold mb-1 opacity-50 uppercase tracking-wider">{personality.name}</p>
              )}
              {msg.text || (isStreaming && msg.role === 'model' && <span className="animate-pulse">Thinking... 🧠</span>)}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white dark:bg-slate-800 rounded-b-xl border-t border-slate-200 dark:border-slate-700">
        <div className="relative flex gap-2">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={turnCount >= MAX_TURNS ? "Conversation ended." : `Say something to ${personality.name}...`}
                disabled={isStreaming || turnCount >= MAX_TURNS}
                className="flex-1 bg-slate-100 dark:bg-slate-900 border-0 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-orange-500 transition-all"
            />
            <button
                onClick={handleSend}
                disabled={isStreaming || !input.trim() || turnCount >= MAX_TURNS}
                className={`
                    px-4 py-2 rounded-xl text-white font-medium transition-all
                    ${isStreaming || !input.trim() || turnCount >= MAX_TURNS
                        ? 'bg-slate-300 dark:bg-slate-700 cursor-not-allowed' 
                        : 'bg-orange-500 hover:bg-orange-600 active:scale-95 shadow-md hover:shadow-lg'
                    }
                `}
            >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
                </svg>
            </button>
        </div>
      </div>
    </div>
  );
};