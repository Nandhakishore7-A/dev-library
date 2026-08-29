import React, { useState } from 'react';
import { Layers, Sparkles, ArrowRight, RefreshCw, CheckCircle2, ShieldCheck, Server, Cpu } from 'lucide-react';
import { StackRecommendation } from '../types';

export const StackBuilderView: React.FC = () => {
  const [promptInput, setPromptInput] = useState('React, Node, PostgreSQL, JWT, Stripe, TailWind');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<StackRecommendation | null>(null);

  const presets = [
    'React, Node.js, PostgreSQL, Auth, Stripe',
    'Next.js 15, Drizzle, Better Auth, Tailwind, Cloudflare Workers',
    'Python FastAPI, PyTorch, LangChain, PostgreSQL, Redis',
    'Rust Tokio, Axum, Serde, PostgreSQL, Docker',
    'Go Gin, GORM, PostgreSQL, Redis, Docker',
  ];

  const handleGenerateStack = async (inputStr?: string) => {
    const queryStr = inputStr || promptInput;
    if (!queryStr.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/ai/stack', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ inputPrompt: queryStr }),
      });
      if (res.ok) {
        const data = await res.json();
        setRecommendation({
          inputPrompt: queryStr,
          summary: data.summary || 'Architecture tailored for production scalability.',
          categories: data.categories || [],
          architectureNotes: data.architectureNotes || [],
        });
      }
    } catch (e) {
      console.error('Failed to generate stack', e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-pill-red text-xs font-semibold">
          <Layers className="w-3.5 h-3.5 text-red-300" />
          <span>Architectural Intelligence</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          AI Stack <span className="text-gradient-red-white">Recommendation Engine</span>
        </h1>
        <p className="text-sm text-slate-300 max-w-xl mx-auto">
          Input your core stack preferences or tech requirements. DevLibrary AI will recommend compatible libraries for Auth, ORM, Validation, Queue, Caching, and Testing.
        </p>
      </div>

      {/* Input Box */}
      <div className="glass-panel rounded-3xl p-6 shadow-2xl space-y-4">
        <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
          Your Desired Tech Stack / Core Components
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={promptInput}
            onChange={(e) => setPromptInput(e.target.value)}
            placeholder="e.g. React, Node, PostgreSQL, JWT, Stripe"
            className="w-full glass-panel text-white font-medium text-sm rounded-2xl px-4 py-3 focus:outline-none focus:border-red-400 placeholder-slate-400"
          />
          <button
            onClick={() => handleGenerateStack()}
            disabled={loading}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-red-600/30 border border-white/20 shrink-0 transition-all cursor-pointer"
          >
            {loading ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            <span>Generate Stack</span>
          </button>
        </div>

        {/* Presets */}
        <div className="flex items-center gap-2 flex-wrap pt-2">
          <span className="text-xs text-slate-400 font-semibold font-mono">Try Presets:</span>
          {presets.map((p, idx) => (
            <button
              key={idx}
              onClick={() => {
                setPromptInput(p);
                handleGenerateStack(p);
              }}
              className="px-3 py-1 rounded-full glass-pill hover:glass-pill-red text-[11px] font-mono text-slate-200 hover:text-white transition-all cursor-pointer"
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="glass-panel rounded-3xl p-12 text-center space-y-3">
          <RefreshCw className="w-8 h-8 text-red-400 animate-spin mx-auto" />
          <p className="text-sm font-semibold text-white">Synthesizing Architectural Stack...</p>
          <p className="text-xs text-slate-400">Evaluating ecosystem compatibility & production readiness</p>
        </div>
      )}

      {/* Results */}
      {recommendation && !loading && (
        <div className="space-y-6">
          <div className="glass-panel border-red-500/40 p-6 rounded-3xl relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-48 h-48 bg-red-600/15 rounded-full blur-2xl pointer-events-none" />
            <h3 className="text-sm font-bold text-red-300 font-mono uppercase tracking-wider mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-red-400 animate-pulse" /> Recommended Architecture Blueprint
            </h3>
            <p className="text-slate-100 text-sm leading-relaxed">
              {recommendation.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendation.categories.map((cat, idx) => (
              <div
                key={idx}
                className="glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-slate-400">
                    {cat.categoryName}
                  </span>
                  <h4 className="text-lg font-bold text-white mt-1 text-red-300 font-mono">
                    {cat.recommendedLibName}
                  </h4>
                  <p className="text-xs text-slate-200 mt-2 leading-relaxed">
                    {cat.rationale}
                  </p>
                </div>

                {cat.alternatives && cat.alternatives.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-white/10 text-[11px] text-slate-300 font-mono">
                    <span className="font-semibold text-slate-400">Alternatives: </span>
                    <span>{cat.alternatives.join(', ')}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Architecture Notes */}
          {recommendation.architectureNotes && recommendation.architectureNotes.length > 0 && (
            <div className="glass-panel p-6 rounded-3xl space-y-3">
              <h4 className="text-xs font-bold text-emerald-400 font-mono uppercase tracking-wider flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Production Best Practices & Deployment Guidelines
              </h4>
              <ul className="space-y-2 text-xs text-slate-200">
                {recommendation.architectureNotes.map((note, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
