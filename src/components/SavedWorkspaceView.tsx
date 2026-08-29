import React, { useState } from 'react';
import { Bookmark, Plus, Folder, Trash2, ArrowRight, ExternalLink } from 'lucide-react';
import { Library, SavedWorkspace } from '../types';
import { createCustomCollection, addLibraryToCollection } from '../lib/storage';

interface SavedWorkspaceViewProps {
  workspace: SavedWorkspace;
  libraries: Library[];
  onSelectLibrary: (lib: Library) => void;
  onRefreshWorkspace: () => void;
}

export const SavedWorkspaceView: React.FC<SavedWorkspaceViewProps> = ({
  workspace,
  libraries,
  onSelectLibrary,
  onRefreshWorkspace,
}) => {
  const [newColTitle, setNewColTitle] = useState('');
  const [newColDesc, setNewColDesc] = useState('');
  const [showModal, setShowModal] = useState(false);

  const bookmarkedLibs = libraries.filter((l) => workspace.bookmarks.includes(l.id));

  const handleCreateCollection = () => {
    if (!newColTitle.trim()) return;
    createCustomCollection(newColTitle, newColDesc);
    setNewColTitle('');
    setNewColDesc('');
    setShowModal(false);
    onRefreshWorkspace();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-pill-red text-xs font-semibold mb-2">
            <Bookmark className="w-3.5 h-3.5 text-red-300" />
            <span>Developer Workspace</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Saved Collections & <span className="text-gradient-red-white">Bookmarks</span>
          </h1>
          <p className="text-sm text-slate-300">
            Organize your preferred libraries, custom stack collections, and recent evaluation searches.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs font-mono uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-red-600/30 border border-white/20 shrink-0 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Collection</span>
        </button>
      </div>

      {/* Bookmarked Libraries Section */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wider font-mono flex items-center gap-2">
          <Bookmark className="w-4 h-4 text-red-400" /> Bookmarked Packages ({bookmarkedLibs.length})
        </h2>

        {bookmarkedLibs.length === 0 ? (
          <div className="glass-panel rounded-3xl p-8 text-center text-slate-300 text-xs">
            No bookmarked packages yet. Click the bookmark icon on any library card to save it here!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {bookmarkedLibs.map((lib) => (
              <div
                key={lib.id}
                onClick={() => onSelectLibrary(lib)}
                className="glass-panel glass-panel-hover p-5 rounded-2xl cursor-pointer transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-white group-hover:text-red-300 font-mono">
                      {lib.name}
                    </span>
                    <span className="px-2.5 py-0.5 text-[10px] font-mono text-red-300 bg-red-950/80 border border-red-500/40 rounded-full">
                      {lib.language}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 line-clamp-2">{lib.tagline}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>★ {(lib.githubStars / 1000).toFixed(1)}k</span>
                  <span className="text-red-300 font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    Evaluate <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Custom Collections */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wider font-mono flex items-center gap-2">
          <Folder className="w-4 h-4 text-red-400" /> Custom Saved Stacks ({workspace.customCollections.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {workspace.customCollections.map((col) => (
            <div key={col.id} className="glass-panel p-6 rounded-3xl space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white font-mono">{col.title}</h3>
                <span className="text-xs text-slate-400 font-mono">
                  {col.libraryIds.length} items
                </span>
              </div>
              <p className="text-xs text-slate-300">{col.description}</p>

              <div className="flex items-center gap-2 flex-wrap pt-2">
                {col.libraryIds.map((id) => {
                  const lib = libraries.find((l) => l.id === id);
                  return (
                    <span
                      key={id}
                      onClick={() => lib && onSelectLibrary(lib)}
                      className="px-3 py-1 rounded-full glass-pill hover:glass-pill-red text-xs font-mono font-semibold text-slate-200 hover:text-white cursor-pointer transition-all"
                    >
                      {lib ? lib.name : id}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="w-full max-w-md glass-panel border-red-500/40 rounded-3xl p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-white font-mono">Create Custom Stack Collection</h3>
            <input
              type="text"
              placeholder="Collection Title (e.g. Next.js Microservices)"
              value={newColTitle}
              onChange={(e) => setNewColTitle(e.target.value)}
              className="w-full glass-panel text-white text-sm rounded-2xl p-3 focus:outline-none focus:border-red-400 placeholder-slate-400"
            />
            <textarea
              rows={2}
              placeholder="Short Description..."
              value={newColDesc}
              onChange={(e) => setNewColDesc(e.target.value)}
              className="w-full glass-panel text-white text-sm rounded-2xl p-3 focus:outline-none focus:border-red-400 placeholder-slate-400"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateCollection}
                className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold text-xs font-mono shadow-lg shadow-red-600/30 border border-white/20 cursor-pointer"
              >
                Create Collection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
