"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { verdict } from "@/lib/game";

interface FloatingCircle {
  size: number;
  initialX: number;
  initialY: number;
  duration: number;
  delay: number;
}

const circles: FloatingCircle[] = [
  { size: 160, initialX: -30, initialY: 30, duration: 20, delay: 0 },
  { size: 120, initialX: 75, initialY: 60, duration: 24, delay: 1 },
  { size: 200, initialX: 40, initialY: -5, duration: 22, delay: 2 },
  { size: 100, initialX: 85, initialY: 75, duration: 18, delay: 3 },
  { size: 140, initialX: -15, initialY: 55, duration: 21, delay: 1.5 },
];

interface ResultsScreenProps {
  score: number;
  total: number;
  onPlayAgain: () => void;
}

export default function ResultsScreen({ score, total, onPlayAgain }: ResultsScreenProps) {
  const [copied, setCopied] = useState(false);
  const [showVerdict, setShowVerdict] = useState(false);
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const displayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const controls = animate(count, score, {
      type: "spring",
      stiffness: 50,
      damping: 15,
      duration: 1.5,
      onComplete: () => {
        setTimeout(() => setShowVerdict(true), 200);
      },
    });

    return controls.stop;
  }, [count, score]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (v) => {
      if (displayRef.current) {
        displayRef.current.textContent = String(v);
      }
    });
    return unsubscribe;
  }, [rounded]);

  const handleShare = async () => {
    const text = `I scored ${score}/${total} on the IKEA Name Quiz! 🛋️ Can you beat me?`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for browsers without clipboard API
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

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
            x: [0, 25, -15, 20, 0],
            y: [0, -20, 15, -8, 0],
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
      <div className="relative z-10 flex flex-col items-center text-center max-w-[480px] w-full">
        {/* Results label */}
        <motion.span
          className="inline-block px-4 py-1.5 rounded-full text-[13px] font-bold tracking-wider mb-8"
          style={{ backgroundColor: "#FFDB00", color: "#111111" }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.3 }}
        >
          YOUR SCORE
        </motion.span>

        {/* Animated score number */}
        <div className="mb-2">
          <span
            ref={displayRef}
            className="text-[80px] sm:text-[96px] font-extrabold leading-none"
            style={{ color: "#111111" }}
          >
            0
          </span>
        </div>

        <p className="text-[18px] mb-8" style={{ color: "#999999" }}>
          out of {total}
        </p>

        {/* Verdict */}
        <AnimatePresenceWrapper show={showVerdict}>
          <motion.p
            className="text-[18px] sm:text-[20px] font-semibold mb-10 max-w-[320px]"
            style={{ color: "#111111" }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {verdict(score, total)}
          </motion.p>
        </AnimatePresenceWrapper>

        {/* Buttons */}
        <div className="w-full max-w-[320px] space-y-3">
          <motion.button
            onClick={onPlayAgain}
            className="w-full min-h-[52px] rounded-[10px] text-[16px] font-semibold cursor-pointer border-0"
            style={{ backgroundColor: "#111111", color: "#FFFFFF" }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            Play Again
          </motion.button>

          <motion.button
            onClick={handleShare}
            className="w-full min-h-[52px] rounded-[10px] text-[16px] font-semibold cursor-pointer border-2"
            style={{
              backgroundColor: "#FFFFFF",
              borderColor: "#E8E8E8",
              color: "#111111",
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            {copied ? "Copied ✓" : "Share Score"}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

// Simple wrapper component for conditional rendering with animation
function AnimatePresenceWrapper({
  show,
  children,
}: {
  show: boolean;
  children: React.ReactNode;
}) {
  if (!show) return null;
  return <>{children}</>;
}
