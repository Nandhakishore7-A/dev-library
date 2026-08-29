import { SavedWorkspace, CustomCollection } from '../types';

const STORAGE_KEY = 'devlibrary_ai_workspace_v1';

const defaultWorkspace: SavedWorkspace = {
  bookmarks: ['drizzle-orm', 'better-auth', 'tanstack-query'],
  customCollections: [
    {
      id: 'my-stack-2026',
      title: 'My Core SaaS Stack',
      description: 'Handpicked libraries for modern full-stack web development',
      libraryIds: ['drizzle-orm', 'better-auth', 'tanstack-query', 'zustand', 'zod', 'framer-motion'],
      isDefault: true,
    },
  ],
  recentSearches: ['Best authentication library for Next.js', 'Prisma vs Drizzle ORM', 'Fast Python API'],
  savedComparisons: [
    {
      id: 'comp-1',
      libAId: 'prisma',
      libBId: 'drizzle-orm',
      date: '2026-07-24',
    },
  ],
};

export function getSavedWorkspace(): SavedWorkspace {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultWorkspace;
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse saved workspace', e);
    return defaultWorkspace;
  }
}

export function saveSavedWorkspace(ws: SavedWorkspace): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ws));
  } catch (e) {
    console.error('Failed to save workspace', e);
  }
}

export function toggleBookmark(libId: string): SavedWorkspace {
  const ws = getSavedWorkspace();
  const exists = ws.bookmarks.includes(libId);
  const updatedBookmarks = exists
    ? ws.bookmarks.filter((id) => id !== libId)
    : [...ws.bookmarks, libId];

  const updated: SavedWorkspace = {
    ...ws,
    bookmarks: updatedBookmarks,
  };
  saveSavedWorkspace(updated);
  return updated;
}

export function addRecentSearch(query: string): SavedWorkspace {
  const ws = getSavedWorkspace();
  const filtered = ws.recentSearches.filter((s) => s.toLowerCase() !== query.toLowerCase());
  const updatedSearches = [query, ...filtered].slice(0, 10);
  const updated = {
    ...ws,
    recentSearches: updatedSearches,
  };
  saveSavedWorkspace(updated);
  return updated;
}

export function createCustomCollection(title: string, description: string): SavedWorkspace {
  const ws = getSavedWorkspace();
  const newCol: CustomCollection = {
    id: `col-${Date.now()}`,
    title,
    description,
    libraryIds: [],
  };
  const updated = {
    ...ws,
    customCollections: [...ws.customCollections, newCol],
  };
  saveSavedWorkspace(updated);
  return updated;
}

export function addLibraryToCollection(collectionId: string, libId: string): SavedWorkspace {
  const ws = getSavedWorkspace();
  const updatedCols = ws.customCollections.map((col) => {
    if (col.id === collectionId && !col.libraryIds.includes(libId)) {
      return { ...col, libraryIds: [...col.libraryIds, libId] };
    }
    return col;
  });
  const updated = { ...ws, customCollections: updatedCols };
  saveSavedWorkspace(updated);
  return updated;
}
