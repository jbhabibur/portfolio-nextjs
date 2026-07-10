// app/page.tsx

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  skills,
  words,
  professionalSummary,
  Skill,
} from "@/constants/homeData";
import { AvatarFrame } from "@/components/AvatarFrame";
import {
  containerVariants,
  itemVariants,
  buttonVariants,
} from "@/constants/animations/homeVariants";

export default function Home() {
  const [currentWordIdx, setCurrentWordIdx] = useState<number>(0);
  const [currentText, setCurrentText] = useState<string>("");
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  useEffect(() => {
    let typingSpeed = isDeleting ? 50 : 100;
    const fullText = words[currentWordIdx];

    const handleType = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          typingSpeed = 2000;
          setIsDeleting(true);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIdx((prev) => (prev + 1) % words.length);
          typingSpeed = 500;
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIdx]);

  return (
    <div className="w-full text-txt-primary flex flex-col justify-between p-6 sm:p-8 lg:p-10 font-mono relative bg-transparent">
      {/* ─── Hero Section ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl w-full mx-auto items-center mt-2 lg:mt-6 relative z-10">
        {/* Left Column: Profile Bio */}
        <div className="space-y-6 lg:col-span-7 pt-2 lg:pt-0">
          <div className="space-y-4">
            <p className="text-xl sm:text-2xl text-txt-muted tracking-wide font-sans">
              Hey there! I'm
            </p>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-white font-sans">
              Habibur
            </h1>

            {/* Dynamic auto-typing text terminal display */}
            <p className="text-2xl sm:text-3xl text-act-blue font-medium flex items-center gap-2 h-[40px]">
              <span className="text-txt-muted">&gt;</span> _{currentText}
            </p>

            <p className="text-base sm:text-lg leading-relaxed text-txt-muted max-w-2xl font-sans pt-4">
              {professionalSummary}
            </p>
          </div>

          {/* Action Buttons (CTA) */}
          <motion.div
            className="flex flex-wrap gap-4 pt-4"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
          >
            <motion.a
              href="/resume.pdf"
              download="Resume.pdf"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <button className="flex items-center gap-2 bg-act-blue text-white px-6 py-3 rounded-md font-bold border border-transparent hover:text-act-orange hover:border-white transition shadow-lg cursor-pointer">
                <Image
                  src="/icons/download.png"
                  alt="Download"
                  width={22}
                  height={22}
                  className="object-contain invert brightness-200"
                />
                Resume
              </button>
            </motion.a>
            <motion.div
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <Link href="/contact">
                <button className="border border-border-line text-txt-primary px-6 py-3 rounded-md font-medium bg-bg-sidebar hover:text-act-orange hover:border-act-blue transition cursor-pointer">
                  CONTACT ME
                </button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Column: Avatar */}
        <AvatarFrame imageSrc="/images/me.jpeg" altText="Habibur" />
      </div>

      {/* Footer Section: Tech Skills */}
      <motion.div
        className="w-full max-w-7xl mx-auto pt-12 pb-4 mt-12 relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {skills.map((skill: Skill, index: number) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex flex-col items-center justify-center p-4 rounded-xl border border-border-line bg-bg-sidebar bg-opacity-70 backdrop-blur-sm shadow-md transition-all duration-300 group cursor-default"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 mb-2 flex items-center justify-center transform transition-transform duration-300 group-hover:scale-125">
                <img
                  src={skill.iconUrl}
                  alt={skill.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xs sm:text-sm font-medium text-txt-muted group-hover:text-act-blue transition-colors font-sans">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
