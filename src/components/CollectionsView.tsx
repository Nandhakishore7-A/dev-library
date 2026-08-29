import React, { useState } from 'react';
import { Boxes, Key, Database, Cpu, Sparkles, Image, CreditCard, Layers, Zap, ArrowRight } from 'lucide-react';
import { Library } from '../types';

interface CollectionsViewProps {
  libraries: Library[];
  onSelectLibrary: (lib: Library) => void;
}

export const CollectionsView: React.FC<CollectionsViewProps> = ({
  libraries,
  onSelectLibrary,
}) => {
  const collections = [
    {
      id: 'col-auth',
      title: 'Best Authentication Libraries',
      description: 'Production-ready auth frameworks supporting OAuth2, WebAuthn passkeys, 2FA, and multi-tenant orgs.',
      icon: Key,
      category: 'Authentication',
    },
    {
      id: 'col-orm',
      title: 'Best ORMs & Database Clients',
      description: 'Type-safe SQL query builders, schema migrators, and object relational mappers for Edge and Node.',
      icon: Database,
      category: 'ORM & Database',
    },
    {
      id: 'col-ai',
      title: 'Best AI & Machine Learning Frameworks',
      description: 'Orchestration frameworks, vector database connectors, and model SDKs for generative AI.',
      icon: Sparkles,
      category: 'AI & Machine Learning',
    },
    {
      id: 'col-backend',
      title: 'Best High-Performance Backend Frameworks',
      description: 'Fast, async web application frameworks in Python, Rust, Go, TypeScript, and Java.',
      icon: Layers,
      category: 'Backend Framework',
    },
    {
      id: 'col-state',
      title: 'Best State Management & Data Fetching',
      description: 'Lightweight local state stores and powerful async server cache managers.',
      icon: Zap,
      category: 'State Management',
    },
    {
      id: 'col-image',
      title: 'Best Image & Media Processing',
      description: 'High-speed libvips image resize tools, AVIF/WebP generators, and video utilities.',
      icon: Image,
      category: 'Image & Media',
    },
  ];

  const [selectedCol, setSelectedCol] = useState(collections[0]);

  const matchedLibraries = libraries.filter(
    (l) => l.category === selectedCol.category || (selectedCol.category === 'State Management' && l.category === 'Data Fetching')
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-pill-red text-xs font-semibold">
          <Boxes className="w-3.5 h-3.5 text-red-300" />
          <span>Curated Technology Stacks</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Developer <span className="text-gradient-red-white">Collections</span>
        </h1>
        <p className="text-sm text-slate-300 max-w-xl mx-auto">
          Hand-picked packages grouped by specialized architectural domain and production readiness.
        </p>
      </div>

      {/* Collection Grid Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {collections.map((col) => {
          const Icon = col.icon;
          const isSelected = selectedCol.id === col.id;
          return (
            <div
              key={col.id}
              onClick={() => setSelectedCol(col)}
              className={`p-5 rounded-3xl cursor-pointer transition-all flex flex-col justify-between ${
                isSelected
                  ? 'glass-panel border-red-500/60 shadow-xl shadow-red-600/20 bg-red-950/30 ring-1 ring-red-500/40'
                  : 'glass-panel glass-panel-hover'
              }`}
            >
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2.5 rounded-2xl glass-pill-red text-red-300">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-white font-mono">{col.title}</h3>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{col.description}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono font-medium text-red-300">
                <span>View Collection</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Collection View */}
      <div className="glass-panel border-red-500/40 rounded-3xl p-6 space-y-4 shadow-2xl">
        <h2 className="text-lg font-bold text-white flex items-center gap-2 font-mono">
          <span>{selectedCol.title}</span>
          <span className="text-xs text-slate-300 font-normal">
            ({matchedLibraries.length} packages in catalog)
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {matchedLibraries.map((lib) => (
            <div
              key={lib.id}
              onClick={() => onSelectLibrary(lib)}
              className="glass-panel glass-panel-hover p-4 rounded-2xl cursor-pointer transition-all flex items-center justify-between group"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white group-hover:text-red-300 font-mono">
                    {lib.name}
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-mono text-red-300 bg-red-950/80 border border-red-500/40 rounded-full">
                    {lib.language}
                  </span>
                </div>
                <p className="text-xs text-slate-300 line-clamp-1 mt-1">{lib.tagline}</p>
              </div>

              <div className="text-right font-mono text-xs text-slate-300">
                ★ {(lib.githubStars / 1000).toFixed(1)}k
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
