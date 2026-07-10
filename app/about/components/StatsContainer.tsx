// app/about/components/StatsContainer.tsx

"use client";

import React from "react";
import { motion } from "framer-motion";
import { statsMenuData, ActiveSection } from "@/constants/statsContainerData";
import {
  containerVariants,
  cardVariants,
} from "@/constants/animations/statsContainerVariants";

interface StatsContainerProps {
  activeSection: ActiveSection;
  setActiveSection: (section: ActiveSection) => void;
}

const dotColorMap: Record<string, string> = {
  blue: "bg-act-blue",
  orange: "bg-act-orange",
  pink: "bg-act-pink",
  green: "bg-act-green",
};

export default function StatsContainer({
  activeSection,
  setActiveSection,
}: StatsContainerProps): React.JSX.Element {
  return (
    <motion.div
      className="p-4 md:p-6 flex flex-col gap-4 bg-transparent h-full overflow-y-auto border-t lg:border-t-0 lg:border-l border-border-line hide-scrollbar"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* ─── Breadcrumb ─── */}
      <div className="text-[10px] text-txt-muted select-none font-mono mb-1">
        <span>Showing </span>
        <span className="text-white font-bold">all</span>
        <span> // </span>
        <span className="text-act-orange">{statsMenuData.length} found</span>
      </div>

      {/* ─── Cards Grid ─── */}
      <div className="grid grid-cols-1 gap-3 max-w-xl w-full">
        {statsMenuData.map((item) => {
          const isSelected = activeSection === item.id;
          const dotBgClass =
            dotColorMap[item.dotColor] || item.dotColor || "bg-act-blue";

          return (
            <motion.div
              key={item.id}
              variants={cardVariants}
              onClick={() => setActiveSection(item.id)}
              className={`bg-bg-sidebar/40 backdrop-blur-md border rounded-lg overflow-hidden flex flex-col shadow-lg transition-all duration-300 group cursor-pointer ${
                isSelected
                  ? "border-act-blue ring-1 ring-act-blue/20"
                  : "border-border-line hover:border-act-blue/60 hover:scale-[1.01]"
              }`}
            >
              {/* Header */}
              <div className="h-9 w-full bg-gradient-to-br from-bg-main/90 to-bg-sidebar/40 flex items-center justify-between border-b border-border-line px-3">
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-bg-main text-txt-muted border border-border-line flex items-center gap-1.5 font-mono">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${dotBgClass} animate-pulse`}
                  />
                  {item.tag}
                </span>
                <div className="text-txt-muted group-hover:text-act-orange scale-90 transition-transform">
                  {item.icon}
                </div>
              </div>

              {/* Body */}
              <div className="p-3 flex flex-col gap-1.5">
                <div>
                  <h3
                    className={`font-sans text-sm font-bold ${isSelected ? "text-act-orange" : "text-white group-hover:text-act-blue"}`}
                  >
                    {item.highlightText}
                  </h3>
                  <p className="text-txt-muted text-[11px] leading-snug font-sans">
                    {item.normalText}
                  </p>
                </div>

                {/* Footer */}
                <div className="border-t border-border-line/30 pt-1.5 mt-1 text-[10px] font-mono select-none">
                  <span
                    className={
                      isSelected ? "text-act-green font-bold" : "text-txt-muted"
                    }
                  >
                    {isSelected ? "● active-section" : "○ view-section"}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
