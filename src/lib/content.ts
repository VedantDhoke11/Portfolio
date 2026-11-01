// All copy and links for the site live here, so content edits never touch layout code.

export const LINKS = {
  email: "vedantdhoke311@gmail.com",
  github: "https://github.com/VedantDhoke11",
  linkedin: "https://linkedin.com/in/vedant-dhoke",
  resume:
    "https://drive.google.com/file/d/1AwCJMl_m9QpI1KaZqz-i5roIQ38o1Au3/view?usp=sharing",
};

export const LOCATION = "Mumbai, Maharashtra";

export const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
] as const;

export interface Role {
  period: string;
  title: string;
  org: string;
  kind: string;
  current?: boolean;
  summary: string;
  points: string[];
  stack?: string[];
  link?: { label: string; href: string };
}

export const ROLES: Role[] = [
  {
    period: "Apr 2026 – Present",
    title: "App Developer",
    org: "Friends Sports Academy",
    kind: "Client project",
    current: true,
    summary:
      "Building the app the academy staff use to run day-to-day operations: students, batches, attendance, fees and expenses. More detail in the projects section.",
    points: [],
  },
  {
    period: "Mar 2026",
    title: "Hackathon Team Member",
    org: "Plutonium Hackathon, Aurora & AISAC Tech Fest",
    kind: "Hackathon",
    summary:
      "Built Sentinel during the two-day event: a security monitoring engine that detects unusual activity, can respond to it automatically, and explains what it found in plain language.",
    points: [],
  },
  {
    period: "Jan 2026 – Mar 2026",
    title: "AI Engineering Intern",
    org: "Probox Infotech, Mumbai",
    kind: "Internship",
    summary:
      "Worked on a medical reports summarizer: a backend that takes lab and diagnostic reports, pulls structured data out of them, and produces a readable summary.",
    points: [
      "Built the backend for automated document processing. It handles medical reports in 3+ structured formats and extracts 20+ data fields from each one.",
      "Ran 500+ documents through the pipeline. Set up RAG with a vector store, so the LLM only receives the relevant sections of a report instead of the full text.",
      "Added an OCR layer for scanned and photographed reports, so the system works with real paper inputs, not just digital PDFs.",
      "Put validation and quality checks between the extraction and summary stages to catch extraction errors before they reach the final summary.",
    ],
    stack: ["Python", "Flask", "Next.js", "Supabase", "OCR", "RAG", "Vector store", "LLM APIs"],
    link: {
      label: "Offer letter and completion certificate",
      href: "https://drive.google.com/file/d/1X_3-k6UfXHv7LlmY2gfssfGvZa8Ufh-V/view?usp=drive_link",
    },
  },
];

export const LEADERSHIP = [
  {
    title: "Treasurer",
    org: "AISAC, Aurora Tech Fest and Plutonium Hackathon",
    note: "Handled budgets and expense tracking, and worked with vendors and sponsors across 2+ technical festivals.",
  },
  {
    title: "Captain",
    org: "College volleyball team",
    note: "Led a 12-member team through inter-college tournaments, from training schedules to match strategy.",
  },
];

export const EDUCATION = {
  degree: "B.E. Artificial Intelligence & Data Science",
  school: "Vasantdada Patil Pratishthan's College of Engineering",
  university: "Mumbai University",
  period: "2023 – 2027",
  grade: "CGPA 8.0 / 10, up to Semester VI",
};

export interface Certificate {
  title: string;
  issuer: string;
  period: string;
  href?: string;
  status?: string;
}

export const CERTIFICATES: Certificate[] = [
  {
    title: "Advanced Cybersecurity Concepts Bootcamp",
    issuer: "DSCI Advanced Cyber Skill Centre (Kyndryl Foundation)",
    period: "Aug 2026",
    href: "https://drive.google.com/file/d/1zGVMRidh3pJFZ4mF1O8cphf0iZMqVU-h/view?usp=sharing",
  },
  {
    title: "Programming in Java",
    issuer: "NPTEL, IIT",
    period: "Jul – Nov 2024",
    href: "https://drive.google.com/file/d/1joHRVTFS4aLiezUG7ta_BkoNlPtYjNBo/view?usp=drive_link",
  },
  {
    title: "Google AI & ML Virtual Internship",
    issuer: "EduSkills Foundation with Google",
    period: "Jul – Sep 2024",
    href: "https://drive.google.com/file/d/1jIKgC9LF015cOeaqv-btpa8wtJeKdvcB/view?usp=sharing",
  },
  {
    title: "Cybersecurity Training",
    issuer: "Rayat Foundation",
    period: "Ongoing",
    status: "Certificate pending",
  },
  {
    title: "AWS Fundamentals",
    issuer: "Self-paced",
    period: "In progress",
    status: "IAM and EC2 done, S3 in progress",
  },
];

export interface Project {
  id: string;
  index: string;
  name: string;
  tagline?: string;
  context: string;
  period: string;
  problem: string;
  description: string;
  contribution: string[];
  stack: string[];
  githubUrl?: string;
  // Internship work is private and was never meant to be public, so it gets a note instead of a demo button.
  internship?: boolean;
  pipeline?: { step: string; detail: string }[];
  notes?: { heading: string; body: string }[];
}

export const PROJECTS: Project[] = [
  {
    id: "medical-reports",
    index: "01",
    name: "Medical Reports Summarizer",
    context: "Internship project, Probox Infotech",
    period: "Jan – Mar 2026",
    problem:
      "Medical reports come in many layouts, often as scans or phone photos, and are hard for patients to read.",
    description:
      "A backend that takes a report as a PDF, scan or photo, extracts its text and key fields, checks the extraction, and writes a short summary in plain language using only the relevant parts of the report.",
    contribution: [
      "Built the extraction layer: direct PDF text first, OCR for scanned and photographed pages, 20+ fields pulled per document.",
      "Built the RAG setup with a vector store so the LLM only sees the sections it needs.",
      "Added validation between extraction and summarization, and exposed the pipeline through Flask endpoints used by the Next.js frontend.",
    ],
    stack: ["Python", "Flask", "Next.js", "Supabase", "OCR", "PDF parsing", "RAG", "Vector store", "LLM APIs"],
    internship: true,
    pipeline: [
      { step: "Upload", detail: "PDF, scan or photo from the Next.js app" },
      { step: "Extract", detail: "PDF text layer, OCR for scans and photos" },
      { step: "Validate", detail: "Check the 20+ extracted fields" },
      { step: "Embed", detail: "Split the report into sections and embed them" },
      { step: "Retrieve", detail: "Pick the sections relevant to a summary" },
      { step: "Summarize", detail: "LLM writes from retrieved text only" },
    ],
    notes: [
      {
        heading: "Why OCR is the fallback, not the default",
        body: "Most digital reports already have a text layer, and reading it directly is faster and more accurate than OCR. Running OCR only on scans and photos kept processing quick and reduced misread values.",
      },
      {
        heading: "Why check between stages",
        body: "A wrong value from extraction turns into a confident wrong sentence in the summary. Validating the extracted fields before summarizing catches those errors where they start.",
      },
      {
        heading: "Why retrieval before summarizing",
        body: "Long reports include headers, reference ranges and repeated boilerplate. Retrieving the relevant sections first keeps the prompt short and makes the summary stick to what the report actually says.",
      },
    ],
  },
  {
    id: "internship-os",
    index: "02",
    name: "InternshipOS",
    tagline: "AI-powered résumé parsing and application platform",
    context: "Personal project",
    period: "2026",
    problem:
      "Students apply to internships without knowing how well their résumé actually matches what a role asks for.",
    description:
      "Upload your résumé and InternshipOS parses it into structured data, scores it against a target profile the way an ATS would, lists the skills you're missing, and gives you a career chatbot that answers from your own profile.",
    contribution: [
      "Built the AI résumé parser that extracts 15+ structured fields from an uploaded document and stores them in PostgreSQL.",
      "Built the ATS-style analysis that compares candidate data with a target profile and returns a match score and skill gaps.",
      "Wrote the chatbot backend with RAG, so answers come only from the user's parsed profile, not generic advice.",
    ],
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "RAG", "Tailwind CSS", "shadcn/ui"],
    githubUrl: "https://github.com/VedantDhoke11/Internship_Assistant",
    pipeline: [
      { step: "Upload", detail: "Résumé document" },
      { step: "Parse", detail: "AI extracts 15+ structured fields" },
      { step: "Store", detail: "Fields saved in PostgreSQL" },
      { step: "Score", detail: "Match against a target profile" },
      { step: "Ask", detail: "Chatbot answers from your own profile" },
    ],
    notes: [
      {
        heading: "Feature-based structure",
        body: "Extraction, validation and the chatbot each live in their own feature folder. Changing how parsing works doesn't touch the chatbot, which kept the codebase manageable as features were added.",
      },
      {
        heading: "Grounding the chatbot",
        body: "A general LLM gives generic career advice. Retrieving from the user's parsed profile first means answers refer to their actual skills and experience.",
      },
    ],
  },
  {
    id: "sports-management",
    index: "03",
    name: "Sports Academy Management App",
    tagline: "A real app used by academy staff",
    context: "Client project, Friends Sports Academy",
    period: "Apr 2026 – Present",
    problem:
      "A sports academy has to keep track of students, batches, attendance, fees and expenses, and pending fees are easy to lose track of.",
    description:
      "A cross-platform app for iOS, Android and the web, with separate dashboards for three user roles. It covers student and batch records, attendance, fee collection with automated WhatsApp reminders, an expense log, and monthly reports.",
    contribution: [
      "Built the app on my own, from the PostgreSQL data model to the Flutter screens, using Riverpod for state and GoRouter for navigation.",
      "Set up Row-Level Security in Supabase so each of the three roles can only access its own data.",
      "Automated WhatsApp fee reminders through a REST API integration, replacing reminders staff used to send by hand.",
    ],
    stack: ["Flutter", "Supabase", "PostgreSQL", "Row-Level Security", "Riverpod", "GoRouter", "fl_chart"],
    githubUrl: "https://github.com/VedantDhoke11/Sports_Management_App",
    notes: [
      {
        heading: "Security in the database, not just the app",
        body: "Hiding screens in the app doesn't stop someone calling the API directly. Row-Level Security policies make Postgres itself refuse data a role shouldn't see.",
      },
      {
        heading: "Built for someone on a phone",
        body: "The admin runs the academy from the ground, not a desk. The main tasks, like marking attendance or recording a fee, sit in the bottom navigation rather than behind menus.",
      },
    ],
  },
  {
    id: "sentinel",
    index: "04",
    name: "Sentinel",
    tagline: "AI-powered security operations center",
    context: "Hackathon project, Plutonium Hackathon",
    period: "Mar 2026",
    problem: "Security logs are noisy, and a small team cannot read every event to spot an attack.",
    description:
      "A real-time monitoring engine that processes security events, flags anomalies and can respond automatically, with a manual override to limit the impact of false positives. A chat interface explains in plain language what was detected and why.",
    contribution: [
      "Built the Flask monitoring engine for event processing, anomaly detection and automatic response.",
      "Added the manual override so an analyst can stop a response triggered by a false positive.",
      "Integrated the LLM chat interface and Twilio SMS alerts, and tested the system with a simulated brute-force attack from Burp Suite.",
    ],
    stack: ["Python", "Flask", "Isolation Forest", "LLM integration", "Twilio", "Burp Suite"],
    githubUrl: "https://github.com/VedantDhoke11/SENTINEL-AI-SOC-2",
    pipeline: [
      { step: "Ingest", detail: "Security events into Flask" },
      { step: "Detect", detail: "Anomaly scoring on each event" },
      { step: "Respond", detail: "Automatic action, manual override" },
      { step: "Explain", detail: "LLM describes what happened" },
      { step: "Alert", detail: "Dashboard and SMS via Twilio" },
    ],
  },
];

export const SPORTS_SCREENSHOTS = [
  { src: "/screenshots/sports-academy-2.jpg", caption: "Admin overview" },
  { src: "/screenshots/sports-academy-3.jpg", caption: "Student list" },
  { src: "/screenshots/sports-academy-5.jpg", caption: "Batches and schedules" },
  { src: "/screenshots/sports-academy-9.jpg", caption: "WhatsApp fee reminders" },
  { src: "/screenshots/sports-academy-10.jpg", caption: "Monthly P&L" },
  { src: "/screenshots/sports-academy-11.jpg", caption: "Attendance trends" },
  { src: "/screenshots/sports-academy-12.jpg", caption: "Expense log" },
  { src: "/screenshots/sports-academy-6.jpg", caption: "Academy hub" },
];

export interface SkillGroup {
  group: string;
  tone: string;
  items: string[];
  // Things I'm still getting comfortable with, shown with a dashed outline.
  learning?: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    group: "Languages",
    tone: "#dc4a1f",
    items: ["Python", "SQL", "JavaScript", "TypeScript", "Java", "C"],
  },
  {
    group: "AI and ML",
    tone: "#d9a21b",
    items: ["LLM integration", "RAG", "Vector search", "Prompt engineering", "OCR", "Chatbot integration", "Anomaly detection"],
  },
  {
    group: "Backend and APIs",
    tone: "#2f6b54",
    items: ["Flask", "REST API design", "API testing and debugging"],
    learning: ["FastAPI", "Pydantic", "OpenAPI docs"],
  },
  {
    group: "Databases",
    tone: "#8a5a3c",
    items: ["PostgreSQL", "Supabase (Auth, Database, Storage)", "Row-Level Security", "Database design"],
  },
  {
    group: "Cloud and tools",
    tone: "#46423b",
    items: ["Git", "GitHub", "AWS IAM", "AWS EC2"],
    learning: ["AWS S3", "Docker"],
  },
  {
    group: "Frontend and mobile",
    tone: "#3d5a86",
    items: ["Next.js", "React", "Flutter", "Tailwind CSS"],
  },
  {
    group: "Security",
    tone: "#7a3b2e",
    items: ["Burp Suite", "Security event monitoring", "Cybersecurity fundamentals"],
  },
];

export const SKILLS_BASIC = ["Microsoft Excel", "Power BI"];
