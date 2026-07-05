export const meta = {
  name: "Priyanshu Bajpai",
  title: "AI & ML Engineer",
  description:
    "Final year CSE student specializing in Cybersecurity & Digital Forensics at DIT Dehradun. Deep passion for AI & ML. Open to internships and full-time roles.",
  email: "priyanshubajpai101@gmail.com",
  github: "https://github.com/ARYA3HATT",
  linkedin: "https://www.linkedin.com/in/priyanshu-bajpai",
  roles: ["AI / ML Engineer.", "Data Scientist.", "Cybersecurity Enthusiast.", "Problem Solver."],
};

export const about = {
  bio: [
    "I'm a final year student at Dehradun Institute of Technology, pursuing B.Tech CSE with specialization in Cybersecurity & Digital Forensics — with a deep self-driven passion for Artificial Intelligence and Machine Learning.",
    "My work spans ensemble models detecting industrial anomalies, AI-driven adaptive testing systems, full-stack LLM-powered platforms, network security tooling, and real-time API infrastructure.",
    "Actively seeking internship and full-time opportunities in AI/ML — ready to contribute from day one.",
  ],
  cards: [
    { label: "Status",         value: "Open to Opportunities" },
    { label: "University",     value: "DIT Dehradun" },
    { label: "Specialization", value: "Cybersecurity & Digital Forensics" },
    { label: "Deep Interest",  value: "AI / ML & Data Science" },
    { label: "Location",       value: "India" },
  ],
  approach: "Build first, optimise relentlessly — ship things that actually work in the real world",
  learning: ["Transformers", "Reinforcement Learning", "MLOps", "LLM Fine-tuning"],
};

export const openTo = [
  {
    icon: "🤖",
    title: "Full-time AI/ML Roles",
    desc: "ML Engineer, Data Scientist, or AI Developer positions where I can build and ship intelligent systems that solve real problems.",
  },
  {
    icon: "🔬",
    title: "Research Internships",
    desc: "Applied ML research in industry or academia. Interested in NLP, anomaly detection, computer vision, and LLM applications.",
  },
  {
    icon: "🔧",
    title: "Open Source Collabs",
    desc: "Meaningful open source projects in AI/ML or security where I can contribute and grow alongside a community.",
  },
];

export type SkillTab = { id: string; label: string; desc: string; chips: string[] };
export const skills: SkillTab[] = [
  {
    id: "ml", label: "AI & ML", desc: "Predictive models, LLM pipelines, adaptive testing, intelligent applications.",
    chips: ["scikit-learn","XGBoost","LightGBM","LangChain","ChromaDB","RAG","Pandas","NumPy","Ensemble Methods","Feature Engineering","Ollama","IRT / CAT","MongoDB"],
  },
  {
    id: "cyber", label: "Cybersecurity", desc: "Network recon, vulnerability analysis, cryptography, and penetration testing.",
    chips: ["Network Scanning","Port Analysis","Cryptography","Nmap","Penetration Testing","Asymmetric Keys","Symmetric Keys","Vulnerability Assessment"],
  },
  {
    id: "web", label: "Web & Backend", desc: "Real-time WebSocket APIs to production React dashboards.",
    chips: ["FastAPI","React","Celery","Redis","PostgreSQL","WebSockets","Docker","REST APIs"],
  },
  {
    id: "data", label: "Data & Analysis", desc: "EDA, statistical testing, and visualizations that surface real insights.",
    chips: ["EDA","Statistical Testing","Matplotlib","Seaborn","SciPy","Plotly","Jupyter","Time Series"],
  },
  {
    id: "infra", label: "Languages & Infra", desc: "Core languages and cloud-ready tooling to ship end to end.",
    chips: ["Python","JavaScript","TypeScript","SQL","Bash","Docker Compose","Git","Vercel","Railway"],
  },
];

export interface Project {
  id: string;                       // unique slug
  name: string;                     // display title
  tagline: string;                  // one-line hook
  tier: "flagship" | "grid";        // flagship = full row; grid = compact card
  category: "genai" | "ml" | "data" | "cyber" | "fs";
  status: string[];                 // one or more status chips (RAG has two)
  overview: string;                 // 2-3 sentence overview
  stack: string[];                  // technologies (render as monochrome icon chips)
  results?: { value: string; label: string }[];  // RESULTS mode
  coreIdea?: string;                // CORE IDEA mode (use results OR coreIdea, never both)
  visualType: "retrieval-graph" | "pipeline-flow" | "scatter-outliers" | "series-line" | "decision-tree" | "generic";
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
      { value: "0.433", label: "MRR" }
    ],
    visualType: "retrieval-graph",
    repo: "https://github.com/ARYA3HATT/sovereign-vapt-x-core",
    paper: "https://github.com/ARYA3HATT/sovereign-vapt-x-paper"
  },
  {
    id: "multi-agent-pipeline",
    name: "Distributed Multi-Agent AI Content Pipeline",
    tagline: "Fault-tolerant multimodal orchestration at scale",
    tier: "flagship",
    category: "genai",
    status: ["Production Prototype"],
    overview: "A production-hardened multi-agent system that orchestrates end-to-end marketing-creative generation — from DTC product research through multimodal asset synthesis. A 7-node LangGraph state machine coordinates research, strategy, prompt generation, image/video synthesis, parallel critique, and packaging, with strict error isolation and fallback chains at every stage.",
    stack: ["Python", "LangGraph", "FastAPI", "Celery", "Redis", "async", "Together AI", "Crawl4AI"],
    coreIdea: "A 7-node LangGraph state machine where the critic runs 7 VLM reviews in parallel and any asset scoring below threshold triggers an automatic prompt-mutation retry loop — with fault tolerance and graceful degradation to local fallbacks treated as first-class design goals, not afterthoughts.",
    visualType: "pipeline-flow",
    repo: "https://github.com/ARYA3HATT/ai-creative-pipeline"
  },
  {
    id: "energy-anomaly",
    name: "Energy Plant Anomaly Detection",
    tagline: "Finding 0.86% anomalies through temporal context",
    tier: "flagship",
    category: "ml",
    status: ["Kaggle Competition"],
    overview: "Sensor-based anomaly detection for energy plants on a severely imbalanced dataset (99.14% normal, 0.86% anomalies). Rather than classical outlier detection, the approach exploits the discovery that anomaly rates fluctuate up to 12x across operational cycles — engineering temporal and system-wide aggregation features that proved far more predictive than raw sensor values.",
    stack: ["Python", "XGBoost", "LightGBM", "pandas", "scikit-learn"],
    results: [
      { value: "0.8113", label: "F1 Score" },
      { value: "0.69→0.81", label: "Baseline Lift" }
    ],
    visualType: "scatter-outliers",
    repo: "https://github.com/ARYA3HATT/Energy_Plant_Anamoly_Detection"
  },
  {
    id: "trader-sentiment",
    name: "Trader Behavior & Market-Sentiment Analysis",
    tagline: "Sentiment-driven trading signals across 200K+ trades",
    tier: "flagship",
    category: "data",
    status: ["Data Science"],
    overview: "An end-to-end analysis of how crypto market sentiment (the Bitcoin Fear/Greed Index) drives trader behavior and performance on Hyperliquid, built for the Primetrade.ai data-science assignment. Spans data cleaning, statistical testing, behavioral segmentation, and a next-day profitability classifier — surfacing counter-cyclical patterns (traders systematically buy dips during fear) backed by significance testing.",
    stack: ["Python", "scikit-learn", "pandas", "NumPy", "SciPy", "Matplotlib"],
    results: [
      { value: "0.89", label: "Avg Precision" },
      { value: "p=0.0023", label: "Mann-Whitney" }
    ],
    visualType: "series-line",
    repo: "https://github.com/ARYA3HATT/trader-sentiment-analysis"
  },
  {
    id: "adaptive-diagnostic",
    name: "Adaptive Diagnostic Engine",
    tagline: "GRE-style adaptive testing powered by Item Response Theory",
    tier: "flagship",
    category: "ml",
    status: ["Personal Project"],
    overview: "A Computerized Adaptive Testing (CAT) system that estimates a student's GRE proficiency in real time — using 3PL Item Response Theory, the same psychometric framework ETS uses for the actual GRE. Questions are selected dynamically by Maximum Fisher Information, ability is re-estimated after each answer, and an LLM layer generates personalized study plans.",
    stack: ["Python", "FastAPI", "MongoDB", "NumPy", "Grok (xAI)"],
    coreIdea: "Real-time ability estimation via 3PL IRT with Newton-Raphson MLE — after every response, the model re-solves the student's latent ability and selects the single most informative next question (Maximum Fisher Information), converging on a precise proficiency estimate in far fewer questions than a fixed exam.",
    visualType: "decision-tree",
    repo: "https://github.com/ARYA3HATT/adaptive-diagnostic-engine"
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
      { value: "0.97", label: "F1" }
    ],
    visualType: "generic",
    repo: "https://github.com/ARYA3HATT/voice-recognition"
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
    repo: "https://github.com/ARYA3HATT/api-rate-limit-visualizer"
  },
  {
    id: "hybrid-crypto",
    name: "Hybrid Cryptography Secure-Channel",
    tagline: "AES + RSA + digital signatures with tamper detection",
    tier: "grid",
    category: "cyber",
    status: ["Academic Project"],
    overview: "A hybrid-cryptography secure-messaging simulator combining AES-256-GCM encryption, RSA-2048 key exchange, and SHA-256 digital signatures, with a built-in tamper injector that demonstrates GCM detecting mid-transit bit-flips.",
    stack: ["Python", "PyCryptodome", "Tkinter"],
    coreIdea: "A full hybrid-crypto pipeline enforcing confidentiality, integrity, and non-repudiation, with a tamper simulator that proves GCM authentication catches manipulation.",
    visualType: "generic",
    repo: "https://github.com/ARYA3HATT/mwns-proj"
  },
  {
    id: "network-scanner",
    name: "Python Network Scanner",
    tagline: "A lightweight network and port scanner",
    tier: "grid",
    category: "cyber",
    status: ["Learning Project"],
    overview: "A lightweight network and port scanner built to learn socket programming.",
    stack: ["Python", "sockets"],
    coreIdea: "A from-scratch port scanner built to understand socket programming fundamentals.",
    visualType: "generic",
    repo: "https://github.com/ARYA3HATT/python_network_scanner"
  }
];

export const marqueeItems = [
  "Python","scikit-learn","XGBoost","LangChain","FastAPI","React","Docker",
  "PostgreSQL","ChromaDB","RAG","LightGBM","Pandas","NumPy","WebSockets",
  "Nmap","Cryptography","Redis","Celery","Feature Engineering","Jupyter",
  "IRT / CAT","MongoDB","xAI / Grok","TypeScript","Next.js",
];
