// components/ClientLayoutWrapper.tsx

"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { navItems, contactItem } from "@/config/nav";

export default function ClientLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname(); // Get current route

  return (
    <>
      {/* ─── Global Background Ambient Glows ─── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-act-blue opacity-20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-act-pink opacity-15 blur-[140px]" />
        <div className="absolute top-[40%] right-[15%] w-[35vw] h-[35vw] rounded-full bg-act-orange opacity-10 blur-[100px] hidden lg:block" />
      </div>

      <div className="fixed inset-0 pointer-events-none z-10 opacity-25 cyberpunk-grid" />

      <div className="w-full max-w-7xl h-screen sm:h-[85vh] sm:min-h-[600px] flex flex-col md:flex-row sm:border sm:border-border-line sm:rounded-lg overflow-hidden bg-bg-sidebar/30 backdrop-blur-md shadow-2xl transition-all duration-500 relative z-20">
        {/* Mobile Top Navigation */}
        <header className="flex md:hidden items-center justify-between px-6 py-4 border-b border-border-line bg-bg-sidebar w-full">
          <span className="text-sm text-txt-primary">_habibur</span>
          <nav className="flex gap-4 text-xs">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={
                    isActive
                      ? "text-act-orange font-bold" // Active color
                      : "hover:text-txt-primary transition-colors"
                  }
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </header>

        {/* Left Vertical Navbar (Desktop) */}
        <aside className="w-64 flex-col justify-between hidden md:flex bg-bg-sidebar border-r border-border-line shrink-0">
          <div>
            <div className="p-6 text-sm border-b border-border-line text-txt-primary">
              _habibur
            </div>

            <nav className="flex flex-col">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`px-6 py-4 border-b text-sm transition-colors border-border-line ${
                      isActive
                        ? "border-l-2 border-l-act-orange text-act-orange bg-act-orange/10" // Active style
                        : "hover:text-txt-primary"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="px-6 py-3 border-t border-border-line">
            <a
              href={contactItem.href}
              className="text-sm transition-colors hover:text-txt-primary"
            >
              {contactItem.label}
            </a>
          </div>
        </aside>

        {/* Content Area */}
        <div className="flex-1 flex flex-col h-full overflow-hidden bg-bg-main/50">
          <main className="flex-1 overflow-y-auto">{children}</main>

          <footer className="border-t border-border-line px-6 py-4 flex justify-between items-center text-xs bg-bg-sidebar/50 w-full shrink-0">
            <div className="flex items-center gap-4">
              <span>Find me:</span>
              <a href="#" className="hover:text-txt-primary transition-colors">
                LinkedIn
              </a>
            </div>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-txt-primary transition-colors"
            >
              @jbhabibur
            </a>
          </footer>
        </div>
      </div>
    </>
  );
}
