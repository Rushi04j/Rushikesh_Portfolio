export interface SiteConfig {
  name: string;
  role: string;
  company: string;
  location: string;
  email: string;
  avatarUrl: string;
  // External URLs - leave empty string to gracefully hide links/buttons
  linkedinUrl: string;
  resumeUrl: string;
  githubUrl: string;
  twitterUrl: string;
  siteUrl: string;
  seoTitle: string;
  seoDescription: string;
  navItems: { label: string; href: string }[];
}

export const siteConfig: SiteConfig = {
  name: "Rushikesh Joshi",
  role: "Associate Solution Consultant",
  company: "FireFlink",
  location: "Bengaluru, India · Open to Relocation (Hyderabad / Pune)",
  email: "rj751054@gmail.com",
  avatarUrl: "/images/rushikesh-joshi.jpg",
  // Configure real URLs here when available. When empty, buttons/links stay safely hidden.
  linkedinUrl: "https://www.linkedin.com/in/rushikesh-joshi2004/",
  resumeUrl: "",   // e.g. "/resume.pdf" or external URL
  githubUrl: "https://github.com/Rushi04j",
  twitterUrl: "",
  siteUrl: "https://rushikeshjoshi.dev",
  seoTitle: "Rushikesh Joshi | Associate Solution Consultant",
  seoDescription:
    "Portfolio of Rushikesh Joshi — Associate Solution Consultant at FireFlink. Listening to engineering teams, running SaaS product demos, and helping solve software testing bottlenecks.",
  navItems: [
    { label: "About", href: "#about" },
    { label: "How I Work", href: "#how-i-work" },
    { label: "Experience", href: "#experience" },
    { label: "Scenarios", href: "#case-studies" },
    { label: "Notes", href: "#notes" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
};
