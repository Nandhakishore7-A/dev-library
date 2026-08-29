import React, { useState } from 'react';
import { X, FileCode2, Terminal, Database, Server, Layers, ShieldCheck, DollarSign, Rocket, Compass, CheckCircle2 } from 'lucide-react';

interface ArchitectureSpecsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ArchitectureSpecsModal: React.FC<ArchitectureSpecsModalProps> = ({ isOpen, onClose }) => {
  const [activeSection, setActiveSection] = useState<'architecture' | 'database' | 'api' | 'roadmap' | 'moscow' | 'monetization'>('architecture');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <FileCode2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                DevLibrary AI Product Specifications & Architecture Blueprint
              </h2>
              <p className="text-xs text-slate-400">
                Staff Architecture, Database Schema, API Contracts, and MoSCoW Roadmap
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-900">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-950/60 px-6 gap-4 text-xs font-semibold overflow-x-auto">
          {[
            { id: 'architecture', label: '1. Architecture & Topography', icon: Server },
            { id: 'database', label: '2. DB Schema', icon: Database },
            { id: 'api', label: '3. API Design', icon: Terminal },
            { id: 'roadmap', label: '4. Roadmap & Deployment', icon: Rocket },
            { id: 'moscow', label: '5. MoSCoW Matrix', icon: Compass },
            { id: 'monetization', label: '6. Monetization & Security', icon: DollarSign },
          ].map((sec) => {
            const Icon = sec.icon;
            const active = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => setActiveSection(sec.id as any)}
                className={`py-3 flex items-center gap-1.5 shrink-0 border-b-2 transition-all ${
                  active ? 'text-cyan-400 border-cyan-400' : 'text-slate-400 border-transparent hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{sec.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-300 font-mono leading-relaxed">
          {activeSection === 'architecture' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white font-sans flex items-center gap-2">
                <Server className="w-4 h-4 text-cyan-400" /> High-Level Application Architecture
              </h3>
              <pre className="p-4 bg-slate-950 border border-slate-800 rounded-2xl text-cyan-300 overflow-x-auto">
{`Client Layer (React 19 + Tailwind CSS + Framer Motion)
  ├── Single Page Web Application served via Express & Vite Middleware
  ├── Client State: LocalStorage Workspace + React Context
  └── Real-Time Search & Command Palette (Cmd + K)

Backend Layer (Node.js + Express 4 + TypeScript CJS Bundle)
  ├── /api/ai/search          -> Intent Parsing & Gemini Search Grounding
  ├── /api/ai/compare         -> Metric Matrix Comparison Engine
  ├── /api/ai/stack           -> Architectural Recommendation Generator
  ├── /api/ai/chat            -> DevBot Assistant Chat endpoint
  └── /api/ai/project-assistant -> System Architecture Blueprint Generator

AI Engine Layer
  └── @google/genai SDK (models/gemini-3.6-flash & search grounding)`}
              </pre>
            </div>
          )}

          {activeSection === 'database' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white font-sans flex items-center gap-2">
                <Database className="w-4 h-4 text-cyan-400" /> PostgreSQL & Prisma Schema Specification
              </h3>
              <pre className="p-4 bg-slate-950 border border-slate-800 rounded-2xl text-emerald-300 overflow-x-auto">
{`model Library {
  id                String   @id @default(uuid())
  name              String
  slug              String   @unique
  tagline           String
  description       String
  language          String
  category          String
  githubStars       Int
  weeklyDownloads   String
  license           String
  latestVersion     String
  popularityScore   Int
  performanceScore  Int
  securityRating    String
  maintenanceStatus String
  isProductionReady Boolean
  createdAt         DateTime @default(now())
}

model CustomCollection {
  id          String   @id @default(uuid())
  title       String
  description String
  libraryIds  String[]
  createdAt   DateTime @default(now())
}`}
              </pre>
            </div>
          )}

          {activeSection === 'api' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white font-sans flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-400" /> REST API Endpoints Specification
              </h3>
              <div className="space-y-2">
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
                  <span className="text-cyan-400 font-bold">POST /api/ai/search</span>
                  <p className="text-slate-400 mt-1">Payload: &#123; query: string, language?: string, category?: string &#125;</p>
                </div>
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
                  <span className="text-cyan-400 font-bold">POST /api/ai/compare</span>
                  <p className="text-slate-400 mt-1">Payload: &#123; libA: string, libB: string &#125;</p>
                </div>
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
                  <span className="text-cyan-400 font-bold">POST /api/ai/stack</span>
                  <p className="text-slate-400 mt-1">Payload: &#123; inputPrompt: string &#125;</p>
                </div>
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
                  <span className="text-cyan-400 font-bold">POST /api/ai/chat</span>
                  <p className="text-slate-400 mt-1">Payload: &#123; messages: Array, contextLibrary?: object &#125;</p>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'roadmap' && (
            <div className="space-y-4 font-sans text-xs">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Rocket className="w-4 h-4 text-cyan-400" /> Development & Phase 2 Roadmap
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl">
                  <h4 className="font-bold text-cyan-300 uppercase tracking-wider mb-2">Phase 1 (MVP - Built)</h4>
                  <ul className="space-y-1.5 text-slate-300">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Universal AI Intent Search</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Side-by-side metric comparison matrix</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> AI Stack Generator & Project Architect</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Multi-package manager install generator</li>
                  </ul>
                </div>
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl">
                  <h4 className="font-bold text-purple-300 uppercase tracking-wider mb-2">Phase 2 (Enterprise)</h4>
                  <ul className="space-y-1.5 text-slate-300">
                    <li>• Real-time GitHub Webhook dependency alert sync</li>
                    <li>• Automated CI/CD breaking changes detector bot</li>
                    <li>• Team organization permission workspaces</li>
                    <li>• Private internal library index registry support</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'moscow' && (
            <div className="space-y-4 font-sans text-xs">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Compass className="w-4 h-4 text-cyan-400" /> MoSCoW Feature Prioritization Matrix
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
                  <span className="font-bold text-emerald-400 uppercase">Must Have:</span>
                  <p className="text-slate-300 mt-1">Universal Search, Side-by-Side Comparison, Multi-Install Generator, AI Chat, Saved Bookmarks.</p>
                </div>
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
                  <span className="font-bold text-cyan-400 uppercase">Should Have:</span>
                  <p className="text-slate-300 mt-1">AI Stack Recommendation Engine, Project Blueprint Generator, Security Vulnerability Audit.</p>
                </div>
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
                  <span className="font-bold text-amber-400 uppercase">Could Have:</span>
                  <p className="text-slate-300 mt-1">Commit Activity velocity charts, Curated domain collections.</p>
                </div>
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
                  <span className="font-bold text-slate-500 uppercase">Won't Have (v1):</span>
                  <p className="text-slate-300 mt-1">Private enterprise npm proxy hosting, Paid package monetization billing.</p>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'monetization' && (
            <div className="space-y-4 font-sans text-xs">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-400" /> Monetization & Security Strategy
              </h3>
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
                <p className="font-bold text-cyan-300">Monetization Model:</p>
                <p className="text-slate-300">
                  1. Free Tier: Unlimited search, comparisons, and AI chat.<br />
                  2. Pro Developer ($12/mo): Private team workspace saved collections and breaking-change email alerts.<br />
                  3. Enterprise ($49/mo/seat): Internal private package indexing and SSO security compliance.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
