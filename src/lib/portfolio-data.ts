// Structured resume content for Hemachandiran R — used by both the 3D scene
// overlays and any fallback rendering. Single source of truth.

export type SectionId = "projects" | "database" | "data" | "ai" | "contact"

export const profile = {
  name: "Hemachandiran R",
  role: "B.Tech Information Technology Student",
  tagline: "Automation · AI · Data Analysis",
  location: "Puducherry, India",
  phone: "+91 6381810826",
  email: "hemachandiran3108@gmail.com",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  summary:
    "Motivated and detail-oriented B.Tech Information Technology student with hands-on experience in Python, SQL, Automation, Microsoft Excel, and AI-based solutions. Passionate about software development, process automation, data analysis, and emerging AI technologies. Seeking an opportunity to contribute technical expertise, solve real-world business challenges, and grow as a technology professional in a dynamic organization.",
}

export const projects = [
  {
    title: "Gmail Automation & Spam Detection System",
    stack: ["Python", "Gmail API", "Machine Learning", "Email Automation"],
    points: [
      "Built automation workflows using Python for end-to-end email processing, including automated sending and notification handling.",
      "Implemented spam email identification and filtering concepts using a Machine Learning classifier on message features.",
      "Reduced repetitive manual email management tasks through scheduled automation, freeing hours of weekly effort.",
    ],
  },
  {
    title: "Student Management System (Python & SQL)",
    stack: ["Python", "SQL", "Database Management"],
    points: [
      "Designed a normalized relational schema to store student records, attendance, and academic performance.",
      "Built Python CRUD interfaces backed by SQL queries for fast record retrieval and reporting.",
      "Added validation and constraint checks to keep data integrity across concurrent edits.",
    ],
  },
  {
    title: "Excel Data Analysis Project",
    stack: ["Microsoft Excel", "Formulas", "Pivot Tables", "Visualization"],
    points: [
      "Analyzed structured datasets using Microsoft Excel to surface actionable business insights.",
      "Generated summary reports with formulas, filtering, sorting, and data visualization techniques.",
      "Designed dashboards that turned raw rows into decision-ready charts for non-technical stakeholders.",
    ],
  },
]

export const databases = [
  { name: "MySQL", level: "Intermediate", note: "Relational schema design, CRUD, joins, indexing basics." },
  { name: "MongoDB", level: "Familiar", note: "Document-oriented storage for unstructured automation logs." },
  { name: "SQL", level: "Intermediate", note: "Query writing for student management & reporting features." },
]

export const tools = [
  { name: "GitHub", note: "Version control, basic branching & PRs" },
  { name: "Microsoft Excel", note: "Pivot tables, formulas, dashboards" },
  { name: "Data Handling", note: "Cleaning, transforming, summarizing datasets" },
  { name: "Data Analysis", note: "Generating business insights from raw data" },
]

export const aiSkills = [
  {
    name: "Python Automation",
    desc: "Scripting repetitive workflows — email handling, file ops, scheduled tasks.",
  },
  {
    name: "WhatsApp Chatbot Development",
    desc: "Conversational bots that handle inbound messages and trigger automation.",
  },
  {
    name: "Gmail Automation",
    desc: "Gmail API integration for sending, filtering, and notification pipelines.",
  },
  {
    name: "AI Voice Assistant Development",
    desc: "Voice-driven assistants combining speech recognition and TTS pipelines.",
  },
  {
    name: "Prompt Engineering Basics",
    desc: "Designing prompts for Generative AI to produce reliable, structured output.",
  },
]

export const programmingSkills = [
  { name: "Python", level: 85 },
  { name: "SQL", level: 75 },
  { name: "JavaScript", level: 60 },
  { name: "HTML / CSS", level: 70 },
]

export const education = [
  {
    degree: "B.Tech — Information Technology",
    school: "Sri Manakula Vinayagar Engineering College",
    detail: "CGPA: 8.0 · 2022 – 2026",
  },
  {
    degree: "Higher Secondary (12th)",
    school: "Alpha Matric Higher Secondary School, Puducherry",
    detail: "61% · 2022",
  },
  {
    degree: "Secondary School (10th)",
    school: "Alpha Matric Higher Secondary School",
    detail: "96% · 2020",
  },
]

export const languages = [
  { name: "Tamil", level: "Native" },
  { name: "English", level: "Professional" },
]

export const softSkills = [
  "Problem Solving",
  "Quick Learning",
  "Team Collaboration",
  "Adaptability",
  "Time Management",
]

export const achievements = [
  "Built multiple real-world automation projects using Python.",
  "Continuously learning Generative AI and Agentic AI concepts.",
  "Strong interest in business process automation and AI applications.",
]
