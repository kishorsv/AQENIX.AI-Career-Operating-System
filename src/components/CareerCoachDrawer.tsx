import React, { useState } from 'react';
import { X, Send, Bot, Sparkles, Brain } from 'lucide-react';

interface CareerCoachDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CareerCoachDrawer: React.FC<CareerCoachDrawerProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string }>>([
    {
      sender: 'ai',
      text: 'Greetings! I am your AI Career OS Advisor powered by Gemini 3.6 Flash. Ask me for salary negotiation scripts, resume bullet point re-writing, promotion strategies, or interview coaching!',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const presets = [
    'How do I negotiate a $20k higher base salary offer?',
    'Give me 3 high-impact resume bullet points for a Senior AI role.',
    'How do I prepare for a System Design interview at Google/Meta?',
  ];

  const handleSend = async (textToSend?: string) => {
    const msg = textToSend || inputText;
    if (!msg.trim()) return;
    setMessages((prev) => [...prev, { sender: 'user', text: msg.trim() }]);
    if (!textToSend) setInputText('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/career-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg.trim() }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { sender: 'ai', text: data.reply || 'I am here to guide your career path!' }]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [...prev, { sender: 'ai', text: 'Apologies, I hit a brief error. Please try asking again!' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="w-full max-w-md h-full bg-[#111111] border-l border-red-900/40 shadow-2xl flex flex-col glass-panel-red">
        {/* Header */}
        <div className="p-4 bg-black border-b border-red-900/30 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-red-950/80 border border-red-600/50 flex items-center justify-center text-red-500">
              <Bot className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-xs font-extrabold text-white flex items-center gap-1.5 font-mono">
                <span>AI Career OS Advisor</span>
                <Sparkles className="w-3.5 h-3.5 text-red-500" />
              </h3>
              <p className="text-[10px] text-neutral-400 font-mono">Gemini 3.6 Flash Active</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-900">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs font-sans">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'ai' && (
                <div className="w-6 h-6 rounded-lg bg-black border border-red-900/40 flex items-center justify-center text-red-500 shrink-0 mt-1">
                  <Bot className="w-3.5 h-3.5" />
                </div>
              )}
              <div
                className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white font-bold shadow-md shadow-red-600/30'
                    : 'bg-black text-neutral-200 border border-neutral-800 font-mono text-[11px]'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-2 items-center text-red-400 text-xs font-mono">
              <Brain className="w-4 h-4 text-red-500 animate-spin" />
              <span>Synthesizing advice...</span>
            </div>
          )}
        </div>

        {/* Presets */}
        <div className="p-2 border-t border-red-900/30 bg-black/60 space-y-1">
          <p className="text-[10px] font-bold text-red-400 uppercase tracking-widest px-2 font-mono">Quick Advice Presets</p>
          <div className="flex flex-col gap-1">
            {presets.map((p) => (
              <button
                key={p}
                onClick={() => handleSend(p)}
                className="text-left text-[10px] text-neutral-300 hover:text-white px-2 py-1 rounded hover:bg-neutral-900 line-clamp-1 font-mono transition-colors"
              >
                • {p}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Input */}
        <div className="p-4 bg-black border-t border-red-900/30 flex items-center gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask your career OS..."
            className="flex-1 p-2.5 rounded-xl bg-[#111111] text-xs text-white border border-neutral-800 focus:outline-none focus:border-red-500 font-mono"
          />
          <button
            onClick={() => handleSend()}
            disabled={isLoading || !inputText.trim()}
            className="p-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 text-white font-bold shadow-lg shadow-red-600/30"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
