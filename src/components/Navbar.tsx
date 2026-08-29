import React, { useState } from 'react';
import {
  Sparkles,
  Search,
  Scale,
  Layers,
  ShieldCheck,
  MessageSquare,
  Bookmark,
  Boxes,
  Cpu,
  FileCode2,
  Menu,
  X,
  Terminal,
  ExternalLink,
} from 'lucide-react';
import { ViewTab } from '../types';

interface NavbarProps {
  currentTab: ViewTab;
  onTabChange: (tab: ViewTab) => void;
  onOpenCommandPalette: () => void;
  savedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onTabChange,
  onOpenCommandPalette,
  savedCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'search' as ViewTab, label: 'Search', icon: Search },
    { id: 'compare' as ViewTab, label: 'Compare', icon: Scale },
    { id: 'stack-builder' as ViewTab, label: 'Stack AI', icon: Layers },
    { id: 'project-assistant' as ViewTab, label: 'Architecture', icon: Cpu },
    { id: 'security' as ViewTab, label: 'Security', icon: ShieldCheck },
    { id: 'ai-chat' as ViewTab, label: 'AI Chat', icon: MessageSquare },
    { id: 'collections' as ViewTab, label: 'Collections', icon: Boxes },
    { id: 'saved' as ViewTab, label: 'Saved', icon: Bookmark, badge: savedCount },
    { id: 'architecture-specs' as ViewTab, label: 'Product Specs', icon: FileCode2 },
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div
          onClick={() => onTabChange('home')}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-500 via-rose-600 to-white/40 p-[1px] shadow-md shadow-red-500/20 group-hover:scale-105 transition-transform duration-200">
            <div className="w-full h-full bg-[#180508]/90 rounded-[11px] flex items-center justify-center backdrop-blur-md">
              <Terminal className="w-4 h-4 text-red-400 group-hover:text-white transition-colors" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base text-white tracking-tight">
                DevLibrary<span className="text-red-400 font-extrabold">.AI</span>
              </span>
              <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold tracking-wider text-red-200 bg-red-950/80 border border-red-500/40 rounded-md uppercase">
                v2.5
              </span>
            </div>
            <p className="text-[10px] text-slate-300 font-mono hidden sm:block">
              Decision Engine
            </p>
          </div>
        </div>

        {/* Desktop Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/[0.05] p-1 rounded-xl border border-white/10 backdrop-blur-md">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-btn-${item.id}`}
                onClick={() => onTabChange(item.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 relative ${
                  isActive
                    ? 'text-white bg-red-600/30 shadow-md shadow-red-950/40 border border-red-400/40 backdrop-blur-md'
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-red-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="ml-0.5 px-1.5 py-0.2 text-[9px] font-mono font-bold text-red-200 bg-red-950/90 border border-red-500/50 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Quick Search & Mobile Menu */}
        <div className="flex items-center gap-2">
          {/* Cmd + K Button */}
          <button
            id="cmd-k-search-btn"
            onClick={onOpenCommandPalette}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-red-400/40 text-left transition-all backdrop-blur-md"
          >
            <Search className="w-3.5 h-3.5 text-red-400" />
            <span className="hidden sm:inline font-mono">Search...</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[9px] font-mono font-semibold text-slate-300 bg-black/40 border border-white/10 rounded">
              ⌘K
            </kbd>
          </button>

          {/* AI Chat Drawer Button */}
          <button
            id="quick-ai-chat-btn"
            onClick={() => onTabChange('ai-chat')}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-red-600/80 to-rose-600/80 hover:from-red-500 hover:to-rose-500 border border-white/25 transition-all shadow-lg shadow-red-600/20 backdrop-blur-md cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" />
            <span>AI Assistant</span>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white bg-white/[0.06] border border-white/15"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-white/10 bg-[#160508]/95 backdrop-blur-2xl px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'text-red-300 bg-red-950/60 border border-red-500/40'
                    : 'text-slate-300 hover:bg-white/[0.06]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-red-400" />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="px-2 py-0.5 text-xs font-bold text-red-200 bg-red-950 border border-red-500/40 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
