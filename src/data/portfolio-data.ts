import type {
  AchievementItem,
  CertificationItem,
  DockItem,
  EducationItem,
  ExperienceItem,
  ProfileData,
  Project,
  SkillGroup,
} from "@/types/portfolio";

export const PROFILE: ProfileData = {
  name: "Tushar Jadhav",
  initials: "TJ",
  headline: "Full-Stack & AI Engineer | Building products that solve real problems",
  subheadline:
    "Final-Year B.Tech Computer Science & Engineering · Pune, Maharashtra, India",
  shortIntro:
    "I am a final-year Computer Science student building practical full-stack web applications and AI-powered products across TypeScript, React/Next.js, Python FastAPI, and agentic AI workflows.",
  availability:
    "Open to full-time and internship opportunities in Full-Stack Development, Software Engineering, AI/GenAI Engineering, and Associate Product roles starting mid-2027.",
  location: "Pune, Maharashtra, India",
  expectedGraduation: "August 2027",
  email: "tushar.jadhav2316@gmail.com",
  hasPortrait: false,
  hasResume: false,
  aboutParagraphs: [
    "I am a final-year B.Tech Computer Science and Engineering student at Nutan College of Engineering & Research, Pune, focused on building end-to-end software products. My work spans TypeScript and React/Next.js frontends paired with asynchronous Python FastAPI backends, relational and vector databases, and applied AI integrations.",
    "Across every project, I aim to start from the user problem before choosing the architecture. Whether separating deterministic rule-based ATS scoring from AI suggestions in HireLens AI, grounding health guidance in WHO/EPA telemetry in AirSense, or designing an offline privacy mode in Swastik, I focus on reliability and product clarity alongside code structure.",
    "I care about automated testing, clean boundaries between domain and infrastructure logic, and maintainable engineering practices—including exploring Test-Driven Development and clean architecture in ongoing independent work."
  ],
  philosophyQuote:
    "Understand the problem deeply, choose reliable tradeoffs over shortcuts, and ship software people can actually use.",
  targetRoles: [
    "Full-Stack Developer",
    "Software Engineer",
    "AI / GenAI Developer",
    "Agentic AI Developer",
    "AI Product Associate",
    "Product Associate",
    "Associate Product Manager",
  ],
};

export const SOCIAL_LINKS = {
  github: "https://github.com/Tusharjadhav2316-dev",
  linkedin: "https://linkedin.com/in/tushar-jadhav-2316tj",
  codechef: "https://www.codechef.com/users/tusharj111",
  hackerrank: "https://www.hackerrank.com/profile/tushar_jadhav232",
  email: "mailto:tushar.jadhav2316@gmail.com",
};

export const DOCK_ITEMS: DockItem[] = [
  {
    id: "hero",
    type: "nav",
    href: "#hero",
    label: "Home",
    icon: "Home",
  },
  {
    id: "about",
    type: "nav",
    href: "#about",
    label: "About",
    icon: "User",
  },
  {
    id: "projects",
    type: "nav",
    href: "#projects",
    label: "Projects",
    icon: "FolderOpen",
  },
  {
    id: "experience",
    type: "nav",
    href: "#experience",
    label: "Experience",
    icon: "Briefcase",
  },
  {
    id: "contact",
    type: "nav",
    href: "#contact",
    label: "Contact",
    icon: "Mail",
  },
  {
    id: "github",
    type: "social",
    href: SOCIAL_LINKS.github,
    label: "GitHub",
    subtitle: "@Tusharjadhav2316-dev",
    icon: "Github",
  },
  {
    id: "linkedin",
    type: "social",
    href: SOCIAL_LINKS.linkedin,
    label: "LinkedIn",
    subtitle: "tushar-jadhav-2316tj",
    icon: "Linkedin",
  },
  {
    id: "codechef",
    type: "social",
    href: SOCIAL_LINKS.codechef,
    label: "CodeChef",
    subtitle: "tusharj111",
    icon: "CodeChef",
  },
  {
    id: "hackerrank",
    type: "social",
    href: SOCIAL_LINKS.hackerrank,
    label: "HackerRank",
    subtitle: "tushar_jadhav232",
    icon: "HackerRank",
  },
  {
    id: "email",
    type: "social",
    href: SOCIAL_LINKS.email,
    label: "Email",
    subtitle: "tushar.jadhav2316@gmail.com",
    icon: "Send",
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "hirelens-ai",
    name: "HireLens AI",
    tagline: "AI career operating system—from ATS-ready resume building to interview preparation.",
    shortDescription:
      "Full-stack AI career platform combining a live A4 resume builder, deterministic ATS scoring, JD keyword matching, cover letter generation, and multi-agent interview prep.",
    category: ["Full-Stack", "AI", "Product"],
    status: "completed",
    statusLabel: "Completed",
    githubUrl: "https://github.com/Tusharjadhav2316-dev/Hirelens_AI",
    demoUrl: "https://hirelens-ai-three.vercel.app/",
    stack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "CrewAI",
      "Firebase",
      "OpenRouter",
      "Sarvam AI",
      "pytest",
    ],
    highlights: [
      "Deterministic rule-based ATS scoring (35–95 range) separated from LLM suggestions",
      "Real-time A4 DOM preview with overflow detection plus PDF and DOCX export",
      "FastAPI + CrewAI microservice with HS256 internal JWTs and 29 pytest modules",
    ],
    featured: true,
    priority: 1,
    accentColor: "#3B82F6",
    previewSubtitle: "Next.js 16 · FastAPI · CrewAI · Firebase",
    caseStudy: {
      overview:
        "HireLens AI is an integrated career preparation platform built to guide job seekers through resume creation, ATS evaluation, job description alignment, cover letter drafting, and multimodal interview training in a single workflow.",
      problem:
        "Early-career candidates often struggle with three disconnected problems: resume formatting that breaks in Applicant Tracking Systems, generic AI feedback disconnected from specific job descriptions, and a lack of structured feedback loops between resume preparation and interviews.",
      targetUsers: [
        "Early-career candidates and final-year students preparing job applications",
        "Applicants tailoring resumes and cover letters to specific job descriptions",
      ],
      goals: [
        "Render resumes in true A4 proportions so layout issues are caught before export",
        "Keep ATS scoring reproducible and explainable rather than relying on LLM randomness",
        "Connect resume and JD insights directly into cover letters and interview prep",
      ],
      solution:
        "Built a Next.js App Router web application backed by Firebase Authentication and Firestore for user-scoped persistence, paired with OpenRouter (Gemini 2.5 Flash) for generative workflows and a FastAPI + CrewAI microservice with Sarvam AI speech capabilities for multi-step career and interview tasks.",
      myContribution:
        "Designed and built the product architecture, frontend resume editor, deterministic ATS/JD engines, Firebase persistence layer, and FastAPI/CrewAI service integrations as the solo developer.",
      architectureSummary:
        "The Next.js App Router frontend handles real-time A4 DOM rendering, client-side PDF parsing via pdfjs-dist, and DOCX/print export. Firebase manages Google/Email auth and user-scoped Firestore history with 7-day auto-expiry. AI agent workflows run via OpenRouter and a separate FastAPI + CrewAI service authenticated with internal HS256 JWTs.",
      architectureDiagram: `User Browser (Next.js 16 App Router)
  ├── Resume Builder: React state → live A4 preview → PDF / DOCX export
  ├── ATS Analyzer: pdfjs-dist extraction → deterministic rules → 35–95 score
  ├── JD Matcher: keyword extraction → alignment breakdown
  ├── Cover Letter: OpenRouter (Gemini 2.5 Flash) → tone-aware editor
  └── Interview Trainer: multimodal practice (Sarvam AI TTS/STT)

Firebase Layer
  ├── Auth: Google OAuth + Email/Password
  └── Firestore: user-scoped profiles & 7-day auto-expiring history

FastAPI + CrewAI Microservice
  ├── Internal HS256 JWT service-to-service authentication
  ├── CrewAI agents for multi-step career workflows
  └── 29 pytest modules`,
      techStack: [
        { name: "Next.js 16 & React", purpose: "App Router frontend, landing page, and workspace UI" },
        { name: "TypeScript & Tailwind CSS", purpose: "Type-safe client logic and responsive styling" },
        { name: "Firebase Auth & Firestore", purpose: "User authentication and 7-day history persistence" },
        { name: "FastAPI & CrewAI", purpose: "Python microservice for multi-agent career workflows" },
        { name: "OpenRouter (Gemini 2.5 Flash)", purpose: "Cover letter and AI insight generation" },
        { name: "Sarvam AI", purpose: "Speech-to-text and text-to-speech for interview trainer" },
        { name: "pdfjs-dist & docx", purpose: "Client-side PDF text extraction and Word document export" },
        { name: "pytest", purpose: "29 backend test modules for microservice endpoints" },
      ],
      keyDecisions: [
        {
          decision: "Deterministic rule-based ATS scoring separated from AI insights",
          rationale:
            "LLM-generated numeric scores are non-reproducible and prone to hallucination. Separating a rule-based score (35–95 range) from generative advice keeps evaluation transparent and consistent.",
        },
        {
          decision: "Real-time A4 DOM preview with page overflow detection",
          rationale:
            "Generic web editors hide pagination issues until export. Live A4 constraints catch single-page overflow immediately while editing.",
        },
        {
          decision: "7-day auto-expiring Firestore history and Base64 avatars",
          rationale:
            "Preserves session continuity for active job searches while keeping storage overhead within free-tier infrastructure limits without separate object storage.",
        },
      ],
      features: [
        {
          name: "Live A4 Resume Builder & Export",
          description: "Dual-pane editor with real-time A4 boundary checks, template switching, PDF print, and DOCX export.",
          implemented: true,
        },
        {
          name: "Deterministic ATS & JD Matcher",
          description: "Client-side PDF extraction with rule-based scoring and job description keyword gap analysis.",
          implemented: true,
        },
        {
          name: "Tone-Aware Cover Letter Generator",
          description: "Generates tailored cover letters via Gemini 2.5 Flash in an editable document canvas.",
          implemented: true,
        },
        {
          name: "Multimodal Interview Trainer",
          description: "CrewAI-powered practice workflows paired with Sarvam AI voice input/output.",
          implemented: true,
        },
      ],
      testing:
        "The FastAPI + CrewAI backend microservice includes 29 pytest test modules covering API workflows and service behavior.",
      challenges: [
        {
          challenge: "Preventing inconsistent AI scores from confusing users",
          solution:
            "Isolated scoring into a deterministic rule engine and reserved LLM calls strictly for qualitative improvement suggestions and drafting.",
        },
        {
          challenge: "Securing communication between Next.js and the Python microservice",
          solution:
            "Added internal HS256 JWT signing for service-to-service requests alongside user-scoped Firestore security rules.",
        },
      ],
      results: [
        "Deployed live at hirelens-ai-three.vercel.app with working authentication, builder, and analyzer flows.",
        "Verified 29 pytest modules in the FastAPI microservice.",
      ],
      whatILearned: [
        "Combining deterministic software rules with generative AI creates far higher user trust than pure prompt wrappers.",
        "Designing around free-tier constraints (Firestore TTLs, client-side PDF parsing) forces practical architectural tradeoffs.",
      ],
      relatedProjects: ["airsense", "swastik", "diagravix-ai"],
    },
  },
  {
    slug: "airsense",
    name: "AirSense",
    tagline: "Air quality health reasoning assistant grounded in live atmospheric telemetry and WHO/EPA guidelines.",
    shortDescription:
      "Production-oriented full-stack assistant transforming real-time Open-Meteo telemetry into personalized, RAG-grounded health guidance across 115 tested backend cases.",
    category: ["Full-Stack", "AI", "Backend"],
    status: "completed",
    statusLabel: "Completed",
    githubUrl: "https://github.com/Tusharjadhav2316-dev/AirSense",
    demoUrl: "https://frontend-bice-xi-29.vercel.app/",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "ChromaDB",
      "OpenRouter",
      "pytest",
    ],
    highlights: [
      "115 pytest tests across 15 backend modules with custom JWT + Google OAuth",
      "ChromaDB + OpenRouter (Claude) RAG pipeline grounded in WHO/EPA standards with deterministic fallback",
      "3-location model (dashboard, alert, home) and 5 health profiles powered by live Open-Meteo telemetry",
    ],
    featured: true,
    priority: 2,
    accentColor: "#4FA8E0",
    previewSubtitle: "React 19 · FastAPI · ChromaDB RAG · 115 pytest tests",
    caseStudy: {
      overview:
        "AirSense turns raw atmospheric pollutants (PM2.5, PM10, O3, NO2) into personalized, actionable health recommendations tailored to an individual's sensitivity profile and activity context.",
      problem:
        "Standard weather and air quality apps display raw index values that do not tell someone with asthma, an elderly adult, or an outdoor worker what concrete precautions to take.",
      targetUsers: [
        "Individuals with respiratory sensitivities (e.g., asthma), children, and older adults",
        "Outdoor workers and commuters monitoring air quality across multiple locations",
      ],
      goals: [
        "Ensure strict telemetry integrity using real Open-Meteo coordinate data with zero mocked readings",
        "Prevent AI hallucinations in health advice by grounding responses in WHO/EPA standards",
        "Maintain reliable guidance via deterministic fallback even if the LLM layer is unavailable",
      ],
      solution:
        "Engineered a React 19 + TanStack Query SPA connected to a FastAPI REST backend with SQLAlchemy ORM (PostgreSQL in production, SQLite in development), custom HS256 JWT + Google OAuth authentication, and a ChromaDB RAG pipeline backed by deterministic fallback rules.",
      myContribution:
        "Built the full-stack application independently—frontend dashboard, FastAPI API layer, authentication, SQLAlchemy models, RAG retrieval pipeline, and the 115-test pytest suite.",
      architectureSummary:
        "The React 19 + Vite frontend queries the FastAPI backend via TanStack React Query. FastAPI fetches real-time atmospheric telemetry from Open-Meteo, persists user locations and profiles in PostgreSQL/SQLite via SQLAlchemy, and synthesizes guidance using ChromaDB + OpenRouter (Claude) with a deterministic rules fallback.",
      architectureDiagram: `React 19 + Vite SPA (TanStack React Query)
  ├── 3-Location Model: Dashboard / Alert / Home
  └── 5 Health Profiles + 4 Activity Contexts
          │
          ▼
FastAPI REST Backend
  ├── Auth: Custom HS256 JWT + Google OAuth ID Token Verification
  ├── ORM: SQLAlchemy (PostgreSQL prod / SQLite dev)
  ├── Telemetry: Open-Meteo Live Coordinate API
  ├── AI Layer: ChromaDB Vector Store + OpenRouter (Claude)
  └── Reliability: Deterministic WHO/EPA Fallback Engine
          │
          ▼
Test Suite: 115 pytest tests across 15 modules`,
      techStack: [
        { name: "React 19, TypeScript & Vite", purpose: "Responsive atmospheric dashboard SPA" },
        { name: "TanStack React Query", purpose: "Server state caching and synchronization" },
        { name: "FastAPI & SQLAlchemy", purpose: "REST backend with environment-aware PostgreSQL/SQLite ORM" },
        { name: "ChromaDB & OpenRouter (Claude)", purpose: "RAG pipeline grounded in WHO/EPA documentation" },
        { name: "Open-Meteo API", purpose: "Live coordinate-based atmospheric telemetry" },
        { name: "JWT & Google OAuth", purpose: "Authentication and user profile protection" },
        { name: "pytest", purpose: "115 automated tests across 15 backend modules" },
      ],
      keyDecisions: [
        {
          decision: "Strict telemetry integrity with zero mock atmospheric data",
          rationale:
            "Health-adjacent tools lose credibility if simulated data masquerades as live readings; all measurements come directly from Open-Meteo coordinates.",
        },
        {
          decision: "WHO/EPA-grounded RAG with deterministic fallback",
          rationale:
            "Grounding minimizes medical hallucination, while a deterministic fallback guarantees users still receive safe guidance if the external LLM endpoint fails.",
        },
        {
          decision: "Three decoupled location slots (dashboard, alert, home)",
          rationale:
            "Users monitor different contexts simultaneously—checking current commute conditions without overwriting saved home alert thresholds.",
        },
      ],
      features: [
        {
          name: "Personalized Health & Activity Profiles",
          description: "Adapts guidance across 5 health profiles and 4 activity contexts.",
          implemented: true,
        },
        {
          name: "Multi-Location Monitoring & Threshold Alerts",
          description: "Independent dashboard, alert, and home location tracking.",
          implemented: true,
        },
        {
          name: "Grounded AI & Fallback Engine",
          description: "ChromaDB vector retrieval with WHO/EPA guidelines and rule-based fallback.",
          implemented: true,
        },
        {
          name: "Authentication & Persistence",
          description: "Custom HS256 JWT + Google OAuth with SQLAlchemy persistence.",
          implemented: true,
        },
      ],
      testing:
        "Verified with 115 pytest tests across 15 modules covering authentication, telemetry validation, RAG fallback behavior, and API endpoints.",
      challenges: [
        {
          challenge: "Keeping health recommendations accurate during AI provider outages or rate limits",
          solution:
            "Implemented a deterministic WHO/EPA threshold engine that seamlessly takes over whenever RAG/LLM generation is unavailable.",
        },
        {
          challenge: "Managing production vs. local database parity",
          solution:
            "Configured SQLAlchemy ORM with environment-aware connection handling across PostgreSQL in production and SQLite locally.",
        },
      ],
      results: [
        "115 pytest tests passing across 15 backend modules.",
        "Live frontend deployed at frontend-bice-xi-29.vercel.app.",
      ],
      whatILearned: [
        "Building deterministic fallbacks around LLM features is essential for reliability in health or safety contexts.",
        "Comprehensive modular pytest suites significantly accelerate refactoring confidence.",
      ],
      relatedProjects: ["hirelens-ai", "swastik", "diagravix-ai"],
    },
  },
  {
    slug: "swastik",
    name: "Swastik",
    tagline: "Voice-first AI student workspace powered by a 11-domain FastMCP tool server, Sarvam AI, and offline mode.",
    shortDescription:
      "Voice-driven student assistant integrating Next.js, Python FastMCP across 11 utility domains, Groq LLaMA, Sarvam AI speech models, IndexedDB offline caching, and privacy mode.",
    category: ["AI", "Voice AI", "Full-Stack"],
    status: "completed",
    statusLabel: "Completed",
    githubUrl: "https://github.com/Tusharjadhav2316-dev/swastik",
    demoUrl: "https://swastik-green.vercel.app/",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "FastMCP",
      "Groq",
      "Sarvam AI",
      "Firebase Auth",
      "IndexedDB",
    ],
    highlights: [
      "Modular 11-domain FastMCP server (news, stocks/crypto, weather, conflict map, DSA, music)",
      "Sarvam AI speech pipeline (saaras:v3 STT + bulbul:v3 TTS) paired with Groq LLaMA reasoning",
      "Offline-first IndexedDB cache and strict Privacy Mode blocking outbound network calls",
    ],
    featured: true,
    priority: 3,
    accentColor: "#60A5FA",
    previewSubtitle: "Next.js · FastMCP · Groq · Sarvam AI · IndexedDB",
    caseStudy: {
      overview:
        "Swastik consolidates daily student workflows—morning briefings, financial tracking, DSA practice, code explanations, media controls, and ambient focus modes—into a voice-first interface backed by the Model Context Protocol (FastMCP).",
      problem:
        "Students switch constantly across disconnected apps for news, coding practice, reminders, and media, with few tools offering voice interaction, Indian language support, offline resilience, or explicit privacy controls.",
      targetUsers: [
        "Engineering and university students managing study, coding practice, and daily briefings",
      ],
      goals: [
        "Expose modular capabilities cleanly through an extensible MCP tool server",
        "Support natural voice interaction including Indian language STT/TTS",
        "Keep cached workflows accessible offline and respect user privacy via a zero-network toggle",
      ],
      solution:
        "Built a Next.js command interface paired with a Python FastAPI + FastMCP tool server spanning 11 domains, Groq LLaMA for fast reasoning, Sarvam AI for speech recognition and synthesis, and IndexedDB for local offline caching.",
      myContribution:
        "Architected and implemented the frontend interface, offline IndexedDB cache, privacy toggle, FastMCP tool routing, and Groq/Sarvam AI integrations independently.",
      architectureSummary:
        "Voice or text commands flow from the Next.js frontend (with Web Speech / Sarvam saaras:v3 STT) to the Python FastMCP server covering 11 tool domains, processed by Groq LLaMA and spoken back via Sarvam bulbul:v3 TTS. Responses cache into IndexedDB for offline access, while Privacy Mode halts outbound requests.",
      architectureDiagram: `Next.js Command Interface (TypeScript + Tailwind + Motion)
  ├── Voice Engine: Web Speech / Sarvam saaras:v3 STT & bulbul:v3 TTS
  ├── IndexedDB Cache: Offline briefing & tool response persistence
  └── Privacy Mode: Blocks all outbound network requests
          │
          ▼
Python FastAPI + FastMCP Server (11 Tool Domains)
  ├── News (NewsAPI) · Finance (Finnhub) · Weather (OpenWeather)
  ├── Global Context (ACLED Conflict Map) · World Briefings
  ├── Learning (DSA Practice & Code Explanation)
  └── Productivity & Media (Reminders, Spotify/YouTube, Ambient Modes)
          │
          ▼
Groq LLaMA Reasoning Layer`,
      techStack: [
        { name: "Next.js & TypeScript", purpose: "Voice-first command workspace UI" },
        { name: "Python FastAPI & FastMCP", purpose: "11-domain Model Context Protocol tool server" },
        { name: "Groq (LLaMA)", purpose: "Low-latency tool routing and conversational reasoning" },
        { name: "Sarvam AI (saaras:v3 & bulbul:v3)", purpose: "Speech-to-text and Indian language text-to-speech" },
        { name: "IndexedDB", purpose: "Client-side offline caching layer" },
        { name: "Firebase Auth", purpose: "User session management" },
      ],
      keyDecisions: [
        {
          decision: "Adopting FastMCP with 11 isolated domain tools",
          rationale:
            "Model Context Protocol keeps external API integrations modular and discoverable rather than burying logic inside monolithic prompt chains.",
        },
        {
          decision: "Dedicated Privacy Mode alongside IndexedDB offline caching",
          rationale:
            "Gives users explicit control to operate entirely from local cached state with zero outbound network requests when needed.",
        },
        {
          decision: "Integrating Sarvam AI speech models",
          rationale:
            "Provides accurate speech recognition and natural synthesis tuned for Indian accents and languages.",
        },
      ],
      features: [
        {
          name: "11-Domain FastMCP Tool Server",
          description: "Integrates news, Finnhub stocks/crypto, weather, ACLED conflict map, DSA, code explanation, media, and reminders.",
          implemented: true,
        },
        {
          name: "Offline Mode & Privacy Mode",
          description: "IndexedDB caching enables offline access while Privacy Mode blocks outbound calls.",
          implemented: true,
        },
        {
          name: "Voice Engine & Ambient Modes",
          description: "Morning briefings and focus/chill/night ambient modes driven by Sarvam AI and Groq.",
          implemented: true,
        },
      ],
      challenges: [
        {
          challenge: "Coordinating 11 heterogeneous external APIs cleanly for an LLM",
          solution:
            "Standardized each domain as a structured FastMCP tool with clear schemas so Groq LLaMA selects tools reliably.",
        },
        {
          challenge: "Maintaining responsiveness on unstable student networks",
          solution:
            "Added IndexedDB local caching so recent briefings and sessions load even without connectivity.",
        },
      ],
      results: [
        "Deployed live at swastik-green.vercel.app.",
        "Implemented 11 modular FastMCP domains with offline caching and privacy controls.",
      ],
      whatILearned: [
        "MCP cleanly decouples tool capabilities from LLM orchestration.",
        "Offline-first caching and explicit privacy switches turn an AI assistant into a dependable daily tool.",
      ],
      relatedProjects: ["hirelens-ai", "airsense", "diagravix-ai"],
    },
  },
  {
    slug: "ai-auto-inspection",
    name: "AI Auto Inspection",
    tagline: "Calibrated OpenCV dimensional inspection pipeline — 3rd Place at TE AI Cup 2026.",
    shortDescription:
      "Industrial computer vision system built by a 6-member student team with TE Connectivity mentors for calibrated dimensional measurement and PASS/FAIL tolerance checks.",
    category: ["Computer Vision", "AI"],
    status: "team",
    statusLabel: "Team Project · 3rd Place",
    githubUrl: "https://github.com/Tusharjadhav2316-dev/ai-auto-inspection",
    stack: [
      "Python",
      "OpenCV",
      "NumPy",
      "SciPy",
      "scikit-image",
      "PyTesseract",
      "pdfplumber",
      "Streamlit",
      "pytest",
    ],
    highlights: [
      "3rd Place at TE Connectivity AI Cup 2026 (Team AIvengers: 6 students + 3 industry mentors)",
      "Calibrated pixels-to-mm measurement pipeline with tolerance validation and PASS/FAIL verdict",
      "5-stage visual audit trace (Raw → Grayscale → Edge → Contour → Annotated Result)",
    ],
    featured: true,
    priority: 4,
    accentColor: "#F59E0B",
    previewSubtitle: "Python · OpenCV · Streamlit · TE AI Cup 2026 (3rd Place)",
    caseStudy: {
      overview:
        "AI Auto Inspection is a collaborative industrial computer vision system developed by Team AIvengers (6 students mentored by 3 TE Connectivity engineers) for the TE Connectivity AI Cup 2026, earning 3rd Place globally.",
      problem:
        "Manual dimensional inspection of manufactured parts against engineering tolerances is time-consuming, fatiguing, and prone to human measurement inconsistency.",
      targetUsers: [
        "Manufacturing quality inspection engineers validating part dimensions against nominal tolerances",
      ],
      goals: [
        "Convert camera images into calibrated millimeter measurements using known-distance calibration",
        "Evaluate measured dimensions automatically against engineering tolerance bounds",
        "Produce a transparent 5-stage visual audit trace alongside structured JSON results",
      ],
      solution:
        "A Python and OpenCV pipeline with a Streamlit interface that calibrates pixels to millimeters, extracts part contours, computes dimensional deviation against nominal specifications, outputs PASS/FAIL verdicts, and saves a 5-stage visual audit trail.",
      myContribution:
        "Collaborated as one of six student members of Team AIvengers alongside three TE Connectivity mentors. The repository credits all six team members equally; specific individual module ownership is kept neutral until formally documented.",
      architectureSummary:
        "A Streamlit application drives the core Python inspection pipeline (`src/main.py`), integrating a calibration engine (`src/image_analysis/`) and tolerance decision engine (`src/decision_engine/`), exporting `outputs/results.json` and 5-stage annotated visuals.",
      architectureDiagram: `Streamlit UI (app.py)
  │
  ▼
Inspection Pipeline (src/main.py)
  ├── Stage 1–2: Image ingestion & grayscale preprocessing
  ├── Stage 3–4: Canny edge detection & contour measurement
  ├── Calibration Engine: known-distance pixel-to-mm conversion
  └── Decision Engine: nominal ± tolerance → PASS / FAIL + % error
          │
          ▼
Audit Outputs: outputs/results.json + 5-Stage Visual Audit Trace`,
      techStack: [
        { name: "Python & OpenCV", purpose: "Image preprocessing, Canny edge detection, and contour measurement" },
        { name: "NumPy, SciPy & scikit-image", purpose: "Numerical geometry and image processing utilities" },
        { name: "Streamlit", purpose: "Interactive upload, inspection, and verdict UI" },
        { name: "PyTesseract & pdfplumber", purpose: "Phase 2 engineering drawing PDF parsing support" },
        { name: "pytest", purpose: "Pipeline verification tests" },
      ],
      keyDecisions: [
        {
          decision: "Known-distance pixel-to-mm calibration before measurement",
          rationale:
            "Raw pixel distances vary with camera height and lens framing; calibration metadata ensures repeatable physical millimeter measurements.",
        },
        {
          decision: "5-stage visual audit trace alongside PASS/FAIL verdicts",
          rationale:
            "Industrial quality workflows require traceability so inspectors can verify how edges and contours were detected for every decision.",
        },
      ],
      features: [
        {
          name: "Calibrated Dimensional Measurement",
          description: "Converts pixel contours into millimeter measurements using reference calibration.",
          implemented: true,
        },
        {
          name: "Tolerance Decision Engine",
          description: "Compares measured values against nominal bounds and outputs PASS/FAIL with deviation and percentage error.",
          implemented: true,
        },
        {
          name: "5-Stage Visual Audit Trace",
          description: "Outputs raw, grayscale, edge, contour, and final annotated inspection images.",
          implemented: true,
        },
        {
          name: "Engineering Drawing PDF Parsing",
          description: "Phase 2 roadmap capability using pdfplumber and PyTesseract (in progress).",
          implemented: false,
        },
      ],
      challenges: [
        {
          challenge: "Translating noisy camera imagery into reliable physical dimensions",
          solution:
            "Combined structured grayscale/edge preprocessing with reference calibration and visual stage auditing.",
        },
      ],
      results: [
        "3rd Place — TE Connectivity AI Cup 2026 (global university competition).",
        "Phase 1 core OpenCV inspection pipeline and Streamlit UI completed; Phase 2 in progress and Phase 3 planned per repository roadmap.",
      ],
      whatILearned: [
        "Collaborating with industry mentors shifts focus from model novelty to calibration accuracy, traceability, and auditability.",
        "Breaking computer vision pipelines into inspectable stages makes debugging physical edge cases straightforward.",
      ],
      relatedProjects: ["airsense", "hirelens-ai", "diagravix-ai"],
      competition: {
        name: "TE Connectivity AI Cup 2026",
        placement: "3rd Place",
        date: "January 2026",
        teamName: "Team AIvengers",
        teamSize: 6,
        mentorsCount: 3,
        members: [
          "Shravani Katkar",
          "Sameer Mulla",
          "Shriyash Birajdar",
          "Tushar Jadhav",
          "Amina Saudagar",
          "Saish Ugale",
        ],
        mentors: ["Vinay Kumar", "Jens Huckle", "Mrunmayee Phadke"],
      },
    },
  },
  {
    slug: "diagravix-ai",
    name: "Diagravix AI",
    tagline: "Natural language to interactive technical diagrams with multi-model fallback and 6 export formats.",
    shortDescription:
      "GenAI diagramming studio converting natural language prompts into Zod-validated React Flow graphs with Groq/Gemini fallback, Firebase sharing, and 6-format export.",
    category: ["GenAI", "Full-Stack"],
    status: "completed",
    statusLabel: "Completed",
    githubUrl: "https://github.com/Tusharjadhav2316-dev/diagravix-ai",
    demoUrl: "https://diagravix-ai.vercel.app/",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "React Flow",
      "Zustand",
      "Zod",
      "FastAPI",
      "Groq",
      "Gemini 2.5 Flash",
      "Firebase",
    ],
    highlights: [
      "Groq primary inference with automatic Gemini 2.5 Flash fallback and IP rate limiting",
      "Strict Zod schema validation turning LLM output into interactive React Flow nodes and edges",
      "6 export formats (PNG, SVG, PDF, Mermaid, PlantUML, JSON) plus Firebase share links",
    ],
    featured: true,
    priority: 5,
    accentColor: "#3B82F6",
    previewSubtitle: "Next.js 16 · React Flow · FastAPI · Groq + Gemini",
    caseStudy: {
      overview:
        "Diagravix AI accelerates technical documentation by converting plain-English descriptions into structured, editable diagrams across 5 diagram types.",
      problem:
        "Engineers spend significant time manually dragging boxes and aligning connectors when drafting architecture, sequence, or ER diagrams.",
      targetUsers: [
        "Software engineers, students, and architects drafting system and database diagrams",
      ],
      goals: [
        "Generate valid graph topologies reliably from natural language prompts",
        "Keep generated diagrams fully editable rather than static images",
        "Support both visual (PNG/SVG/PDF) and code-friendly (Mermaid/PlantUML/JSON) exports",
      ],
      solution:
        "Built a Next.js 16 + React Flow + Zustand workspace backed by a Python FastAPI service that orchestrates Groq and Gemini 2.5 Flash, validates graph structures with Zod, enforces IP rate limiting, and persists shareable links in Firebase.",
      myContribution:
        "Built the full-stack application, prompt-to-graph validation flow, interactive React Flow editing experience, multi-format exporters, and backend fallback routing.",
      architectureSummary:
        "Natural language prompts are sent from the Next.js workspace to the FastAPI backend (`/api/generate-diagram` and `/api/enhance-diagram`), routed through Groq with Gemini 2.5 Flash fallback, validated against Zod graph schemas, rendered on React Flow with Zustand state, and exported or shared via Firebase.",
      architectureDiagram: `Next.js 16 + React 19 Workspace
  ├── Prompt & Diagram Type Panel (5 diagram types)
  ├── React Flow Canvas + Zustand Store (drag, edit, connect)
  ├── Export Pipeline: PNG · SVG · PDF · Mermaid · PlantUML · JSON
  └── Firebase: public shareable diagram links
          │
          ▼
FastAPI Backend
  ├── IP Rate Limiting
  ├── Groq (Primary) → Gemini 2.5 Flash (Fallback)
  └── Zod Schema Validation → structured nodes & edges`,
      techStack: [
        { name: "Next.js 16 & React 19", purpose: "Frontend studio and landing workflow" },
        { name: "React Flow & Zustand", purpose: "Interactive node/edge canvas and client state" },
        { name: "Zod", purpose: "Strict structural validation of AI-generated graph JSON" },
        { name: "FastAPI", purpose: "Diagram generation/enhancement API and IP rate limiting" },
        { name: "Groq & Gemini 2.5 Flash", purpose: "Primary and fallback LLM generation" },
        { name: "Firebase", purpose: "Public diagram share links" },
      ],
      keyDecisions: [
        {
          decision: "Zod validation between LLM generation and canvas rendering",
          rationale:
            "Prevents malformed LLM JSON from crashing the interactive canvas by enforcing strict node/edge contracts.",
        },
        {
          decision: "Groq primary with Gemini 2.5 Flash fallback",
          rationale:
            "Combines low-latency generation with automatic resilience against single-provider rate limits or outages.",
        },
        {
          decision: "Dual visual and text-based export formats",
          rationale:
            "Engineers need PNG/SVG/PDF for slides and Mermaid/PlantUML/JSON for Markdown docs and version control.",
        },
      ],
      features: [
        {
          name: "NL-to-Diagram & AI Enhancement",
          description: "Generates and refines 5 technical diagram types from natural language.",
          implemented: true,
        },
        {
          name: "Interactive React Flow Editor",
          description: "Full post-generation editing of nodes, labels, layout, and connections.",
          implemented: true,
        },
        {
          name: "6-Format Export & Firebase Sharing",
          description: "Exports PNG, SVG, PDF, Mermaid, PlantUML, and JSON plus shareable links.",
          implemented: true,
        },
      ],
      challenges: [
        {
          challenge: "Preventing broken graph references in AI responses",
          solution:
            "Validated node IDs and edge bindings with Zod before hydrating the Zustand/React Flow state.",
        },
      ],
      results: [
        "Live demo deployed at diagravix-ai.vercel.app.",
        "Supports 5 diagram types and 6 export formats.",
      ],
      whatILearned: [
        "Schema validation with Zod is critical whenever LLMs produce structured UI state.",
        "Multi-model fallback plus rate limiting makes public AI demos far more resilient.",
      ],
      relatedProjects: ["hirelens-ai", "swastik", "airsense"],
    },
  },
  {
    slug: "event-management-system",
    name: "Event Management System",
    tagline: "Independent software craftsmanship project focused on TDD, domain modelling, and clean architecture.",
    shortDescription:
      "Ongoing independent full-stack project prioritizing Test-Driven Development (Red → Green → Refactor), explicit domain invariants, and maintainable architecture.",
    category: ["Full-Stack", "Software Craftsmanship"],
    status: "ongoing",
    statusLabel: "Ongoing",
    stack: [
      "TDD",
      "Domain Modelling",
      "Clean Architecture",
      "Unit & Integration Testing",
    ],
    highlights: [
      "Independent software engineering project currently in active development",
      "Red → Green → Refactor test-first workflow with clear domain/infrastructure separation",
      "Repository URL and verified implementation metrics will be published upon completion",
    ],
    featured: false,
    priority: 6,
    accentColor: "#8B5CF6",
    previewSubtitle: "Ongoing · Independent Project · TDD & Clean Architecture",
    caseStudy: {
      overview:
        "Event Management System is an ongoing independent software engineering project designed to practice and demonstrate disciplined software craftsmanship: Test-Driven Development, clean domain modelling, and maintainable separation of concerns.",
      problem:
        "Coordinating events, registrations, attendee tracking, and capacity rules quickly becomes brittle when business invariants are scattered across UI handlers and database queries. This project builds those core workflows from first principles with tests driving the design.",
      targetUsers: [
        "Event organizers managing schedules, attendee registrations, and capacity invariants",
      ],
      goals: [
        "Follow a strict Red → Green → Refactor Test-Driven Development loop",
        "Model domain entities and business invariants independently from frameworks",
        "Keep application services, domain rules, and persistence cleanly separated",
      ],
      solution:
        "In active development as an independent project. Detailed architecture diagrams, verified stack choices, and measured test coverage will be published here once the repository is finalized and inspected.",
      myContribution:
        "Solo independent project currently under active development.",
      architectureSummary:
        "Structured around clean architecture boundaries separating domain modelling and invariants from application services and infrastructure adapters. Specific implementation details and repository metrics are pending completion.",
      techStack: [
        { name: "Test-Driven Development", purpose: "Red → Green → Refactor workflow before production code" },
        { name: "Domain Modelling", purpose: "Explicit representation of entities and capacity invariants" },
        { name: "Clean Architecture", purpose: "Decoupling core business rules from delivery and storage layers" },
        { name: "Unit & Integration Testing", purpose: "Automated verification of domain rules and workflows" },
      ],
      keyDecisions: [
        {
          decision: "Test-first development over rapid feature scaffolding",
          rationale:
            "Writing failing tests before implementation forces clear interfaces, catches edge cases early, and keeps modules decoupled.",
        },
        {
          decision: "Explicit domain boundaries",
          rationale:
            "Keeping business rules separate from framework and persistence code makes behavior easier to reason about and test in isolation.",
        },
      ],
      features: [
        {
          name: "Domain-Driven Core & Capacity Invariants",
          description: "Planned core modelling for events, registrations, and attendee capacity rules.",
          implemented: false,
        },
        {
          name: "Red → Green → Refactor Test Suite",
          description: "Unit and integration test suite being built iteratively alongside implementation.",
          implemented: false,
        },
      ],
      testing:
        "Ongoing development. Verified test counts and coverage metrics will only be published after the repository is finalized and inspected.",
      challenges: [
        {
          challenge: "Balancing strict TDD discipline with evolving domain understanding",
          solution:
            "Iterating in small, testable slices so refactoring remains safe as domain requirements clarify.",
        },
      ],
      results: [
        "Status: Ongoing independent project. Repository URL and verified metrics will be added once published.",
      ],
      whatILearned: [
        "Letting tests drive API shape leads to smaller, cleaner, and more cohesive modules.",
      ],
      relatedProjects: ["airsense", "hirelens-ai"],
      isOngoingPlaceholder: true,
      plannedFocusAreas: [
        "Test-Driven Development (Red → Green → Refactor)",
        "Domain Modelling & Invariants",
        "Clean Architecture & Separation of Concerns",
        "Unit & Integration Testing",
      ],
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    category: "Programming Languages",
    evidenceLabel: "Demonstrated across repositories",
    skills: ["TypeScript", "Python", "JavaScript", "SQL"],
  },
  {
    id: "frontend",
    category: "Frontend Development",
    evidenceLabel: "Demonstrated in production web apps",
    skills: [
      "React",
      "Next.js (App Router)",
      "Tailwind CSS",
      "Motion",
      "React Flow",
      "TanStack Query",
      "Zustand",
      "Vite",
      "GSAP",
    ],
  },
  {
    id: "backend",
    category: "Backend Development",
    evidenceLabel: "Demonstrated in API & service layers",
    skills: [
      "FastAPI",
      "FastMCP",
      "REST API Design",
      "WebSocket",
      "JWT Authentication",
      "Node.js",
    ],
  },
  {
    id: "databases",
    category: "Databases",
    evidenceLabel: "Demonstrated in full-stack projects",
    skills: [
      "PostgreSQL",
      "SQLAlchemy",
      "Firebase Firestore",
      "ChromaDB",
      "SQLite",
      "IndexedDB",
    ],
  },
  {
    id: "ai-genai",
    category: "AI & GenAI",
    evidenceLabel: "Demonstrated in AI & CV systems",
    skills: [
      "CrewAI",
      "Model Context Protocol (FastMCP)",
      "RAG Pipelines",
      "OpenRouter",
      "Google Gemini",
      "Groq",
      "Sarvam AI",
      "OpenCV",
      "NumPy / SciPy",
      "PyTesseract",
    ],
  },
  {
    id: "cloud-deployment",
    category: "Cloud & Deployment",
    evidenceLabel: "Deployed apps & structured cloud programs",
    skills: [
      "Vercel",
      "Firebase",
      "Microsoft Azure (Training)",
      "IBM Cloud (Training)",
    ],
  },
  {
    id: "tools",
    category: "Tools & Technologies",
    evidenceLabel: "Used in testing, tooling & workflows",
    skills: [
      "Git & GitHub",
      "pytest",
      "Alembic",
      "Zod",
      "Streamlit",
      "pdfjs-dist",
      "docx",
      "Test-Driven Development",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "algotrade-pro",
    organization: "AlgoTrade-Pro (Team Collaboration)",
    role: "Backend Contributor — 6 Merged Pull Requests",
    type: "contribution",
    period: "2026",
    location: "Remote · Open Collaboration",
    summary:
      "Contributed backend engineering features and tests to a team-maintained algorithmic trading simulator maintained by @Santan-kumar01, merging 6 pull requests (#4, #7, #12, #14, #16, #20).",
    highlights: [
      "Implemented atomic BUY and SELL order execution services with row-locking concurrency protection and rollback handling",
      "Built transaction history and portfolio holdings REST API endpoints",
      "Integrated asynchronous external asset pricing and WebSocket simulated price streaming",
      "Added regression and benchmark test suites using pytest",
    ],
    stack: [
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy 2.x",
      "Alembic",
      "WebSocket",
      "pytest",
    ],
    badge: "Team Contribution",
    shortOrgCode: "AT",
  },
  {
    id: "microsoft-elevate-aicte",
    organization: "Microsoft Elevate | AICTE Partnership",
    role: "AI & ML + Cloud Administration Virtual Program",
    type: "training",
    period: "Jan 2026 – Feb 2026",
    duration: "4 weeks",
    location: "Virtual",
    summary:
      "Completed a 4-week AICTE-partnered virtual training internship program covering Microsoft Azure cloud infrastructure and applied AI/ML fundamentals via Microsoft Learn modules and guided labs.",
    highlights: [
      "Completed guided virtual labs in Azure cloud administration and engineering fundamentals",
      "Studied applied AI & machine learning concepts on Azure",
      "Earned dual completion certificates: Cloud Administration & Engineering and AI & ML",
    ],
    stack: ["Microsoft Azure", "Cloud Administration", "AI & ML Fundamentals"],
    badge: "Virtual Training Program",
    shortOrgCode: "MS",
  },
  {
    id: "edunet-ibm-skillsbuild",
    organization: "Edunet Foundation | IBM SkillsBuild + Azure",
    role: "AI & Cloud Technology Virtual Program",
    type: "training",
    period: "Sep 2025 – Oct 2025",
    duration: "6 weeks",
    location: "Virtual",
    summary:
      "Completed a 6-week structured virtual learning program run by Edunet Foundation in partnership with IBM SkillsBuild and Microsoft Azure, focusing on AI principles, cloud computing, and web development.",
    highlights: [
      "Completed IBM SkillsBuild modules and guided project work in AI and cloud technology",
      "Covered foundational web development and cloud deployment concepts",
      "Issued IBM Web Developer certification (NSDC / Skill India)",
    ],
    stack: ["IBM Cloud", "AI Concepts", "Web Development"],
    badge: "Virtual Training Program",
    shortOrgCode: "ED",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "te-ai-cup-2026",
    title: "3rd Place — TE AI Cup 2026",
    subtitle: "Global University Industrial AI Competition",
    organization: "TE Connectivity · Team AIvengers",
    date: "January 2026",
    description:
      "Placed 3rd as part of Team AIvengers (6 student members mentored by 3 TE Connectivity engineers) by building AI Auto Inspection, a calibrated OpenCV pipeline for automated manufacturing quality verification.",
    badge: "3rd Place · Global Competition",
    type: "competition",
    linkedProjectSlug: "ai-auto-inspection",
    externalUrl: "https://www.te.com/en/about-te/stories/ai-cup.html",
  },
  {
    id: "sih-2025",
    title: "Smart India Hackathon 2025",
    subtitle: "Core Team Member",
    organization: "Government of India · Ministry of Education",
    date: "2025",
    description:
      "Participated as a Core Team Member in India's nationwide engineering innovation hackathon, collaborating on problem framing, technical architecture, and prototype delivery.",
    badge: "National Hackathon Participation",
    type: "participation",
  },
  {
    id: "codement-24",
    title: "CODEMENT '24 / Dev_Dash Coordinator",
    subtitle: "Hackathon Organizer & Coordinator",
    organization: "Nutan College of Engineering & Research × Codement Community",
    date: "February 2024",
    description:
      "Served as Hackathon Coordinator for the 72-hour student coding hackathon hosted at NCER in collaboration with the Codement Community.",
    badge: "Leadership & Coordination",
    type: "coordination",
    externalUrl: "https://dev-dash.devpost.com/",
  },
];

export const EDUCATION: EducationItem = {
  institution: "Nutan College of Engineering & Research (NCER)",
  shortName: "NCER",
  degree: "B.Tech in Computer Science and Engineering",
  period: "2023 – August 2027 (Expected)",
  expectedGraduation: "August 2027",
  location: "Pune, Maharashtra, India",
  status: "Final-Year Student",
  highlights: [
    "Focusing on full-stack web engineering, backend systems, and applied AI",
    "Coordinated campus hackathon Dev_Dash / CODEMENT '24 with Codement Community",
    "Represented NCER in TE Connectivity AI Cup 2026 (3rd Place) and SIH 2025",
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "ms-cloud-admin",
    title: "Cloud Administration & Engineering",
    issuer: "Microsoft Elevate · AICTE",
    program: "4-week Virtual Training Program",
    date: "Feb 2026",
    category: "Cloud Infrastructure",
    notes: "Issued following completion of Microsoft Learn cloud labs and guided coursework.",
    shortIssuerCode: "MS",
    relevance: "high",
  },
  {
    id: "ms-ai-ml",
    title: "AI & Machine Learning",
    issuer: "Microsoft Elevate · AICTE",
    program: "4-week Virtual Training Program",
    date: "Feb 2026",
    category: "Artificial Intelligence",
    notes: "Issued alongside Cloud Administration track under Microsoft Elevate & AICTE.",
    shortIssuerCode: "MS",
    relevance: "high",
  },
  {
    id: "ibm-web-dev",
    title: "IBM Web Developer",
    issuer: "NSDC / Skill India",
    program: "Edunet Foundation · IBM SkillsBuild",
    date: "Oct 2025",
    category: "Web & Cloud",
    notes: "Completed 6-week AI & Cloud Technology learning track via IBM SkillsBuild.",
    shortIssuerCode: "IBM",
    relevance: "high",
  },
  {
    id: "gfg-python-java",
    title: "Java & Python Programming",
    issuer: "GeeksforGeeks",
    category: "Programming Foundations",
    notes: "Foundational coursework certificates in Python and Java.",
    shortIssuerCode: "GFG",
    relevance: "medium",
  },
  {
    id: "tcs-ion-career-edge",
    title: "TCS iON Career Edge — Young Professional",
    issuer: "TCS iON",
    category: "Professional Skills",
    notes: "Workplace communication and professional readiness certification.",
    shortIssuerCode: "TCS",
    relevance: "medium",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: Project | null;
  next: Project | null;
} {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? PROJECTS[index - 1] : null,
    next: index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null,
  };
}
