export interface Project {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  category: string;
  description: string;
  liveUrl: string;
  techStack: string[];
  features: string[];
  architecture: string;
  problemSolved: string;
  accentColor: string;
  image: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  duration: string;
  type: "Experience" | "Leadership";
  highlights: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  verifyUrl: string;
}

export const PERSONAL_INFO = {
  name: "Sneha Gawande",
  monogram: "SG",
  title: "Software Engineer | Full Stack Developer",
  tagline:
    "Building scalable, responsive and user-focused web applications through modern frontend and backend technologies.",
  about:
    "I'm a Computer Science and Engineering graduate with hands-on experience in full-stack web development, software engineering and API integration. I enjoy building end-to-end applications, developing scalable backend systems, creating responsive user interfaces, debugging and solving technical problems. My experience includes working with React.js, Next.js, Node.js, Express.js and databases. I'm actively seeking entry-level Software Engineer (SDE), Full Stack Developer or Frontend Developer opportunities where I can contribute to real-world software development.",
  location: "Pune, Maharashtra",
  email: "gawandesneha568@gmail.com",
  github: "https://github.com/Snehaa015",
  linkedin: "https://www.linkedin.com/in/sneha-gawande-59761a25b",
  resumePath: "/Sneha_Gawande_Resume.pdf",
};

export const SKILL_CATEGORIES = [
  {
    category: "Programming Languages",
    skills: ["JavaScript", "Java", "Python", "TypeScript"],
  },
  {
    category: "Frontend Development",
    skills: [
      "React.js",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive Web Design",
    ],
  },
  {
    category: "Backend Development",
    skills: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "Authentication (JWT)",
      "API Integration",
    ],
  },
  {
    category: "Databases",
    skills: ["MongoDB", "MySQL", "Firebase"],
  },
  {
    category: "AI Integration",
    skills: ["Gemini AI", "Vapi AI", "Grok AI API", "IBM Watson", "NLP"],
  },
  {
    category: "Dev Tools & Cloud",
    skills: ["Git", "GitHub", "Postman", "VS Code", "Vercel", "Render", "CI/CD"],
  },
  {
    category: "Design Tools",
    skills: ["Figma", "Canva"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "prepwise",
    title: "PREPWISE",
    subtitle: "AI-Based Interview Simulator",
    duration: "January – May 2026",
    category: "Full Stack • AI",
    description:
      "Built an AI-powered mock interview platform with real-time voice interviews, adaptive questions, and automated performance feedback.",
    liveUrl: "https://the-prepwise.vercel.app/",
    techStack: [
      "Next.js",
      "TypeScript",
      "Firebase",
      "Gemini AI",
      "Vapi AI",
      "Tailwind CSS",
      "NLP",
    ],
    features: [
      "Real-time voice-based interview simulation powered by Vapi AI",
      "Adaptive question generation tailored to candidate responses via Gemini AI",
      "Automated structured performance feedback and evaluation",
      "100% responsive UI across mobile, tablet, and desktop breakpoints",
    ],
    architecture:
      "Next.js App Router with TypeScript frontend, Firebase for authentication and session persistence, and dual AI orchestration (Vapi AI for low-latency voice streaming + Gemini AI for dynamic NLP evaluation).",
    problemSolved:
      "Bridges the gap between static interview prep and real-world technical interviews by simulating live conversational pressure with instant, actionable feedback.",
    accentColor: "#2C3E50",
    image: "/projects/prepwise.jpg",
  },
  {
    id: "foldx",
    title: "FOLDX",
    subtitle: "Full-Stack Wallet E-Commerce Platform",
    duration: "October – December 2026",
    category: "Full Stack • E-Commerce",
    description:
      "Developed a responsive wallet e-commerce platform featuring product filtering, cart, wishlist, coupons, Razorpay payment integration, and an admin dashboard.",
    liveUrl: "https://foldxweb.vercel.app/",
    techStack: [
      "React.js",
      "Vite",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "Razorpay",
      "Cloudinary",
      "JWT",
      "SMTP",
      "PDFKit",
    ],
    features: [
      "Product filtering, cart, wishlist, and coupon code engine",
      "JWT authentication with HTTP-only cookies and Role-Based Access Control (RBAC)",
      "Razorpay payment gateway integration with automated PDFKit invoices",
      "Admin dashboard with Cloudinary image uploads and SMTP email notifications",
    ],
    architecture:
      "Decoupled MERN architecture: React + Vite + Redux Toolkit client deployed on Vercel, communicating with a Node.js/Express REST API and MongoDB/Mongoose backend on Render.",
    problemSolved:
      "Delivered a production-grade e-commerce workflow with secure stateless auth, transactional order/invoice generation, and role-based inventory management.",
    accentColor: "#1E293B",
    image: "/projects/foldx.jpg",
  },
  {
    id: "tripnest",
    title: "TripNest",
    subtitle: "AI-Powered Smart Travel Planner",
    duration: "May – June 2026",
    category: "Full Stack • AI & OCR",
    description:
      "Developed an AI-powered travel planning platform with day-wise itineraries, weather information, packing lists, and OCR-based document parsing.",
    liveUrl: "https://tripnest-6hua.vercel.app/",
    techStack: [
      "Next.js",
      "React.js",
      "Node.js",
      "TypeScript",
      "Grok AI API",
      "OCR",
      "Tailwind CSS",
      "REST APIs",
    ],
    features: [
      "Interactive day-wise itineraries with tourist attractions and restaurant picks",
      "OCR-based automated parsing for travel documents",
      "Real-time weather updates, packing checklists, and transportation details",
      "Clean, responsive travel dashboard with structured API data flow",
    ],
    architecture:
      "Next.js + TypeScript frontend paired with Node.js REST endpoints integrating Grok AI for itinerary synthesis and OCR pipelines for document extraction.",
    problemSolved:
      "Eliminates fragmented trip planning by unifying itinerary generation, weather context, packing checklists, and document parsing in one interface.",
    accentColor: "#1F3A3D",
    image: "/projects/tripnest.jpg",
  },
  {
    id: "finflow",
    title: "Finflow",
    subtitle: "Expense Management Web Application",
    duration: "January – May 2025",
    category: "Full Stack • FinTech",
    description:
      "Developed a responsive full-stack expense management application featuring expense categorization, tracking, and visual analytics.",
    liveUrl: "https://finflow04.netlify.app/",
    techStack: [
      "React.js",
      "Node.js",
      "Tailwind CSS",
      "JavaScript",
      "HTML5",
      "CSS3",
    ],
    features: [
      "Streamlined expense logging, categorization, and real-time tracking",
      "Visual expense breakdown for clearer personal finance insights",
      "Optimized UI component structure and frontend-backend data flow",
      "Fast, responsive navigation across devices",
    ],
    architecture:
      "Component-driven React.js frontend styled with Tailwind CSS, backed by Node.js APIs for structured expense state and persistence.",
    problemSolved:
      "Simplifies personal expense tracking by replacing manual spreadsheets with an intuitive, categorized visual dashboard.",
    accentColor: "#27372C",
    image: "/projects/finflow.jpg",
  },
];

export const EDUCATION = {
  degree: "B.Tech – Computer Science and Engineering",
  institution: "Samrat Ashok Technological Institute (SATI)",
  location: "Vidisha, Madhya Pradesh",
  duration: "August 2022 – May 2026",
  cgpa: "7.58 / 10",
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Web Developer Intern",
    organization: "Amvelt Venture Studio",
    location: "Remote",
    duration: "April – June 2026",
    type: "Experience",
    highlights: [
      "Built and customized a content management system (CMS) tailored to client workflows using JavaScript, REST APIs, and responsive UI components.",
      "Collaborated in an Agile environment to deliver scalable web solutions across 4+ client requirements.",
      "Contributed to website optimization, bug fixing, and responsive design across desktop and mobile devices.",
    ],
  },
  {
    role: "Artificial Intelligence Intern",
    organization: "International Business Machines (IBM)",
    location: "Remote",
    duration: "July – August 2024",
    type: "Experience",
    highlights: [
      "Integrated IBM Watson APIs to build interactive features, handling JSON data parsing and structuring UI workflows.",
      "Engineered end-to-end solution flows that clarified user interactions and improved usability during internal testing.",
      "Delivered system architecture and performance insights to a cross-functional team of 5–7 members.",
    ],
  },
  {
    role: "Convenor",
    organization: "FLUX Club, SATI",
    location: "Vidisha, MP",
    duration: "April 2024 – May 2026",
    type: "Leadership",
    highlights: [
      "Led a 10+ member team and coordinated 5+ technical and cultural events through structured planning and task allocation.",
      "Managed end-to-end event execution, creative content, and cross-team communication.",
    ],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "GenAI Powered Data Analytics",
    issuer: "TATA",
    year: "2025",
    verifyUrl:
      "https://drive.google.com/file/d/1UmIXWMA5xImyn2gzvF7mVif12mJX2iBc/view",
  },
  {
    title: "The Complete Python Pro Bootcamp",
    issuer: "Udemy",
    year: "2025",
    verifyUrl:
      "https://drive.google.com/file/d/1dpBbwGpXOHhexujPSzQ6krYOPb16iNqh/view",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    year: "2024",
    verifyUrl:
      "https://drive.google.com/file/d/1IcKLmx0R5LW_o-Sax5C5L2d4XiKQOU_e/view",
  },
  {
    title: "Microsoft Azure Fundamentals",
    issuer: "Microsoft",
    year: "2024",
    verifyUrl:
      "https://drive.google.com/file/d/15_QeFiQkwP0fLBV4hD5Izwc2YjZA5g9W/view",
  },
];
