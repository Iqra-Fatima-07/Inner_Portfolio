export const RESUME_URL =
  "https://drive.google.com/file/d/1UwVVZ6U6t2do4yW_cmU9Fmae5t0MZjnH/view?usp=drive_link";

export const CERTS_URL =
  "https://drive.google.com/drive/folders/1oIdOn9vgb9nAzYvqVOS1ceqU_F8v6EP7";

export const SOCIALS = {
  github: "https://github.com/Iqra-Fatima-07",
  linkedin: "https://www.linkedin.com/in/iqra-fatima007",
  leetcode: "https://leetcode.com/u/iqra-fatima",
  email: "iqraafatima007@gmail.com",
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  stack: string;
  driveId: string;
  github?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Skill Gap Analyzer",
    description:
      "AI-powered career tool that compares your resume to job descriptions, finds skill gaps and recommends a learning path.",
    tags: ["LangChain", "OpenAI", "RAG", "Next.js"],
    stack: "AI + Full Stack",
    driveId: "1PWjSBNyvNT78EWV6vZbXBpWhfJbHNwJc",
    github: "https://github.com/Iqra-Fatima-07/SkillGapAI",
  },
  {
    title: "CanteenFlow AI",
    description:
      "Smart canteen ordering & queue management system with AI-driven demand forecasting and real-time dashboards.",
    tags: ["FastAPI", "PostgreSQL", "React", "AI Agents"],
    stack: "AI + Backend",
    driveId: "1VfRfq1SW0nEvjOakHHe5F8RQlj1a3qOM",
    github: "https://github.com/Iqra-Fatima-07/CanteenFlow-AI",
  },
  {
    title: "Neurova AI",
    description:
      "Autonomous multi-agent system that researches, plans and executes tasks end-to-end using CrewAI + LangGraph.",
    tags: ["CrewAI", "LangGraph", "Autonomous", "MCP"],
    stack: "AI Agents",
    driveId: "1FMebto-AbOs7oCbRCHrPYVD9JzJ8flS0",
    github: "https://github.com/Iqra-Fatima-07/Neurova-AI",
  },
  {
    title: "ResearchMind",
    description:
      "RAG research assistant that ingests papers and answers grounded questions with citations across a vector DB.",
    tags: ["RAG", "Vector DB", "OpenAI", "Next.js"],
    stack: "AI + Full Stack",
    driveId: "1p3japP_i0zge_uv5v1uft9a3KI_uepFs",
    github: "https://github.com/Iqra-Fatima-07/ResearchMind",
  },
  {
    title: "SkillForge AI",
    description:
      "Personalized learning platform that generates adaptive curricula, quizzes and projects with LLM agents.",
    tags: ["Agents", "Prompt Eng.", "Node.js", "Prisma"],
    stack: "AI + Full Stack",
    driveId: "15CXAQ6ll4Soex3iyEeAow7zRUiX6eSGQ",
    github: "https://github.com/Iqra-Fatima-07/SkillForge",
  },
  {
    title: "IntelliDoc AI",
    description:
      "Chat-with-your-documents app with semantic search, multi-file context and streaming answers.",
    tags: ["RAG", "Vector DB", "FastAPI", "React"],
    stack: "AI + Full Stack",
    driveId: "15iqul230HEQWPsA2_uqRqIrSh7oVbAjr",
    github: "https://github.com/Iqra-Fatima-07/Intellidoc-AI",
  },
  {
    title: "SehatSaathi",
    description:
      "AI health companion that answers health queries, books reminders and integrates wellness tracking.",
    tags: ["LLM", "Express", "MongoDB", "React"],
    stack: "AI + Full Stack",
    driveId: "1-ZXz_gvhMhbZAj-hq1TsqQILg13yAKbK",
    github: "https://github.com/Iqra-Fatima-07/Sehat-Saathi-AI",
  },
];

export const SKILL_CATEGORIES = [
  {
    id: "ai",
    label: "AI + LLM",
    color: "#a855f7",
    skills: [
      "LangChain","LangGraph","CrewAI","RAG","Vector Databases",
      "OpenAI APIs","AI Agents","Prompt Engineering","MCP","Autonomous Systems",
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    color: "#60a5fa",
    skills: ["Next.js","React","Tailwind","GSAP","Framer Motion","Three.js"],
  },
  {
    id: "backend",
    label: "Backend",
    color: "#34d399",
    skills: ["Node.js","Express","FastAPI","Prisma","PostgreSQL","MongoDB"],
  },
  {
    id: "devops",
    label: "DevOps + Tools",
    color: "#f59e0b",
    skills: ["Docker","GitHub","Vercel","Render","Firebase","Clerk","Razorpay"],
  },
  {
    id: "core",
    label: "Core CS",
    color: "#f472b6",
    skills: ["DSA","DBMS","OOP","Operating Systems","Networking"],
  },
] as const;

export type SkillCategory = (typeof SKILL_CATEGORIES)[number];

export const driveThumb = (id: string) =>
  `https://drive.google.com/thumbnail?id=${id}&sz=w800`;
export const drivePreview = (id: string) =>
  `https://drive.google.com/file/d/${id}/preview`;