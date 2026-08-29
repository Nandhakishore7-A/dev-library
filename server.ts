import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client on server
const getAi = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY is not set in environment.');
  }
  return new GoogleGenAI({
    apiKey: apiKey || 'dummy-key',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// 1. Universal AI Search & Intent Parsing Endpoint
app.post('/api/ai/search', async (req, res) => {
  try {
    const { query, language, category } = req.body;
    if (!query || typeof query !== 'string') {
      return res.status(400).json({ error: 'Search query is required.' });
    }

    const ai = getAi();
    const prompt = `You are the DevLibrary AI Decision Engine. A developer searches: "${query}".
Language filter: ${language || 'Any'}. Category filter: ${category || 'Any'}.

Return a JSON array of 3 to 5 matching software libraries across npm, PyPI, Cargo, Go modules, Composer, Maven, etc.
For each library, produce a valid JSON object matching this schema:
{
  "libraries": [
    {
      "id": "slug-id",
      "name": "Library Name",
      "slug": "slug-id",
      "tagline": "Short 1-line headline",
      "description": "Detailed 2-3 sentence overview",
      "language": "JavaScript" | "TypeScript" | "Python" | "Java" | "C#" | "Go" | "Rust" | "PHP" | "Ruby" | "Swift" | "Kotlin" | "Dart",
      "ecosystem": "Node.js / React / Python etc",
      "category": "Authentication" | "ORM & Database" | "UI & Styling" | "State Management" | "Image & Media" | "AI & Machine Learning" | "Backend Framework" | "Data Fetching" | "Animation" | "Payment" | "Validation & Forms" | "Logging & Monitoring" | "Background Jobs" | "Caching & Redis" | "Testing" | "Security & Crypto",
      "githubStars": 12000,
      "weeklyDownloads": "2.5M",
      "license": "MIT" | "Apache-2.0" | "BSD-3-Clause",
      "latestVersion": "1.0.0",
      "releaseDate": "2026-06-01",
      "popularityScore": 95,
      "communityScore": 92,
      "performanceScore": 94,
      "securityRating": "A+",
      "learningDifficulty": "Beginner" | "Intermediate" | "Advanced",
      "maintenanceStatus": "Active" | "Maintained" | "Slow Updates" | "Deprecated",
      "isProductionReady": true,
      "websiteUrl": "https://example.com",
      "githubUrl": "https://github.com/example/lib",
      "documentationUrl": "https://docs.example.com",
      "bundleSize": "10 KB",
      "tsSupport": "Native" | "DefinitelyTyped" | "Partial" | "None",
      "installCommands": { "npm": "npm install pkg", "pip": "pip install pkg" },
      "aiSummary": "Why choose this library...",
      "advantages": ["Point 1", "Point 2"],
      "disadvantages": ["Drawback 1"],
      "bestUseCases": ["Use case 1", "Use case 2"],
      "whenNotToUse": ["When not to use 1"],
      "topAlternatives": ["alt1", "alt2"],
      "quickStartCode": {
        "basic": "// Basic sample code",
        "intermediate": "// Advanced sample code",
        "folderStructure": "src/\\n├── index.js",
        "bestPractices": ["Best practice 1"],
        "commonMistakes": ["Common mistake 1"]
      },
      "securityDetails": {
        "vulnerabilitiesCount": 0,
        "deprecationWarnings": [],
        "saferAlternatives": [],
        "lastAuditDate": "2026-07-01"
      },
      "githubMetrics": {
        "forks": 1200,
        "openIssues": 20,
        "openPRs": 5,
        "contributors": 150,
        "releaseFrequency": "2 releases / month",
        "commitActivity": [50, 60, 70, 80, 90, 85, 95, 100, 105, 110, 115, 120]
      }
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || '{}';
    const parsed = JSON.parse(text);
    return res.json(parsed.libraries || parsed);
  } catch (err: any) {
    console.error('AI Search Error:', err);
    return res.status(500).json({ error: 'Failed to search libraries with AI.' });
  }
});

// 2. Side-by-Side Library Comparison Endpoint
app.post('/api/ai/compare', async (req, res) => {
  try {
    const { libA, libB } = req.body;
    if (!libA || !libB) {
      return res.status(400).json({ error: 'Both libA and libB are required.' });
    }

    const ai = getAi();
    const prompt = `Compare these two developer libraries in detail: "${libA}" vs "${libB}".
Return a JSON object with:
{
  "comparisonPoints": [
    {
      "category": "Performance",
      "libAVal": "Value for A",
      "libBVal": "Value for B",
      "winner": "A" | "B" | "TIED",
      "details": "Explanation of winner"
    },
    { "category": "Maintenance & Activity", "libAVal": "...", "libBVal": "...", "winner": "A", "details": "..." },
    { "category": "Learning Curve", "libAVal": "...", "libBVal": "...", "winner": "TIED", "details": "..." },
    { "category": "TypeScript Support", "libAVal": "...", "libBVal": "...", "winner": "A", "details": "..." },
    { "category": "Bundle Size & Overhead", "libAVal": "...", "libBVal": "...", "winner": "B", "details": "..." },
    { "category": "Security Rating", "libAVal": "...", "libBVal": "...", "winner": "TIED", "details": "..." },
    { "category": "Ecosystem & Plugins", "libAVal": "...", "libBVal": "...", "winner": "A", "details": "..." }
  ],
  "aiVerdict": "Comprehensive recommendation on which to pick and when.",
  "migrationAdvice": "Step-by-step guidance if migrating from one to the other."
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json(parsed);
  } catch (err: any) {
    console.error('AI Compare Error:', err);
    return res.status(500).json({ error: 'Failed to generate comparison.' });
  }
});

// 3. AI Stack Recommendation Engine Endpoint
app.post('/api/ai/stack', async (req, res) => {
  try {
    const { inputPrompt } = req.body;
    if (!inputPrompt) {
      return res.status(400).json({ error: 'Input prompt is required.' });
    }

    const ai = getAi();
    const prompt = `A developer inputs their core tech stack preferences or project vision:
"${inputPrompt}"

Recommend a complete, production-grade architecture stack.
Return JSON matching:
{
  "summary": "Overall architecture strategy overview",
  "categories": [
    {
      "categoryName": "Authentication",
      "recommendedLibName": "Library Name",
      "rationale": "Why this is ideal for their stack",
      "alternatives": ["Alt 1", "Alt 2"]
    },
    { "categoryName": "ORM & Database", "recommendedLibName": "...", "rationale": "...", "alternatives": [] },
    { "categoryName": "Validation & Forms", "recommendedLibName": "...", "rationale": "...", "alternatives": [] },
    { "categoryName": "Logging & Monitoring", "recommendedLibName": "...", "rationale": "...", "alternatives": [] },
    { "categoryName": "Testing Framework", "recommendedLibName": "...", "rationale": "...", "alternatives": [] },
    { "categoryName": "Background Jobs & Queue", "recommendedLibName": "...", "rationale": "...", "alternatives": [] },
    { "categoryName": "State Management", "recommendedLibName": "...", "rationale": "...", "alternatives": [] },
    { "categoryName": "Caching & Redis", "recommendedLibName": "...", "rationale": "...", "alternatives": [] }
  ],
  "architectureNotes": [
    "Key deployment recommendation 1",
    "Security best practice 2"
  ]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json(parsed);
  } catch (err: any) {
    console.error('AI Stack Error:', err);
    return res.status(500).json({ error: 'Failed to generate stack recommendation.' });
  }
});

// 4. Developer AI Assistant Chat Endpoint
app.post('/api/ai/chat', async (req, res) => {
  try {
    const { messages, contextLibrary } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array is required.' });
    }

    const ai = getAi();
    const systemInstruction = `You are DevBot, an elite Staff Software Architect and Library Expert.
You help developers evaluate, compare, debug, and integrate open source software libraries across all languages.
Keep answers concise, crisp, actionable, with code examples where relevant.
${contextLibrary ? `Current Library Context: ${JSON.stringify(contextLibrary)}` : ''}`;

    const lastMsg = messages[messages.length - 1]?.text || 'Hello';

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `${systemInstruction}\n\nDeveloper question: ${lastMsg}`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const replyText = response.text || "I'm here to help with developer library decisions!";
    return res.json({
      text: replyText,
      suggestedActions: [
        'Compare with top alternative',
        'Show quickstart code',
        'Check maintenance health',
      ],
    });
  } catch (err: any) {
    console.error('AI Chat Error:', err);
    return res.status(500).json({ error: 'AI Chat failed.' });
  }
});

// 5. AI Project Architecture Assistant Endpoint
app.post('/api/ai/project-assistant', async (req, res) => {
  try {
    const { projectDescription } = req.body;
    if (!projectDescription) {
      return res.status(400).json({ error: 'Project description is required.' });
    }

    const ai = getAi();
    const prompt = `A developer wants to build the following project: "${projectDescription}".
Design an enterprise-grade full software architecture blueprint.
Return JSON:
{
  "projectTitle": "Title of Project",
  "projectType": "Web SaaS / Mobile / AI Microservice etc",
  "recommendedStack": ["React", "TypeScript", "Node.js", "Drizzle", "PostgreSQL", "Tailwind CSS"],
  "folderStructure": "src/\\n├── app/\\n├── components/\\n├── db/\\n└── lib/",
  "systemArchitectureDiagram": "User Browser -> Vercel Edge CDN -> Next.js Server Actions -> Postgres DB (Supabase / Neon)\\n               -> Background Workers -> Redis (Upstash)\\n               -> Gemini AI API",
  "bestPractices": [
    "Use strict Zod schemas for all client payload validation",
    "Implement rate limiting with Redis sliding window"
  ],
  "estimatedComplexity": "Medium"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json(parsed);
  } catch (err: any) {
    console.error('Project Assistant Error:', err);
    return res.status(500).json({ error: 'Failed to generate project architecture.' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'DevLibrary AI' });
});

// Vite Middleware & Static Server configuration
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DevLibrary AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
