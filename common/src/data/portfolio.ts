import type { Achievement, Certification, Experience, Project, Skill } from "./types";

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Skills", to: "/skills" },
  { label: "Experience", to: "/experience" },
  { label: "Projects", to: "/projects" },
  { label: "Certifications", to: "/certifications" },
  { label: "Achievements", to: "/achievements" },
  { label: "Resume", to: "/resume" },
  { label: "Contact", to: "/contact" },
] as const;

export const experiences = [
  {
    slug: "emmes-group",
    company: "Emmes Group",
    role: "Software Development Intern",
    period: "Feb 2026 – Present",
    location: "Bangalore, Karnataka",
    summary:
      "Contributing to clinical trial software across EDC and RTSM workflows, with a focus on reliable interfaces, APIs, automation, and accessibility.",
    contributions: [
      "React and TypeScript development",
      "GraphQL integrations",
      "Playwright automation",
      "Accessibility improvements",
      "AWS Lambda exposure and CloudWatch debugging",
      "Clinical trial EDC and RTSM applications",
      "CI/CD exposure",
    ],
    stack: ["React", "TypeScript", "GraphQL", "Playwright", "AWS", "Accessibility"],
    image: "/images/emmes-logo.jpg",
    imageAlt: "Emmes Group logo",
    companyOverview:
      "Emmes is a contract research organization (CRO). Emmes Group's public site describes CRO services and lists its Advantage E-Clinical Platform, including EDC and RTSM. The description below is company context; it does not describe Tarik's private work or internal systems.",
    sourceLinks: [
      { label: "Emmes CRO services", href: "https://www.theemmesgroup.com/cro-services/emmes" },
      { label: "EDC platform", href: "https://www.theemmesgroup.com/tech-ai/eclinical-platform/electronic-data-capture-edc" },
      { label: "RTSM platform", href: "https://www.theemmesgroup.com/tech-ai/eclinical-platform/rtsm" },
    ],
  },
  {
    slug: "iit-dharwad",
    company: "IIT Dharwad",
    role: "Machine Learning Intern",
    period: "May 2024 — Jul 2024",
    location: "Research",
    summary:
      "Worked on water-flow analysis using machine-learning, deep-learning, and optical-flow techniques, with a Streamlit interface for video processing and visualization.",
    contributions: [
      "Applied computer vision to video-based water-flow analysis",
      "Explored optical-flow methods for velocity and discharge estimation",
      "Built an interactive Streamlit workflow for processing and visualization",
    ],
    stack: ["Python", "Deep Learning", "Computer Vision", "Optical Flow", "Streamlit"],
    image: "/images/IITdh.png",
    imageAlt: "IIT Dharwad campus mark",
  },
  {
    slug: "trainity",
    company: "Trainity",
    role: "Data Analytics Intern",
    period: "Apr 2023 — Aug 2023",
    location: "Data analytics",
    summary:
      "Worked with analytics projects spanning social media, hiring trends, entertainment insights, banking, and car pricing.",
    contributions: [
      "Cleaned and analyzed datasets using Python and Excel",
      "Built visual summaries and dashboards",
      "Practiced predictive analysis and data storytelling",
    ],
    stack: ["Python", "Excel", "Data Analysis", "Data Visualization", "SQL"],
    image: "/images/trainitylogo.png",
    imageAlt: "Trainity logo",
  },
] satisfies readonly Experience[];

export const projects = [
  {
    slug: "resume-screening-system",
    title: "Resume Screening System",
    kind: "Personal project",
    summary:
      "An NLP-based screening application designed to help recruiters find relevant candidate profiles in resume text.",
    problem: "Resumes are unstructured, so comparing candidate information consistently can take time.",
    approach: [
      "Use NLP techniques to process resume content",
      "Build a Python and Streamlit experience for screening",
      "Surface a concise result for recruiter review",
    ],
    results: ["98% accuracy (owner-provided resume figure)"],
    lessons: ["Structured extraction can make unstructured information easier to review."],
    stack: ["Python", "NLP", "Streamlit", "Machine Learning"],
    experienceSlugs: [],
    image: "/images/projects/resume.png",
    imageAlt: "Resume screening application project image",
  },
  {
    slug: "clinical-systems",
    title: "Clinical Systems",
    kind: "Professional experience",
    summary:
      "A showcase of Tarik's professional experience contributing to production clinical trial systems, including EDC and RTSM workflows.",
    problem: "Clinical research software must support dependable workflows for study teams and data operations.",
    approach: [
      "Contribute to application development using React and TypeScript",
      "Work with GraphQL integrations and automated testing",
      "Apply accessibility improvements within clinical technology workflows",
    ],
    results: ["Production clinical systems experience; no project metric is asserted."],
    lessons: ["Reliability and accessibility matter in complex, multi-step workflows."],
    stack: ["React", "TypeScript", "GraphQL", "Playwright", "AWS", "Accessibility"],
    experienceSlugs: ["emmes-group"],
    image: "/images/projects/embedded.jpeg",
    imageAlt: "Clinical systems technology illustration from the portfolio",
  },
  {
    slug: "optical-flow-research",
    title: "Optical Flow Research",
    kind: "Research project",
    summary:
      "Video-based water-flow analysis developed during the IIT Dharwad internship, using optical-flow and deep-learning techniques.",
    problem: "Estimating water movement from video requires extracting useful motion signals from many frames.",
    approach: [
      "Process video frames for computer-vision analysis",
      "Apply optical-flow techniques to estimate movement",
      "Present processing and visualization through a Streamlit interface",
    ],
    results: ["50,000+ frames and 95%+ accuracy (owner-provided resume figures)"],
    lessons: ["A visual research workflow benefits from combining model output with interpretable review."],
    stack: ["Python", "Deep Learning", "Optical Flow", "Computer Vision", "Streamlit"],
    experienceSlugs: ["iit-dharwad"],
    image: "/images/IITdh.png",
    imageAlt: "IIT Dharwad research project",
  },
  {
    slug: "antenna-optimization",
    title: "Antenna Design Optimization",
    kind: "Research project",
    summary:
      "A machine-learning workflow for predicting antenna gain from simulation samples and reducing manual design iteration.",
    problem: "Repeated simulation of antenna parameters can make design exploration time-consuming.",
    approach: [
      "Train prediction models using antenna simulation samples",
      "Evaluate candidate parameters against antenna gain",
      "Use Python, scikit-learn, and HFSS in the optimization workflow",
    ],
    results: ["5,000+ samples", "96% prediction accuracy", "40% less manual simulation time"],
    lessons: ["A well-structured simulation dataset can make design decisions faster to explore."],
    stack: ["Python", "scikit-learn", "HFSS", "Machine Learning"],
    experienceSlugs: [],
    image: "/images/projects/antenna.jpeg",
    imageAlt: "Antenna optimization project",
  },
  {
    slug: "anime-conversion",
    title: "Image to Anime Conversion",
    kind: "Personal project",
    summary:
      "A MATLAB image-processing pipeline that stylizes photographs using filtering and edge-detection techniques.",
    problem: "Converting a photograph into a stylized image requires preserving useful details while simplifying appearance.",
    approach: [
      "Use bilateral filtering to retain important edges",
      "Apply edge detection for a cartoon-like outline",
      "Combine image-processing stages in MATLAB",
    ],
    results: ["30% reduction in computational overhead (resume figure)"],
    lessons: ["Combining complementary image-processing steps can improve both output and efficiency."],
    stack: ["MATLAB", "Image Processing", "Digital Filtering"],
    experienceSlugs: [],
    image: "/images/projects/anime1.jpeg",
    imageAlt: "Image-to-anime project preview",
  },
] satisfies readonly Project[];

export const skills = [
  { slug: "react", name: "React", category: "Frontend", context: "Production clinical systems and full-stack applications.", usage: "Building responsive user interfaces and product workflows.", projectSlugs: ["clinical-systems"], experienceSlugs: ["emmes-group"], color: "#3b82f6" },
  { slug: "typescript", name: "TypeScript", category: "Frontend", context: "Emmes Group engineering work.", usage: "Adding type-safe structure to frontend development.", projectSlugs: ["clinical-systems"], experienceSlugs: ["emmes-group"], color: "#2563eb" },
  { slug: "javascript", name: "JavaScript", category: "Languages", context: "Full-stack web development.", usage: "Implementing browser and server-side application behavior.", projectSlugs: ["resume-screening-system", "clinical-systems"], experienceSlugs: ["emmes-group"], color: "#eab308" },
  { slug: "nodejs", name: "Node.js", category: "Backend", context: "REST and GraphQL services.", usage: "Building server-side application integrations.", projectSlugs: ["clinical-systems"], experienceSlugs: ["emmes-group"], color: "#65a30d" },
  { slug: "graphql", name: "GraphQL", category: "APIs", context: "Production clinical system integrations.", usage: "Connecting application experiences to typed APIs.", projectSlugs: ["clinical-systems"], experienceSlugs: ["emmes-group"], color: "#c026d3" },
  { slug: "playwright", name: "Playwright", category: "Automation", context: "Automation engineering.", usage: "Browser-based automated testing.", projectSlugs: ["clinical-systems"], experienceSlugs: ["emmes-group"], color: "#16a34a" },
  { slug: "aws", name: "AWS", category: "Cloud", context: "Cloud deployments and Emmes Group exposure.", usage: "AWS services named in the owner's resume/brief.", projectSlugs: ["clinical-systems"], experienceSlugs: ["emmes-group"], color: "#ea580c" },
  { slug: "mongodb", name: "MongoDB", category: "Data", context: "MERN stack development.", usage: "Document-oriented data storage in full-stack projects.", projectSlugs: ["resume-screening-system"], experienceSlugs: [], color: "#15803d" },
  { slug: "python", name: "Python", category: "Languages", context: "Machine learning, analytics, and computer vision.", usage: "Data analysis, model workflows, and research tooling.", projectSlugs: ["resume-screening-system", "optical-flow-research", "antenna-optimization"], experienceSlugs: ["iit-dharwad", "trainity"], color: "#0284c7" },
  { slug: "cpp", name: "C++", category: "Languages", context: "Programming fundamentals and problem solving.", usage: "Core programming and algorithmic work.", projectSlugs: [], experienceSlugs: [], color: "#7c3aed" },
  { slug: "sql", name: "SQL", category: "Data", context: "Clinical systems and data workflows.", usage: "Working with structured data in application workflows.", projectSlugs: ["clinical-systems"], experienceSlugs: ["emmes-group", "trainity"], color: "#d97706" },
  { slug: "git", name: "Git", category: "Tools", context: "Collaborative software delivery.", usage: "Version control across software projects.", projectSlugs: ["clinical-systems"], experienceSlugs: ["emmes-group"], color: "#dc2626" },
  { slug: "github", name: "GitHub", category: "Tools", context: "Source control and delivery workflows.", usage: "Hosting and collaborating on software projects.", projectSlugs: ["clinical-systems"], experienceSlugs: ["emmes-group"], color: "#475569" },
  { slug: "docker", name: "Docker", category: "Cloud", context: "Cloud and DevOps tooling listed in the resume.", usage: "Container tooling in development and deployment workflows.", projectSlugs: ["clinical-systems"], experienceSlugs: ["emmes-group"], color: "#0891b2" },
] satisfies readonly Skill[];

export const certifications = [
  {
    title: "Machine Learning and Deep Learning — Fundamentals and Applications",
    issuer: "NPTEL · IIT Guwahati",
    period: "Jul–Oct 2024",
    summary: "Foundations in machine learning, neural networks, and deep learning applications.",
    image: "/images/certificates/ML_page-0001.jpg",
    imageAlt: "NPTEL machine learning and deep learning certificate",
    verificationHref: "/images/certificates/ML.pdf",
    skills: ["Machine learning", "Neural networks", "Deep learning"],
  },
  {
    title: "Basic Linear Algebra",
    issuer: "NPTEL · IIT Bombay",
    period: "Feb–Apr 2023",
    summary: "Linear algebra foundations relevant to engineering and machine-learning work.",
    image: "/images/certificates/BSC.jpeg",
    imageAlt: "NPTEL basic linear algebra certificate",
    verificationHref: "/images/certificates/BSC.jpeg",
    skills: ["Linear algebra", "Mathematics", "Engineering foundations"],
  },
  {
    title: "TypeScript Essential Training",
    issuer: "LinkedIn Learning",
    summary: "Course completion focused on the TypeScript language and its role in building structured JavaScript applications.",
    verificationHref: "/certificates/typescript-essential-training.pdf",
    skills: ["TypeScript", "Static typing", "JavaScript"],
  },
  {
    title: "Node.js Essential Training",
    issuer: "LinkedIn Learning",
    summary: "Course completion covering Node.js fundamentals for building server-side JavaScript applications.",
    verificationHref: "/certificates/nodejs-essential-training.pdf",
    skills: ["Node.js", "JavaScript", "Server-side development"],
  },
  {
    title: "AWS Essential Training for Developers",
    issuer: "LinkedIn Learning",
    summary: "Developer-focused introduction to AWS services and cloud application concepts.",
    verificationHref: "/certificates/aws-essential-training-for-developers.pdf",
    skills: ["AWS", "Cloud fundamentals", "Application development"],
  },
  {
    title: "Test Automation Foundations",
    issuer: "LinkedIn Learning",
    summary: "Course completion focused on test automation concepts and their role in software quality.",
    verificationHref: "/certificates/test-automation-foundations.pdf",
    skills: ["Test automation", "Quality engineering", "Testing strategy"],
  },
  {
    title: "Programming Foundations: Secure Coding",
    issuer: "LinkedIn Learning",
    period: "2018 course",
    summary: "Foundational secure-coding concepts for identifying and reducing common software risks.",
    verificationHref: "/certificates/programming-foundations-secure-coding.pdf",
    skills: ["Secure coding", "Input handling", "Security awareness"],
  },
  {
    title: "SQL Essential Training",
    issuer: "LinkedIn Learning",
    summary: "Course completion focused on SQL and working with relational data.",
    verificationHref: "/certificates/sql-essential-training.pdf",
    skills: ["SQL", "Relational data", "Queries"],
  },
  {
    title: "Introduction to Prompt Engineering for Generative AI",
    issuer: "LinkedIn Learning",
    summary: "Introduction to designing prompts and working effectively with generative AI tools.",
    verificationHref: "/certificates/prompt-engineering-for-generative-ai.pdf",
    skills: ["Generative AI", "Prompt design", "AI workflows"],
  },
  {
    title: "Software Development Life Cycle (SDLC)",
    issuer: "LinkedIn Learning",
    summary: "Overview of the software development lifecycle and the stages involved in delivering software.",
    verificationHref: "/certificates/software-development-lifecycle.pdf",
    skills: ["SDLC", "Software delivery", "Engineering process"],
  },
  {
    title: "Git Essential Training",
    issuer: "LinkedIn Learning",
    summary: "Course completion focused on Git version control and collaborative development workflows.",
    verificationHref: "/certificates/git-essential-training.pdf",
    skills: ["Git", "Version control", "Collaboration"],
  },
] satisfies readonly Certification[];

export const achievements = [
  { value: 95, suffix: "%+", label: "Model accuracy", detail: "Owner-provided figure for the research project." },
  { value: 50000, suffix: "+", label: "Frames processed", detail: "Water-flow analysis during IIT Dharwad research." },
  { value: 98, suffix: "%", label: "Resume screening accuracy", detail: "Owner-provided project result." },
  { value: null, suffix: "", label: "Enterprise software", detail: "Production clinical trial systems experience." },
] satisfies readonly Achievement[];

export const contact = {
  email: "smdtarik1244@gmail.com",
  github: "https://github.com/Tarik2025",
  linkedin: "https://www.linkedin.com/in/shaik-tarik-3a0504237/",
  resume: "/Pdfs/Tarik_SDE_Resume.pdf",
  location: "Proddatur, India",
  mapSearch: "https://www.google.com/maps/search/?api=1&query=Proddatur%2C%20India",
};

export const education = {
  school: "Central University of Karnataka",
  degree: "B.Tech · Electronics and Communication Engineering",
  period: "Nov 2021 — May 2025",
  cgpa: "8.9 / 10",
};

export const getProject = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);

export const getExperience = (slug: string): Experience | undefined =>
  experiences.find((experience) => experience.slug === slug);
