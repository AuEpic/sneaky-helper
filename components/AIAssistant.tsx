
import React, { useState, useRef, useEffect } from 'react';
import { askSasquatchExpert } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: "Hey there, Sasquatch friend! Need help finding some treasure? Ask me anything about the forest!" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    const response = await askSasquatchExpert(userMsg);
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsTyping(false);
  };

  return (
    <div className="bg-stone-900 text-white rounded-3xl shadow-xl flex flex-col h-[500px] border border-emerald-500/30 overflow-hidden">
      <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-emerald-900/40">
        <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-xl font-bold">👣</div>
        <div>
          <h3 className="font-bold leading-none">Sasquatch Scout AI</h3>
          <span className="text-[10px] text-emerald-400 font-bold uppercase">Expert Guide Online</span>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
              m.role === 'user' ? 'bg-emerald-600 rounded-tr-none' : 'bg-stone-800 rounded-tl-none border border-white/5'
            }`}>
              {m.content}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-stone-800 p-3 rounded-2xl rounded-tl-none animate-pulse text-xs text-stone-400">
              Scouting the forest...
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-stone-800/50">
        <div className="flex gap-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Where is the gold bar cache?"
            className="flex-1 bg-stone-800 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
          />
          <button 
            onClick={handleSend}
            className="bg-emerald-500 hover:bg-emerald-400 text-white p-2 rounded-xl transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
