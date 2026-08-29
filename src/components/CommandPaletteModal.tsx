import React, { useState, useEffect } from 'react';
import { Search, X, Terminal, ArrowRight, Sparkles, Scale, Layers, ShieldCheck, ExternalLink } from 'lucide-react';
import { Library, ViewTab } from '../types';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  libraries: Library[];
  onSelectLibrary: (lib: Library) => void;
  onSelectTab: (tab: ViewTab) => void;
  onExecuteQuery: (query: string) => void;
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onClose,
  libraries,
  onSelectLibrary,
  onSelectTab,
  onExecuteQuery,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open triggered by parent state
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredLibraries = libraries.filter(
    (lib) =>
      lib.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lib.language.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lib.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lib.tagline.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-950/80 backdrop-blur-md">
      <div
        className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh] animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 gap-3">
          <Search className="w-5 h-5 text-cyan-400" />
          <input
            type="text"
            autoFocus
            placeholder="Search libraries, frameworks, categories, or ask AI (e.g., 'Best auth for Next.js')..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none font-medium"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && searchTerm.trim()) {
                onExecuteQuery(searchTerm);
                onClose();
              }
            }}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="text-slate-500 hover:text-slate-300"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-950 border border-slate-800 rounded">
            ESC
          </kbd>
        </div>

        {/* Search Results / Commands List */}
        <div className="overflow-y-auto p-2 space-y-4">
          {/* AI Quick Query Command */}
          {searchTerm.trim().length > 0 && (
            <div className="p-2">
              <button
                onClick={() => {
                  onExecuteQuery(searchTerm);
                  onClose();
                }}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-cyan-950/60 to-indigo-950/60 border border-cyan-500/30 hover:border-cyan-400 text-left transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                    <Sparkles className="w-4 h-4 animate-spin" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-cyan-200">
                      Ask DevLibrary AI Engine
                    </p>
                    <p className="text-xs text-slate-400">
                      Search internet packages & AI recommendations for "{searchTerm}"
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}

          {/* Quick Navigation Commands */}
          <div>
            <p className="px-3 py-1 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Quick Views
            </p>
            <div className="grid grid-cols-2 gap-1 px-1">
              <button
                onClick={() => {
                  onSelectTab('compare');
                  onClose();
                }}
                className="flex items-center gap-2 p-2 rounded-lg text-xs text-slate-300 hover:bg-slate-800 hover:text-white text-left transition-colors"
              >
                <Scale className="w-3.5 h-3.5 text-cyan-400" />
                <span>Side-by-Side Compare</span>
              </button>
              <button
                onClick={() => {
                  onSelectTab('stack-builder');
                  onClose();
                }}
                className="flex items-center gap-2 p-2 rounded-lg text-xs text-slate-300 hover:bg-slate-800 hover:text-white text-left transition-colors"
              >
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
                <span>AI Stack Generator</span>
              </button>
              <button
                onClick={() => {
                  onSelectTab('security');
                  onClose();
                }}
                className="flex items-center gap-2 p-2 rounded-lg text-xs text-slate-300 hover:bg-slate-800 hover:text-white text-left transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Security Center</span>
              </button>
              <button
                onClick={() => {
                  onSelectTab('ai-chat');
                  onClose();
                }}
                className="flex items-center gap-2 p-2 rounded-lg text-xs text-slate-300 hover:bg-slate-800 hover:text-white text-left transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span>Developer AI Chat</span>
              </button>
            </div>
          </div>

          {/* Catalog Library Results */}
          <div>
            <p className="px-3 py-1 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Popular Libraries ({filteredLibraries.length})
            </p>
            <div className="space-y-1 px-1">
              {filteredLibraries.map((lib) => (
                <div
                  key={lib.id}
                  onClick={() => {
                    onSelectLibrary(lib);
                    onClose();
                  }}
                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-800/80 cursor-pointer border border-transparent hover:border-slate-700/60 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center font-bold text-xs text-cyan-400">
                      {lib.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white group-hover:text-cyan-300">
                          {lib.name}
                        </span>
                        <span className="px-1.5 py-0.2 text-[10px] font-medium text-slate-400 bg-slate-950 border border-slate-800 rounded">
                          {lib.language}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-1">{lib.tagline}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono text-slate-400">
                      ★ {(lib.githubStars / 1000).toFixed(1)}k
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-2 bg-slate-950 border-t border-slate-800 text-[11px] text-slate-500 flex justify-between items-center">
          <span>
            Press <kbd className="px-1 text-slate-400 bg-slate-900 rounded">Enter</kbd> to search AI
          </span>
          <span>DevLibrary AI Decision Engine</span>
        </div>
      </div>
    </div>
  );
};
