"use client";

import { motion } from "framer-motion";

interface FloatingCircle {
  size: number;
  initialX: number;
  initialY: number;
  duration: number;
  delay: number;
}

const circles: FloatingCircle[] = [
  { size: 180, initialX: -40, initialY: 20, duration: 18, delay: 0 },
  { size: 120, initialX: 70, initialY: 60, duration: 22, delay: 2 },
  { size: 200, initialX: 30, initialY: -10, duration: 25, delay: 1 },
  { size: 90, initialX: 80, initialY: 80, duration: 20, delay: 3 },
  { size: 150, initialX: -20, initialY: 50, duration: 23, delay: 4 },
  { size: 100, initialX: 50, initialY: 10, duration: 19, delay: 2 },
];

interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <motion.div
      className="relative min-h-[100dvh] flex flex-col items-center justify-center px-6 overflow-hidden"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      {/* Floating background circles */}
      {circles.map((circle, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: circle.size,
            height: circle.size,
            backgroundColor: "rgba(255, 219, 0, 0.06)",
            left: `${circle.initialX}%`,
            top: `${circle.initialY}%`,
          }}
          animate={{
            x: [0, 30, -20, 15, 0],
            y: [0, -25, 20, -10, 0],
          }}
          transition={{
            duration: circle.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: circle.delay,
          }}
        />
      ))}

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center max-w-[480px]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
      >
        {/* IKEA Badge */}
        <motion.span
          className="inline-block px-4 py-1.5 rounded-full text-[13px] font-bold tracking-wider mb-6"
          style={{ backgroundColor: "#FFDB00", color: "#111111" }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.3 }}
        >
          IKEA
        </motion.span>

        {/* Title */}
        <h1
          className="text-[36px] sm:text-[44px] font-extrabold leading-tight mb-3"
          style={{ color: "#111111" }}
        >
          Name That
          <br />
          Product
        </h1>

        {/* Tagline */}
        <p className="text-[16px] sm:text-[17px] mb-10 max-w-[300px]" style={{ color: "#999999" }}>
          Can you identify IKEA&apos;s most iconic products from a single photo?
        </p>

        {/* CTA Button */}
        <motion.button
          onClick={onStart}
          className="w-full max-w-[320px] min-h-[52px] rounded-[10px] text-[16px] font-semibold cursor-pointer border-0"
          style={{ backgroundColor: "#111111", color: "#FFFFFF" }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
        >
          Start Quiz →
        </motion.button>

        {/* Subtle info */}
        <p className="text-[13px] mt-4" style={{ color: "#CCCCCC" }}>
          10 questions · Multiple choice
        </p>
      </motion.div>
    </motion.div>
  );
}
