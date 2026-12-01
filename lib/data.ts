export type NavItem = {
  label: string;
  href: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
  gradient: string;
  icon: "code" | "layout" | "server" | "brain" | "tools";
};

export type ExperienceItem = {
  organization: string;
  role: string;
  duration: string;
  status: string;
  description: string;
};

export type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  github: string;
  live: string;
  gradient: string;
  accent: string;
  monogram: string;
};

export type SocialLink = {
  id: "linkedin" | "github" | "instagram" | "x" | "email" | "phone";
  label: string;
  href: string;
  external: boolean;
};

export const personalInfo = {
  name: "ASHWIN",
  displayName: "Ashwin",
  degree: "B.E. Computer Science and Engineering",
  college: "Sathyabama Institute of Science and Technology",
  batch: "2025–2029",
  location: "Chennai, Tamil Nadu, India",
  email: "ashwinsk9841@gmail.com",
  phone: "9363499921"
};

export const profileImage = {
  src: "/images/ashwin-profile.jpeg",
  alt: "Ashwin, Computer Science and Engineering student at Sathyabama Institute of Science and Technology"
};

export const resume = {
  href: "/resume/Ashwin-Resume.pdf",
  download: "Ashwin_Resume.pdf"
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" }
];

export const heroRoles = [
  "AI Enthusiast",
  "Artificial Intelligence",
  "Machine Learning",
  "Generative AI",
  "Frontend Development"
];

export const heroContent = {
  kicker: "Available for opportunities",
  headline: "Exploring Artificial Intelligence, Machine Learning & Generative AI.",
  subtitle:
    "I'm a Computer Science and Engineering student passionate about exploring AI, Machine Learning, Generative AI and Frontend Development while building intelligent tools and AI-powered applications.",
  floatingLabel: "Building AI-powered experiences"
};

export const aboutText =
  "I'm a Computer Science and Engineering student at Sathyabama Institute of Science and Technology, passionate about Artificial Intelligence, Machine Learning and Generative AI. I enjoy exploring emerging technologies, learning new concepts and building AI-powered applications and intelligent tools. I'm also interested in frontend development and creating modern, interactive web experiences. Through internships, technical communities and personal projects, I continuously work on improving my technical knowledge and practical skills.";

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming",
    items: ["Python", "JavaScript"],
    gradient: "from-violet-400/70 via-fuchsia-300/30 to-transparent",
    icon: "code"
  },
  {
    title: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Responsive Web Design"
    ],
    gradient: "from-cyan-400/70 via-sky-300/30 to-transparent",
    icon: "layout"
  },
  {
    title: "Backend",
    items: ["FastAPI", "Node.js", "REST APIs"],
    gradient: "from-emerald-400/70 via-teal-300/30 to-transparent",
    icon: "server"
  },
  {
    title: "AI and Machine Learning",
    items: [
      "Artificial Intelligence",
      "Machine Learning",
      "Generative AI",
      "LLM API Integration",
      "AI Agents",
      "RAG",
      "Embeddings",
      "CSV and Data Analysis",
      "Anomaly Detection"
    ],
    gradient: "from-fuchsia-400/70 via-violet-300/30 to-transparent",
    icon: "brain"
  },
  {
    title: "Database and Tools",
    items: [
      "Supabase",
      "PostgreSQL",
      "Streamlit",
      "Vercel",
      "Render",
      "Git",
      "GitHub",
      "VS Code"
    ],
    gradient: "from-amber-400/70 via-orange-300/30 to-transparent",
    icon: "tools"
  }
];

export const experiences: ExperienceItem[] = [
  {
    organization: "Flyrank AI",
    role: "Machine Learning Intern",
    duration: "Currently working – approximately 2 months.",
    status: "Current",
    description:
      "Currently working as a Machine Learning Intern, gaining practical experience through machine learning tasks, workflows and project-based activities."
  },
  {
    organization: "Microsoft Student Club – Sathyabama",
    role: "Web Development & AI Domain Member",
    duration: "Currently working – approximately 2 months.",
    status: "Current",
    description:
      "Working in the Web Development and Artificial Intelligence domains, participating in technical activities and development initiatives."
  },
  {
    organization: "IEEE Madras Section – Student Branch",
    role: "AIML Student Chapter",
    duration: "August 2026 – October 2026",
    status: "Completed",
    description:
      "Participated in activities associated with the Artificial Intelligence and Machine Learning student chapter."
  }
];

export const projects: Project[] = [
  {
    title: "SENTRA AI",
    category: "AI System Intelligence & Security Platform",
    description:
      "An AI-powered system intelligence platform focused on security monitoring, system health, anomaly detection, risk analysis and AI investigation.",
    tags: [
      "Python",
      "FastAPI",
      "Machine Learning",
      "Anomaly Detection",
      "Streamlit",
      "PostgreSQL"
    ],
    github: "https://github.com/ashwinsk9841-bot/sentra-ai",
    live: "https://sentra-ai-uymj.vercel.app/",
    gradient:
      "bg-[radial-gradient(circle_at_18%_18%,rgba(139,92,246,0.42),transparent_40%),linear-gradient(135deg,#111827_0%,#312e81_55%,#0f172a_100%)]",
    accent: "from-violet-400 via-fuchsia-300 to-cyan-300",
    monogram: "SA"
  },
  {
    title: "NEXUS AI ENTERPRISE AGENT",
    category: "Multi-Agent AI Platform",
    description:
      "An enterprise-oriented multi-agent AI platform designed to analyze business performance, profit, loss and related business insights using multiple AI agents.",
    tags: ["Python", "FastAPI", "Multi-Agent Systems", "RAG", "LLM APIs", "Streamlit"],
    github: "https://github.com/ashwinsk9841-bot/nexus-ai-enterprise-agent",
    live: "https://nexus-ai-enterprise-agent.vercel.app/",
    gradient:
      "bg-[radial-gradient(circle_at_78%_22%,rgba(34,211,238,0.36),transparent_42%),linear-gradient(135deg,#0f172a_0%,#164e63_52%,#0b1120_100%)]",
    accent: "from-cyan-300 via-sky-300 to-violet-300",
    monogram: "NE"
  },
  {
    title: "CODE DOCTOR AI",
    category: "AI Repository Debugging Assistant",
    description:
      "An AI-powered repository analysis tool. Users provide a GitHub repository URL to inspect potential bugs and receive suggested fixes.",
    tags: ["Python", "Streamlit", "GitHub API", "LLM APIs", "FastAPI", "Git"],
    github: "https://github.com/ashwinsk9841-bot/code-doctor-ai",
    live: "https://code-repo-doctor-ai-ma2g4537j7fv6bbjzbk85e.streamlit.app/",
    gradient:
      "bg-[radial-gradient(circle_at_25%_75%,rgba(52,211,153,0.34),transparent_42%),linear-gradient(135deg,#0f172a_0%,#064e3b_52%,#0b1120_100%)]",
    accent: "from-emerald-300 via-teal-300 to-cyan-300",
    monogram: "CD"
  },
  {
    title: "JARVIS AI",
    category: "AI Data Analyst & CSV File Analyzer",
    description:
      "An AI-powered CSV file analyzer that helps users inspect datasets and generate useful data insights.",
    tags: ["Python", "Streamlit", "Pandas", "Machine Learning", "CSV Analysis", "LLM APIs"],
    github: "https://github.com/ashwinsk9841-bot/jarvis-ai-v2",
    live: "https://jarvis-ai-v2-vqg8amphhsfngjfnej7w6p.streamlit.app/",
    gradient:
      "bg-[radial-gradient(circle_at_72%_78%,rgba(251,191,36,0.34),transparent_42%),linear-gradient(135deg,#17120f_0%,#7c2d12_52%,#0b1120_100%)]",
    accent: "from-amber-300 via-orange-300 to-rose-300",
    monogram: "JA"
  },
  {
    title: "ANIME ARENA",
    category: "Anime Knowledge Quiz Game",
    description:
      "An anime knowledge quiz game where users can challenge friends or play against bots to test their anime knowledge.",
    tags: ["Python", "Streamlit", "Game Development", "Quiz System", "Multiplayer", "Bot Logic"],
    github: "https://github.com/ashwinsk9841-bot/anime-arena",
    live: "https://anime-arena-1v1-battle-ugxcr6plz2xvmunobctcb5.streamlit.app/",
    gradient:
      "bg-[radial-gradient(circle_at_50%_20%,rgba(244,114,182,0.36),transparent_42%),linear-gradient(135deg,#1f1029_0%,#831843_52%,#0b1120_100%)]",
    accent: "from-pink-300 via-fuchsia-300 to-violet-300",
    monogram: "AA"
  }
];

export const education = {
  degree: "Bachelor of Engineering (B.E.)",
  field: "Computer Science and Engineering",
  college: "Sathyabama Institute of Science and Technology",
  duration: "2025–2029",
  location: "Chennai, Tamil Nadu, India"
};

export const socialLinks: SocialLink[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ashwin-s-a84532388",
    external: true
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/ashwinsk9841-bot",
    external: true
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/butcherr_ashhh/",
    external: true
  },
  {
    id: "x",
    label: "X",
    href: "https://x.com/Ashwineymc",
    external: true
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:ashwinsk9841@gmail.com",
    external: false
  },
  {
    id: "phone",
    label: "Phone",
    href: "tel:9363499921",
    external: false
  }
];

export const footerContent = {
  name: "ASHWIN",
  tagline: "Building and exploring AI-powered applications and intelligent digital experiences.",
  location: "Chennai, Tamil Nadu, India",
  copyright: "© 2026 Ashwin. All Rights Reserved."
};
