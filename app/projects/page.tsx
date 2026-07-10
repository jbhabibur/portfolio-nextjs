// app/projects/page.tsx

"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { projectData, categories } from "@/constants/projectsData";
import ProjectCard from "@/app/projects/components/ProjectCard";

export default function ProjectsPage() {
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);

  const toggleCategory = (id: number) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  };

  const visibleProjects =
    selectedCategories.length === 0
      ? projectData
      : projectData.filter((project) =>
          project.categories.some((catId) =>
            selectedCategories.includes(catId),
          ),
        );

  return (
    <div className="w-full h-full flex flex-col font-mono text-xs">
      {/* IDE Top Navigation Tab (Only current page) */}
      <div className="w-full flex items-center border-b border-border-line bg-bg-sidebar/40">
        <div className="border-r border-border-line bg-bg-main/80 px-5 py-3 border-b-2 border-b-act-orange flex items-center gap-4">
          <span className="text-white">projects.js</span>
          <Link href="/" className="text-txt-muted hover:text-white">
            ✕
          </Link>
        </div>
      </div>

      {/* Workspace Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-56 border-r border-border-line p-4 space-y-4">
          <div className="text-txt-muted uppercase">Filter</div>
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => toggleCategory(cat.id)}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div
                className={`w-4 h-4 border rounded-sm flex items-center justify-center ${selectedCategories.includes(cat.id) ? "bg-act-orange border-act-orange" : "border-txt-muted"}`}
              >
                {selectedCategories.includes(cat.id) && (
                  <span className="text-[10px] text-black">✓</span>
                )}
              </div>
              <span className={`w-2.5 h-2.5 rounded-sm ${cat.dotColor}`} />
              <span
                className={
                  selectedCategories.includes(cat.id)
                    ? "text-white"
                    : "text-txt-muted"
                }
              >
                {cat.title}
              </span>
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 p-8 overflow-y-auto">
          <div className="mb-6 text-txt-muted">
            {visibleProjects.length} projects found
          </div>
          <motion.div layout className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
