// constants/projectsData.ts

export interface Project {
  title: string;
  description: string;
  tags: string[];
  categories: number[];
  imageUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface Category {
  id: number;
  title: string;
  dotColor: string;
}

export const categories: Category[] = [
  { id: 1, title: "Full-Stack", dotColor: "bg-[#4d5bce]" },
  { id: 2, title: "React", dotColor: "bg-[#43d9ad]" },
  { id: 3, title: "Django", dotColor: "bg-[#e99287]" },
];

export const projectData: Project[] = [
  {
    title: "Haven Healthcare",
    description: "A comprehensive doctor-patient management system.",
    tags: ["Django", "PostgreSQL"],
    categories: [1, 3],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "MensFashion E-Commerce",
    description: "Premium minimalist e-commerce platform.",
    tags: ["MERN Stack", "Redux"],
    categories: [1, 2],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "System Design Handbook",
    description: "Interactive documentation repository.",
    tags: ["Next.js", "Framer Motion"],
    categories: [2],
    githubUrl: "#",
  },
];
