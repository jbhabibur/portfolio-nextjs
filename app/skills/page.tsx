// app/skills/page.tsx

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { skillsData } from "@/constants/skillsData";

export default function SkillsPage() {
  const [openCategories, setOpenCategories] = useState<string[]>(
    skillsData.map((category) => category.id),
  );

  const toggleCategory = (id: string) => {
    setOpenCategories((prev) =>
      prev.includes(id) ? prev.filter((catId) => catId !== id) : [...prev, id],
    );
  };

  return (
    <div className="w-full h-full flex flex-col font-mono text-xs">
      {/* IDE Top Navigation Tab */}
      <div className="w-full flex items-center border-b border-border-line bg-bg-sidebar/40">
        <div className="border-r border-border-line bg-bg-main/80 px-5 py-3 border-b-2 border-b-act-orange flex items-center gap-4">
          <span className="text-white">skills.js</span>
          <Link href="/" className="text-txt-muted hover:text-white">
            ✕
          </Link>
        </div>
      </div>

      {/* Workspace Content */}
      <div className="flex-1 p-6 lg:p-12 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3 text-white font-sans">
              Skills & Expertise
            </h1>
            <p className="text-txt-muted text-sm sm:text-base">
              {"// A comprehensive overview of my technical proficiencies"}
            </p>
          </div>

          <div className="space-y-6">
            {skillsData.map((category) => {
              const isOpen = openCategories.includes(category.id);

              return (
                <motion.div
                  key={category.id}
                  layout
                  className="border border-border-line rounded-xl bg-bg-sidebar/40 backdrop-blur-md overflow-hidden shadow-2xl"
                >
                  <button
                    onClick={() => toggleCategory(category.id)}
                    className="w-full flex items-center justify-between p-5 bg-bg-sidebar/60 hover:bg-bg-sidebar/80 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${category.dotColor}`}
                      />
                      <span className="text-base sm:text-lg font-medium text-txt-primary hover:text-white transition-colors">
                        {category.title}
                      </span>
                    </div>
                    <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
                      <svg
                        className="w-5 h-5 text-txt-muted"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        fill="none"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-border-line"
                      >
                        <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                          {category.skills.map((skill) => (
                            <div
                              key={skill.name}
                              className="p-5 rounded-xl border border-border-line bg-bg-sidebar/70 hover:scale-105 transition-transform duration-300"
                            >
                              <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-lg bg-zinc-800/60 border border-border-line flex items-center justify-center p-2 relative">
                                  <Image
                                    src={skill.iconUrl}
                                    alt={skill.name}
                                    fill
                                    sizes="48px"
                                    className="object-contain p-2"
                                    unoptimized
                                  />
                                </div>
                                <h3 className="text-base font-semibold text-txt-primary">
                                  {skill.name}
                                </h3>
                              </div>
                              <div className="space-y-2">
                                <div className="w-full bg-bg-main h-2 rounded-full overflow-hidden border border-border-line">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${skill.proficiency}%` }}
                                    transition={{
                                      duration: 1,
                                      ease: "easeOut",
                                    }}
                                    className="bg-gradient-to-r from-act-blue to-act-green h-full rounded-full"
                                  />
                                </div>
                                <div className="flex justify-between text-xs text-txt-muted">
                                  <span>Proficiency</span>
                                  <span className="text-act-green">
                                    {skill.proficiency}%
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
