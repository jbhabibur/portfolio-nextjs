// app/projects/components/ProjectCard.tsx

"use client";

import Image from "next/image";
import { Project } from "@/constants/projectsData";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="bg-bg-sidebar bg-opacity-40 backdrop-blur-md border border-border-line hover:border-act-blue rounded-xl overflow-hidden flex flex-col justify-between shadow-2xl transition-all duration-300 group hover:scale-[1.02]">
      {/* Top Section Asset Container: Image Mock Window or Custom Theme Placeholder */}
      <div className="h-44 w-full bg-gradient-to-br from-bg-main via-bg-sidebar/50 to-bg-main relative flex flex-col items-center justify-center border-b border-border-line overflow-hidden group-hover:from-bg-main/90 transition-all duration-500">
        {project.imageUrl ? (
          /* Standard Render: Project Showcase Image (Only when URL exists) */
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            className="object-cover opacity-50 group-hover:opacity-75 group-hover:scale-105 transition-all duration-500"
            sizes="(max-width: 1200px) 100vw, 50vw"
          />
        ) : (
          /* Premium Minimalist IDE Styled Placeholder (No Image tag or alt attribute here) */
          <div className="absolute inset-0 w-full h-full p-4 flex flex-col justify-between font-mono text-[10px] select-none bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:1rem_1rem]">
            {/* Visual Terminal/IDE Header */}
            <div className="w-full flex items-center justify-between opacity-40 group-hover:opacity-70 transition-opacity">
              <div className="flex gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
                <span className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
              </div>
              <span className="text-txt-muted text-[9px] uppercase tracking-widest">
                {project.tags[0] || "Component"} // preview
              </span>
            </div>

            {/* Premium Minimal Abstract Grid Icon for Visual Balance */}
            <div className="flex flex-col items-center justify-center flex-1 my-2 transform group-hover:-translate-y-1 transition-transform duration-500">
              <div className="w-8 h-8 rounded-lg border border-border-line border-opacity-60 bg-bg-main bg-opacity-40 flex items-center justify-center opacity-40 group-hover:opacity-80 group-hover:border-act-blue transition-all">
                <span className="text-act-blue text-xs font-bold">
                  &lt;/&gt;
                </span>
              </div>
            </div>

            {/* Layout Status Line */}
            <div className="w-full flex justify-between text-txt-muted opacity-30 text-[9px] font-light">
              <span>[STATUS: READY]</span>
              <span>LOC: 0x7FFF</span>
            </div>
          </div>
        )}

        {/* Tag Badge overlaying on top of the image/placeholder container */}
        <span className="text-xs absolute top-3 left-4 px-2 py-0.5 rounded bg-bg-main/90 text-txt-muted text-[10px] border border-border-line z-10 backdrop-blur-sm shadow-sm">
          {project.tags[0]}
        </span>

        {/* Subtags overlay listed horizontally */}
        <div className="flex gap-1.5 absolute bottom-3 left-4 z-10 bg-bg-main/80 px-2 py-0.5 rounded backdrop-blur-sm border border-border-line border-opacity-50 shadow-sm">
          {project.tags.slice(1).map((t) => (
            <span key={t} className="text-[10px] text-txt-muted opacity-90">
              · {t}
            </span>
          ))}
        </div>
      </div>

      {/* Central Project Information Description Body Box */}
      <div className="p-5 flex flex-col justify-between flex-1 gap-4 bg-bg-sidebar bg-opacity-10">
        <div className="space-y-2">
          {/* Project title header within card details */}
          <h4 className="text-white font-sans text-sm font-semibold group-hover:text-act-blue transition-colors">
            {project.title}
          </h4>
          <p className="text-txt-muted text-xs leading-relaxed font-sans">
            {project.description}
          </p>
        </div>

        {/* Code Repository and Live Preview Link URL Paths footer */}
        <div className="flex items-center gap-4 text-[11px] pt-3 border-t border-border-line border-opacity-30">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              className="text-act-green hover:text-white hover:underline flex items-center gap-1 transition-colors cursor-pointer"
              target="_blank"
              rel="noreferrer"
            >
              <span>view-project 🚀</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              className="text-txt-muted hover:text-white hover:underline flex items-center gap-1 transition-colors cursor-pointer"
              target="_blank"
              rel="noreferrer"
            >
              <span>code-repository 📂</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
