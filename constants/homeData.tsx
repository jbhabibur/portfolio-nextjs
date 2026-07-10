// constants/homeData.tsx

import React from "react";

// Type definitions for component consumption and static type checking
export interface Skill {
  name: string;
  iconUrl: string;
}

/**
 * Core technology stack configuration.
 * References localized SVG vector assets for crisp UI rendering.
 */
export const skills: Skill[] = [
  { name: "Python", iconUrl: "/images/skills/Python.svg" },
  { name: "Django", iconUrl: "/images/skills/Django.svg" },
  { name: "Rest Framework", iconUrl: "/images/skills/DjangoREST.svg" },
  { name: "PostgreSQL", iconUrl: "/images/skills/PostgresSQL.svg" },
  { name: "GoLang", iconUrl: "/images/skills/Go.svg" },
  { name: "React", iconUrl: "/images/skills/React.svg" },
  { name: "Docker", iconUrl: "/images/skills/Docker.svg" },
  { name: "AWS", iconUrl: "/images/skills/AWS.svg" },
];

/**
 * Datasets for the typewriter text effect component.
 * Cycles sequentially on the landing page hero section.
 */
export const words: string[] = [
  "Fullstack Engineer",
  "Backend Architect",
  "Problem Solver",
  "Cloud Enthusiast",
  "DevOps Practitioner",
];

/**
 * Main introduction profile bio snippet with JSX highlight styling.
 * Optimized for software engineering roles with a focus on core tech pillars.
 */
export const professionalSummary: React.ReactNode = (
  <>
    A proficient,{" "}
    <span className="text-act-orange font-medium">
      self-taught Software Engineer
    </span>{" "}
    specializing in{" "}
    <span className="text-act-orange font-medium">
      Python, Golang, and JavaScript
    </span>
    , with expertise in frameworks such as{" "}
    <span className="text-act-orange font-medium">
      Django, REST Framework, Express (MERN), and Next.js
    </span>
    . Currently expanding expertise in{" "}
    <span className="text-act-orange font-medium">cloud platforms (AWS)</span>{" "}
    to design, deploy, and scale robust, high-performance applications.
  </>
);
