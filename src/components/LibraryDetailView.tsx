import React, { useState } from 'react';
import {
  Star,
  Download,
  Shield,
  Zap,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Code2,
  Terminal,
  Copy,
  Check,
  GitFork,
  AlertCircle,
  GitPullRequest,
  Users,
  Activity,
  ArrowLeft,
  Scale,
  Bookmark,
  Sparkles,
  FolderTree,
  Lightbulb,
  XCircle,
  ShieldCheck,
} from 'lucide-react';
import { Library } from '../types';

interface LibraryDetailViewProps {
  library: Library;
  isBookmarked: boolean;
  onBack: () => void;
  onCompare: (lib: Library) => void;
  onToggleBookmark: (libId: string) => void;
  onSelectAlternative: (altName: string) => void;
}

export const LibraryDetailView: React.FC<LibraryDetailViewProps> = ({
  library,
  isBookmarked,
  onBack,
  onCompare,
  onToggleBookmark,
  onSelectAlternative,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'code' | 'security' | 'github'>('overview');
  const [codeType, setCodeType] = useState<'basic' | 'intermediate' | 'folder'>('basic');
  const [selectedPm, setSelectedPm] = useState<string>('npm');
  const [copied, setCopied] = useState(false);

  const installCmds = library.installCommands || {};
  const pmKeys = Object.keys(installCmds);
  const activePmKey = pmKeys.includes(selectedPm) ? selectedPm : pmKeys[0] || 'npm';
  const currentInstallCmd = installCmds[activePmKey as keyof typeof installCmds] || `install ${library.name}`;

  const handleCopyCmd = () => {
    navigator.clipboard.writeText(currentInstallCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      {/* Back Button & Breadcrumbs */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-200 glass-pill hover:glass-pill-red transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-red-400" />
          <span>Back to Discovery</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onCompare(library)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-200 glass-pill hover:glass-pill-red transition-all cursor-pointer"
          >
            <Scale className="w-3.5 h-3.5 text-red-400" />
            <span>Compare {library.name}</span>
          </button>
          <button
            onClick={() => onToggleBookmark(library.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              isBookmarked
                ? 'bg-red-600/40 border-red-400 text-red-200 shadow-md shadow-red-600/30'
                : 'glass-pill text-slate-300 hover:text-white hover:border-red-400/40'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5 fill-current" />
            <span>{isBookmarked ? 'Bookmarked' : 'Save Workspace'}</span>
          </button>
        </div>
      </div>

      {/* Hero Card */}
      <div className="glass-panel rounded-3xl p-6 lg:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 text-xs font-mono font-bold glass-pill-red rounded-full">
                {library.language}
              </span>
              <span className="px-2.5 py-0.5 text-xs font-semibold glass-pill rounded-full text-slate-200">
                {library.category}
              </span>
              <span className="px-2.5 py-0.5 text-xs font-semibold glass-pill rounded-full text-slate-300">
                {library.ecosystem}
              </span>
              {library.isProductionReady && (
                <span className="flex items-center gap-1 px-2.5 py-0.5 text-xs font-bold text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Production Ready
                </span>
              )}
            </div>

            <div className="flex items-baseline gap-3">
              <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                {library.name}
              </h1>
              <span className="text-sm font-mono text-slate-400">v{library.latestVersion}</span>
              <span className="text-xs text-slate-400">Released {library.releaseDate}</span>
            </div>

            <p className="text-base text-slate-200 font-normal leading-relaxed">
              {library.description}
            </p>

            {/* Quick External Links */}
            <div className="flex items-center gap-4 pt-2">
              {library.websiteUrl && (
                <a
                  href={library.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs font-medium text-red-300 hover:text-white hover:underline font-mono"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Official Website</span>
                </a>
              )}
              {library.githubUrl && (
                <a
                  href={library.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white hover:underline font-mono"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>GitHub Repository</span>
                </a>
              )}
              {library.documentationUrl && (
                <a
                  href={library.documentationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs font-medium text-red-300 hover:text-white hover:underline font-mono"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Documentation</span>
                </a>
              )}
            </div>
          </div>

          {/* Key Score Dashboard */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 bg-black/30 p-4 rounded-2xl border border-white/10 backdrop-blur-md">
            <div className="p-2 text-center">
              <span className="text-[11px] font-medium text-slate-400 flex items-center justify-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-400" /> Stars
              </span>
              <p className="text-xl font-extrabold font-mono text-white mt-1">
                {(library.githubStars / 1000).toFixed(1)}k
              </p>
            </div>
            <div className="p-2 text-center">
              <span className="text-[11px] font-medium text-slate-400 flex items-center justify-center gap-1">
                <Download className="w-3.5 h-3.5 text-red-400" /> Weekly
              </span>
              <p className="text-xl font-extrabold font-mono text-white mt-1">
                {library.weeklyDownloads}
              </p>
            </div>
            <div className="p-2 text-center">
              <span className="text-[11px] font-medium text-slate-400 flex items-center justify-center gap-1">
                <Zap className="w-3.5 h-3.5 text-emerald-400" /> Perf Score
              </span>
              <p className="text-xl font-extrabold font-mono text-emerald-300 mt-1">
                {library.performanceScore}/100
              </p>
            </div>
            <div className="p-2 text-center">
              <span className="text-[11px] font-medium text-slate-400 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-red-300" /> Security
              </span>
              <p className="text-xl font-extrabold font-mono text-red-200 mt-1">
                {library.securityRating}
              </p>
            </div>
          </div>
        </div>

        {/* Installation Bar */}
        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
              Installation:
            </span>
            {pmKeys.map((pm) => (
              <button
                key={pm}
                onClick={() => setSelectedPm(pm)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${
                  activePmKey === pm
                    ? 'glass-pill-red font-bold'
                    : 'glass-pill text-slate-300 hover:text-white'
                }`}
              >
                {pm}
              </button>
            ))}
          </div>

          <div className="w-full sm:w-auto flex items-center gap-2 bg-black/40 border border-white/10 px-3 py-1.5 rounded-xl font-mono text-xs text-red-200">
            <Terminal className="w-3.5 h-3.5 text-slate-400" />
            <span className="select-all">{currentInstallCmd}</span>
            <button
              onClick={handleCopyCmd}
              className="ml-2 p-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex border-b border-white/10 gap-6 text-sm font-semibold">
        <button
          onClick={() => setActiveTab('overview')}
          className={`pb-3 relative transition-colors cursor-pointer ${
            activeTab === 'overview' ? 'text-red-400 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>AI Decision Analysis</span>
          </div>
          {activeTab === 'overview' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500 rounded-full" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('code')}
          className={`pb-3 relative transition-colors cursor-pointer ${
            activeTab === 'code' ? 'text-red-400 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4" />
            <span>Quick Start & Code</span>
          </div>
          {activeTab === 'code' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500 rounded-full" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`pb-3 relative transition-colors cursor-pointer ${
            activeTab === 'security' ? 'text-red-400 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Security Center</span>
          </div>
          {activeTab === 'security' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500 rounded-full" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('github')}
          className={`pb-3 relative transition-colors cursor-pointer ${
            activeTab === 'github' ? 'text-red-400 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4" />
            <span>GitHub Intelligence</span>
          </div>
          {activeTab === 'github' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500 rounded-full" />
          )}
        </button>
      </div>

      {/* TAB 1: AI DECISION ANALYSIS */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* AI Executive Summary */}
          <div className="glass-panel border-red-500/30 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-2 mb-2 text-red-300 text-xs font-bold font-mono uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-red-400 animate-pulse" />
              <span>DevLibrary AI Verdict & Rationale</span>
            </div>
            <p className="text-slate-100 text-sm leading-relaxed font-normal">
              {library.aiSummary}
            </p>
          </div>

          {/* Pros vs Cons Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel rounded-2xl p-6">
              <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2 mb-4">
                <CheckCircle2 className="w-4 h-4" /> Key Advantages
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-200">
                {library.advantages.map((adv, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <h3 className="text-sm font-bold text-amber-400 flex items-center gap-2 mb-4">
                <AlertTriangle className="w-4 h-4" /> Considerations & Disadvantages
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-200">
                {library.disadvantages.map((dis, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                    <span>{dis}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Best Use Cases vs When NOT to Use */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel rounded-2xl p-6">
              <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-4">
                <Lightbulb className="w-4 h-4 text-amber-300" /> Best Use Cases
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-200">
                {library.bestUseCases.map((uc, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                    <span>{uc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <h3 className="text-sm font-bold text-rose-400 flex items-center gap-2 mb-4">
                <XCircle className="w-4 h-4" /> When NOT to Use It
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-200">
                {library.whenNotToUse.map((nu, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                    <span>{nu}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Top Alternatives & Migration */}
          {library.topAlternatives && library.topAlternatives.length > 0 && (
            <div className="glass-panel rounded-2xl p-6">
              <h3 className="text-sm font-bold text-white mb-3 flex items-center justify-between">
                <span>Top Competitors & Alternatives</span>
                <span className="text-xs font-normal text-slate-400">Click to compare</span>
              </h3>
              <div className="flex items-center gap-3 flex-wrap">
                {library.topAlternatives.map((alt) => (
                  <button
                    key={alt}
                    onClick={() => onSelectAlternative(alt)}
                    className="px-3 py-1.5 rounded-xl glass-pill hover:glass-pill-red text-xs font-semibold text-slate-200 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{alt}</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: QUICK START CODE & PLAYGROUND */}
      {activeTab === 'code' && (
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <button
              onClick={() => setCodeType('basic')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                codeType === 'basic'
                  ? 'glass-pill-red'
                  : 'glass-pill text-slate-300 hover:text-white'
              }`}
            >
              Basic Example
            </button>
            <button
              onClick={() => setCodeType('intermediate')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                codeType === 'intermediate'
                  ? 'glass-pill-red'
                  : 'glass-pill text-slate-300 hover:text-white'
              }`}
            >
              Advanced Example
            </button>
            <button
              onClick={() => setCodeType('folder')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                codeType === 'folder'
                  ? 'glass-pill-red'
                  : 'glass-pill text-slate-300 hover:text-white'
              }`}
            >
              Folder Structure
            </button>
          </div>

          <div className="glass-panel rounded-2xl overflow-hidden font-mono text-xs">
            <div className="bg-black/30 px-4 py-2 border-b border-white/10 flex items-center justify-between text-slate-300">
              <span className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-red-400" />
                {codeType === 'basic'
                  ? 'index.ts'
                  : codeType === 'intermediate'
                  ? 'advanced.ts'
                  : 'Project Layout'}
              </span>
              <button
                onClick={() => {
                  const content =
                    codeType === 'basic'
                      ? library.quickStartCode.basic
                      : codeType === 'intermediate'
                      ? library.quickStartCode.intermediate
                      : library.quickStartCode.folderStructure;
                  navigator.clipboard.writeText(content);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="p-4 text-slate-100 overflow-x-auto leading-relaxed bg-black/20">
              {codeType === 'basic'
                ? library.quickStartCode.basic
                : codeType === 'intermediate'
                ? library.quickStartCode.intermediate
                : library.quickStartCode.folderStructure}
            </pre>
          </div>

          {/* Best Practices vs Common Mistakes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel rounded-2xl p-5">
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3">
                Best Practices
              </h4>
              <ul className="space-y-2 text-xs text-slate-200">
                {library.quickStartCode.bestPractices.map((bp, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{bp}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel rounded-2xl p-5">
              <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-3">
                Common Mistakes to Avoid
              </h4>
              <ul className="space-y-2 text-xs text-slate-200">
                {library.quickStartCode.commonMistakes.map((cm, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    <span>{cm}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SECURITY CENTER */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Security & Compliance Audit
              </h3>
              <span className="text-xs font-mono text-slate-300">
                Last audited: {library.securityDetails.lastAuditDate}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="p-4 bg-black/30 rounded-xl border border-white/10 text-center">
                <span className="text-xs text-slate-300">Known Vulnerabilities</span>
                <p className="text-2xl font-extrabold text-emerald-400 mt-1">
                  {library.securityDetails.vulnerabilitiesCount}
                </p>
              </div>
              <div className="p-4 bg-black/30 rounded-xl border border-white/10 text-center">
                <span className="text-xs text-slate-300">License Compliance</span>
                <p className="text-2xl font-extrabold text-white mt-1">
                  {library.license}
                </p>
              </div>
              <div className="p-4 bg-black/30 rounded-xl border border-white/10 text-center">
                <span className="text-xs text-slate-300">Maintenance Score</span>
                <p className="text-2xl font-extrabold text-red-300 mt-1">
                  {library.maintenanceStatus}
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed">
              No critical CVE vulnerabilities detected in the latest release ({library.latestVersion}).
              Dependencies and automated supply-chain signatures are verified.
            </p>
          </div>
        </div>
      )}

      {/* TAB 4: GITHUB INTELLIGENCE */}
      {activeTab === 'github' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="glass-panel p-4 rounded-2xl">
              <span className="text-xs text-slate-300 flex items-center gap-1.5">
                <GitFork className="w-3.5 h-3.5 text-red-400" /> Forks
              </span>
              <p className="text-xl font-bold font-mono text-white mt-1">
                {library.githubMetrics.forks}
              </p>
            </div>
            <div className="glass-panel p-4 rounded-2xl">
              <span className="text-xs text-slate-300 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-400" /> Open Issues
              </span>
              <p className="text-xl font-bold font-mono text-white mt-1">
                {library.githubMetrics.openIssues}
              </p>
            </div>
            <div className="glass-panel p-4 rounded-2xl">
              <span className="text-xs text-slate-300 flex items-center gap-1.5">
                <GitPullRequest className="w-3.5 h-3.5 text-red-300" /> Open PRs
              </span>
              <p className="text-xl font-bold font-mono text-white mt-1">
                {library.githubMetrics.openPRs}
              </p>
            </div>
            <div className="glass-panel p-4 rounded-2xl">
              <span className="text-xs text-slate-300 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-emerald-400" /> Contributors
              </span>
              <p className="text-xl font-bold font-mono text-white mt-1">
                {library.githubMetrics.contributors}
              </p>
            </div>
          </div>

          {/* Commit Velocity Chart */}
          <div className="glass-panel p-6 rounded-2xl">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2 font-mono">
              <Activity className="w-4 h-4 text-red-400" /> 12-Week Commit Velocity
            </h4>
            <div className="flex items-end gap-2 h-32 pt-4 border-b border-white/10 pb-2">
              {library.githubMetrics.commitActivity.map((val, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
                  <div
                    style={{ height: `${Math.min(100, (val / 200) * 100)}%` }}
                    className="w-full bg-gradient-to-t from-red-700 to-rose-400 rounded-t group-hover:from-red-600 group-hover:to-rose-300 transition-all shadow-md shadow-red-600/20"
                  />
                  <span className="text-[9px] font-mono text-slate-400">W{idx + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
