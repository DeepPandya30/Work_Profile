/**
 * ─────────────────────────────────────────────────────────────
 *  Single source of truth for all portfolio content.
 *  Edit this file to update the site — no component changes needed.
 *  Leave a field as an empty string ("") to hide it on the site.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  // Public URL of the deployed site (used for SEO / Open Graph).
  url: "https://deeppandya30.github.io/Work_Profile",
  title: "Deep Pandya — Quantitative Risk & ML Engineer",
  description:
    "Portfolio of Deep Pandya — Quantitative Risk Analyst working in high-frequency trading, with a background in machine learning, deep learning, NLP and data engineering.",
};

export const profile = {
  name: "Deep Pandya",
  handle: "deep",
  role: "Quantitative Risk Analyst",
  location: "Gandhinagar, Gujarat, India",
  intro:
    "I'm an engineer interested in building intelligent systems and solving practical engineering problems. My work spans machine learning, deep learning, natural language processing, data engineering and research. I enjoy exploring new technologies, experimenting with ideas and turning concepts into working applications.",
  // Short line used in the hero.
  tagline:
    "Quantitative risk in high-frequency trading. Machine learning, deep learning and data engineering by background.",
  interests: [
    "Software Engineering",
    "Quantitative Engineering",
    "Machine Learning",
    "Deep Learning",
    "Artificial Intelligence",
    "Data Engineering",
    "Natural Language Processing",
    "Computer Vision",
  ],
  quantInterests: [
    "Quantitative Risk Management",
    "High-Frequency Trading Systems",
    "Market Microstructure",
    "Algorithmic Trading",
    "Post-Trade Analytics",
    "Trading Infrastructure",
    "Financial Mathematics",
    "C++ and Python for Quantitative Engineering",
  ],
};

export const links = {
  github: "https://github.com/DeepPandya30",
  githubUsername: "DeepPandya30",
  // TODO: add your LinkedIn profile URL, e.g. "https://www.linkedin.com/in/your-handle"
  linkedin: "",
  email: "dk15pandya@gmail.com",
  // Add your resume as public/resume.pdf, then set this to "/resume.pdf".
  resume: "",
};

// ─── Experience timeline ─────────────────────────────────────

export type TimelineKind = "work" | "education" | "teaching" | "achievement";

export interface TimelineItem {
  id: string;
  kind: TimelineKind;
  title: string;
  org: string;
  period: string;
  location?: string;
  current?: boolean;
  summary?: string;
  points?: string[];
  tags?: string[];
  meta?: string; // e.g. CPI
}

export const timeline: TimelineItem[] = [
  {
    id: "quant-risk",
    kind: "work",
    title: "Quantitative Risk Analyst",
    // Firm name kept private; change if you want to disclose it.
    org: "Early-stage quantitative trading firm · High-Frequency Trading",
    // TODO: set your joining month, e.g. "Oct 2026 – Present"
    period: "Present",
    location: "India",
    current: true,
    summary:
      "Contributing to the build-out of the firm's quantitative risk management framework in an algorithmic, high-frequency trading environment.",
    points: [
      "Contributing to the development and establishment of the firm's quantitative risk management framework.",
      "Trade-level risk monitoring and analysis.",
      "Trade reconciliation and investigation of trading-related discrepancies.",
      "Post-trade analysis — tracing the trade lifecycle from order generation and execution through completion and exit.",
      "Exploring risk monitoring, exposure analysis and operational risk controls for algorithmic trading.",
      "Working with the trading and risk tooling used across the HFT ecosystem.",
    ],
    tags: ["Risk Management", "HFT", "Post-Trade Analytics", "Reconciliation", "Python", "C++"],
  },
  {
    id: "dau-ta",
    kind: "teaching",
    title: "Teaching Assistant — Digital Communication & Data Structures",
    org: "Dhirubhai Ambani University",
    period: "Jul 2024 – Present",
    location: "Gandhinagar, Gujarat",
    points: [
      "Assisted in conducting undergraduate lab sessions.",
      "Clarified technical concepts for students.",
      "Evaluated assignments.",
    ],
    tags: ["Teaching", "Data Structures", "Digital Communication"],
  },
  {
    id: "dau-mtech",
    kind: "education",
    title: "M.Tech — Information & Communication Technology",
    org: "Dhirubhai Ambani University",
    period: "2024 – Present",
    location: "Gandhinagar, Gujarat",
    meta: "CPI 8.25",
    tags: ["Machine Learning", "Research", "UAV-assisted WSANs"],
  },
  {
    id: "deepfake-3rd",
    kind: "achievement",
    title: "3rd Place — Multilingual Audio Deepfake Detection Challenge",
    org: "Speech Lab, DA-IICT",
    period: "Dhirubhai Ambani University",
    tags: ["Audio ML", "Wav2Vec2", "PyTorch"],
  },
  {
    id: "iolite",
    kind: "work",
    title: "Data Engineer",
    org: "Iolite Software",
    period: "Jan 2024 – Jun 2024",
    location: "Ahmedabad, Gujarat",
    points: [
      "Engineered scalable ETL pipelines.",
      "Automated extraction of global intellectual-property data using web scraping and APIs.",
      "Worked with data from Southeast Asia, Europe, North America and other regions.",
      "Enabled faster, cleaner data-driven insights.",
    ],
    tags: ["ETL", "Web Scraping", "APIs", "Python", "SQL"],
  },
  {
    id: "ait-be",
    kind: "education",
    title: "Undergraduate Degree", // TODO: set exact degree, e.g. "B.E. — Information Technology"
    org: "Ahmedabad Institute of Technology",
    period: "2020 – 2024",
    location: "Ahmedabad, Gujarat",
    meta: "CPI 8.66",
  },
];

// ─── Projects ────────────────────────────────────────────────

export type ProjectCategory =
  | "Research"
  | "Deep Learning"
  | "Audio & Speech"
  | "Adversarial ML"
  | "NLP & LLMs"
  | "Optimization";

export interface Project {
  id: string;
  title: string;
  status?: string;
  summary: string;
  problem: string;
  implementation: string[];
  /** Short pipeline / architecture steps rendered as a flow diagram. */
  architecture: string[];
  tech: string[];
  categories: ProjectCategory[];
  repo?: string; // leave empty if not public
  demo?: string; // leave empty if there is no live demo
  images?: string[]; // paths under /public, e.g. "/projects/scholarlens.png"
}

export const projects: Project[] = [
  {
    id: "uav-wsan",
    title: "Energy-Efficient Path Planning in UAV-Assisted WSANs",
    status: "Ongoing Research",
    summary:
      "Clustering-based protocols and multi-UAV path planning to cut energy use and latency in wireless sensor and actor networks.",
    problem:
      "Sensor nodes in large WSANs drain unevenly and data collection is slow. UAVs can collect data, but cluster formation and UAV routes have to be optimized together to save energy and reduce latency.",
    implementation: [
      "Implemented clustering-based protocols using Divisive Hierarchical Clustering with K-means++.",
      "Minimized energy consumption and balanced workload across sensor nodes.",
      "Optimized multi-UAV path planning as a Multiple Travelling Salesman Problem (MTSP) using metaheuristic algorithms.",
      "Focused on reducing latency and improving data-collection efficiency.",
    ],
    architecture: [
      "Sensor field",
      "Divisive hierarchical clustering (K-means++)",
      "Cluster heads",
      "MTSP route optimization (metaheuristics)",
      "Multi-UAV data collection",
    ],
    tech: ["Python", "MATLAB", "K-means++", "Metaheuristics", "Algorithms"],
    categories: ["Research", "Optimization"],
    repo: "https://github.com/DeepPandya30/Major_Project",
  },
  {
    id: "deepfake-audio",
    title: "Deep Fake Challenges — Audio Deepfake Detection",
    status: "3rd place · DA-IICT Speech Lab challenge",
    summary:
      "Real-vs-fake audio classification using Wav2Vec2 transformer features and MFCCs.",
    problem:
      "Synthetic speech is increasingly hard to tell apart from real recordings, across languages. The goal was a classifier that reliably separates real from generated audio.",
    implementation: [
      "Extracted transformer-based audio representations with Wav2Vec2 alongside MFCC features.",
      "Handled class imbalance with data balancing and audio augmentation.",
      "Built PyTorch data loaders with torchaudio for the training pipeline.",
      "Trained and evaluated real-versus-fake audio classification models.",
    ],
    architecture: [
      "Raw audio",
      "torchaudio preprocessing + augmentation",
      "Wav2Vec2 embeddings + MFCC",
      "PyTorch classifier",
      "Real / Fake",
    ],
    tech: ["Python", "PyTorch", "Wav2Vec2", "torchaudio", "MFCC"],
    categories: ["Deep Learning", "Audio & Speech"],
    repo: "https://github.com/DeepPandya30/Deep_Fake_Detection",
  },
  {
    id: "adversarial-cifar",
    title: "Targeted Adversarial Attacks on CIFAR-10",
    summary:
      "Targeted FGSM and PGD attacks on ResNet18, plus adversarial training to measure and improve robustness.",
    problem:
      "Image classifiers can be steered to chosen wrong labels with tiny perturbations. This project measures how vulnerable a ResNet18 is and how much adversarial training helps.",
    implementation: [
      "Implemented targeted FGSM and PGD attacks against ResNet18 on CIFAR-10.",
      "Evaluated robust accuracy and attack success rate across perturbation budgets (ε).",
      "Applied adversarial training with label smoothing and data augmentation.",
      "Built GPU-accelerated pipelines with automated logging and checkpointing.",
    ],
    architecture: [
      "CIFAR-10",
      "ResNet18",
      "Targeted FGSM / PGD",
      "Adversarial training",
      "Robust accuracy vs ε",
    ],
    tech: ["Python", "PyTorch", "ResNet18", "FGSM", "PGD"],
    categories: ["Deep Learning", "Adversarial ML"],
    repo: "https://github.com/DeepPandya30/Adversial_Attacks",
  },
  {
    id: "scholarlens",
    title: "ScholarLens — Academic Research Assistant",
    summary:
      "Retrieves arXiv papers, indexes them for semantic search and uses an LLM to surface research insights.",
    problem:
      "Finding and digesting relevant papers is slow. ScholarLens combines paper retrieval, a knowledge graph and semantic search with an LLM to speed up literature exploration.",
    implementation: [
      "Integrated the arXiv API for research paper retrieval.",
      "Automated PDF text extraction with PyMuPDF.",
      "Built semantic search using Sentence-BERT embeddings with FAISS, and Neo4j for paper relationships.",
      "Integrated a Groq-hosted LLM via LangChain for research insights, served through a Streamlit UI.",
    ],
    architecture: [
      "arXiv API",
      "PyMuPDF extraction",
      "Sentence-BERT → FAISS · Neo4j graph",
      "LangChain + Groq LLM",
      "Streamlit app",
    ],
    tech: [
      "Python",
      "Streamlit",
      "Neo4j",
      "arXiv API",
      "LangChain",
      "Sentence-BERT",
      "FAISS",
      "Groq",
      "PyMuPDF",
    ],
    categories: ["NLP & LLMs"],
    repo: "https://github.com/DeepPandya30/ScholarLens",
  },
];

// ─── Skills ──────────────────────────────────────────────────
// Clicking a skill highlights projects whose `tech` list contains it
// (case-insensitive exact match).

export const skills: { category: string; items: string[] }[] = [
  { category: "Programming", items: ["C", "C++", "Python", "MATLAB", "SQL"] },
  { category: "Frameworks", items: ["PyTorch", "LangChain"] },
  {
    category: "Developer Tools",
    items: ["Jupyter Notebook", "Git", "FastAPI", "Pydantic", "VS Code", "Linux Shell", "EasyEDA"],
  },
  { category: "Database", items: ["MySQL", "Neo4j", "FAISS"] },
  {
    category: "ML & Libraries",
    items: [
      "torchaudio",
      "Wav2Vec2",
      "MFCC",
      "ResNet18",
      "FGSM",
      "PGD",
      "Sentence-BERT",
      "K-means++",
      "Metaheuristics",
      "Streamlit",
      "PyMuPDF",
      "Groq",
    ],
  },
  { category: "Other", items: ["Arduino IDE"] },
  {
    category: "Coursework",
    items: ["Data Structures and Algorithms", "Operating Systems", "DBMS", "Machine Learning"],
  },
];

// ─── Live products ───────────────────────────────────────────
// Shipped, publicly reachable applications. Screenshots live in public/products/.

export interface Product {
  id: string;
  name: string;
  tagline: string;
  url: string;
  repo?: string;
  description: string;
  features: string[];
  focus: string[];
  image: string;
  /** Optional badge, e.g. "Beta". */
  badge?: string;
}

export const products: Product[] = [
  {
    id: "morning-brief",
    name: "Morning Market Brief",
    tagline: "Pre-market intelligence dashboard",
    url: "https://deeppandya30.github.io/market-morning-brief/",
    repo: "https://github.com/DeepPandya30/market-morning-brief",
    description:
      "An interactive financial market dashboard that brings global and Indian market information into a single pre-market workspace.",
    features: [
      "Global market indices and market indicators",
      "FII/DII activity and sector analysis",
      "Nifty 50 technical analysis and pivot levels",
      "Commodity, cryptocurrency and currency tracking",
      "Market news and corporate event calendar",
      "AI-generated morning summaries",
      "Downloadable market reports and CSV data",
    ],
    focus: ["Financial Data Analytics", "Market Intelligence", "Technical Analysis"],
    image: "/products/market-morning-brief.jpg",
  },
  {
    id: "ai-pulse",
    name: "AI Pulse",
    tagline: "AI news & research aggregator",
    url: "https://ai-pulse-beta.vercel.app/",
    repo: "https://github.com/DeepPandya30/ai-pulse",
    description:
      "An AI-focused discovery platform bringing together developments across AI research, models, companies, developer tools and open-source ecosystems.",
    features: [
      "AI news aggregation and breaking updates",
      "Research paper discovery",
      "AI model releases and tracking",
      "Trending AI tools and GitHub repositories",
      "Videos, podcasts and daily briefings",
      "Topic-based discovery and AI-powered search",
      "Source-linked information for verification",
    ],
    focus: ["Artificial Intelligence", "Information Retrieval", "Research Discovery"],
    image: "/products/ai-pulse.jpg",
    badge: "Beta",
  },
  {
    id: "amey-ai",
    name: "Amey AI Labs",
    tagline: "Private-company intelligence & valuation research",
    url: "https://ameyailabs.com/",
    description:
      "A private-company intelligence platform consolidating company profiles, funding history, valuation context and due-diligence research into one workspace.",
    features: [
      "Private-company intelligence and profiles",
      "Funding history and financial context",
      "Company valuation research and estimates",
      "Structured due-diligence briefs",
      "Evidence-based insights and research transparency",
      "Credit risk analytics (in development)",
    ],
    focus: ["Financial Intelligence", "Company Research", "Valuation Analytics"],
    image: "/products/amey-ai-labs.jpg",
  },
];
