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
    "I build intelligent systems and solve practical engineering problems — across machine learning, deep learning, NLP, data engineering and research. I like turning ideas into working applications.",
  // Hero headline (each entry is one line) and short supporting lines.
  headline: ["Risk, Markets,", "& Machine Learning."],
  heroLines: [
    "Markets move in microseconds; risk has to keep up.",
    "I build the systems that measure it — with ML and data engineering underneath.",
  ],
  // Profile photo: drop the file in public/ and set e.g. "/profile.jpg". Empty = initials card.
  photo: "",
  availability: "Open to opportunities",
  tagline: "Quant risk in high-frequency trading. ML, deep learning and data engineering background.",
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

// Three short "what I work on" columns under the hero.
export const focusAreas = [
  { title: "Quantitative Risk", text: "Risk frameworks, exposure monitoring and post-trade analytics for HFT." },
  { title: "Machine Learning", text: "Deep learning for audio, vision and adversarial robustness." },
  { title: "Data & LLM Systems", text: "ETL pipelines, semantic search and LLM-powered research tools." },
];

export const marquee = ["Risk", "Markets", "Machine Learning", "Deep Learning", "NLP", "Data Engineering", "Research"];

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
    summary: "Building the firm's quantitative risk framework for HFT.",
    points: [
      "Building the firm's quantitative risk framework",
      "Trade-level risk monitoring and exposure analysis",
      "Trade reconciliation and discrepancy investigation",
      "Post-trade analysis across the order lifecycle",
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
    points: ["Ran undergraduate lab sessions", "Evaluated assignments"],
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
      "Built scalable ETL pipelines",
      "Automated global IP-data extraction via scraping and APIs",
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
      "Clustering + multi-UAV path planning to cut energy use and latency in sensor networks.",
    problem:
      "Sensor nodes drain unevenly and data collection is slow.",
    implementation: [
      "Divisive hierarchical clustering with K-means++ to balance node load",
      "Multi-UAV routing as an MTSP, solved with metaheuristics",
      "Optimizes for energy, latency and collection efficiency",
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
      "Real-vs-fake audio detection with Wav2Vec2 and MFCC features.",
    problem:
      "Synthetic speech is hard to tell apart from real recordings.",
    implementation: [
      "Wav2Vec2 embeddings combined with MFCC features",
      "Data balancing and augmentation with torchaudio",
      "PyTorch training pipeline for binary classification",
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
      "Targeted FGSM/PGD attacks on ResNet18, and adversarial training to defend.",
    problem:
      "Tiny perturbations can force a classifier to a chosen wrong label.",
    implementation: [
      "Targeted FGSM and PGD attacks across perturbation budgets",
      "Adversarial training with label smoothing and augmentation",
      "GPU pipeline with logging and checkpoints",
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
      "Research assistant: arXiv retrieval, semantic search and LLM insights.",
    problem:
      "Finding and digesting relevant papers is slow.",
    implementation: [
      "arXiv retrieval and PyMuPDF text extraction",
      "Sentence-BERT + FAISS search, Neo4j paper graph",
      "Groq LLM via LangChain, Streamlit UI",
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
  { category: "Quant & Risk", items: ["Risk Management", "HFT", "Post-Trade Analytics", "Reconciliation", "Market Microstructure"] },
  { category: "Machine Learning", items: ["PyTorch", "Wav2Vec2", "ResNet18", "FGSM", "PGD", "Sentence-BERT", "K-means++", "Metaheuristics"] },
  { category: "LLMs & Data", items: ["LangChain", "Groq", "FAISS", "Neo4j", "MySQL", "ETL", "Web Scraping", "FastAPI"] },
  { category: "Languages & Tools", items: ["Python", "C++", "C", "SQL", "MATLAB", "Git", "Linux", "Streamlit"] },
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
    description: "Global and Indian markets in one pre-market dashboard.",
    features: [
      "Global indices, FII/DII flows, sectors",
      "Nifty 50 technicals and pivots",
      "Commodities, crypto and FX",
      "AI morning summary + CSV reports",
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
    description: "Everything happening in AI — research, models, tools and open source.",
    features: [
      "News and breaking updates",
      "Papers and model releases",
      "Trending tools and repos",
      "AI-powered search with sources",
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
    description: "Private-company profiles, funding and valuation research in one workspace.",
    features: [
      "Company profiles and funding history",
      "Valuation research and estimates",
      "Due-diligence briefs",
      "Credit risk analytics (in development)",
    ],
    focus: ["Financial Intelligence", "Company Research", "Valuation Analytics"],
    image: "/products/amey-ai-labs.jpg",
  },
];
