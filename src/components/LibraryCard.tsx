import React from 'react';
import { Star, Download, Shield, Zap, Scale, Bookmark, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { Library } from '../types';

interface LibraryCardProps {
  library: Library;
  isBookmarked: boolean;
  onSelect: (lib: Library) => void;
  onCompare: (lib: Library) => void;
  onToggleBookmark: (libId: string) => void;
}

export const LibraryCard: React.FC<LibraryCardProps> = ({
  library,
  isBookmarked,
  onSelect,
  onCompare,
  onToggleBookmark,
}) => {
  return (
    <div
      onClick={() => onSelect(library)}
      className="group relative glass-panel glass-panel-hover rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between cursor-pointer"
    >
      {/* Top Row: Language & Status Badges */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold glass-pill-red rounded-full">
              {library.language}
            </span>
            <span className="px-2 py-0.5 text-[10px] font-mono glass-pill rounded-full text-slate-200">
              {library.category}
            </span>
            {library.isProductionReady && (
              <span className="flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 rounded-full">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                Prod Ready
              </span>
            )}
          </div>

          {/* Bookmark Action */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark(library.id);
            }}
            className={`p-1.5 rounded-lg border transition-all ${
              isBookmarked
                ? 'bg-red-600/40 border-red-400 text-red-200 shadow-md shadow-red-600/30'
                : 'glass-pill text-slate-400 hover:text-white hover:border-red-400/40'
            }`}
            title={isBookmarked ? 'Remove Bookmark' : 'Save to Workspace'}
          >
            <Bookmark className="w-3.5 h-3.5 fill-current" />
          </button>
        </div>

        {/* Title & Tagline */}
        <div className="mb-3">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-white group-hover:text-red-300 transition-colors tracking-tight">
              {library.name}
            </h3>
            <span className="text-[11px] text-slate-400 font-mono">v{library.latestVersion}</span>
          </div>
          <p className="text-xs text-slate-200 line-clamp-2 mt-1.5 font-normal leading-relaxed">
            {library.tagline || library.description}
          </p>
        </div>
      </div>

      {/* Metrics Grid */}
      <div>
        <div className="grid grid-cols-3 gap-2 py-2.5 border-y border-white/10 my-3 bg-black/25 backdrop-blur-md rounded-xl px-3 text-center">
          <div>
            <div className="flex items-center justify-center gap-1 text-[10px] font-mono text-slate-400">
              <Star className="w-3 h-3 text-amber-400" />
              <span>Stars</span>
            </div>
            <p className="text-xs font-bold font-mono text-white mt-0.5">
              {(library.githubStars / 1000).toFixed(1)}k
            </p>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1 text-[10px] font-mono text-slate-400">
              <Download className="w-3 h-3 text-red-400" />
              <span>Weekly</span>
            </div>
            <p className="text-xs font-bold font-mono text-white mt-0.5">
              {library.weeklyDownloads}
            </p>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1 text-[10px] font-mono text-slate-400">
              <Zap className="w-3 h-3 text-emerald-400" />
              <span>Perf</span>
            </div>
            <p className="text-xs font-bold font-mono text-emerald-300 mt-0.5">
              {library.performanceScore}/100
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onCompare(library);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono font-medium text-slate-300 hover:text-white glass-pill hover:glass-pill-red rounded-lg transition-colors cursor-pointer"
          >
            <Scale className="w-3.5 h-3.5 text-red-400" />
            <span>Compare</span>
          </button>

          <div className="flex items-center gap-1 text-xs font-bold text-red-400 group-hover:text-red-300 group-hover:translate-x-1 transition-all font-mono">
            <span>Evaluate</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
};
