export const profile = {
  name: "Sugrish V M",
  role: "Software Engineer",
  tags: "AI · Backend · Full Stack",
  location: "India",
  resumeUrl: "/resume.pdf",
  socials: {
    github: "https://github.com/sug2004",
    linkedin: "https://www.linkedin.com/in/sugrish-v-m-2793702b3/",
    email: "mailto:vmsugrish2004@gmail.com",
  },
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Tech Stack", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const sidebarNav = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Tech Stack", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const terminalHelp = [
  { cmd: "about", desc: "About me" },
  { cmd: "projects", desc: "My Projects" },
  { cmd: "experience", desc: "Work Experience" },
  { cmd: "skills", desc: "Tech Stack" },
  { cmd: "resume", desc: "Download Resume" },
  { cmd: "contact", desc: "Get in Touch" },
  { cmd: "clear", desc: "Clear Terminal" },
];

export const skills = [
  { label: "Backend Development", value: 95 },
  { label: "AI / Machine Learning", value: 90 },
  { label: "System Design", value: 85 },
  { label: "Database Design", value: 80 },
  { label: "Frontend Development", value: 75 },
  { label: "DevOps & Deployment", value: 70 },
];

export type Project = {
  title: string;
  icon: string; // emoji or short glyph
  description: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    title: "aegis-rag",
    icon: "database",
    description:
      "Production-ready document ingestion and retrieval system for RAG applications. Built with Python, Qdrant Cloud, and structured observability.",
    stack: ["Python", "Qdrant", "FastAPI"],
    githubUrl: "https://github.com/sug2004/aegis-rag",
  },
  {
    title: "CoForge",
    icon: "code",
    description:
      "Distributed CRDT-based collaborative code editor with a real-time MCP-connected AI agent as a first-class session participant, enabling concurrent multi-user editing with conflict-free merge semantics.",
    stack: ["TypeScript", "CRDT", "MCP", "WebSockets"],
    githubUrl: "https://github.com/sug2004/CoForge",
  },
  {
    title: "AI Workspace",
    icon: "brain",
    description:
      "Multi-tenant RAG platform for grounded document Q&A and agentic workflows over your own knowledge base.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "pgvector"],
    githubUrl: "https://github.com/sug2004/AI-Workspace",
  },
  {
    title: "HardnessAgent",
    icon: "brain",
    description:
      "Local AI coding agent built on MCP. ~150 lines for the agent loop, three tools (read/write/execute), explicit confirmations, Windows-native. Inspired by a minimalist philosophy.",
    stack: ["Python", "MCP"],
    githubUrl: "https://github.com/sug2004/HardnessAgent",
  },
  {
    title: "PathBridge 2.0",
    icon: "code",
    description:
      "Student-Alumni Networking Ecosystem with a plugin-based platform, GraphQL API, recommendation engine for connection matching, AI-assisted mentoring, and real-time messaging.",
    stack: ["Next.js", "Supabase", "Python", "GraphQL"],
    githubUrl: "https://github.com/ThiruVishagan10/PathBridge",
  },
];

export type TechSkill = {
  category: string;
  items: string[];
};

export const techSkills: TechSkill[] = [
  { category: "Languages", items: ["TypeScript", "JavaScript", "Python", "Java", "SQL"] },
  { category: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS"] },
  { category: "Backend", items: ["NestJS", "Node.js", "Express.js", "FastAPI", "REST APIs", "GraphQL", "WebSockets"] },
  { category: "AI Engineering", items: ["OpenAI API", "Anthropic API", "LangChain", "LangGraph", "LangSmith", "AI Agents", "Prompt Engineering", "RAG", "MCP", "Vector Search"] },
  { category: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Firebase", "pgvector"] },
  { category: "Cloud & Infrastructure", items: ["AWS", "Docker", "Linux", "Git", "GitHub Actions", "CI/CD"] },
];

export type ExperienceItem = {
  period: string;
  title: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    period: "2026",
    title: "Programmer Analyst Intern @ Cognizant Technology Solutions",
    points: [
      "Engineered an enterprise-scale data warehouse on AWS Redshift, optimizing analytical query performance and improving large-scale data retrieval efficiency.",
      "Built event-driven ETL pipelines using AWS Glue, Lambda, and Amazon S3 for automated data ingestion, transformation, and orchestration.",
      "Developed scalable backend services following cloud-native architecture and data engineering best practices.",
      "Collaborated with cross-functional teams to deliver reliable, production-ready data solutions with monitoring and fault-tolerant workflows.",
    ],
  },
  {
    period: "2025",
    title: "Software Development Engineer Intern @ ADRIG AI Technologies Pvt. Ltd.",
    points: [
      "Architected scalable integrations using Microsoft Graph API and Shopify REST/GraphQL APIs, enabling seamless synchronization across enterprise applications.",
      "Developed an AI-powered OCR document processing pipeline using OpenCV, Tesseract OCR, and multilingual translation workflows to automate document validation.",
      "Built backend services with Node.js and Express.js for intelligent document processing, authentication, and workflow automation.",
      "Optimized database queries and refactored legacy APIs, significantly reducing response latency and improving system scalability.",
      "Integrated AI-powered document intelligence features to streamline business operations and reduce manual processing effort.",
    ],
  },
  {
    period: "2024",
    title: "Back-end Engineer @ Altruisty",
    points: [
      "Architected and developed an Employee Management System with Role-Based Access Control (RBAC) supporting complex organizational hierarchies and secure authorization.",
      "Designed and implemented scalable RESTful APIs using Node.js, Express.js, and MongoDB following clean architecture principles.",
      "Optimized middleware and API execution paths, reducing backend response latency by approximately 40%.",
      "Designed indexed MongoDB schemas for efficient querying, authentication, authorization, and persistent session management.",
      "Implemented secure JWT-based authentication and authorization with refresh token workflows and protected API endpoints.",
      "Collaborated with frontend developers to deliver production-ready backend features with scalable and maintainable architecture.",
    ],
  },
];

export const githubStats = {
  repositories: 26,
  stars: "180+",
  followers: "120+",
  languages: [
    { label: "TypeScript", value: 42.3, color: "#3ef07f" },
    { label: "Python", value: 28.7, color: "#5bd0ff" },
    { label: "JavaScript", value: 18.9, color: "#f2d94e" },
    { label: "SQL", value: 6.1, color: "#f2884e" },
    { label: "Other", value: 3.9, color: "#7c8a83" },
  ],
  contributionLevels: [1, 3, 2, 3, 1, 0, 0, 0],
};

export const currentFocus = [
  "Building AI Workspace",
  "Exploring Agentic AI",
  "Learning Distributed Systems",
  "Improving System Design",
  "Open Source Contributions",
];
