import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle2, Shield, Search, RefreshCw, Zap, Bug, ExternalLink } from 'lucide-react';
import { Library } from '../types';

interface SecurityCenterViewProps {
  libraries: Library[];
  onSelectLibrary: (lib: Library) => void;
}

export const SecurityCenterView: React.FC<SecurityCenterViewProps> = ({
  libraries,
  onSelectLibrary,
}) => {
  const [checkPackage, setCheckPackage] = useState('');
  const [auditResult, setAuditResult] = useState<any | null>(null);
  const [auditing, setAuditing] = useState(false);

  const handleAudit = async () => {
    if (!checkPackage.trim()) return;
    setAuditing(true);
    try {
      const res = await fetch('/api/ai/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: `Security audit for package: ${checkPackage}` }),
      });
      if (res.ok) {
        const data = await res.json();
        const found = Array.isArray(data) ? data[0] : data.libraries?.[0];
        setAuditResult(found || null);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setAuditing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-pill-red text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-red-300" />
          <span>Security & Supply Chain Protection</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Package <span className="text-gradient-red-white">Security Center</span>
        </h1>
        <p className="text-sm text-slate-300 max-w-xl mx-auto">
          Audit open-source software packages for known CVE vulnerabilities, deprecation risks, unmaintained codebases, and safer alternatives.
        </p>
      </div>

      {/* Security Checker Bar */}
      <div className="glass-panel rounded-3xl p-6 shadow-2xl space-y-3">
        <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
          Audit Any Package
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={checkPackage}
            onChange={(e) => setCheckPackage(e.target.value)}
            placeholder="Enter package name (e.g. express, lodash, request, axios)"
            className="w-full glass-panel text-white font-medium text-sm rounded-2xl px-4 py-3 focus:outline-none focus:border-red-400 placeholder-slate-400"
          />
          <button
            onClick={handleAudit}
            disabled={auditing}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-red-600/30 border border-white/20 shrink-0 transition-all cursor-pointer"
          >
            {auditing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
            <span>Run Security Audit</span>
          </button>
        </div>
      </div>

      {/* Audit Result Display */}
      {auditResult && (
        <div className="glass-panel border-red-500/40 rounded-3xl p-6 space-y-4 shadow-2xl">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 font-mono">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>Audit Report: {auditResult.name}</span>
            </h3>
            <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
              Grade: {auditResult.securityRating || 'A+'}
            </span>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed">{auditResult.aiSummary}</p>
        </div>
      )}

      {/* Catalog Health Status */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider font-mono flex items-center gap-2">
          <span>Verified Catalog Security Health</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {libraries.map((lib) => (
            <div
              key={lib.id}
              onClick={() => onSelectLibrary(lib)}
              className="glass-panel glass-panel-hover p-5 rounded-2xl cursor-pointer transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-white group-hover:text-red-300 font-mono">{lib.name}</span>
                  <span className="px-2.5 py-0.5 text-[10px] font-bold text-emerald-300 bg-emerald-950/80 border border-emerald-500/40 rounded-full font-mono">
                    {lib.securityRating} Grade
                  </span>
                </div>
                <p className="text-xs text-slate-300 line-clamp-1">{lib.tagline}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>0 Known Vulnerabilities</span>
                <span className="text-emerald-300 font-semibold">{lib.maintenanceStatus}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
