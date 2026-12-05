// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update
//  the site — no need to touch any component.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Aryan Dandwekar",
  firstName: "Aryan",
  initials: "AD",
  title: "AI Engineer",
  location: "San José, CA",
  email: "aryan.dandwekar2@gmail.com",
  photo: "/images/aryan.webp",
  // Put a resume PDF (without phone number / GPA) at public/resume.pdf and set this to "/resume.pdf".
  resumeUrl: "/Aryan_Dandwekar_Resume.pdf",
  roles: [
    "AI Engineer",
    "Machine Learning Engineer",
    "Audio ML Engineer",
    "Generative AI Builder",
    "Software Engineer",
    "Multi-Agent RAG Developer",
    "Computer Vision Engineer",
    "Reinforcement Learning Engineer",
  ],
  headline:
    "I build AI that sees, listens, reasons and learns: Real-Time Voice Cloning & Computer Vision, Diffusion-Based Audio Generation, Multi-Agent RAG and Reinforcement Learning Agents.",
  subline:
    "MS in Artificial Intelligence @ SJSU · ML Audio Intern @ Syntiant · Hackathon winner · Published researcher",
  bio: [
    "I'm Aryan, an AI Engineer pursuing my Master's in Artificial Intelligence at San José State University (since August 2025). I like taking ideas from a research paper to something people can actually use.",
    "Most recently I was a Machine Learning Audio Intern at Syntiant, where I built a U-Net diffusion and BigVGAN pipeline that generates synthetic audio for low-resource event detection. I also led the team that won the Google AI Studio Track at the Berkeley × Google DeepMind Hackathon with Deposit Shield.",
    "My work spans LLMs and multi-agent RAG, speech and audio generation, real-time computer vision and reinforcement learning. I care about systems that are fast, grounded and explainable.",
  ],
  stats: [
    { value: "3", label: "Industry Experience" },
    { value: "1", label: "Hackathon win" },
    { value: "1", label: "Published paper" },
  ],
};

export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/aryandandwekar/", icon: "linkedin", color: "#0A66C2" },
  { name: "GitHub", href: "https://github.com/Aryannn97", icon: "github", color: "#E5E7EB" },
  { name: "Instagram", href: "https://www.instagram.com/aaryaaannnnn", icon: "instagram", color: "#E1306C" },
  { name: "Email", href: "mailto:aryan.dandwekar2@gmail.com", icon: "mail", color: "#22D3EE" },
] as const;

export const hackathon = {
  title: "Winner, Google AI Studio Track",
  event: "UC Berkeley × Google DeepMind Hackathon: Build. Ship. Pitch. Win.",
  // TODO: confirm the year
  date: "Sep 27, 2026",
  place: "UC Berkeley",
  role: "Team Lead",
  project: "Deposit Shield",
  link: "https://deposit-shield.ai.studio/",
  team: ["Aryan Manish Dandwekar", "Ronak Patel", "Akshay Kumar", "Uday Patel"],
  prize: "Google Cloud Platform credits to keep building",
  summary:
    "Led a 4-person team that took an idea to a winning, live product under a tight hackathon deadline. Deposit Shield uses Gemini to protect tenants' security deposits with AI-documented, timestamped evidence.",
};

export type Experience = {
  company: string;
  role: string;
  logo: string;
  logoStyle?: "contain" | "globalstep";
  location: string;
  start: string;
  end: string;
  kind?: "Internship" | "Full-time";
  summary: string;
  points: string[];
  metrics?: { value: string; label: string }[];
  tags: string[];
  accent: string;
};

export const experience: Experience[] = [
  {
    company: "Syntiant Corp.",
    role: "Machine Learning Audio Intern",
    logo: "/logos/syntiant.png",
    location: "Redwood City, CA",
    start: "Jun 2026",
    end: "Aug 2026",
    kind: "Internship",
    summary:
      "Generative audio to fix a data problem: synthesizing realistic turkey-gobble audio to grow a ~2K-recording dataset for an on-device Audio Event Detection model.",
    points: [
      "Benchmarked EcoGen, Perch 2.0 and AudioLDM as baselines, reproducing their training and inference pipelines on a low-resource dataset. Their limits motivated a custom model.",
      "Built an end-to-end generation pipeline: a U-Net diffusion model paired with the BigVGAN neural vocoder, plus waveform and mel-spectrogram preprocessing.",
      "Designed synthetic augmentation pipelines with Librosa feature extraction and hyperparameter tuning to improve synthesis quality.",
    ],
    metrics: [
      { value: "~2K", label: "real recordings expanded" },
      { value: "3", label: "baselines benchmarked" },
    ],
    tags: ["Diffusion", "U-Net", "BigVGAN", "AudioLDM", "Perch 2.0", "Librosa", "PyTorch"],
    accent: "#22D3EE",
  },
  {
    company: "Evoastra Ventures",
    role: "Data Scientist Intern",
    logo: "/logos/evoastra.png",
    location: "Remote",
    start: "Jun 2024",
    end: "Oct 2024",
    kind: "Internship",
    summary:
      "Predictive modeling on high-dimensional biological data, end to end from scraping to production-ready pipelines.",
    points: [
      "Engineered predictive modeling pipelines with PyTorch, TensorFlow and scikit-learn, improving classification accuracy by 18%.",
      "Architected reusable data workflows covering scraping, normalization and imbalance handling, cutting preprocessing time by 35%.",
      "Ran exploratory and statistical analysis to validate model assumptions and make results interpretable.",
    ],
    metrics: [
      { value: "+18%", label: "classification accuracy" },
      { value: "−35%", label: "preprocessing time" },
    ],
    tags: ["PyTorch", "TensorFlow", "scikit-learn", "Pandas", "Feature engineering"],
    accent: "#8B5CF6",
  },
  {
    company: "GlobalStep",
    role: "QA Test Engineer (Game Tester)",
    logo: "/logos/globalstep-og.png",
    logoStyle: "globalstep",
    location: "Pune, India",
    start: "Oct 2024",
    end: "Jan 2025",
    kind: "Full-time",
    summary:
      "My first job: breaking games across platforms so players never have to. It taught me to think in edge cases.",
    points: [
      "Evaluated complex gaming systems across platforms with structured test strategies, improving defect detection efficiency by 25%.",
      "Tracked and documented defects in Jira and TestRail with clear repro steps, cutting issue turnaround by 30%.",
    ],
    metrics: [
      { value: "+25%", label: "defect detection" },
      { value: "−30%", label: "resolution time" },
    ],
    tags: ["Game QA", "Jira", "TestRail", "Agile"],
    accent: "#1E6BB8",
  },
  {
    company: "Adobe",
    role: "Adobe Student Ambassador @ SJSU",
    logo: "/logos/adobe.png",
    location: "San José, CA",
    start: "Nov 2025",
    end: "May 2027",
    summary:
      "Bringing Adobe Creative Cloud and AI-powered creative workflows to SJSU students.",
    points: [
      "Led campus workshops and demos of AI-powered creative workflows, driving a 40% increase in student adoption.",
      "Relayed student product feedback to Adobe teams, feeding data-driven, user-centric improvements.",
      "Ran outreach that promotes responsible AI use in content creation and marketing.",
    ],
    metrics: [{ value: "+40%", label: "student adoption" }],
    tags: ["Generative AI", "Workshops", "Community", "Creative Cloud"],
    accent: "#FF0000",
  },
];

export const leadership = [
  {
    org: "AI & ML Club @ SJSU",
    role: "Social Media Manager & Content Creator Lead",
    logo: "/logos/sjsu.png",
    summary:
      "Run the club's presence across Instagram, LinkedIn and YouTube. I lead reels, promo videos, graphics, photography and event coverage, and plan campaigns for AI/ML workshops and technical sessions.",
    tags: ["Canva", "Premiere Pro", "Adobe Express", "CapCut", "Content strategy"],
  },
];

export type Project = {
  id: "voice" | "medagent" | "safety" | "alive" | "nids" | "deposit";
  title: string;
  tagline: string;
  /** One sentence for readers without a coding background. */
  plain: string;
  description: string;
  highlights: string[];
  metrics: { value: string; label: string }[];
  tags: string[];
  badge?: string;
  link?: string;
  repo?: string;
  accent: string;
};

export const projects: Project[] = [
  {
    id: "voice",
    title: "Real-Time Voice Cloning",
    tagline: "Real-time voice cloning from a 10-second sample",
    badge: "📄 Published",
    plain: "Record about 10 seconds of someone talking, type any sentence, and the AI says it back in their voice, almost instantly.",
    description:
      "A speaker encoder, Tacotron2 synthesizer and WaveRNN vocoder working together to clone a voice from about 10 seconds of reference speech, in real time. Published in IRJIET (Oct 2023).",
    highlights: [
      "GE2E speaker embeddings trained on LibriSpeech and VoxCeleb",
      "Optimized WaveRNN inference latency by ~30% without losing fidelity",
      "Evaluated with PESQ and MOS on unseen speakers",
    ],
    metrics: [
      { value: "~30%", label: "faster vocoder" },
      { value: "10s", label: "voice sample" },
    ],
    tags: ["PyTorch", "Tacotron2", "WaveRNN", "Librosa", "TTS"],
    accent: "#22D3EE",
  },
  {
    id: "medagent",
    title: "MedAgent RAG",
    tagline: "Multi-agent RAG for clinical intelligence",
    plain: "Like a team of AI assistants for doctors: one rewrites the question, one searches medical guidelines and past patient cases, one double-checks the sources, and one writes an answer where every claim is backed by a citation.",
    description:
      "A multi-agent LLM system that rewrites queries, runs hybrid vector retrieval and corrective filtering, then answers with every claim tied to a source. Built on a dual-memory knowledge base: semantic memory plus episodic patient cases from PMC-Patients.",
    highlights: [
      "Query Rewriter → Hybrid Retriever → Critic (CRAG) → Doctor agent",
      "Dual memory (semantic guidelines + episodic PMC-Patients cases) grounded in ExpRAG and CRAG",
      "Live trace of every agent step for per-claim auditability",
    ],
    metrics: [
      { value: "−40%", label: "hallucinations" },
      { value: "100%", label: "citation-grounded" },
      { value: "<5s", label: "latency" },
    ],
    tags: ["LLMs", "LangChain", "Hugging Face", "RAG", "Multi-agent"],
    accent: "#8B5CF6",
  },
  {
    id: "safety",
    title: "Construction Safety Detection",
    tagline: "Real-time PPE compliance with YOLOv8",
    plain: "A smart camera for construction sites that spots every worker and instantly flags anyone missing a helmet, safety vest or mask.",
    description:
      "Fine-tuned YOLOv8 to detect people, helmets, vests and masks across 10 construction-site classes, then wrapped it in a production FastAPI backend with async multi-camera input, a live MJPEG stream, WebSocket counts and an auditable violation log.",
    highlights: [
      "Detects person, helmet, vest and mask, and flags missing PPE per worker",
      "Webcam, RTSP and video-file sources, with a live MJPEG stream + WebSocket counts",
      "Dockerized prod/dev stacks, SQLite/PostgreSQL logs and a GitHub Actions + pytest CI pipeline",
    ],
    metrics: [
      { value: "10", label: "PPE classes" },
      { value: "Live", label: "multi-camera" },
    ],
    tags: ["YOLOv8", "OpenCV", "FastAPI", "Docker", "PostgreSQL", "CI/CD"],
    accent: "#F97316",
  },
  {
    id: "alive",
    title: "ALIVE",
    tagline: "Adaptive Life in Virtual Environments",
    plain: "A virtual world where small communities teach themselves to survive: the AI learns by trial and error when to gather food, chop wood or invent fire.",
    description:
      "A reinforcement learning simulation where virtual communities learn survival and technology strategies. A masked recurrent PPO agent decides each turn whether to gather food, wood or stone, research technologies like Fire, Cooking, Basic Tools and Storage, or conserve, in stable and scarcity worlds.",
    highlights: [
      "Masked recurrent PPO learner benchmarked against random and rule-based baselines",
      "Built population dynamics: births, natural deaths, starvation and labour-scaled gathering",
      "Game-style isometric viewer with manual/AI control, replays and CSV/JSON export",
    ],
    metrics: [
      { value: "PPO", label: "recurrent + masked" },
      { value: "4", label: "technologies to discover" },
      { value: "2", label: "world types" },
    ],
    tags: ["Reinforcement Learning", "PPO", "PyTorch", "Simulation", "Python"],
    accent: "#84CC16",
  },
  {
    id: "nids",
    title: "Network Intrusion Detection",
    tagline: "Classifying 11 attack types from NetFlow traffic",
    plain: "A security guard for computer networks that watches traffic and recognizes 11 kinds of cyberattacks, while almost never raising a false alarm.",
    description:
      "A supervised ML pipeline on NF-UNSW-NB15-v3 that separates benign traffic from 11 attack categories, with careful leakage removal, correlation pruning and class balancing.",
    highlights: [
      "Compared Logistic Regression, KNN and Random Forest with 5-fold CV",
      "Evaluated with Precision, Recall, F1, Detection Rate and MCC",
      "Random Forest handled high-dimensional, non-linear traffic best",
    ],
    metrics: [
      { value: "97.74%", label: "accuracy" },
      { value: "97.73%", label: "F1-score" },
      { value: "0.20%", label: "false alarms" },
    ],
    tags: ["scikit-learn", "Random Forest", "Cybersecurity", "NetFlow"],
    accent: "#10B981",
  },
  {
    id: "deposit",
    title: "Deposit Shield",
    tagline: "AI evidence that protects your rental deposit",
    badge: "🏆 Hackathon winner",
    plain: "Film your apartment with your phone when you move in, and the AI records every scratch and stain so your landlord can't blame you for them when you move out.",
    description:
      "Film your apartment in 30 seconds. Gemini documents every scratch, stain and crack, timestamps and tags it by room, and logs repair costs. At move-out it proves what was already there and drafts your dispute letter.",
    highlights: [
      "Won the Google AI Studio Track at the Berkeley × Google DeepMind Hackathon",
      "Multimodal video understanding with Gemini: damage detection, room tagging, cost estimates",
      "Led a team of 4 from idea to a live product under a tight deadline",
    ],
    metrics: [
      { value: "30s", label: "walkthrough" },
      { value: "1st", label: "AI Studio Track" },
    ],
    tags: ["Gemini", "Google AI Studio", "Multimodal", "Video AI"],
    link: "https://deposit-shield.ai.studio/",
    accent: "#F59E0B",
  },
];

export const achievements = [
  {
    icon: "trophy",
    title: "Hackathon Winner: Google AI Studio Track",
    org: "UC Berkeley × Google DeepMind Hackathon",
    date: hackathon.date,
    text: "Team lead for Deposit Shield. We won the track plus GCP credits to keep building.",
    link: hackathon.link,
    linkLabel: "Try Deposit Shield",
  },
  {
    icon: "paper",
    title: "Published: Real Time Voice Cloning System",
    org: "International Research Journal of Innovation in Engineering and Technology (IRJIET)",
    date: "Oct 2023",
    text: "Peer-reviewed paper on real-time voice cloning. Manuscript ID IRJIET10038.",
    link: "https://irjiet.com/article/Real-Time-Voice-Cloning-System/1864",
    linkLabel: "Read the paper",
  },
  {
    icon: "star",
    title: "Adobe Student Ambassador",
    org: "Adobe · San José State University",
    date: "Nov 2025 – May 2027",
    text: "Selected to represent Adobe on campus. Grew student adoption of Creative Cloud by 40%.",
  },
];

export const education = [
  {
    school: "San José State University",
    degree: "Master of Science, Artificial Intelligence",
    logo: "/logos/sjsu.png",
    location: "San José, CA",
    start: "Aug 2025",
    end: "May 2027",
    coursework: ["Artificial Intelligence", "Machine Learning", "Deep Learning", "NLP", "Reinforcement Learning", "AI Threat Intelligence", "Intelligent Autonomous Systems", "Mathematics for AI"],
  },
  {
    school: "Smt. Indira Gandhi College of Engineering",
    degree: "B.E., Computer Science & Engineering (AI & ML)",
    logo: "/logos/sigce.png",
    location: "Navi Mumbai, India",
    start: "Jun 2020",
    end: "Aug 2024",
    coursework: ["AI", "Machine Learning", "Deep Learning", "Reinforcement Learning", "Statistics", "Data Structures", "AI for Healthcare", "Data Analytics & Visualization"],
  },
];

export const hobbies = [
  { icon: "compass", title: "Exploring new places", text: "Beaches, mountains, new cities, random streets: I'm always up for a trip.", color: "#22D3EE" },
  { icon: "anime", title: "Anime", text: "Big fan of a good story arc. Ask me for recommendations.", color: "#F472B6" },
  { icon: "music", title: "Music", text: "There's always something playing while I code.", color: "#8B5CF6" },
  { icon: "badminton", title: "Badminton", text: "My favorite way to reset after a long training run.", color: "#10B981" },
  { icon: "build", title: "Building things", text: "If I'm curious about something, I usually end up building it.", color: "#F59E0B" },
];

export const gallery = [
  { src: "/images/aryan-mountains.png", caption: "Somewhere in the mountains" },
  { src: "/images/aryan.webp", caption: "Bay Area walks" },
  { src: "/images/aryan-suit.png", caption: "Dressed up for the occasion" },
];
