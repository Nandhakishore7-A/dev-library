import React, { useState, useEffect } from 'react';
import { PRESEEDED_LIBRARIES } from './data/mockLibraries';
import { Library, ViewTab, SavedWorkspace } from './types';
import { getSavedWorkspace, toggleBookmark, addRecentSearch } from './lib/storage';
import { Navbar } from './components/Navbar';
import { HeroSearch } from './components/HeroSearch';
import { LibraryDetailView } from './components/LibraryDetailView';
import { CompareView } from './components/CompareView';
import { StackBuilderView } from './components/StackBuilderView';
import { ProjectAssistantView } from './components/ProjectAssistantView';
import { SecurityCenterView } from './components/SecurityCenterView';
import { AiChatView } from './components/AiChatView';
import { CollectionsView } from './components/CollectionsView';
import { SavedWorkspaceView } from './components/SavedWorkspaceView';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { ArchitectureSpecsModal } from './components/ArchitectureSpecsModal';

export default function App() {
  const [currentTab, setCurrentTab] = useState<ViewTab>('home');
  const [libraries, setLibraries] = useState<Library[]>(PRESEEDED_LIBRARIES);
  const [selectedLibrary, setSelectedLibrary] = useState<Library | null>(PRESEEDED_LIBRARIES[0]);
  const [compareLibA, setCompareLibA] = useState<Library | undefined>(PRESEEDED_LIBRARIES[1]);
  const [compareLibB, setCompareLibB] = useState<Library | undefined>(PRESEEDED_LIBRARIES[0]);
  
  const [workspace, setWorkspace] = useState<SavedWorkspace>(getSavedWorkspace());
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [specsModalOpen, setSpecsModalOpen] = useState(false);
  const [isSearchingAi, setIsSearchingAi] = useState(false);

  const refreshWorkspace = () => {
    setWorkspace(getSavedWorkspace());
  };

  const handleTabChange = (tab: ViewTab) => {
    if (tab === 'architecture-specs') {
      setSpecsModalOpen(true);
      return;
    }
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLibrary = (lib: Library) => {
    setSelectedLibrary(lib);
    setCurrentTab('library-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompareLibrary = (lib: Library) => {
    setCompareLibA(selectedLibrary || PRESEEDED_LIBRARIES[0]);
    setCompareLibB(lib);
    setCurrentTab('compare');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleBookmark = (libId: string) => {
    const updated = toggleBookmark(libId);
    setWorkspace(updated);
  };

  const handleAiSearch = async (query: string, language?: string, category?: string) => {
    if (!query.trim()) return;
    addRecentSearch(query);
    refreshWorkspace();
    setIsSearchingAi(true);

    try {
      const res = await fetch('/api/ai/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, language, category }),
      });

      if (res.ok) {
        const data = await res.json();
        const results: Library[] = Array.isArray(data) ? data : data.libraries || [];
        if (results.length > 0) {
          // Deduplicate and prepend new packages
          setLibraries((prev) => {
            const existingIds = new Set(prev.map((l) => l.id));
            const fresh = results.filter((r) => !existingIds.has(r.id));
            return [...fresh, ...prev];
          });
        }
      }
    } catch (e) {
      console.error('Failed AI Search', e);
    } finally {
      setIsSearchingAi(false);
    }
  };

  const handleSelectAlternative = (altName: string) => {
    const matched = libraries.find((l) => l.name.toLowerCase().includes(altName.toLowerCase()));
    if (matched) {
      setSelectedLibrary(matched);
    } else {
      handleAiSearch(altName);
    }
  };

  return (
    <div className="min-h-screen bg-red-white-mesh text-slate-100 flex flex-col font-sans selection:bg-red-500/30 selection:text-white relative bg-glass-grid overflow-x-hidden">
      {/* Ambient Glassmorphic Red & White Glowing Orbs */}
      <div className="fixed top-[-100px] left-1/4 w-[500px] h-[500px] bg-red-600/15 rounded-full blur-[120px] pointer-events-none -z-0 animate-pulse" />
      <div className="fixed bottom-[-100px] right-1/4 w-[450px] h-[450px] bg-rose-500/10 rounded-full blur-[130px] pointer-events-none -z-0" />
      <div className="fixed top-1/2 right-10 w-[350px] h-[350px] bg-white/5 rounded-full blur-[100px] pointer-events-none -z-0" />

      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        onTabChange={handleTabChange}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        savedCount={workspace.bookmarks.length}
      />

      {/* Main Content Router */}
      <main className="flex-1 pb-16 relative z-10">
        {(currentTab === 'home' || currentTab === 'search') && (
          <HeroSearch
            libraries={libraries}
            isSearchingAi={isSearchingAi}
            onSearchQuery={handleAiSearch}
            onSelectLibrary={handleSelectLibrary}
            onCompareLibrary={handleCompareLibrary}
            onToggleBookmark={handleToggleBookmark}
            bookmarkedIds={workspace.bookmarks}
          />
        )}

        {currentTab === 'library-details' && selectedLibrary && (
          <LibraryDetailView
            library={selectedLibrary}
            isBookmarked={workspace.bookmarks.includes(selectedLibrary.id)}
            onBack={() => setCurrentTab('home')}
            onCompare={handleCompareLibrary}
            onToggleBookmark={handleToggleBookmark}
            onSelectAlternative={handleSelectAlternative}
          />
        )}

        {currentTab === 'compare' && (
          <CompareView
            libraries={libraries}
            initialLibA={compareLibA}
            initialLibB={compareLibB}
            onSelectLibrary={handleSelectLibrary}
          />
        )}

        {currentTab === 'stack-builder' && <StackBuilderView />}

        {currentTab === 'project-assistant' && <ProjectAssistantView />}

        {currentTab === 'security' && (
          <SecurityCenterView
            libraries={libraries}
            onSelectLibrary={handleSelectLibrary}
          />
        )}

        {currentTab === 'ai-chat' && (
          <AiChatView initialLibraryContext={selectedLibrary} />
        )}

        {currentTab === 'collections' && (
          <CollectionsView
            libraries={libraries}
            onSelectLibrary={handleSelectLibrary}
          />
        )}

        {currentTab === 'saved' && (
          <SavedWorkspaceView
            workspace={workspace}
            libraries={libraries}
            onSelectLibrary={handleSelectLibrary}
            onRefreshWorkspace={refreshWorkspace}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 glass-nav py-8 text-center text-xs text-slate-400 font-mono relative z-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white tracking-tight">DevLibrary<span className="text-red-400">.AI</span></span>
            <span className="text-red-900/60">|</span>
            <span className="text-slate-300">The Developer Decision Engine</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-sm shadow-red-500"></span>
            <span className="text-slate-300">Powered by Gemini 3.6 & Search Grounding</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <CommandPaletteModal
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        libraries={libraries}
        onSelectLibrary={handleSelectLibrary}
        onSelectTab={handleTabChange}
        onExecuteQuery={handleAiSearch}
      />

      <ArchitectureSpecsModal
        isOpen={specsModalOpen}
        onClose={() => setSpecsModalOpen(false)}
      />
    </div>
  );
}
