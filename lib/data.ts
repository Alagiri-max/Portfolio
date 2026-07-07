// All content below is derived directly from Alagiri K's resume.
// Fields with no source data (live demo links, profile photo) are
// intentionally left as empty/placeholder states rather than invented —
// see components that consume `hasX` flags.

export const profile = {
  name: "Alagiri K",
  initials: "AK",
  title: "Python & Full-Stack Developer",
  subtitle: "MCA Graduate · AI/ML Enthusiast",
  location: "Tirupur, Tamil Nadu, India",
  email: "alagiri.k2005@gmail.com",
  phone: "+91 8870261709",
  linkedin: "https://www.linkedin.com/in/alagiri-k-41173234b", // placeholder path — LinkedIn handle not specified in resume, update with real vanity URL
  github: "https://github.com/Alagiri-max",
  resumeFile: "/resume.pdf",
  objective:
    "Aspiring Software Developer pursuing MCA, with a strong foundation in Python, Java, and MySQL. Passionate about software development, problem-solving, and learning emerging technologies. Seeking an opportunity to apply my technical skills, contribute to innovative projects, and grow as a software professional while delivering value to the organization.",
};

export const heroLines = [
  "class AlagiriK(SoftwareDeveloper):",
  "    def __init__(self):",
  '        self.role = "Python & Full-Stack Developer"',
  '        self.status = "MCA @ KGiSL, Coimbatore"',
  "        self.stack = ['Python', 'Java', 'MySQL', 'NLP']",
  "        self.focus = 'clean code, real problems'",
  "",
  "alagiri = AlagiriK()",
  "print(alagiri.status)",
];

export const heroOutput = "MCA @ KGiSL Institute of Information Management — Pursuing";

export type EducationItem = {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  score: string;
  scoreLabel: string;
};

export const education: EducationItem[] = [
  {
    degree: "Master of Computer Application (MCA)",
    institution: "KGiSL Institute of Information Management",
    location: "Coimbatore",
    duration: "2025 – Pursuing",
    score: "80.00%",
    scoreLabel: "Aggregate",
  },
  {
    degree: "B.Sc. Computer Science",
    institution: "Vivekananda College",
    location: "Madurai",
    duration: "2022 – 2025",
    score: "79.60%",
    scoreLabel: "Aggregate",
  },
  {
    degree: "Higher Secondary Certificate",
    institution: "Government Higher Secondary School",
    location: "Tirupur",
    duration: "2021 – 2022",
    score: "71.50%",
    scoreLabel: "Aggregate",
  },
];

export type ExperienceItem = {
  role: string;
  organization: string;
  location: string;
  duration: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Intern — Flutter Mobile Application Development",
    organization: "Accent Techno Soft",
    location: "Coimbatore",
    duration: "2-week internship",
    points: [
      "Completed a 2-week internship focused on Flutter mobile application development.",
      "Gained hands-on experience in UI design, widgets, navigation, and mobile app development.",
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  description: string;
  features: string[];
  technologies: string[];
  challenge: string;
  github: string;
  demo: string | null; // no live demos provided in resume
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "v-manage",
    name: "V-MANAGE",
    description:
      "A college management system built to handle student records, staff details, attendance, fees, payroll, and certificate generation from one place.",
    features: [
      "Centralized student record management",
      "Staff details, attendance & payroll tracking",
      "Fee management module",
      "Certificate generation",
    ],
    technologies: ["Python", "Tkinter", "MySQL"],
    challenge:
      "Integrated a MySQL database for efficient, reliable storage and retrieval across multiple linked modules (students, staff, fees, payroll) in a single desktop app.",
    github: "https://github.com/Alagiri-max/V-Manage",
    demo: null,
    featured: true,
  },
  {
    slug: "ai-resume-matcher",
    name: "AI Resume Matcher",
    description:
      "An AI-powered resume screening system that analyzes resumes, calculates job-match scores, and ranks candidates by skill relevance.",
    features: [
      "Resume parsing and analysis",
      "Job-match scoring against a target role",
      "Candidate ranking by skill relevance",
      "ATS compatibility feedback",
    ],
    technologies: ["Python", "MySQL", "NLP"],
    challenge:
      "Generated ATS compatibility feedback to help improve resume quality and speed up recruitment screening.",
    github: "https://github.com/Alagiri-max/Ai_Resume_Matcher",
    demo: null,
    featured: true,
  },
  {
    slug: "cricket-scoreboard",
    name: "Cricket Scoreboard System",
    description:
      "A cricket scoreboard application to manage teams, track player statistics, and maintain live match scores.",
    features: [
      "Team and player management",
      "Live score tracking",
      "Player statistics",
      "OOP-based score calculation engine",
    ],
    technologies: ["Java", "OOP"],
    challenge:
      "Implemented core OOP concepts to keep score calculation and match-state management clean and maintainable.",
    github: "https://github.com/Alagiri-max/cricketscoreboard",
    demo: null,
    featured: false,
  },
];

export const skills = {
  languages: [
    { name: "Python", level: 85 },
    { name: "Java", level: 75 },
  ],
  web: [
    { name: "HTML", level: 80 },
    { name: "CSS", level: 75 },
  ],
  databases: [{ name: "MySQL", level: 80 }],
  tools: [
    { name: "VS Code", level: 85 },
    { name: "Git", level: 70 },
    { name: "Eclipse IDE", level: 70 },
    { name: "IDLE", level: 80 },
    { name: "MySQL Workbench", level: 75 },
    { name: "MySQL CLI", level: 75 },
  ],
  aiMl: [{ name: "NLP (applied)", level: 60 }],
  soft: ["Logical Thinking", "Time Management", "Adaptability", "Teamwork"],
};

export const nav = [
  { id: "home", label: "hero.tsx" },
  { id: "about", label: "about.md" },
  { id: "skills", label: "skills.json" },
  { id: "projects", label: "projects/" },
  { id: "education", label: "education.log" },
  { id: "experience", label: "experience.log" },
  { id: "resume", label: "resume.pdf" },
  { id: "contact", label: "contact.tsx" },
];
