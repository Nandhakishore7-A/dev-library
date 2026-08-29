export type SupportedLanguage =
  | 'JavaScript'
  | 'TypeScript'
  | 'Python'
  | 'Java'
  | 'C#'
  | 'Go'
  | 'Rust'
  | 'PHP'
  | 'Ruby'
  | 'Swift'
  | 'Kotlin'
  | 'Dart';

export type SupportedCategory =
  | 'Authentication'
  | 'ORM & Database'
  | 'UI & Styling'
  | 'State Management'
  | 'Image & Media'
  | 'AI & Machine Learning'
  | 'Backend Framework'
  | 'Data Fetching'
  | 'Animation'
  | 'Payment'
  | 'Validation & Forms'
  | 'Logging & Monitoring'
  | 'Background Jobs'
  | 'Caching & Redis'
  | 'Testing'
  | 'Security & Crypto';

export interface InstallCommands {
  npm?: string;
  pnpm?: string;
  yarn?: string;
  bun?: string;
  pip?: string;
  cargo?: string;
  goGet?: string;
  composer?: string;
  maven?: string;
  gradle?: string;
}

export interface QuickStartCode {
  basic: string;
  intermediate: string;
  folderStructure: string;
  bestPractices: string[];
  commonMistakes: string[];
}

export interface SecurityDetails {
  vulnerabilitiesCount: number;
  deprecationWarnings: string[];
  saferAlternatives: string[];
  lastAuditDate: string;
  vulnerabilityItems?: Array<{ title: string; severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'; cve: string }>;
}

export interface GitHubMetrics {
  forks: number;
  openIssues: number;
  openPRs: number;
  contributors: number;
  releaseFrequency: string;
  commitActivity: number[]; // 12 week velocity
}

export interface Library {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  language: SupportedLanguage;
  ecosystem: string;
  category: SupportedCategory;
  
  githubStars: number;
  weeklyDownloads: string;
  license: string;
  latestVersion: string;
  releaseDate: string;
  
  popularityScore: number; // 0-100
  communityScore: number; // 0-100
  performanceScore: number; // 0-100
  securityRating: 'A+' | 'A' | 'B+' | 'B' | 'C' | 'D';
  learningDifficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  
  maintenanceStatus: 'Active' | 'Maintained' | 'Slow Updates' | 'Deprecated';
  isProductionReady: boolean;
  
  websiteUrl: string;
  githubUrl: string;
  documentationUrl: string;
  
  installCommands: InstallCommands;
  
  aiSummary: string;
  advantages: string[];
  disadvantages: string[];
  bestUseCases: string[];
  whenNotToUse: string[];
  
  topAlternatives: string[];
  
  quickStartCode: QuickStartCode;
  securityDetails: SecurityDetails;
  githubMetrics: GitHubMetrics;
  
  bundleSize?: string;
  tsSupport?: 'Native' | 'DefinitelyTyped' | 'Partial' | 'None';
}

export interface ComparisonPoint {
  category: string;
  libAVal: string;
  libBVal: string;
  winner: 'A' | 'B' | 'TIED';
  details: string;
}

export interface ComparisonMatrix {
  libA: Library;
  libB: Library;
  comparisonPoints: ComparisonPoint[];
  aiVerdict: string;
  migrationAdvice: string;
}

export interface StackCategoryRecommendation {
  categoryName: string;
  recommendedLibName: string;
  rationale: string;
  alternatives: string[];
}

export interface StackRecommendation {
  inputPrompt: string;
  summary: string;
  categories: StackCategoryRecommendation[];
  architectureNotes: string[];
}

export interface ProjectArchitecture {
  projectTitle: string;
  projectType: string;
  recommendedStack: string[];
  folderStructure: string;
  systemArchitectureDiagram: string;
  bestPractices: string[];
  estimatedComplexity: 'Low' | 'Medium' | 'High' | 'Enterprise';
  keyLibrariesToUse: Library[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedActions?: string[];
}

export interface CustomCollection {
  id: string;
  title: string;
  description: string;
  libraryIds: string[];
  isDefault?: boolean;
}

export interface SavedWorkspace {
  bookmarks: string[]; // Library IDs
  customCollections: CustomCollection[];
  recentSearches: string[];
  savedComparisons: Array<{ id: string; libAId: string; libBId: string; date: string }>;
}

export type ViewTab =
  | 'home'
  | 'search'
  | 'library-details'
  | 'compare'
  | 'stack-builder'
  | 'security'
  | 'ai-chat'
  | 'collections'
  | 'saved'
  | 'project-assistant'
  | 'architecture-specs';
