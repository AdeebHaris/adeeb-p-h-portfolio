export type ProjectCategory = 'AI & ML' | 'Full-Stack' | 'Research';

export interface MetricItem {
  value: string;
  title: string;
  context: string;
  tag: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  categories: ProjectCategory[];
  tech: string[];
  highlight?: string;
  statusNote?: string;
  githubUrl?: string;
  liveUrl?: string;
  accent: 'terracotta' | 'forest' | 'cobalt' | 'amber' | 'plum' | 'slate';
}

export interface CompactRepoItem {
  name: string;
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  type: 'Industry' | 'Research';
  highlights: string[];
  tech: string[];
  certificateUrl?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
  focus: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
}

export const PROFILE = {
  name: 'Adeeb P H',
  monogram: 'A.',
  tagline: 'M.Tech AI Graduate & Full-Stack Software Engineer',
  headline: 'Building intelligent systems & crisp full-stack software.',
  summary:
    'I combine machine learning, retrieval-augmented generation, and graph neural networks with modern React, Angular, and FastAPI engineering to turn complex problems into fast, reliable products.',
  email: 'adeebharis@gmail.com',
  phone: '+91 9562086780',
  phoneRaw: '9562086780',
  github: 'https://github.com/AdeebHaris',
  linkedin: 'https://www.linkedin.com/in/adeeb-p-h',
  resumePath: '/ADEEB_P_H__ResumeF.pdf',
  resumeAiUrl: '/ADEEB_P_H__Resume1.pdf',
  resumeFullStackUrl: '/ADEEB_P_H__ResumeF.pdf',
  location: 'Kerala, India',
  availability: 'Open to AI / ML & Full-Stack Roles',
};

export const HERO_METRICS: MetricItem[] = [
  {
    value: '9.07 / 10',
    title: 'M.Tech AI Academic Standing',
    context: 'Current CGPA at APJ Abdul Kalam Technological University (following 8.28 CGPA in M.Sc Computer Science).',
    tag: 'Academics',
  },
  {
    value: '3 Roles',
    title: 'Industry & Research Internships',
    context: 'Netstratum Technologies Pvt Ltd, Luminar Technolab, and graph ML research at NIT Calicut.',
    tag: 'Experience',
  },
  {
    value: '92.1%',
    title: 'DGA Botnet Detection Accuracy',
    context: 'Achieved using a semi-supervised Hybrid Transformer–CNN model trained on labeled and unlabeled domains.',
    tag: 'Cybersecurity ML',
  },
  {
    value: '87.17%',
    title: 'NP-Hard GNN Approximation',
    context: 'Initial exploration at NIT Calicut approximating Minimum Dominating Sets on chordal graphs via GCNs.',
    tag: 'Graph Research',
  },
  {
    value: '22+',
    title: 'Public GitHub Repositories',
    context: 'Full-stack TypeScript, React, Angular, and Python/FastAPI applications maintained on GitHub.',
    tag: 'Open Source',
  },
  {
    value: '6 Live',
    title: 'Production Web Deployments',
    context: 'End-to-end applications shipped to Vercel & Render featuring SSE streaming, Auth0/JWT, and PostgreSQL.',
    tag: 'Full-Stack',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cravekart',
    title: 'CraveKart',
    subtitle: 'Intelligent Food Discovery & Ordering Platform',
    description:
      'Architected and deployed a full-stack food discovery and ordering platform across 47 REST/SSE endpoints, 10 PostgreSQL tables, and 4 RBAC roles. Engineered real-time order synchronization via Server-Sent Events (25s keep-alive), dual-token JWT + database session auth (15m/7d), Google Maps integration, and Groq AI (openai/gpt-oss-120b) natural-language search with regex fallbacks.',
    categories: ['Full-Stack', 'AI & ML'],
    tech: [
      'React 19',
      'TypeScript',
      'Express 5',
      'PostgreSQL',
      'Redux Toolkit',
      'Auth0 & JWT',
      'Google Maps',
      'Groq AI',
    ],
    highlight: '47 APIs · 10 DB Tables · SSE · Groq AI',
    githubUrl: 'https://github.com/AdeebHaris/cravekart',
    liveUrl: 'https://cravekart-tau.vercel.app',
    accent: 'terracotta',
  },
  {
    id: 'libris',
    title: 'Libris',
    subtitle: 'AI-Powered Book Tracker & Reading Companion',
    description:
      'Architected and deployed a personal library and AI reading companion with Angular 22 (9 routes, 1.49 MB initial bundle) on Vercel and FastAPI (19 REST endpoints, 4 PostgreSQL tables / 36 columns) on Render + Supabase. Integrated an in-browser pdfjs-dist PDF reader with page bookmarks, Chart.js session analytics, OpenLibrary discovery, and Groq AI passage simplification.',
    categories: ['Full-Stack', 'AI & ML'],
    tech: ['Angular 22', 'TypeScript', 'FastAPI', 'Python', 'PostgreSQL', 'Tailwind CSS v4'],
    highlight: '19 APIs · 4 DB Tables · Angular 22 · Groq AI',
    githubUrl: 'https://github.com/AdeebHaris/libris',
    liveUrl: 'https://libris-booktracker.vercel.app',
    accent: 'plum',
  },
  {
    id: 'finbase-rag',
    title: 'FinBase RAG Assistant',
    subtitle: 'Grounded Financial Customer Support Chatbot',
    description:
      'Citation-backed RAG assistant indexing 6 FinBase policy PDFs (183 chunks) via hybrid ChromaDB ONNX (all-MiniLM-L6-v2) + BM25 RRF retrieval. Features section/table expansion, metadata-only citations, safe abstention, dual-provider LLM fallback (Gemini / Groq), and a 30-question evaluation suite running within 293 MB RSS on Render.',
    categories: ['AI & ML', 'Full-Stack'],
    tech: [
      'Python',
      'FastAPI',
      'ChromaDB',
      'ONNX',
      'BM25',
      'Gemini & Groq',
      'React 19',
      'Pytest',
    ],
    highlight: 'Live on Render · 1.00 Tuning / 0.93 Held-Out R@4',
    githubUrl: 'https://github.com/AdeebHaris/finbase-customer-support-assistant',
    liveUrl: 'https://finbase-customer-support-assistant-gfwb.onrender.com',
    accent: 'forest',
  },
  {
    id: 'nyayapredict',
    title: 'NyayaPredict',
    subtitle: 'Legal Precedent Retrieval & RAG Intelligence System',
    description:
      'Built an Indian legal decision-support platform combining a 56,106-judgment FAISS + nomic-embed-text-v1.5 RAG pipeline with real-time Groq LLM streaming (6 REST/streaming endpoints), InLegalBERT (417.67 MB) outcome classification, and 11-court-tier duration/fee estimation. Dual-mode FastAPI backend scales from full PyTorch/FAISS locally to 512 MB cloud hosting (~130 kB gzipped React 19 UI).',
    categories: ['AI & ML', 'Full-Stack'],
    tech: [
      'Python',
      'FastAPI',
      'React 19',
      'FAISS',
      'InLegalBERT',
      'Groq LLM',
      'SSE',
      'Tailwind CSS',
    ],
    highlight: '56,106 FAISS Docs · Streaming RAG · 6 APIs',
    githubUrl: 'https://github.com/AdeebHaris/nyayapredict',
    liveUrl: 'https://nyayapredict-alpha.vercel.app',
    accent: 'cobalt',
  },
  {
    id: 'cm-kerala-grievance',
    title: 'Public Grievance Redressal Portal',
    subtitle: 'AI-Assisted Civic Triage & Workflow Platform',
    description:
      'Built an AI-assisted civic grievance portal using React 19, TypeScript, FastAPI, and PostgreSQL 18 across 25 REST endpoints, 8 relational tables, and 3 RBAC roles. Integrated Groq (openai/gpt-oss-120b) with a 3-tier fallback pipeline and hybrid Jaccard + LLM duplicate detection to automate triage across 14 districts and 10 departments with AI-locked prioritization.',
    categories: ['Full-Stack', 'AI & ML'],
    tech: ['React 19', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Groq AI', 'Alembic', 'Tailwind CSS'],
    highlight: '25 APIs · 8 Tables · Groq AI · FastAPI',
    githubUrl: 'https://github.com/AdeebHaris/cm_kerala_grievance',
    liveUrl: 'https://cm-kerala-grievance.vercel.app',
    accent: 'forest',
  },
  {
    id: 'gnn-mds-nitc',
    title: 'GNN for Minimum Dominating Set',
    subtitle: 'Exploratory Research on Chordal Graphs · NIT Calicut',
    description:
      'Tackled a largely unexplored combinatorial optimization problem using Graph Convolutional Networks to approximate NP-hard Minimum Dominating Sets on chordal graphs. Engineered topological node features (clustering coefficients, maximal cliques, triangle density, 2-hop metrics) for message-passing layers.',
    categories: ['AI & ML', 'Research'],
    tech: ['PyTorch', 'GCN', 'Graph Theory', 'NetworkX', 'Python'],
    highlight: '87.17% Approximation Accuracy',
    statusNote: 'Initial research exploration (constrained by internship duration)',
    accent: 'slate',
  },
  {
    id: 'plant-disease-agentic',
    title: 'AgriAgent — Plant Disease Advisor',
    subtitle: 'Multimodal Cross-Attention & Autonomous Agentic System',
    description:
      'Built a multimodal tomato disease diagnosis platform combining a bidirectional cross-attention CLIP ViT-B/32 classifier (95.00% test accuracy, 97.33% augmented accuracy across 4 classes) with a Groq LLaMA 3.3 70B ReAct agent (5 tools) across 4 FastAPI endpoints. Implemented ViT Grad-Rollout heatmaps, LIME attributions, HSV/GrabCut background removal, 1–5 severity tracking, and mBART-50 + gTTS Malayalam voice localization.',
    categories: ['AI & ML', 'Research'],
    tech: ['PyTorch', 'CLIP ViT-B/32', 'LLaMA 3.3 70B', 'Grad-Rollout & LIME', 'mBART-50', 'FastAPI', 'OpenCV'],
    highlight: '95.0% Test Acc · 97.3% Aug Acc · XAI',
    accent: 'forest',
  },
  {
    id: 'face-sketch-siamese',
    title: 'Forensic Face Sketch Matcher',
    subtitle: 'Cross-Modal Identification via Siamese Neural Network',
    description:
      'Deep metric learning pipeline using a Siamese Network to compare hand-drawn forensic face sketches against real photographic mugshots, improving suspect identification in criminal investigations.',
    categories: ['AI & ML', 'Research'],
    tech: ['PyTorch', 'Siamese Network', 'Computer Vision', 'Metric Learning', 'Python'],
    highlight: 'Cross-Modal Metric Learning',
    accent: 'cobalt',
  },
  {
    id: 'botnet-dga',
    title: 'Botnet DGA Classifier',
    subtitle: 'Hybrid Transformer–CNN with Semi-Supervised Learning',
    description:
      'Designed a hybrid Transformer–CNN architecture with hybrid embeddings to classify DGA-generated botnet domains. Applied semi-supervised learning over unlabeled domain traffic to boost real-world cybersecurity robustness.',
    categories: ['AI & ML', 'Research'],
    tech: ['PyTorch', 'Transformers', 'CNN', 'Semi-Supervised Learning', 'Python'],
    highlight: '92.1% Classification Accuracy',
    accent: 'amber',
  },
];

export interface ClientWorkItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  status: string;
  liveUrl?: string;
}

export const CLIENT_WORKS: ClientWorkItem[] = [
  {
    id: 'ghungroo-by-lakshmi',
    title: 'Ghungroo by Lakshmi',
    subtitle: 'E-Commerce Storefront & Admin',
    description:
      'Custom e-commerce storefront and administrative management portal built for an independent retail brand.',
    status: 'Nearing Launch',
  },
  {
    id: 'soul-by-reshma',
    title: 'Soul by Reshma',
    subtitle: 'Boutique E-Commerce Platform',
    description:
      'Bespoke online storefront and shopping experience engineered for an independent fashion boutique.',
    status: 'Nearing Launch',
  },
];

export const MORE_GITHUB_PROJECTS: CompactRepoItem[] = [
  {
    name: 'iLovePDF Clone',
    description: 'Clean, responsive document utility suite built with React & Vite.',
    tech: ['React', 'JavaScript', 'Vite'],
    githubUrl: 'https://github.com/AdeebHaris/iLovePDF_Clone',
    liveUrl: 'https://i-love-pdf-clone.vercel.app',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Software Developer Intern',
    organization: 'Netstratum Technologies Pvt Ltd',
    period: '05/2026 – 08/2026',
    type: 'Industry',
    certificateUrl: '/NETSTRATUM_Internship Certificate_Adeeb P H.pdf',
    highlights: [
      'Architected CraveKart, a full-stack food ordering platform using React 19, TypeScript, Node.js, Express, and PostgreSQL.',
      'Implemented real-time order tracking powered by Server-Sent Events (SSE) and interactive Google Maps integration.',
      'Built secure JWT & Auth0 authentication, centralized Redux Toolkit state management, and responsive Tailwind CSS interfaces.',
    ],
    tech: ['React 19', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'SSE', 'Auth0', 'Redux Toolkit'],
  },
  {
    role: 'Research Intern',
    organization: 'NIT Calicut',
    period: '04/2025 – 06/2025',
    type: 'Research',
    certificateUrl: '/NIT_SIP691.pdf',
    highlights: [
      'Explored an almost untouched research area: applying Graph Convolutional Networks (GCN) to approximate the NP-hard Minimum Dominating Set problem on chordal graphs, reaching 87.17% accuracy in initial experiments before internship time limits.',
      'Engineered topological graph features—clustering coefficients, maximal clique counts, triangle density, and 2-hop neighborhood metrics—for expressive message-passing node embeddings.',
    ],
    tech: ['PyTorch', 'Graph Neural Networks', 'Python', 'NetworkX', 'Chordal Graphs'],
  },
  {
    role: 'Full Stack Developer Intern',
    organization: 'Luminar Technolab',
    period: '04/2023 – 11/2023',
    type: 'Industry',
    certificateUrl: '/LUMINAR.PDF',
    highlights: [
      'Developed responsive MERN & MEAN stack web applications using React and Angular paired with Node.js & Express backends.',
      'Built RESTful APIs, authentication flows, and database-backed CRUD interfaces across multiple full-stack projects.',
    ],
    tech: ['React', 'Angular', 'Node.js', 'Express', 'MongoDB', 'JavaScript'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Technology (M.Tech) in Artificial Intelligence',
    institution: 'APJ Abdul Kalam Technological University',
    period: '07/2024 – Present',
    cgpa: '9.07',
    focus: 'Deep Learning, Graph Neural Networks, RAG & Agentic AI Systems',
  },
  {
    degree: 'Master of Science (M.Sc) in Computer Science',
    institution: 'University of Calicut',
    period: '06/2021 – 06/2023',
    cgpa: '8.28',
    focus: 'Algorithms, Machine Learning, Databases & Software Engineering',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'AI, ML & Retrieval',
    description: 'Deep learning architectures, vector search, and agentic LLM workflows',
    skills: [
      'PyTorch',
      'Graph Neural Networks (GNN)',
      'FAISS Vector Search',
      'RAG & Sentence-Transformers',
      'Groq LLM API',
      'Explainable AI (XAI)',
      'Siamese Networks',
      'Transformers & CNNs',
    ],
  },
  {
    title: 'Frontend Engineering',
    description: 'Type-safe, responsive, high-craft user interfaces',
    skills: [
      'React 19',
      'Angular',
      'TypeScript',
      'JavaScript (ES6+)',
      'Redux Toolkit',
      'Tailwind CSS',
      'Vite',
      'HTML5 / CSS3',
    ],
  },
  {
    title: 'Backend & Databases',
    description: 'Scalable APIs, real-time streaming, and relational/NoSQL data',
    skills: [
      'FastAPI',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'MongoDB',
      'Server-Sent Events (SSE)',
      'JWT & Auth0',
      'REST APIs',
    ],
  },
  {
    title: 'Core Languages & CS',
    description: 'Strong algorithmic foundation and systems thinking',
    skills: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C', 'Graph Algorithms', 'Git & GitHub'],
  },
];
