import React, { useState } from 'react';
import {
  Sparkles,
  Send,
  Loader2,
  BookOpen,
  HelpCircle,
  Copy,
  Check,
  RefreshCw,
  MessageSquare,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  mode: 'research' | 'simple';
  timestamp: string;
}

export const AiAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Welcome to **YOUTH360 Intelligence**, an evidence-grounded research assistant for India's youth demographics, systemic pressures, and developmental opportunities.

I operate under strict evidence-grounding:
- **Research Mode**: Provides rigorous academic breakdowns, statistical context, caveats, and inline citations [MoSPI 2024], [PLFS 2023-24], [NIMHANS].
- **Simple Explanation Mode**: Delivers clear, conversational, and empathetic explanations for students and parents.

Select an inquiry below or ask your own specific question.`,
      mode: 'research',
      timestamp: 'Initial System Baseline',
    },
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [currentMode, setCurrentMode] = useState<'research' | 'simple'>('research');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const presetQueries = [
    "What is India's demographic dividend window and when will it peak?",
    "How does social media and short-form video impact adolescent attention and sleep?",
    "What does research say about parental academic pressure in competitive exams (NEET/JEE)?",
    "What is the difference between healthy and toxic competition in college placements?",
    "What are the major root causes behind graduate youth unemployment in India?",
    "What evidence-backed interventions help youth distinguish freedom from ego?",
  ];

  const handleSend = async (queryToSend?: string) => {
    const text = (queryToSend || inputQuery).trim();
    if (!text || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      mode: currentMode,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!queryToSend) setInputQuery('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/research/query', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: text,
          mode: currentMode,
          history: messages.slice(-4),
        }),
      });

      if (!res.ok) {
        throw new Error(`Server returned HTTP ${res.status}`);
      }

      const data = await res.json();
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply || 'No response returned from the model.',
        mode: currentMode,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      console.error('Failed to fetch AI synthesis:', err);
      const errorMessage: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: `Error communicating with research intelligence: ${err.message || 'Network error'}. Please try again shortly.`,
        mode: currentMode,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClear = () => {
    setMessages([
      {
        id: 'welcome-reset',
        role: 'assistant',
        content: `Conversation reset. Ready for your research inquiry regarding Indian youth demographics, psychological pressures, or solutions.`,
        mode: currentMode,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <section id="assistant" className="py-16 lg:py-24 bg-[#060a14] border-t border-slate-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Module Header */}
        <div className="max-w-3xl mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-400 mb-2">
            <span>Module 06</span>
            <span aria-hidden="true">·</span>
            <span>Gemini-Powered Research Assistant</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <span>YOUTH360 Intelligence</span>
            <Sparkles className="w-6 h-6 text-orange-400" />
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-300">
            Ask any question regarding India's demographic dividend, systemic threats, parenting dynamics, 
            or policy solutions. Grounded strictly in official surveys and academic research.
          </p>
        </div>

        {/* Mode Selector & Control Bar */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">Assistant Mode:</span>
            <div className="flex items-center p-1 bg-slate-950 rounded-lg border border-slate-800">
              <button
                onClick={() => setCurrentMode('research')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  currentMode === 'research'
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Research Analyst Mode
              </button>
              <button
                onClick={() => setCurrentMode('simple')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  currentMode === 'simple'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Simple Explanation Mode
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="hidden sm:inline-flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Citations Enabled
            </span>
            <button
              onClick={handleClear}
              className="hover:text-white transition-colors cursor-pointer flex items-center gap-1"
              title="Clear conversation"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Preset Query Bubbles */}
        <div className="mb-6">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Suggested Research Inquiries:
          </div>
          <div className="flex flex-wrap gap-2">
            {presetQueries.map((query, i) => (
              <button
                key={i}
                onClick={() => handleSend(query)}
                disabled={isLoading}
                className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 text-xs text-slate-300 hover:text-white transition-colors text-left disabled:opacity-50 cursor-pointer"
              >
                {query}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Conversation Box */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl flex flex-col h-[520px]">
          {/* Scrollable Message List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 font-bold text-xs flex items-center justify-center shrink-0 mt-1 border border-orange-500/30">
                    AI
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-orange-600 text-white rounded-tr-none'
                      : 'bg-slate-950 border border-slate-800/80 text-slate-200 rounded-tl-none'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-1.5 text-[10px] text-slate-400 font-mono">
                    <span className="capitalize">{msg.role}</span>
                    <span>{msg.timestamp}</span>
                  </div>

                  <div className="whitespace-pre-wrap space-y-2 font-sans">
                    {msg.content}
                  </div>

                  {msg.role === 'assistant' && (
                    <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="italic">
                        {msg.mode === 'research' ? 'Grounded Academic Synthesis' : 'Empathetic Accessible Guidance'}
                      </span>
                      <button
                        onClick={() => handleCopy(msg.id, msg.content)}
                        className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 justify-start items-center text-xs text-orange-400 p-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Synthesizing official research publications and data tables...</span>
              </div>
            )}
          </div>

          {/* Input Box */}
          <div className="p-3 sm:p-4 bg-slate-950 border-t border-slate-800">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask about demographic window, Kota coaching pressure, placement comparison, screen time..."
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                disabled={isLoading}
                className="flex-1 bg-slate-900 border border-slate-800 text-xs sm:text-sm text-white placeholder-slate-500 rounded-xl px-4 py-2.5 focus:outline-none focus:border-orange-500"
              />
              <button
                type="submit"
                disabled={isLoading || !inputQuery.trim()}
                className="px-4 py-2.5 bg-orange-600 hover:bg-orange-500 disabled:opacity-40 text-white rounded-xl transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer shrink-0"
              >
                <span>Inquire</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
