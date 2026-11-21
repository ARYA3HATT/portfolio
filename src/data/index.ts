// All site content lives here. Components render whatever this file says,
// so copy changes and new projects never require touching a component.

export const meta = {
  name: "Priyanshu Bajpai",
  title: "AI/ML Engineer & Data Scientist",
  lead: "I build LLM & RAG systems, applied-ML models, and agentic AI pipelines.",
  proof: "First author on an IEEE paper (under review) on on-device RAG.",
  description:
    "Priyanshu Bajpai — AI/ML Engineer and Data Scientist building LLM & RAG systems, applied machine learning, and agentic AI. IEEE paper under review. Open to roles and internships.",
  availability: "Open to AI/ML & Data Science roles · internships",
  email: "priyanshubajpai101@gmail.com",
  github: "https://github.com/ARYA3HATT",
  githubHandle: "ARYA3HATT",
  linkedin: "https://www.linkedin.com/in/priyanshu-bajpai",
  linkedinHandle: "priyanshu-bajpai",
  resume: "/resume.pdf",
  siteUrl: "https://portfolio-pi-six-gcqnm8ofjc.vercel.app",
};

export const sections = ["Work", "About", "Skills", "Contact"] as const;

export const about = {
  bio: [
    "I'm an AI/ML Engineer and Data Scientist. I build LLM and RAG systems, applied-ML models, and agentic AI pipelines — and I care most about work that actually ships and holds up under real constraints, not demos.",
    "My projects span an air-gapped, on-device RAG system for vulnerability assessment (the subject of an IEEE paper currently under review), fault-tolerant multi-agent orchestration, imbalanced-data anomaly detection, and market-sentiment modeling. Security is a domain I've applied ML to — not my identity.",
    "Like Tony Stark said — sometimes you gotta run before you can walk. I move fast, learn in motion, and optimize relentlessly. I'm looking for AI/ML and Data Science roles where I can contribute from day one.",
  ],
  approach: "Build first, optimize relentlessly — ship things that actually work in the real world.",
  exploring: ["Agentic AI", "LLM Systems", "RAG", "Local LLMs", "Workflow Automation", "Applied ML"],
};

export const openTo = [
  {
    title: "Full-time AI/ML roles",
    desc: "ML Engineer, Data Scientist, or AI Developer positions where I can build and ship intelligent systems that solve real problems.",
  },
  {
    title: "Research internships",
    desc: "Applied ML research in industry or academia — NLP, anomaly detection, computer vision, and LLM applications.",
  },
  {
    title: "Open-source collaborations",
    desc: "Meaningful open-source projects in AI/ML or security where I can contribute and grow alongside a community.",
  },
];

export type SkillGroup = { id: string; label: string; desc: string; chips: string[] };
export const skills: SkillGroup[] = [
  {
    id: "genai",
    label: "Generative AI",
    desc: "LLM & RAG systems, agents, and semantic retrieval.",
    chips: ["LLMs","RAG","LangChain","LangGraph","Hugging Face","Sentence-Transformers","ChromaDB","Vector DBs","Embeddings","Prompt Engineering","Quantization","Ollama"],
  },
  {
    id: "ml",
    label: "Machine Learning",
    desc: "Classical ML, modeling, and rigorous evaluation.",
    chips: ["Python","PyTorch","scikit-learn","XGBoost","LightGBM","pandas","NumPy","Feature Engineering","Anomaly Detection","K-Means","Time-Series CV","Model Evaluation","IRT / CAT"],
  },
  {
    id: "ml-eng",
    label: "ML Engineering",
    desc: "Shipping ML systems into production.",
    chips: ["FastAPI","Docker","Celery","Redis","REST APIs","Git","CI/CD","Linux","async"],
  },
  {
    id: "data",
    label: "Data & Infrastructure",
    desc: "Data stores, analysis, and pipelines.",
    chips: ["SQL","PostgreSQL","MongoDB","Matplotlib","SciPy","Jupyter","Statistical Testing","EDA"],
  },
  {
    id: "cyber",
    label: "Cybersecurity",
    desc: "Applied security — a domain I've brought ML to.",
    chips: ["Vulnerability Assessment","Cryptography","Network Scanning","Nmap","OWASP"],
  },
];

export type Category = "genai" | "ml" | "data" | "cyber" | "fs";
export const categoryLabels: Record<Category, string> = {
  genai: "Generative AI",
  ml: "Machine Learning",
  data: "Data Science",
  cyber: "Security",
  fs: "Full-Stack",
};

export type VisualType =
  | "retrieval-graph"
  | "pipeline-flow"
  | "scatter-outliers"
  | "series-line"
  | "decision-tree"
  | "generic";

export interface Project {
  id: string;                       // unique slug, also the on-page anchor (#id)
  name: string;                     // display title
  tagline: string;                  // one-line hook
  tier: "flagship" | "grid";        // flagship = featured card; grid = compact card
  category: Category;               // shown as a label on the card
  status: string[];                 // one or more status chips
  overview: string;                 // 2-3 sentence overview
  stack: string[];                  // technologies (rendered as chips; logo when one exists)
  results?: { value: string; label: string }[];  // RESULTS payoff
  coreIdea?: string;                // CORE IDEA payoff (use results OR coreIdea, never both)
  visualType: VisualType;
  repo: string;                     // primary GitHub URL
  paper?: string;                   // optional secondary link
}

export const projects: Project[] = [
  {
    id: "rag-vapt",
    name: "RAG-Powered VAPT Analyst Agent",
    tagline: "Zero-egress vulnerability assessment on local LLMs",
    tier: "flagship",
    category: "genai",
    status: ["Research · IEEE paper under review", "Live · runnable pipeline"],
    overview: "An air-gapped, zero-egress pipeline that automates vulnerability assessment entirely on local hardware — built for regulated environments (HIPAA, PCI-DSS, NIST SP 800-171) where scan data can't leave the network. It ingests Nmap telemetry, grounds analysis in a Parent-Child RAG layer over OWASP Top-10 (2025) and NVD/CVE data, and generates structured JSON audit reports via quantized local LLMs. The full system is runnable end-to-end; the research behind it is under peer review.",
    stack: ["Python", "LangChain", "ChromaDB", "Ollama", "Llama-3 8B", "Gemma-2 9B", "Sentence-Transformers", "FastAPI"],
    results: [
      { value: "68.57%", label: "Hit Rate@3" },
      { value: "0.433", label: "MRR" },
    ],
    visualType: "retrieval-graph",
    repo: "https://github.com/ARYA3HATT/sovereign-vapt-x-core",
    paper: "https://github.com/ARYA3HATT/sovereign-vapt-x-paper",
  },
  {
    id: "multi-agent-pipeline",
    name: "Distributed Multi-Agent AI Content Pipeline",
    tagline: "Fault-tolerant multimodal orchestration at scale",
    tier: "flagship",
    category: "genai",
    status: ["Production prototype"],
    overview: "A production-hardened multi-agent system that orchestrates end-to-end marketing-creative generation — from DTC product research through multimodal asset synthesis. A 7-node LangGraph state machine coordinates research, strategy, prompt generation, image/video synthesis, parallel critique, and packaging, with strict error isolation and fallback chains at every stage.",
    stack: ["Python", "LangGraph", "FastAPI", "Celery", "Redis", "async", "Together AI", "Crawl4AI"],
    coreIdea: "A 7-node LangGraph state machine where the critic runs 7 VLM reviews in parallel and any asset scoring below threshold triggers an automatic prompt-mutation retry loop — with fault tolerance and graceful degradation to local fallbacks treated as first-class design goals, not afterthoughts.",
    visualType: "pipeline-flow",
    repo: "https://github.com/ARYA3HATT/ai-creative-pipeline",
  },
  {
    id: "energy-anomaly",
    name: "Energy Plant Anomaly Detection",
    tagline: "Finding 0.86% anomalies through temporal context",
    tier: "flagship",
    category: "ml",
    status: ["Kaggle competition"],
    overview: "Sensor-based anomaly detection for energy plants on a severely imbalanced dataset (99.14% normal, 0.86% anomalies). Rather than classical outlier detection, the approach exploits the discovery that anomaly rates fluctuate up to 12x across operational cycles — engineering temporal and system-wide aggregation features that proved far more predictive than raw sensor values.",
    stack: ["Python", "XGBoost", "LightGBM", "pandas", "scikit-learn"],
    results: [
      { value: "0.8113", label: "F1 score" },
      { value: "0.69→0.81", label: "Baseline lift" },
    ],
    visualType: "scatter-outliers",
    repo: "https://github.com/ARYA3HATT/Energy_Plant_Anamoly_Detection",
  },
  {
    id: "trader-sentiment",
    name: "Trader Behavior & Market-Sentiment Analysis",
    tagline: "Sentiment-driven trading signals across 200K+ trades",
    tier: "flagship",
    category: "data",
    status: ["Data science"],
    overview: "An end-to-end analysis of how crypto market sentiment (the Bitcoin Fear/Greed Index) drives trader behavior and performance on Hyperliquid, built for the Primetrade.ai data-science assignment. Spans data cleaning, statistical testing, behavioral segmentation, and a next-day profitability classifier — surfacing counter-cyclical patterns (traders systematically buy dips during fear) backed by significance testing.",
    stack: ["Python", "scikit-learn", "pandas", "NumPy", "SciPy", "Matplotlib"],
    results: [
      { value: "0.89", label: "Avg precision" },
      { value: "p=0.0023", label: "Mann-Whitney" },
    ],
    visualType: "series-line",
    repo: "https://github.com/ARYA3HATT/trader-sentiment-analysis",
  },
  {
    id: "adaptive-diagnostic",
    name: "Adaptive Diagnostic Engine",
    tagline: "GRE-style adaptive testing powered by Item Response Theory",
    tier: "flagship",
    category: "ml",
    status: ["Personal project"],
    overview: "A Computerized Adaptive Testing (CAT) system that estimates a student's GRE proficiency in real time — using 3PL Item Response Theory, the same psychometric framework ETS uses for the actual GRE. Questions are selected dynamically by Maximum Fisher Information, ability is re-estimated after each answer, and an LLM layer generates personalized study plans.",
    stack: ["Python", "FastAPI", "MongoDB", "NumPy", "Grok (xAI)"],
    coreIdea: "Real-time ability estimation via 3PL IRT with Newton-Raphson MLE — after every response, the model re-solves the student's latent ability and selects the single most informative next question (Maximum Fisher Information), converging on a precise proficiency estimate in far fewer questions than a fixed exam.",
    visualType: "decision-tree",
    repo: "https://github.com/ARYA3HATT/adaptive-diagnostic-engine",
  },
  {
    id: "voice-recognition",
    name: "Voice Recognition Classifier",
    tagline: "Acoustic classification cross-validated to 98% accuracy",
    tier: "grid",
    category: "ml",
    status: ["ML"],
    overview: "Binary voice classifier using acoustic feature extraction (MFCCs) via Librosa, cross-validated to 98% accuracy (0.97 F1).",
    stack: ["Python", "Librosa", "scikit-learn"],
    results: [
      { value: "98%", label: "Accuracy" },
      { value: "0.97", label: "F1" },
    ],
    visualType: "generic",
    repo: "https://github.com/ARYA3HATT/voice-recognition",
  },
  {
    id: "api-rate-limiter",
    name: "API Rate Limit Visualizer",
    tagline: "Full-stack load tester and live rate-limit visualizer",
    tier: "grid",
    category: "fs",
    status: ["Full-Stack"],
    overview: "A full-stack API load tester and real-time rate-limit visualizer that fires concurrent request spikes at target endpoints and visualizes Token Bucket, Leaky Bucket, and Fixed Window throttling live — with load generation decoupled from metrics streaming.",
    stack: ["FastAPI", "React", "Vite", "Docker", "async"],
    coreIdea: "Decoupled load generation from metrics streaming so concurrent request spikes never bottleneck the diagnostic dashboard.",
    visualType: "generic",
    repo: "https://github.com/ARYA3HATT/api-rate-limit-visualizer",
  },
  {
    id: "hybrid-crypto",
    name: "Hybrid Cryptography Secure-Channel",
    tagline: "AES + RSA + digital signatures with tamper detection",
    tier: "grid",
    category: "cyber",
    status: ["Academic project"],
    overview: "A hybrid-cryptography secure-messaging simulator combining AES-256-GCM encryption, RSA-2048 key exchange, and SHA-256 digital signatures, with a built-in tamper injector that demonstrates GCM detecting mid-transit bit-flips.",
    stack: ["Python", "PyCryptodome", "Tkinter"],
    coreIdea: "A full hybrid-crypto pipeline enforcing confidentiality, integrity, and non-repudiation, with a tamper simulator that proves GCM authentication catches manipulation.",
    visualType: "generic",
    repo: "https://github.com/ARYA3HATT/mwns-proj",
  },
  {
    id: "network-scanner",
    name: "Python Network Scanner",
    tagline: "A lightweight network and port scanner",
    tier: "grid",
    category: "cyber",
    status: ["Learning project"],
    overview: "A lightweight network and port scanner built to learn socket programming.",
    stack: ["Python", "sockets"],
    coreIdea: "A from-scratch port scanner built to understand socket programming fundamentals.",
    visualType: "generic",
    repo: "https://github.com/ARYA3HATT/python_network_scanner",
  },
];

// Hero proof strip. Every value must match a result in `projects` exactly —
// `projectId` links each number to the card that backs it up.
export const highlights = [
  { value: "68.57%", label: "Hit Rate@3", context: "On-device RAG · IEEE paper under review", projectId: "rag-vapt" },
  { value: "0.8113", label: "F1 score", context: "Anomaly detection on a 0.86% positive class", projectId: "energy-anomaly" },
  { value: "0.89", label: "Avg precision", context: "Market-sentiment model · 200K+ trades", projectId: "trader-sentiment" },
];
