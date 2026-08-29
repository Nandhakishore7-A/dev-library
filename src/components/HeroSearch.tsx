import React, { useState } from 'react';
import { Search, Sparkles, Filter, RefreshCw, Terminal, CheckCircle2, ArrowRight } from 'lucide-react';
import { Library, SupportedLanguage, SupportedCategory } from '../types';
import { LibraryCard } from './LibraryCard';

interface HeroSearchProps {
  libraries: Library[];
  isSearchingAi: boolean;
  onSearchQuery: (query: string, lang?: string, cat?: string) => void;
  onSelectLibrary: (lib: Library) => void;
  onCompareLibrary: (lib: Library) => void;
  onToggleBookmark: (libId: string) => void;
  bookmarkedIds: string[];
}

export const HeroSearch: React.FC<HeroSearchProps> = ({
  libraries,
  isSearchingAi,
  onSearchQuery,
  onSelectLibrary,
  onCompareLibrary,
  onToggleBookmark,
  bookmarkedIds,
}) => {
  const [query, setQuery] = useState('');
  const [selectedLang, setSelectedLang] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const suggestionPills = [
    'I need authentication',
    'Best ORM for Next.js',
    'Fast image processing',
    'AI orchestration agent',
    'Rust async web framework',
    'Lightweight React state store',
  ];

  const languages = ['All', 'TypeScript', 'JavaScript', 'Python', 'Rust', 'Go', 'Java', 'PHP'];
  const categories = [
    'All',
    'Authentication',
    'ORM & Database',
    'AI & Machine Learning',
    'Backend Framework',
    'Data Fetching',
    'State Management',
    'Image & Media',
    'Validation & Forms',
    'Animation',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearchQuery(
        query,
        selectedLang !== 'All' ? selectedLang : undefined,
        selectedCategory !== 'All' ? selectedCategory : undefined
      );
    }
  };

  const handlePillClick = (pillText: string) => {
    setQuery(pillText);
    onSearchQuery(
      pillText,
      selectedLang !== 'All' ? selectedLang : undefined,
      selectedCategory !== 'All' ? selectedCategory : undefined
    );
  };

  // Filter local catalog libraries
  const filteredLocal = libraries.filter((lib) => {
    const matchesLang = selectedLang === 'All' || lib.language.toLowerCase() === selectedLang.toLowerCase();
    const matchesCat = selectedCategory === 'All' || lib.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesText =
      !query ||
      lib.name.toLowerCase().includes(query.toLowerCase()) ||
      lib.tagline.toLowerCase().includes(query.toLowerCase()) ||
      lib.description.toLowerCase().includes(query.toLowerCase()) ||
      lib.category.toLowerCase().includes(query.toLowerCase());
    return matchesLang && matchesCat && matchesText;
  });

  return (
    <div className="space-y-12 animate-in fade-in duration-300">
      {/* Hero Header Section */}
      <div className="relative pt-8 pb-4 text-center space-y-6 max-w-4xl mx-auto px-4">
        {/* Ambient Glassmorphic Red-White Radial Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[320px] bg-red-600/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[200px] bg-white/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-pill-red shadow-xl text-xs font-mono font-bold tracking-wide relative">
          <Sparkles className="w-3.5 h-3.5 text-red-300 animate-pulse" />
          <span>DEVELOPER DECISION ENGINE</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Find the Best Library in{' '}
          <span className="text-gradient-red-white">
            Seconds.
          </span>
        </h1>

        <p className="text-base sm:text-lg text-slate-200 font-normal max-w-2xl mx-auto leading-relaxed">
          AI-powered recommendations, security audits, and side-by-side performance benchmarks across every programming language.
        </p>

        {/* Large AI Search Input Box - Glassmorphic */}
        <form
          onSubmit={handleSubmit}
          className="relative max-w-2xl mx-auto glass-panel rounded-2xl p-2.5 shadow-2xl transition-all group hover:border-red-400/50"
        >
          <div className="flex items-center gap-3 px-3 py-1.5">
            <Search className="w-5 h-5 text-red-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search intent e.g., 'I need authentication', 'Fast OCR library', 'PDF generator'..."
              className="w-full bg-transparent text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none font-medium"
            />
            <button
              type="submit"
              disabled={isSearchingAi}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs font-mono uppercase tracking-wider flex items-center gap-2 shrink-0 shadow-lg shadow-red-600/30 border border-white/20 transition-all cursor-pointer"
            >
              {isSearchingAi ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">Ask AI</span>
            </button>
          </div>
        </form>

        {/* Natural Language Suggestion Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap pt-2">
          <span className="text-xs text-slate-400 font-mono font-semibold">Try searching:</span>
          {suggestionPills.map((pill, idx) => (
            <button
              key={idx}
              onClick={() => handlePillClick(pill)}
              className="px-3 py-1 rounded-full glass-pill hover:glass-pill-red text-xs font-mono text-slate-200 hover:text-white transition-all cursor-pointer"
            >
              "{pill}"
            </button>
          ))}
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          {/* Language Filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-red-400" /> Language:
            </span>
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLang(lang)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  selectedLang === lang
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/30 border border-white/20'
                    : 'glass-pill text-slate-300 hover:text-white hover:bg-white/[0.12]'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
              Category:
            </span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="glass-panel text-xs font-mono font-bold text-white rounded-lg px-3 py-1.5 focus:outline-none focus:border-red-400 cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat} className="bg-[#180508] text-white">
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Search & Discovery Results Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-white tracking-tight flex items-center gap-2">
            <span>Evaluated Open Source Packages</span>
            <span className="text-xs font-mono font-medium text-red-300 bg-red-950/60 px-2 py-0.5 rounded-full border border-red-500/30">
              {filteredLocal.length} results
            </span>
          </h2>
        </div>

        {isSearchingAi ? (
          <div className="glass-panel rounded-3xl p-12 text-center space-y-4">
            <RefreshCw className="w-8 h-8 text-red-400 animate-spin mx-auto" />
            <h3 className="text-lg font-bold text-white">DevLibrary AI is Analyzing packages...</h3>
            <p className="text-xs text-slate-300 max-w-md mx-auto">
              Querying GitHub repositories, npm/PyPI telemetry, maintenance health scores, and vulnerability databases.
            </p>
          </div>
        ) : filteredLocal.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center space-y-4">
            <p className="text-sm text-slate-300">
              No exact packages matched your filter locally. Click "Ask AI" above to search all global packages on npm, PyPI, Cargo, Go, and GitHub!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLocal.map((lib) => (
              <LibraryCard
                key={lib.id}
                library={lib}
                isBookmarked={bookmarkedIds.includes(lib.id)}
                onSelect={onSelectLibrary}
                onCompare={onCompareLibrary}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
