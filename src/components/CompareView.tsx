import React, { useState, useEffect } from 'react';
import { Scale, Sparkles, CheckCircle2, ArrowRight, RefreshCw, Trophy, ShieldCheck, Zap } from 'lucide-react';
import { Library, ComparisonMatrix } from '../types';

interface CompareViewProps {
  libraries: Library[];
  initialLibA?: Library;
  initialLibB?: Library;
  onSelectLibrary: (lib: Library) => void;
}

export const CompareView: React.FC<CompareViewProps> = ({
  libraries,
  initialLibA,
  initialLibB,
  onSelectLibrary,
}) => {
  const [libAId, setLibAId] = useState<string>(initialLibA?.id || libraries[0]?.id || 'prisma');
  const [libBId, setLibBId] = useState<string>(initialLibB?.id || libraries[1]?.id || 'drizzle-orm');
  const [matrix, setMatrix] = useState<ComparisonMatrix | null>(null);
  const [loading, setLoading] = useState(false);

  const libA = libraries.find((l) => l.id === libAId) || libraries[0];
  const libB = libraries.find((l) => l.id === libBId) || libraries[1];

  const fetchAiComparison = async () => {
    if (!libA || !libB) return;
    setLoading(true);
    try {
      const res = await fetch('/api/ai/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ libA: libA.name, libB: libB.name }),
      });
      if (res.ok) {
        const data = await res.json();
        setMatrix({
          libA,
          libB,
          comparisonPoints: data.comparisonPoints || [],
          aiVerdict: data.aiVerdict || 'Both libraries excel in their respective ecosystems.',
          migrationAdvice: data.migrationAdvice || 'Standard refactoring applies.',
        });
      }
    } catch (e) {
      console.error('Failed to compare', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAiComparison();
  }, [libAId, libBId]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-pill-red text-xs font-semibold">
          <Scale className="w-3.5 h-3.5 text-red-300" />
          <span>Side-by-Side Decision Matrix</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Compare Developer <span className="text-gradient-red-white">Libraries</span>
        </h1>
        <p className="text-sm text-slate-300 max-w-xl mx-auto">
          Evaluate performance, community momentum, bundle size, security ratings, and migration complexity.
        </p>
      </div>

      {/* Selectors Bar */}
      <div className="glass-panel rounded-2xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 font-mono">
            Candidate 1 (Library A)
          </label>
          <select
            value={libAId}
            onChange={(e) => setLibAId(e.target.value)}
            className="w-full glass-panel text-white font-semibold text-sm rounded-xl p-3 focus:outline-none focus:border-red-400 cursor-pointer"
          >
            {libraries.map((l) => (
              <option key={l.id} value={l.id} className="bg-[#180508] text-white">
                {l.name} ({l.language}) - {l.category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 font-mono">
            Candidate 2 (Library B)
          </label>
          <select
            value={libBId}
            onChange={(e) => setLibBId(e.target.value)}
            className="w-full glass-panel text-white font-semibold text-sm rounded-xl p-3 focus:outline-none focus:border-red-400 cursor-pointer"
          >
            {libraries.map((l) => (
              <option key={l.id} value={l.id} className="bg-[#180508] text-white">
                {l.name} ({l.language}) - {l.category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="glass-panel rounded-2xl p-12 text-center space-y-3">
          <RefreshCw className="w-8 h-8 text-red-400 animate-spin mx-auto" />
          <p className="text-sm font-semibold text-white">Generating AI Comparison Matrix...</p>
          <p className="text-xs text-slate-400">Evaluating benchmark telemetry and maintenance data</p>
        </div>
      ) : matrix ? (
        <div className="space-y-8">
          {/* AI Verdict Banner */}
          <div className="glass-panel border-red-500/40 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-red-600/15 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-center gap-2 mb-2 text-red-300 text-xs font-bold font-mono uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-red-400 animate-pulse" />
              <span>DevLibrary AI Recommendation</span>
            </div>
            <p className="text-slate-100 text-sm leading-relaxed font-medium">
              {matrix.aiVerdict}
            </p>
          </div>

          {/* Comparison Matrix Table */}
          <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl">
            <div className="grid grid-cols-3 bg-black/30 p-4 border-b border-white/10 font-bold text-sm text-slate-200">
              <div>Metric / Feature</div>
              <div className="text-red-400 font-mono">{libA.name}</div>
              <div className="text-white font-mono">{libB.name}</div>
            </div>

            <div className="divide-y divide-white/5">
              {matrix.comparisonPoints.map((point, idx) => (
                <div key={idx} className="grid grid-cols-3 p-4 text-xs hover:bg-white/[0.06] transition-colors items-center">
                  <div className="font-semibold text-slate-300 flex items-center gap-2">
                    <span>{point.category}</span>
                  </div>

                  <div className="pr-4 space-y-1">
                    <div className="flex items-center gap-1.5 font-medium text-white">
                      <span>{point.libAVal}</span>
                      {point.winner === 'A' && (
                        <span className="px-2 py-0.5 text-[10px] font-bold text-emerald-300 bg-emerald-950/80 border border-emerald-500/40 rounded-full font-mono">
                          WINNER
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pr-4 space-y-1">
                    <div className="flex items-center gap-1.5 font-medium text-white">
                      <span>{point.libBVal}</span>
                      {point.winner === 'B' && (
                        <span className="px-2 py-0.5 text-[10px] font-bold text-emerald-300 bg-emerald-950/80 border border-emerald-500/40 rounded-full font-mono">
                          WINNER
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Migration Guidance */}
          {matrix.migrationAdvice && (
            <div className="glass-panel p-6 rounded-2xl">
              <h3 className="text-sm font-bold text-amber-300 mb-2 flex items-center gap-2 font-mono">
                <ArrowRight className="w-4 h-4 text-amber-400" /> Migration Guidance
              </h3>
              <p className="text-xs text-slate-200 leading-relaxed font-mono">
                {matrix.migrationAdvice}
              </p>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};
