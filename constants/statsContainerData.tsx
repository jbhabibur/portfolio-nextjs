// constants/statsContainerData.tsx

import React from "react";
import { FaUser, FaGraduationCap, FaHeart } from "react-icons/fa";

export type ActiveSection = "personal" | "education" | "hobbies";

export interface MenuItem {
  id: ActiveSection;
  icon: React.ReactNode;
  highlightText: string;
  normalText: string;
  tag: string;
  dotColor: string;
}

export const statsMenuData: MenuItem[] = [
  {
    id: "personal",
    icon: <FaUser className="text-txt-muted text-sm group-hover:text-white" />,
    highlightText: "Personal Info",
    normalText: "Click to view contact details, location, and languages.",
    tag: "Bio",
    dotColor: "bg-[#4d5bce]",
  },
  {
    id: "education",
    icon: (
      <FaGraduationCap className="text-txt-muted text-sm group-hover:text-white" />
    ),
    highlightText: "Education",
    normalText: "Click to view degrees, university, and timeline.",
    tag: "Academic",
    dotColor: "bg-[#43d9ad]",
  },
  {
    id: "hobbies",
    icon: <FaHeart className="text-txt-muted text-sm group-hover:text-white" />,
    highlightText: "Hobbies & Interests",
    normalText: "Click to see what I love doing in my free time.",
    tag: "Life",
    dotColor: "bg-act-pink",
  },
];
