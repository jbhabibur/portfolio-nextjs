// app/constants/skillsData.ts

export interface Skill {
  name: string;
  proficiency: number;
  iconUrl: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  dotColor: string;
  skills: Skill[];
}

export const skillsData: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    dotColor: "bg-[#fea55f]",
    skills: [
      {
        name: "Python",
        proficiency: 90,
        iconUrl: "/images/skills/Python.svg",
      },
      {
        name: "JavaScript",
        proficiency: 80,
        iconUrl: "/images/skills/JavaScript.svg",
      },
      {
        name: "Go",
        proficiency: 40,
        iconUrl: "/images/skills/Go.svg",
      },
      {
        name: "C",
        proficiency: 75,
        iconUrl: "/images/skills/C.svg",
      },
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    dotColor: "bg-[#4d5bce]",
    skills: [
      {
        name: "Django",
        proficiency: 90,
        iconUrl: "/images/skills/Django.svg",
      },
      {
        name: "REST Framework",
        proficiency: 95,
        iconUrl: "/images/skills/DjangoRest.svg",
      },
      {
        name: "FastAPI",
        proficiency: 85,
        iconUrl: "/images/skills/FastAPI.svg",
      },
      {
        name: "Express.js",
        proficiency: 80,
        iconUrl: "/images/skills/Express.svg",
      },
      {
        name: "React.js",
        proficiency: 70,
        iconUrl: "/images/skills/React.svg",
      },
      {
        name: "Next.js",
        proficiency: 70,
        iconUrl: "/images/skills/Next.svg",
      },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    dotColor: "bg-[#43d9ad]",
    skills: [
      {
        name: "PostgreSQL",
        proficiency: 85,
        iconUrl: "/images/skills/PostgresSQL.svg",
      },
      {
        name: "MongoDB",
        proficiency: 80,
        iconUrl: "/images/skills/MongoDB.svg",
      },
      {
        name: "Redis",
        proficiency: 75,
        iconUrl: "/images/skills/Redis.svg",
      },
    ],
  },
  {
    id: "cloud",
    title: "Cloud",
    dotColor: "bg-[#4d5bce]",
    skills: [
      {
        name: "AWS",
        proficiency: 0,
        iconUrl: "/images/skills/AWS.svg",
      },
      {
        name: "Azure",
        proficiency: 0,
        iconUrl: "/images/skills/Azure.svg",
      },
      {
        name: "Github Actions",
        proficiency: 0,
        iconUrl: "/images/skills/GithubActions.svg",
      },
      {
        name: "Jenkins",
        proficiency: 0,
        iconUrl: "/images/skills/Jenkins.svg",
      },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    dotColor: "bg-[#4d5bce]",
    skills: [
      {
        name: "Docker",
        proficiency: 70,
        iconUrl: "/images/skills/Docker.svg",
      },
      {
        name: "Git",
        proficiency: 85,
        iconUrl: "/images/skills/Git.svg",
      },
      {
        name: "Linux",
        proficiency: 75,
        iconUrl: "/images/skills/Linux.svg",
      },
      {
        name: "Nginx",
        proficiency: 75,
        iconUrl: "/images/skills/NGINX.svg",
      },
    ],
  },
];
