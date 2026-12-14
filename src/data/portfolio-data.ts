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

export const GMAIL_COMPOSE_URL =
  "https://mail.google.com/mail/?view=cm&fs=1&to=tushar.jadhav2316%40gmail.com&su=Portfolio%20Inquiry";

export const MAILTO_URL =
  "mailto:tushar.jadhav2316@gmail.com?subject=Portfolio%20Inquiry";

export const PROFILE: ProfileData = {
  name: "Tushar Jadhav",
  initials: "TJ",
  headline: "Full-Stack & AI Engineer | Building products that solve real problems",
  subheadline:
    "Final-Year B.Tech Computer Science & Engineering · Pune, Maharashtra, India",
  shortIntro:
    "I am a Computer Science and Engineering student building practical full-stack web applications and AI-powered products across TypeScript, React/Next.js, Python FastAPI, and agentic AI workflows.",
  availability:
    "Open to software engineering, full-stack, AI/GenAI, and associate product opportunities where I can build reliable user-facing products and backend systems.",
  location: "Pune, Maharashtra, India",
  expectedGraduation: "April 2027",
  email: "tushar.jadhav2316@gmail.com",
  hasPortrait: true,
  portraitUrl: "/images/portrait.jpg",
  hasResume: false,
  resumeUrl: "/resume/Tushar_Jadhav_Resume.pdf",
  aboutParagraphs: [
    "I am a B.Tech Computer Science and Engineering student at Nutan College of Engineering & Research, Pune, focused on building practical software products at the intersection of full-stack development and AI.",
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
  email: GMAIL_COMPOSE_URL,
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
    relatedProjects: ["swastik", "airsense", "diagravix-ai"],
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
    priority: 2,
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
    priority: 3,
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
    priority: 4,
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
  // ─────────────────────────────────────────────────────
  // EVENTRA — Full-Stack Event Ticket Booking System
  // ─────────────────────────────────────────────────────
  {
    slug: "eventra",
    name: "Eventra",
    tagline: "Full-stack event ticket booking platform with transaction-safe concurrency, clean architecture, and automated testing.",
    shortDescription:
      "Full-stack event discovery and ticket booking platform built with React, FastAPI, and PostgreSQL featuring atomic seat locking, booking price snapshots, and role-based admin controls.",
    category: ["Full-Stack", "Backend", "Software Craftsmanship"],
    status: "completed",
    statusLabel: "Completed",
    githubUrl: "https://github.com/Tusharjadhav2316-dev/Eventra",
    demoUrl: "https://eventra-frontend1.vercel.app/",
    stack: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "FastAPI",
      "SQLAlchemy 2.0",
      "PostgreSQL 16",
      "Argon2 + JWT",
      "Playwright",
      "pytest",
    ],
    highlights: [
      "PostgreSQL row-level locking (SELECT … FOR UPDATE) prevents overselling under concurrent booking attempts",
      "Booking records persist unit_price and total_price snapshots enforced by DB CHECK constraint",
      "Automated backend, frontend, and Playwright E2E test suites verified across CI checks",
    ],
    featured: true,
    priority: 6,
    accentColor: "#8B5CF6",
    previewSubtitle: "React 18 · FastAPI · PostgreSQL 16 · Argon2 · Playwright E2E",
    caseStudy: {
      overview:
        "Eventra is a full-stack event discovery and ticket booking platform built with React, TypeScript, FastAPI, and PostgreSQL. It demonstrates production-grade engineering: transaction-safe concurrent booking, clean layered architecture, Argon2 password security, role-based authorization, and an automated test suite spanning unit, integration, and Playwright E2E browser tests.",
      problem:
        "Event ticketing at scale faces a core concurrency challenge: multiple users attempting to book the last available seats simultaneously can cause overselling, inconsistent inventory, and unreliable booking history. Generic CRUD systems lack the atomic transaction guarantees and clean separation needed to handle this reliably.",
      targetUsers: [
        "Customers discovering, booking, and managing event tickets online",
        "Event administrators creating, editing, and managing event inventory and bookings",
      ],
      goals: [
        "Prevent ticket overselling under concurrent load using database-level locking",
        "Preserve price integrity in booking history regardless of subsequent event edits",
        "Deliver a clean, role-verified admin interface with safe event deletion",
        "Verify correctness through comprehensive automated testing at all layers",
      ],
      solution:
        "Built a React 18 + TypeScript SPA (Vite + React Router DOM 7) backed by a FastAPI REST API with SQLAlchemy 2.0 ORM, PostgreSQL 16, Argon2 password hashing, HS256 JWT authentication, and Alembic migrations. The backend follows a strict Routes → Services → Repositories → Models pattern. All critical mutations use PostgreSQL row-level locking and atomic service transactions.",
      myContribution:
        "Built Eventra as an independent full-stack project. Specific contribution scope and team details are under review — this case study will be updated with confirmed attribution details.",
      architectureSummary:
        "The React SPA communicates with the FastAPI backend via authenticated REST JSON. FastAPI routes delegate to service classes that own all business rules and transaction boundaries (commit/rollback). Repository classes encapsulate SQLAlchemy queries including SELECT … FOR UPDATE row locks. PostgreSQL 16 enforces schema constraints including total_price = unit_price * tickets via CHECK constraint.",
      architectureDiagram: `React 18 SPA (Vite + React Router DOM 7 + Tailwind v4)
  ├── AuthContext (startup /api/auth/me sync + route guards)
  ├── Axios API service clients (typed request/response DTOs)
  ├── Customer pages: Discovery, Event Details, Bookings, Cancellation
  └── Admin pages: Dashboard, Create/Edit Event, Add Seats, Delete Event
          │  Bearer JWT + CORS
          ▼
FastAPI Backend — Layered Architecture
  ├── Routes: HTTP parsing & status code mapping only
  ├── Services: Business rules + atomic transaction boundaries (commit/rollback)
  ├── Repositories: SQLAlchemy queries + SELECT ... FOR UPDATE row locks
  └── Models: User / Event / Booking (CHECK total_price = unit_price * tickets)
          │  SQLAlchemy 2.0
          ▼
PostgreSQL 16
  ├── Row-level locking for booking, seat addition, and cancellation
  ├── CHECK constraints: non-negative seats, prices, quantity
  └── Booking price snapshots: unaffected by later event edits`,
      techStack: [
        { name: "React 18 & TypeScript", purpose: "SPA frontend with typed service clients and route guards" },
        { name: "Vite 5 & Tailwind CSS v4", purpose: "Fast build tooling and utility-first responsive styling" },
        { name: "React Router DOM 7", purpose: "Client-side routing with authentication-aware guards" },
        { name: "FastAPI & Pydantic v2", purpose: "REST API layer with strict request/response validation" },
        { name: "SQLAlchemy 2.0 & Alembic", purpose: "ORM with async-compatible session management and migrations" },
        { name: "PostgreSQL 16", purpose: "Relational persistence with row-level locking and CHECK constraints" },
        { name: "Argon2 (pwdlib) & PyJWT HS256", purpose: "Secure password hashing and stateless JWT authentication" },
        { name: "pytest + HTTPX + pytest-cov", purpose: "249 backend unit and integration tests at 97% coverage" },
        { name: "Vitest + React Testing Library", purpose: "106 frontend unit and component tests" },
        { name: "Playwright Chromium", purpose: "9 E2E journeys across 8 viewport sizes including responsive matrix" },
      ],
      keyDecisions: [
        {
          decision: "PostgreSQL row-level locking (SELECT … FOR UPDATE) for booking, cancellation, and seat additions",
          rationale:
            "Application-level locks cannot prevent race conditions across separate database connections. Row-level locks ensure only one transaction can mutate a seat count at a time, preventing overselling under concurrent load.",
        },
        {
          decision: "Booking price snapshots (unit_price, total_price) with DB CHECK constraint",
          rationale:
            "Administrators can edit event prices after bookings are confirmed. Storing booking-time prices in the Booking row (enforced by CHECK total_price = unit_price * tickets) ensures historical accuracy regardless of future event updates.",
        },
        {
          decision: "Database-verified role authorization (require_admin) on every admin request",
          rationale:
            "JWT payloads carry no trusted role claim. get_current_user() and require_admin() load the user role directly from PostgreSQL on each request, preventing privilege escalation via tampered tokens.",
        },
        {
          decision: "Routes → Services → Repositories → Models layered architecture",
          rationale:
            "Keeps HTTP concerns, business logic, data access, and persistence in clearly bounded layers. Services own all transaction boundaries (commit/rollback), making business rules testable in isolation from HTTP status codes or SQLAlchemy sessions.",
        },
        {
          decision: "409 Conflict guard on event deletion when booking history exists",
          rationale:
            "Deleting an event with bookings would orphan financial and customer records. The service returns a 409 Conflict with an informative message rather than silently cascading.",
        },
      ],
      features: [
        {
          name: "Event Discovery with Search & Filters",
          description: "Browse upcoming events with search by name/venue, filter by category, date range, and price bounds. Deterministic chronological ordering with offset pagination.",
          implemented: true,
        },
        {
          name: "Atomic Ticket Booking",
          description: "SELECT … FOR UPDATE row-locking ensures seat inventory is accurate under concurrent bookings. Returns booking-time price snapshots.",
          implemented: true,
        },
        {
          name: "Booking History & Cancellation",
          description: "View All/Active/Cancelled booking tabs. Cancel eligible upcoming bookings with server-side ownership, status, and start-time validation — seats restored atomically.",
          implemented: true,
        },
        {
          name: "Role-Verified Admin Dashboard",
          description: "Create, edit, delete events (with conflict guard) and add seat inventory. Database-verified admin authorization on every admin API request.",
          implemented: true,
        },
        {
          name: "Authentication & Security",
          description: "Argon2 password hashing, HS256 JWT, Google Identity-compatible, role loaded from DB not token.",
          implemented: true,
        },
        {
          name: "Responsive UI & Accessibility",
          description: "Tested across 320px–1920px. Skip links, semantic landmarks, dialog focus restoration, Escape dismissal, prefers-reduced-motion support.",
          implemented: true,
        },
      ],
      customerCapabilities: [
        "Register and authenticate with Argon2 password hashing and HS256 JWT sessions",
        "Browse upcoming events with search by event name or venue and filters for category, date range, and ticket price bounds",
        "Inspect event details, real-time seat availability, and select ticket quantities before atomic server-side confirmation",
        "Review booking history across All, Active, and Cancelled filter tabs with preserved booking-time price snapshots",
        "Cancel eligible upcoming bookings and receive immediate seat inventory restoration",
      ],
      adminCapabilities: [
        "Access role-verified Admin Dashboard showing upcoming events and remaining seat inventory across listings",
        "Create new event listings with event code, category, venue, date/time, ticket price, and initial seat capacity",
        "Edit existing event details without mutating historical booking price snapshots",
        "Add additional seat inventory atomically under row-level database locking",
        "Delete events guarded by server-side 409 Conflict protection when booking history exists",
      ],
      databaseSchemaSummary: [
        "User model: stores identity, email, Argon2 password hash, and database-authoritative role (customer vs admin)",
        "Event model: stores event code, title, category, venue, start timestamp, unit ticket price, and available seat count with non-negative CHECK constraints",
        "Booking model: links user and event, persists ticket quantity, status (CONFIRMED / CANCELLED), and booking-time unit_price & total_price snapshots enforced by CHECK (total_price = unit_price * tickets)",
        "Alembic migrations manage schema evolution cleanly across environments",
      ],
      authSummary: [
        "Passwords hashed using Argon2 via pwdlib before storage; plaintext passwords are never persisted",
        "Stateless PyJWT HS256 access tokens authenticate API requests while keeping role claims out of the token payload",
        "get_current_user() and require_admin() load the user and verify their role directly from PostgreSQL on every protected request",
        "Frontend AuthContext synchronizes session state via /api/auth/me on startup and protects customer/admin routes",
      ],
      transactionSafetyNotes: [
        "Booking requests open a database transaction in the service layer and acquire a PostgreSQL row-level lock (SELECT … FOR UPDATE) on the target Event row",
        "Concurrent booking transactions wait for the row lock rather than reading stale available_seats counts, eliminating race conditions and overselling",
        "After verifying sufficient seats remain, the service decrements available_seats, inserts the Booking with price snapshots, and commits atomically (or rolls back on error)",
      ],
      cancellationFlowNotes: [
        "Server verifies booking ownership against the authenticated user, confirms booking status is active, and checks that the event start time has not passed",
        "Cancellation acquires a row lock on the associated Event, restores the cancelled ticket count to available_seats, and marks the booking as CANCELLED inside one atomic transaction",
      ],
      testing:
        "Backend: 249 pytest tests at 97% coverage (unit + PostgreSQL integration + concurrency). Frontend: 106 Vitest + React Testing Library tests. E2E: 9 Playwright Chromium journeys covering 6 user flows + 8-viewport responsive matrix + keyboard/reduced-motion verification. All CI checks passing on feature/phase-7-frontend branch.",
      challenges: [
        {
          challenge: "Preventing ticket overselling when multiple users book the last seat simultaneously",
          solution:
            "Used PostgreSQL SELECT … FOR UPDATE row-level locking inside the booking service transaction. Only one transaction can hold the row lock at a time, serializing concurrent seat decrements.",
        },
        {
          challenge: "Keeping booking history accurate when event prices change after booking",
          solution:
            "The Booking model stores unit_price and total_price at booking time. A PostgreSQL CHECK constraint (total_price = unit_price * tickets) enforces the relationship at the database layer, independent of application code.",
        },
        {
          challenge: "Securing admin routes without embedding role in JWT",
          solution:
            "require_admin() dependency fetches the user's current role from PostgreSQL on every request. No role claim exists in the JWT, eliminating a common privilege-escalation vector.",
        },
      ],
      results: [
        "Live frontend deployed at eventra-frontend1.vercel.app.",
        "GitHub repository: github.com/Tusharjadhav2316-dev/Eventra.",
        "249 pytest tests at 97% coverage + 106 Vitest tests + 9 Playwright E2E journeys verified.",
        "All CI checks passing: pytest, Ruff, Alembic, ESLint, TypeScript, Vite build, Playwright.",
      ],
      whatILearned: [
        "Database-level locks are the correct solution to inventory concurrency problems — application-level logic cannot prevent races across separate DB connections.",
        "Storing financial snapshots at transaction time and enforcing them with DB constraints is simpler and more reliable than reconstructing prices from related tables.",
        "Clean layered architecture (Routes → Services → Repositories) makes business logic genuinely testable in isolation.",
      ],
      relatedProjects: ["airsense", "hirelens-ai", "diagravix-ai"],
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    category: "Programming Languages",
    evidenceLabel: "Core languages across full-stack & AI systems",
    skills: ["TypeScript", "Python", "JavaScript", "SQL"],
  },
  {
    id: "frontend",
    category: "Frontend Engineering",
    evidenceLabel: "Production interfaces, routing & state",
    skills: [
      "React",
      "Next.js App Router",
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
    category: "Backend Engineering",
    evidenceLabel: "API services, MCP servers & authentication",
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
    category: "Databases & Storage",
    evidenceLabel: "Relational, vector, and offline persistence",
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
    category: "AI, GenAI & Computer Vision",
    evidenceLabel: "Agentic workflows, RAG, speech & OpenCV",
    skills: [
      "CrewAI",
      "Model Context Protocol",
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
    evidenceLabel: "Production hosting & structured cloud training",
    skills: [
      "Vercel",
      "Firebase",
      "Microsoft Azure (Training)",
      "IBM Cloud (Training)",
    ],
  },
  {
    id: "tools",
    category: "Development Tools & Engineering Practices",
    evidenceLabel: "Testing, validation, migrations & workflow",
    skills: [
      "Git",
      "GitHub",
      "Pytest",
      "Alembic",
      "Zod",
      "Streamlit",
      "pdfjs-dist",
      "docx",
      "Playwright",
      "Vitest",
      "Argon2",
      "Test-Driven Development",
    ],
  },
  {
    id: "ai-workflow-productivity",
    category: "AI Coding & Productivity Tools",
    evidenceLabel: "Modern AI development & collaboration workflow",
    skills: [
      "Claude Code",
      "Google Antigravity",
      "Google Stitch",
      "Jira",
      "Notion AI",
      "Microsoft Excel",
    ],
    subgroups: [
      {
        label: "AI Coding & Design Tools",
        items: ["Claude Code", "Google Antigravity", "Google Stitch"],
      },
      {
        label: "Project Management & Productivity",
        items: ["Jira", "Notion AI", "Microsoft Excel"],
      },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "microsoft-elevate-aicte",
    organization: "Microsoft Elevate | AICTE Partnership",
    role: "AI & ML + Cloud Administration Virtual Program",
    type: "training",
    period: "Jan 2026 – Feb 2026",
    duration: "4 weeks",
    location: "Remote · Structured Learning Program",
    summary:
      "Completed a 4-week AICTE-partnered virtual training program covering Microsoft Azure cloud administration and applied AI/ML fundamentals via Microsoft Learn modules and guided labs.",
    highlights: [
      "Completed guided virtual labs in Azure cloud administration and engineering fundamentals",
      "Studied applied AI & machine learning concepts on Microsoft Azure",
      "Completed coursework in Cloud Administration & Engineering and AI & ML",
    ],
    stack: ["Microsoft Azure", "Cloud Administration", "AI & ML Fundamentals"],
    badge: "Structured Learning Program",
    shortOrgCode: "MS",
  },
  {
    id: "edunet-ibm-skillsbuild",
    organization: "Edunet Foundation | IBM SkillsBuild + Microsoft Azure",
    role: "AI & Cloud Technology Virtual Program",
    type: "training",
    period: "Sep 2025 – Oct 2025",
    duration: "6 weeks",
    location: "Remote · Structured Learning Program",
    summary:
      "Completed a 6-week structured remote learning program delivered by Edunet Foundation in partnership with IBM SkillsBuild and Microsoft Azure, covering AI principles, cloud computing, and web development.",
    highlights: [
      "Completed IBM SkillsBuild modules and guided project exercises in AI and cloud technology",
      "Covered foundational web development and cloud deployment workflows",
      "Completed NSDC / Skill India IBM Web Developer program track",
    ],
    stack: ["IBM Cloud", "AI Concepts", "Web Development"],
    badge: "Structured Learning Program",
    shortOrgCode: "ED",
  },
  {
    id: "algotrade-pro",
    organization: "AlgoTrade-Pro (Team Collaboration)",
    role: "Backend Trading-Engine Collaboration",
    type: "contribution",
    period: "2026",
    location: "Remote · GitHub Collaboration",
    repoUrl: "https://github.com/Santan-kumar01/AlgoTrade-Pro",
    summary:
      "Collaborated on backend trading-engine engineering for the AlgoTrade-Pro repository, working with FastAPI, SQLAlchemy, PostgreSQL, Pydantic schemas, JWT authentication, and automated Pytest verification.",
    highlights: [
      "Contributed to backend API endpoints and trading-engine workflows built on FastAPI and SQLAlchemy",
      "Worked with PostgreSQL persistence, Pydantic request/response validation, and JWT authentication",
      "Collaborated using HTTPX and Pytest test suites in a shared GitHub codebase",
    ],
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Pydantic",
      "JWT",
      "HTTPX",
      "Pytest",
    ],
    badge: "Team Collaboration",
    shortOrgCode: "AT",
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
  degree: "B.Tech — Computer Science and Engineering",
  cgpa: "7.22 / 10",
  period: "2023 – April 2027 (Expected)",
  expectedGraduation: "April 2027",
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
    id: "aspire-leaders",
    title: "Aspire Leaders Program",
    issuer: "Aspire Institute",
    program: "Leadership Development Program",
    date: "2026",
    category: "Leadership & Professional Development",
    notes:
      "Competitive leadership development program for emerging-market students. Aspire Institute is a Boston-based nonprofit with connections to Harvard's Ash Center for Democratic Governance.",
    shortIssuerCode: "AL",
    relevance: "high",
  },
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
