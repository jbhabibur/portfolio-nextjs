// constants/animations/statsContainerAnimations.ts

import { Variants } from "framer-motion";

// ─── Framer Motion Variants ───

export const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      // Delay the start of children animations after container appears
      delayChildren: 0.2,
      // Stagger the animation of each card
      staggerChildren: 0.15,
    },
  },
};

export const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 50, // Start 50px below
    scale: 0.95, // Slightly scaled down
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      // Spring physics for smooth entry
      type: "spring",
      damping: 15,
      stiffness: 100,
      duration: 0.4,
    },
  },
};
