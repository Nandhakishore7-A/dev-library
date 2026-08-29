import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, Sparkles, Terminal, RefreshCw, User, Bot, Lightbulb } from 'lucide-react';
import { ChatMessage, Library } from '../types';

interface AiChatViewProps {
  initialLibraryContext?: Library | null;
}

export const AiChatView: React.FC<AiChatViewProps> = ({ initialLibraryContext }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'assistant',
      text: initialLibraryContext
        ? `Hello! I'm DevBot, your AI Library Consultant. I see you are inspecting ${initialLibraryContext.name}. What questions do you have about its performance, architecture, or alternatives?`
        : "Hello! I'm DevBot, your Staff Software Architect and AI Decision Engine assistant. Ask me anything about libraries, package comparisons, performance benchmarks, or stack architecture!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedActions: [
        'Why choose Prisma vs Drizzle?',
        'Best auth for Next.js 15?',
        'Fastest image processing library in Node?',
      ],
    },
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (textToSend?: string) => {
    const msgText = textToSend || input;
    if (!msgText.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: msgText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const updated = [...messages, userMsg];
    setMessages(updated);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updated,
          contextLibrary: initialLibraryContext,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const assistantMsg: ChatMessage = {
          id: `assistant-${Date.now()}`,
          sender: 'assistant',
          text: data.text || 'I analyzed the packages for you.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestedActions: data.suggestedActions,
        };
        setMessages((prev) => [...prev, assistantMsg]);
      }
    } catch (e) {
      console.error(e);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'assistant',
          text: 'I ran into a temporary glitch communicating with the AI decision engine. Please try again!',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 h-[calc(100vh-8rem)] flex flex-col space-y-4 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl glass-pill-red text-red-300">
            <Sparkles className="w-5 h-5 animate-pulse text-red-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white flex items-center gap-2 font-mono">
              DevBot AI Assistant
              <span className="px-2.5 py-0.5 text-[10px] font-bold text-red-300 bg-red-950/80 border border-red-500/40 rounded-full">
                Gemini Powered
              </span>
            </h1>
            <p className="text-xs text-slate-300">
              Instant software architectural counsel, benchmarking, & code integration advice
            </p>
          </div>
        </div>
      </div>

      {/* Messages Stream */}
      <div className="flex-1 overflow-y-auto space-y-4 p-2 font-normal text-sm">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'assistant' && (
              <div className="w-8 h-8 rounded-xl glass-pill-red flex items-center justify-center text-red-300 shrink-0 mt-1">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`max-w-2xl p-4 rounded-3xl ${
                msg.sender === 'user'
                  ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white rounded-br-none shadow-lg shadow-red-600/30 border border-white/20'
                  : 'glass-panel text-slate-100 rounded-bl-none shadow-xl border-white/15'
              }`}
            >
              <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
              <span className="block text-[10px] text-slate-300 text-right mt-2 font-mono">
                {msg.timestamp}
              </span>

              {/* Suggested Actions */}
              {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2 flex-wrap">
                  {msg.suggestedActions.map((act, i) => (
                    <button
                      key={i}
                      onClick={() => handleSendMessage(act)}
                      className="px-3 py-1 rounded-full glass-pill hover:glass-pill-red text-xs font-mono font-medium text-slate-200 hover:text-white transition-colors cursor-pointer"
                    >
                      {act}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-xl glass-panel flex items-center justify-center text-slate-200 shrink-0 mt-1">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 justify-start">
            <div className="w-8 h-8 rounded-xl glass-pill-red flex items-center justify-center text-red-300 shrink-0">
              <RefreshCw className="w-4 h-4 animate-spin" />
            </div>
            <div className="glass-panel p-4 rounded-2xl text-xs text-slate-300 italic font-mono">
              DevBot is reasoning and querying telemetry...
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <div className="glass-panel rounded-3xl p-2 flex items-center gap-2 shadow-2xl">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Ask a technical library question..."
          className="w-full bg-transparent text-sm text-white placeholder-slate-400 px-4 py-2 focus:outline-none"
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={loading || !input.trim()}
          className="p-3 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 disabled:opacity-50 text-white font-bold transition-all shrink-0 shadow-lg shadow-red-600/30 border border-white/20 cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
