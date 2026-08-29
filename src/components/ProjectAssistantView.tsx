import React, { useState } from 'react';
import { Cpu, Sparkles, FolderTree, ArrowRight, RefreshCw, Layers, CheckCircle2 } from 'lucide-react';
import { ProjectArchitecture } from '../types';

export const ProjectAssistantView: React.FC = () => {
  const [projectInput, setProjectInput] = useState(
    'An e-commerce SaaS platform with real-time auction bidding, Stripe payments, and automated email receipts.'
  );
  const [loading, setLoading] = useState(false);
  const [arch, setArch] = useState<ProjectArchitecture | null>(null);

  const sampleIdeas = [
    'An e-commerce SaaS platform with real-time bidding & Stripe',
    'A real-time collaborative Notion-like Markdown editor',
    'AI Document Search Engine with RAG & vector embeddings',
    'High-throughput IoT telemetry data ingestor in Rust',
  ];

  const handleGenerateProject = async (query?: string) => {
    const text = query || projectInput;
    if (!text.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/ai/project-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectDescription: text }),
      });
      if (res.ok) {
        const data = await res.json();
        setArch(data);
      }
    } catch (e) {
      console.error('Failed to generate project arch', e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-pill-red text-xs font-semibold">
          <Cpu className="w-3.5 h-3.5 text-red-300" />
          <span>Full-Stack AI Architect</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          AI Project <span className="text-gradient-red-white">Blueprint Generator</span>
        </h1>
        <p className="text-sm text-slate-300 max-w-xl mx-auto">
          Describe the application you want to build. DevLibrary AI will engineer the complete system architecture, folder layout, and required open-source packages.
        </p>
      </div>

      {/* Input Form */}
      <div className="glass-panel rounded-3xl p-6 shadow-2xl space-y-4">
        <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
          Describe Your Project Concept
        </label>
        <textarea
          rows={3}
          value={projectInput}
          onChange={(e) => setProjectInput(e.target.value)}
          placeholder="e.g. I want to build a real-time collaborative web application with video chat..."
          className="w-full glass-panel text-white font-medium text-sm rounded-2xl p-4 focus:outline-none focus:border-red-400 placeholder-slate-400"
        />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-slate-400 font-semibold font-mono">Ideas:</span>
            {sampleIdeas.map((idea, i) => (
              <button
                key={i}
                onClick={() => {
                  setProjectInput(idea);
                  handleGenerateProject(idea);
                }}
                className="px-3 py-1 rounded-full glass-pill hover:glass-pill-red text-[11px] font-mono text-slate-200 hover:text-white transition-all cursor-pointer"
              >
                {idea.slice(0, 30)}...
              </button>
            ))}
          </div>

          <button
            onClick={() => handleGenerateProject()}
            disabled={loading}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-red-600/30 border border-white/20 shrink-0 transition-all cursor-pointer"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>Engineer Architecture</span>
          </button>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="glass-panel rounded-3xl p-12 text-center space-y-3">
          <RefreshCw className="w-8 h-8 text-red-400 animate-spin mx-auto" />
          <p className="text-sm font-semibold text-white">Generating Complete Project Blueprint...</p>
          <p className="text-xs text-slate-400">Mapping system topologies & folder layouts</p>
        </div>
      )}

      {/* Architecture Output */}
      {arch && !loading && (
        <div className="space-y-6">
          <div className="glass-panel border-red-500/40 rounded-3xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-red-600/15 rounded-full blur-2xl pointer-events-none" />
            <div>
              <span className="text-xs font-bold text-red-300 font-mono uppercase tracking-wider">
                Project Blueprint
              </span>
              <h2 className="text-2xl font-extrabold text-white mt-1">{arch.projectTitle}</h2>
              <p className="text-xs text-slate-300 mt-1">{arch.projectType}</p>
            </div>

            <span className="px-3.5 py-1 rounded-full text-xs font-bold font-mono glass-pill-red">
              Complexity: {arch.estimatedComplexity}
            </span>
          </div>

          {/* Recommended Tech Stack Pills */}
          <div className="glass-panel p-6 rounded-3xl space-y-3">
            <h3 className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-red-400" /> Recommended Core Tech Stack
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              {arch.recommendedStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-xl glass-pill-red text-xs font-semibold font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* System Diagram & Folder Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel rounded-3xl p-5 font-mono text-xs space-y-3">
              <div className="text-slate-300 font-bold uppercase tracking-wider flex items-center gap-2 border-b border-white/10 pb-2">
                <FolderTree className="w-4 h-4 text-red-400" /> Folder Layout
              </div>
              <pre className="text-slate-200 overflow-x-auto leading-relaxed bg-black/20 p-3 rounded-xl">{arch.folderStructure}</pre>
            </div>

            <div className="glass-panel rounded-3xl p-5 font-mono text-xs space-y-3">
              <div className="text-slate-300 font-bold uppercase tracking-wider flex items-center gap-2 border-b border-white/10 pb-2">
                <Cpu className="w-4 h-4 text-red-400" /> System Architecture Topology
              </div>
              <pre className="text-slate-200 overflow-x-auto leading-relaxed whitespace-pre-wrap bg-black/20 p-3 rounded-xl">
                {arch.systemArchitectureDiagram}
              </pre>
            </div>
          </div>

          {/* Best Practices */}
          {arch.bestPractices && arch.bestPractices.length > 0 && (
            <div className="glass-panel p-6 rounded-3xl space-y-3">
              <h3 className="text-xs font-bold text-emerald-400 font-mono uppercase tracking-wider flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Architectural Guidelines & Best Practices
              </h3>
              <ul className="space-y-2 text-xs text-slate-200">
                {arch.bestPractices.map((bp, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                    <span>{bp}</span>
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
