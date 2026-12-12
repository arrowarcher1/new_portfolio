// Shared portfolio content.

export const LINKS = {
  github: 'https://github.com/arrowarcher1',
  linkedin: 'https://linkedin.com/in/andrew-v-o/',
  leetcode: 'https://leetcode.com/u/avanostrand',
  email: 'andrew@andrewvo.dev',
  resume: '/resume.pdf',
  site: 'https://andrewvo.dev',
}

export const FEATURED_PROJECTS = [
  {
    id: 'converge',
    title: 'Converge',
    tagline: 'Live AI negotiation — two agents, hidden reservations, on-chain settlement',
    description:
      'Real-time negotiation prototype where two Anthropic-powered agents exchange offers with private reservation prices. Streams both agent reasoning and public transcripts via SSE, detects deal/walk-away/deadlock terminal states, and computes the Zone of Possible Agreement with surplus analysis.',
    tech: ['TypeScript', 'Node.js', 'Hono', 'Anthropic Agent SDK', 'Viem', 'SSE', 'Zod'],
    achievements: [
      'Real-time SSE streaming of private agent thoughts and public transcripts',
      'Deterministic orchestrator with stagnation detection and 16-turn hard limit',
      'ZOPA / surplus visualization computed at conclusion',
      'Optional on-chain settlement on Base Sepolia with demo fallback',
    ],
    link: 'https://github.com/arrowarcher1/Converge',
    linkLabel: 'View on GitHub',
    image: '/images/converge-convo.webp',
    imageWidth: 1600,
    imageHeight: 1058,
    imageAlt: 'Converge UI showing two AI agents negotiating with live transcripts',
    color: '#ec4899',
  },
  {
    id: 'truth-trail',
    title: 'Truth Trail',
    tagline: 'Blockchain-based forensic evidence management',
    description:
      'Blockchain evidence management system providing immutable audit trails for forensic investigations — solving chain-of-custody vulnerabilities in traditional evidence tracking with a dual-layer SKALE + GCP AI architecture.',
    tech: ['Solidity', 'SKALE', 'GCP', 'Gemini AI', 'Vertex AI', 'React'],
    achievements: [
      'Dual-layer architecture: SKALE blockchain + GCP-hosted AI classification',
      'Reduced evidence verification time by 60% via smart contract automation',
      'Automated evidence categorization using Gemini / Vertex AI',
      'Cryptographic proof of authenticity for legal compliance',
    ],
    link: 'https://devpost.com/software/truth-trail',
    linkLabel: 'View on Devpost',
    image: '/images/truth-trail.webp',
    imageWidth: 1400,
    imageHeight: 952,
    imageAlt: 'Truth Trail forensic evidence dashboard with chain-of-custody trail',
    color: '#34d399',
  },
  {
    id: 'profpair',
    title: 'ProfPair',
    tagline: 'AI professor–student matching — Best Use of AI Award',
    description:
      'Won Best Use of AI Award at a university hackathon for an intelligent professor–student matching platform analyzing 10,000+ course reviews to connect students with compatible professors across two universities.',
    tech: ['AWS Comprehend', 'SageMaker', 'S3', 'Flask', 'Python'],
    achievements: [
      'Best Use of AI Award winner',
      'End-to-end ML pipeline on SageMaker with Comprehend sentiment analysis',
      'Scalable Flask API with S3-backed storage for 8,500+ students',
      'Multi-dimensional review processing for personalized recommendations',
    ],
    link: 'https://devpost.com/software/profpair',
    linkLabel: 'View on Devpost',
    image: '/images/profpair.webp',
    imageWidth: 1400,
    imageHeight: 736,
    imageAlt: 'ProfPair professor–student matching interface with review insights',
    color: '#22d3ee',
  },
]

export const ARCHIPELAGO_PROJECTS = [
  {
    id: 'lcrs',
    title: 'LCRS',
    tagline: 'ML lung cancer risk assessment — Best First-Year Solution',
    tech: ['Vertex AI', 'AutoML', 'Python'],
    link: null,
    color: '#fbbf24',
  },
  {
    id: 'asl',
    title: 'ASL for the Community',
    tagline: 'Real-time sign language translation — Best AWS Integration',
    tech: ['SageMaker', 'Polly', 'Python'],
    link: 'https://devpost.com/software/asl-for-the-community',
    color: '#8b5cf6',
  },
  {
    id: 'portfolio',
    title: 'This Portfolio',
    tagline: 'Portfolio designs built with React, Canvas, and Three.js',
    tech: ['Three.js', 'React Three Fiber', 'Vite'],
    link: 'https://andrewvo.dev',
    color: '#fb7185',
  },
]

export const EXPERIENCES = [
  {
    role: 'Software Engineer Intern',
    company: 'Vitu',
    id: 'vitu-role',
    period: 'Jun 2026 — Aug 2026',
    location: 'Agoura Hills, California · On-site',
    logo: '/images/logos/vitu.svg',
    tech: ['C#', '.NET', 'ASP.NET Core', 'immudb', 'Cryptography'],
    summary: 'Built a digital vehicle-title transfer backend with ASP.NET Core REST APIs and a tamper-evident custody ledger.',
    bullets: [
      'Bound transfer codes to verified users and expiration times, with validation-only access for auction houses',
      'Parallelized sentiment analysis of support threads and internal events, making the pipeline roughly 32× faster',
      'Integrated Dayforce employee search and organization charts into the company intranet',
    ],
    color: '#c7ff22',
  },
  {
    role: 'Capstone Software Engineer',
    company: 'Oracle',
    id: 'oracle-role',
    logo: '/images/logos/oracle.svg',
    period: 'Jan 2026 — Dec 2026',
    location: 'Capstone · Lehigh University',
    tech: ['Go', 'Solidity', 'TypeScript', 'Hardhat', 'DIDComm'],
    bullets: [
      'Implemented authorization capabilities chaincode in Go for Oracle Blockchain Platform — spec research, system design, and core operations for credential delegation and verification',
      'Built and deployed chaincode features: query functions, standardized response handling, input validation',
      'Developed a reusable cryptographic encoding package and ported chaincode to Solidity for EVM-compatible deployment',
    ],
    color: '#fbbf24',
  },
  {
    role: 'Software Engineer Intern',
    company: 'Vomar Products',
    id: 'vomar',
    logo: '/images/logos/vomar.svg',
    period: 'Dec 2025 — Jan 2026',
    location: 'Los Angeles, California · On-site',
    tech: ['Node.js', 'React', 'SQL Server', 'Socket.io', 'WebSockets'],
    bullets: [
      'Architected a full-stack production tracking platform for 50+ employees — 75% less time spent on job lookups with real-time WebSocket updates across 166+ concurrent jobs',
      'Engineered automated ERP integration syncing JobBOSS data every 5 minutes via RESTful API',
      'Deployed role-based JWT auth, eliminating 15+ hrs/week of version-conflict rework',
    ],
    color: '#22d3ee',
  },
  {
    role: 'Compiler Research Intern',
    company: 'Lehigh University',
    id: 'lehigh',
    logo: '/images/logos/lehigh.svg',
    period: 'May 2025 — Feb 2026',
    location: 'Bethlehem, Pennsylvania',
    tech: ['LLVM', 'C++', 'RDMA', 'NVM'],
    bullets: [
      'Developed Serenity compiler using LLVM-based optimizations for NVM and RDMA — 7× throughput over SSD, 60% storage cost reduction',
      'Designed developer-friendly API abstractions reducing RDMA implementation complexity from weeks to hours',
    ],
    color: '#8b5cf6',
  },
]

export const SKILL_CATEGORIES = [
  { label: 'Languages', items: ['JavaScript/TypeScript', 'Python', 'Java', 'C/C++', 'SQL', 'Solidity', 'Go'] },
  { label: 'Frontend', items: ['React', 'Three.js', 'HTML/CSS', 'Socket.io', 'Framer Motion'] },
  { label: 'Backend', items: ['Node.js', 'Express', 'Flask', 'JWT Auth', 'WebSocket'] },
  { label: 'Cloud & Data', items: ['AWS (S3, EC2, Lambda, SageMaker)', 'GCP (Vertex AI, Compute)', 'Docker', 'Kubernetes', 'Oracle DB'] },
  { label: 'Dev Tools', items: ['Git', 'Linux/Unix', 'Postman', 'LLVM', 'Maven', 'JUnit'] },
  { label: 'Specializations', items: ['Full-Stack Dev', 'ML / AI', 'System Design', 'Compiler Optimization', 'Blockchain', 'Real-Time Systems'] },
]
