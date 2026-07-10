// app/about/page.tsx

"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import CodeEditor from "./components/CodeEditor";
import StatsContainer from "./components/StatsContainer";

export type ActiveSection = "personal" | "education" | "hobbies";

export default function AboutPage(): React.JSX.Element {
  const [activeSection, setActiveSection] = useState<ActiveSection>("personal");
  const router = useRouter();

  const handleCloseTab = () => {
    router.push("/");
  };

  return (
    <div className="h-[calc(100vh-44px)] w-full text-txt-primary flex flex-col font-mono relative overflow-hidden bg-transparent select-none border border-border-line">
      {/* ─── Main Content Layout with Transparent Backdrop Blur ─── */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 bg-bg-main/30 backdrop-blur-md h-full w-full">
        {/* Left Side: Code Content */}
        <div className="relative z-10 h-full w-full">
          <CodeEditor
            activeSection={activeSection}
            onCloseTab={handleCloseTab}
          />
        </div>

        {/* Right Side: Interactive Navigation & Stats */}
        <div className="relative z-10 h-full w-full">
          <StatsContainer
            activeSection={activeSection}
            setActiveSection={setActiveSection}
          />
        </div>
      </div>
    </div>
  );
}
