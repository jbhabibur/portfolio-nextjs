// app/components/PageLoader.tsx

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function PageLoader() {
  const [isFirstLoad, setIsFirstLoad] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem("hasVisited");

    if (!hasVisited) {
      setIsFirstLoad(true);
      setIsVisible(true);
      sessionStorage.setItem("hasVisited", "true");

      const timer = setTimeout(() => {
        setIsVisible(false);

        const mainContent = document.getElementById("main-content");
        if (mainContent) mainContent.style.opacity = "1";
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, []);

  if (!isFirstLoad || !isVisible) return null;

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-[var(--color-bg-sidebar)]"
        >
          <div className="relative w-64 h-64">
            <img
              src="/loading/loading-blue.png"
              alt="Loading"
              className="w-full h-full object-contain opacity-30"
            />
            <motion.img
              src="/loading/loading-orange.png"
              alt="Active"
              className="absolute inset-0 w-full h-full object-contain"
              initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{
                duration: 1.5,
                ease: "easeInOut",
                repeat: Infinity,
                repeatDelay: 0.5,
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
