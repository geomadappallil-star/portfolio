export const profile = {
  name: "Jeo Joseph",
  title: "Full Stack AI Engineer",
  subtitle: "AI Coding Agent Developer",
  tagline: "I build end-to-end products and turn AI workflows into shipping software.",
  location: "Idukki, Kerala, India",
  email: "geomadappallil@gmail.com",
  phone: "+91 8848401235",
  linkedin: "https://linkedin.com/in/jeo-joseph",
  instagram: "https://www.instagram.com/jeo.j_/",
  // Drop your resume PDF into /public with this exact name to enable "Download CV"
  cv: "/Jeo_Joseph_Resume.pdf",
  // Drop your photo into /public with this exact name
  photo: "/profile.jpg",
  summary:
    "Full Stack Engineer with 5+ years building end-to-end features across React and Angular frontends and Node.js and Python microservices, integrated with REST APIs and event-driven streams. Specialized in AI-driven development: high proficiency with AI coding agents, prompt engineering for production-quality code, and authoring agent customisations — agents, skills, hooks, MCP servers, and plugins. Experienced in multi-agent AI applications and agentic workflows using Agent SDKs, RAG pipelines, and semantic search. Strong advocate of TDD, CI/CD automation, and cloud-native deployment on AWS.",
};

export const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "15+", label: "Projects Delivered" },
  { value: "4", label: "Companies" },
  { value: "AI", label: "First Workflows" },
];

export type SkillGroup = { category: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["TypeScript", "JavaScript (ES6+)", "Python", "HTML/CSS"],
  },
  {
    category: "Frontend",
    skills: [
      "React",
      "Next.js",
      "Angular",
      "Micro-Frontend (single-spa / Module Federation)",
      "HTML5",
      "CSS",
    ],
  },
  {
    category: "Backend & APIs",
    skills: [
      "Node.js",
      "Express.js",
      "Moleculer.js",
      "Java (Spring Boot)",
      "FastAPI",
      "REST",
      "GraphQL",
      "Microservices",
      "RabbitMQ",
      "BullMQ",
      "Kafka",
    ],
  },
  {
    category: "AI Coding Agents & Workflows",
    skills: [
      "GitHub Copilot",
      "Claude Code",
      "Kiro",
      "node-red",
      "Antigravity",
      "Agent Customisations (Agents, Skills, Hooks, MCP, Plugins)",
    ],
  },
  {
    category: "AI Integration & Automation",
    skills: [
      "LangChain",
      "LangFlow",
      "RAG Pipelines",
      "Vector Search",
      "Embeddings",
      "Multi-Agent Orchestration",
      "Agent SDKs",
      "Prompt Engineering",
      "Semantic Search",
      "OpenAI APIs",
      "Netflix Conductor",
      "Kestra",
    ],
  },
  {
    category: "Data & Databases",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB Atlas (Vector Search)",
      "Redis",
      "DynamoDB",
      "Firebase",
      "ClickHouse",
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      "AWS (Lambda, Fargate, EC2, Cognito, CDK)",
      "Docker",
      "Kubernetes (EKS)",
      "GitHub Actions",
      "Bitbucket Pipelines",
      "Serverless Framework",
    ],
  },
  {
    category: "Testing & Observability",
    skills: [
      "Jest",
      "Playwright",
      "TDD",
      "Structured Logging (CloudWatch / Datadog)",
      "Performance Profiling",
    ],
  },
];

// Compact marquee list of headline technologies
export const marqueeSkills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Moleculer.js",
  "Python",
  "FastAPI",
  "LangChain",
  "RAG",
  "Claude Code",
  "AWS",
  "Docker",
  "Kubernetes",
  "PostgreSQL",
  "MongoDB",
  "Kafka",
  "GraphQL",
  "Angular",
];

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  points: string[];
};

export const experiences: Experience[] = [
  {
    role: "Senior Software Developer",
    company: "Innovation Incubator Advisory",
    location: "Thiruvananthapuram, India",
    period: "07/2025 – Present",
    points: [
      "Accelerated feature delivery using AI coding agents (GitHub Copilot, Claude Code) with structured prompt engineering, validation, and refinement to ensure correctness, security compliance, and engineering standards.",
      "Authored AI agent customisations — custom agents, skills, hooks, and MCP servers — to extend coding-agent capabilities without sacrificing code quality.",
      "Built agentic AI applications and RAG pipelines using Agent SDKs, LangChain, OpenAI, and MongoDB Atlas Vector Search, orchestrating workflows where agents collaborate and hand off tasks.",
      "Designed and delivered end-to-end features across React frontends and Node.js microservices, integrated with secure REST layers and external platforms (Acumatica ERP, AT&T APIs) at 100% data integrity.",
      "Implemented CI/CD pipelines and cloud-native infra using GitHub Actions, AWS CDK, Fargate, Lambda, and Docker.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Travtech Software Private Limited",
    location: "Bangalore, India",
    period: "06/2024 – 07/2025",
    points: [
      "Developed scalable microservices and REST APIs in Node.js and Python, driving distributed system reliability.",
      "Engineered automated business workflows and data-extraction pipelines with Kestra and Netflix Orchestrator, improving system efficiency by 30%.",
      "Optimized relational and analytical databases (MySQL, ClickHouse, PostgreSQL) for high-performance reporting and consistent state management.",
      "Created reusable API-driven services and utilities enabling cross-functional teams to build and scale faster.",
    ],
  },
  {
    role: "Senior Software Engineer",
    company: "UST Global",
    location: "Cochin, India",
    period: "07/2022 – 01/2024",
    points: [
      "Developed and managed secure GraphQL and REST APIs for a high-traffic enterprise insurance platform.",
      "Collaborated with product, design, and architecture teams to design highly available, secure cloud architectures with strict performance tuning.",
      "Mentored engineering teams on modern web development, clean TypeScript/JavaScript principles, and maintainable architecture patterns.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Gadgeon Smart Systems",
    location: "Cochin, India",
    period: "09/2020 – 07/2022",
    points: [
      "Led end-to-end development of healthcare applications, building responsive Angular/TypeScript interfaces over secure Node.js backends.",
      "Built processing pipelines for structured healthcare datasets and unstructured document uploads.",
      "Built and deployed serverless cloud applications on AWS with continuous monitoring.",
      "Partnered with cross-functional teams through agile practices to deliver continuous, incremental value.",
    ],
  },
];

export type Project = {
  name: string;
  featured?: boolean;
  description: string;
  tech: string[];
};

export const projects: Project[] = [
  {
    name: "Telecom POS System",
    featured: true,
    description:
      "A scalable Point-of-Sale platform for a telecom provider handling in-store sales, device activations, plan management, and payment processing. Distributed backend built with Moleculer.js microservices for high-throughput transaction handling and service orchestration, paired with a responsive React frontend for store agents — delivered with an AI-driven development workflow.",
    tech: ["React", "Node.js", "Moleculer.js", "Microservices", "AWS", "AI-Driven Dev"],
  },
  {
    name: "Booking Website Re-Architecture",
    featured: true,
    description:
      "Transformed a monolithic booking system into a scalable Node.js microservices architecture driven by orchestrated business workflows. Integrated a headless CMS for dynamic content and deployed on AWS Fargate for elastic, containerized scaling — using Claude Code as an AI pair programmer to accelerate scaffolding.",
    tech: ["Node.js", "Microservices", "Headless CMS", "AWS Fargate", "LangChain", "Claude Code"],
  },
  {
    name: "Resume Manager Web App",
    featured: true,
    description:
      "A full-stack resume monitoring system for administrators to view, search, and edit employee details. Implemented a RAG pipeline with agentic tool-calling flows to extract key data from unstructured PDF resumes and auto-generate contextual candidate summaries.",
    tech: ["Angular", "Node.js", "MySQL", "OpenAI", "RAG", "Agentic Workflows"],
  },
  {
    name: "Digital Front Door Cloud App",
    description:
      "A wellbeing portal for Anthem clients to schedule clinical appointments through a modern, responsive interface. Built secure authentication and access control with AWS Cognito and integrated backend APIs for intent-driven, self-service booking.",
    tech: ["Angular 9", "Node.js", "AWS Cognito"],
  },
  {
    name: "Health Connect Cloud App",
    description:
      "A remote patient monitoring application for C3 Medical with real-time data flows and interactive data-visualization dashboards for clinicians. Integrated semantic search to query unstructured clinical notes and surface relevant patient context on demand.",
    tech: ["Angular", "Node.js", "AWS", "Semantic Search"],
  },
  {
    name: "PhoneSafe Cloud App",
    description:
      "A driver monitoring system with real-time event notifications and live location tracking. Engineered automated alerting workflows and integrated Twilio for SMS and Google Maps for geospatial visualization.",
    tech: ["Angular", "Node.js", "DynamoDB", "Twilio", "Google Maps"],
  },
  {
    name: "Elira Cloud App",
    description:
      "A scalable weight-loss therapy application with real-time data synchronization across devices. Firebase powers live updates with AWS supporting scalable, reliable infrastructure.",
    tech: ["Angular", "Node.js", "Firebase", "AWS"],
  },
  {
    name: "Flex Pay Integration",
    description:
      "Integrated Flex Pay as a payment option within an existing booking engine, enabling flexible installment payments. Implemented secure API layers for payment processing, using Claude Code to generate test coverage and validate secure transactional flows.",
    tech: [".NET", "JavaScript", "API Integration", "Claude Code"],
  },
];

export type Education = {
  degree: string;
  field: string;
  school: string;
  period: string;
};

export const education: Education[] = [
  {
    degree: "B.E./B.Tech",
    field: "Electronics and Communication Engineering",
    school: "M A College of Engineering, Kothamangalam",
    period: "2016 – 2020",
  },
  {
    degree: "MBA",
    field: "Systems and Operations Management",
    school: "Jain University, Bangalore",
    period: "2022 – 2023",
  },
];

// Beyond code — painting / art.
// Drop images into public/art/ (e.g. 1.jpg … 6.jpg). Missing images fall back
// to a colored placeholder tile automatically, so this never breaks the build.
export const artBlurb =
  "Away from the keyboard, I paint. It's where I slow down, play with color and composition, and keep the creative muscle sharp — the same eye for detail I bring to building products.";

export type Artwork = {
  title: string;
  medium: string;
  src: string;
  tint: string;
  aspect: string;
};

// One photo per medium. Files live in public/art/.
export const artworks: Artwork[] = [
  {
    title: "Watercolour",
    medium: "Interior & travel studies",
    src: "/art/watercolor.jpg",
    tint: "from-violet-500/30 to-amber-400/20",
    aspect: "aspect-[4/5]",
  },
  {
    title: "Pencil & Graphite",
    medium: "Portrait studies with watercolour wash",
    src: "/art/pencil.jpeg",
    tint: "from-rose-500/30 to-sky-500/20",
    aspect: "aspect-[4/5]",
  },
  {
    title: "Charcoal",
    medium: "Atmospheric figures on toned paper",
    src: "/art/charcoal.jpg",
    tint: "from-zinc-500/30 to-yellow-500/10",
    aspect: "aspect-[16/11]",
  },
];
