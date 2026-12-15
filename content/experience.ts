export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: "full-time" | "internship" | "training";
  period: string;
  location?: string;
  description?: string;
  highlights?: string[];
  skills?: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "fireflink-fulltime",
    role: "Associate Solution Consultant",
    organization: "FireFlink",
    type: "full-time",
    period: "Aug 2026 – Present",
    location: "Bengaluru · US-Facing Team",
    highlights: [
      "Conducted tailored SaaS product demos and discovery calls for prospective engineering and QA teams across the US market.",
      "Built daily outreach and discovery conversations with Engineering Managers, QA Leads, and Directors via LinkedIn and calls to uncover testing bottlenecks.",
      "Translated complex customer workflows into clear product walkthroughs, including AI-assisted test automation capabilities.",
      "Partnered with internal engineering teams to scope, manage, and support multi-week Proofs of Concept (POCs) across full evaluation cycles.",
    ],
    skills: ["SaaS Product Demos", "Customer Discovery", "POC Support", "AI-Assisted Testing"],
  },
  {
    id: "fireflink-intern",
    role: "Solution Consultant Intern",
    organization: "FireFlink",
    type: "internship",
    period: "Jun 2026 – Aug 2026",
    location: "Bengaluru",
    highlights: [
      "Learned SDLC, QA automation fundamentals, and FireFlink's end-to-end testing workflows.",
      "Shadowed live customer discovery calls and practiced tailoring product demos to real pain points.",
      "Earned a full-time offer as an Associate Solution Consultant on the US-facing team.",
    ],
    skills: ["SDLC Fundamentals", "QA Automation Basics", "Pre-Sales Onboarding"],
  },
  {
    id: "qspiders-training",
    role: "Java Full-Stack Training",
    organization: "QSpiders",
    type: "training",
    period: "Post-College Training",
    location: "Hyderabad",
    description:
      "Completed post-graduate technical training in Core Java (OOP), HTML/CSS, and SQL. This built the technical foundation I use today to discuss architecture and databases confidently with engineering teams.",
    skills: ["Core Java (OOP)", "SQL", "HTML/CSS"],
  },
  {
    id: "zidio-intern",
    role: "Frontend Intern",
    organization: "Zidio Development",
    type: "internship",
    period: "3 Months",
    location: "Remote",
    highlights: [
      "Built responsive web pages and UI components using HTML, CSS, and browser developer tools.",
      "Collaborated within a remote team environment to deliver frontend tasks on schedule.",
    ],
    skills: ["HTML", "CSS", "Responsive UI"],
  },
];

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period?: string;
  location?: string;
  score: string;
  details?: string;
}

export const educationList: EducationItem[] = [
  {
    id: "btech-cse",
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Nagpur Institute of Technology",
    period: "2022 – 2026",
    location: "Nagpur",
    score: "CGPA: 8.04 / 10",
    details:
      "Core coursework in data structures, algorithms, databases (DBMS), operating systems, and computer networks.",
  },
  {
    id: "hsc",
    degree: "Higher Secondary (HSC, 12th)",
    institution: "Maharashtra State Board",
    location: "Nagpur",
    score: "79%",
    details: "Science stream with Mathematics and Computer Science.",
  },
  {
    id: "ssc",
    degree: "Secondary School (SSC, 10th)",
    institution: "Somalwar High School",
    location: "Nagpur",
    score: "92%",
    details: "Strong academic foundation in Science and Mathematics.",
  },
];
