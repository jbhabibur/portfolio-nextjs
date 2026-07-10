// app/about/components/CodeEditor.tsx

"use client";

import React from "react";
import { codeEditorData } from "@/constants/codeEditorData";
import { ActiveSection } from "../page";

interface CodeEditorProps {
  activeSection: ActiveSection;
  onCloseTab?: () => void;
}

export default function CodeEditor({
  activeSection,
  onCloseTab,
}: CodeEditorProps): React.JSX.Element {
  const getFileName = () => {
    if (activeSection === "personal") return "about-me.js";
    if (activeSection === "education") return "education.js";
    return "hobbies.js";
  };

  const codeLines = codeEditorData[activeSection] || [];

  return (
    <div className="border-b lg:border-b-0 lg:border-r border-border-line flex flex-col h-full lg:h-full overflow-y-auto bg-transparent">
      {/* ─── Tab Top Bar ─── */}
      <div className="w-full flex items-center justify-between border-b border-border-line bg-bg-sidebar bg-opacity-40 backdrop-blur-md text-xs shrink-0 select-none">
        <div className="flex items-center">
          {/* Tab item with active state styling */}
          <div className="border-r border-border-line bg-bg-main bg-opacity-90 text-white px-5 py-2.5 flex items-center gap-4 border-b-2 border-b-act-orange">
            <span className="text-txt-primary font-mono">{getFileName()}</span>
            <button
              type="button"
              onClick={onCloseTab}
              className="text-[10px] opacity-40 hover:opacity-100 cursor-pointer text-txt-muted hover:text-white transition-colors focus:outline-none"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      {/* ─── Editor Body ─── */}
      <div className="p-6 font-mono text-sm leading-7 flex-1 selection:bg-act-blue/30">
        {/* Multiline Comment Header */}
        <div className="flex gap-4 text-txt-muted opacity-60 select-none">
          <span className="text-txt-muted/30 text-right w-6 shrink-0">1</span>
          <span>/**</span>
        </div>
        <div className="flex gap-4 text-txt-muted opacity-60 select-none">
          <span className="text-txt-muted/30 text-right w-6 shrink-0">2</span>
          <span> * Inspecting: {getFileName()}</span>
        </div>
        <div className="flex gap-4 text-txt-muted opacity-60 select-none">
          <span className="text-txt-muted/30 text-right w-6 shrink-0">3</span>
          <span> */</span>
        </div>

        {/* Dynamic Code Lines Rendering */}
        {codeLines.map((line, index) => {
          const lineNumber = index + 4;
          return (
            <div
              key={index}
              className="group flex items-start gap-4 hover:bg-bg-sidebar/30 transition-colors w-full rounded px-1 -mx-1"
            >
              {/* Line Numbers */}
              <span className="text-txt-muted/30 text-right w-6 shrink-0 select-none pt-[2px]">
                {lineNumber}
              </span>

              {/* Code Highlight Logic */}
              <div className="flex-1 flex items-start">
                {line.rawLine ? (
                  <span className="whitespace-pre-wrap break-words w-full">
                    {line.rawLine.startsWith("const") ? (
                      <>
                        <span className="text-act-pink">const</span>{" "}
                        <span className="text-act-orange">
                          {line.rawLine.substring(
                            5,
                            line.rawLine.indexOf("=") !== -1
                              ? line.rawLine.indexOf("=")
                              : undefined,
                          )}
                        </span>
                        {line.rawLine.indexOf("=") !== -1 && (
                          <span className="text-white">
                            {line.rawLine.substring(line.rawLine.indexOf("="))}
                          </span>
                        )}
                      </>
                    ) : (
                      <span className="text-txt-muted group-hover:text-txt-primary transition-colors">
                        {line.rawLine}
                      </span>
                    )}
                  </span>
                ) : (
                  <div className="flex items-start w-full">
                    {/* Key property highlight */}
                    <span className="w-28 pl-1 shrink-0 text-act-blue group-hover:text-act-blue/90 transition-colors">
                      {line.key}
                    </span>
                    {/* Colon separator */}
                    <span className="w-4 shrink-0 text-txt-muted text-center select-none">
                      :
                    </span>
                    {/* Value string highlight */}
                    <span className="whitespace-pre-wrap break-words flex-1 text-act-green">
                      {line.value}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
