"use client";

import { motion } from "framer-motion";
import { useRef, useState, useCallback } from "react";
import Confetti from "./Confetti";

type ButtonState = "default" | "correct" | "wrong" | "dimmed";

interface ChoiceButtonProps {
  label: string;
  state: ButtonState;
  disabled: boolean;
  onClick: () => void;
}

export default function ChoiceButton({ label, state, disabled, onClick }: ChoiceButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [confettiOrigin, setConfettiOrigin] = useState({ x: 0, y: 0 });

  const handleClick = useCallback(() => {
    if (disabled) return;
    onClick();
  }, [disabled, onClick]);

  // Trigger confetti when state changes to correct
  const prevStateRef = useRef(state);
  if (state === "correct" && prevStateRef.current !== "correct" && buttonRef.current) {
    const rect = buttonRef.current.getBoundingClientRect();
    setConfettiOrigin({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
    setShowConfetti(true);
  }
  prevStateRef.current = state;

  const stateStyles = {
    default: {
      backgroundColor: "#FFFFFF",
      borderColor: "#E8E8E8",
      color: "#111111",
    },
    correct: {
      backgroundColor: "#FFDB00",
      borderColor: "#FFDB00",
      color: "#111111",
    },
    wrong: {
      backgroundColor: "#FFF0F0",
      borderColor: "#FFB0B0",
      color: "#CC0000",
    },
    dimmed: {
      backgroundColor: "#FFFFFF",
      borderColor: "#E8E8E8",
      color: "#111111",
      opacity: 0.4,
    },
  };

  const currentStyle = stateStyles[state];

  // Build animation based on state
  const getAnimation = () => {
    if (state === "wrong") {
      return {
        x: [0, -8, 8, -5, 5, 0],
        transition: { duration: 0.4, ease: "easeInOut" as const },
      };
    }
    if (state === "correct") {
      return {
        scale: [1, 1.05, 1],
        transition: { duration: 0.3, ease: "easeOut" as const },
      };
    }
    return {};
  };

  return (
    <>
      <motion.button
        ref={buttonRef}
        onClick={handleClick}
        disabled={disabled}
        className="w-full min-h-[52px] px-4 py-3 rounded-[10px] border-2 text-[14px] sm:text-[15px] font-semibold cursor-pointer transition-colors"
        style={{
          backgroundColor: currentStyle.backgroundColor,
          borderColor: currentStyle.borderColor,
          color: currentStyle.color,
          opacity: "opacity" in currentStyle ? currentStyle.opacity : 1,
        }}
        whileTap={state === "default" && !disabled ? { scale: 0.96 } : undefined}
        animate={getAnimation()}
      >
        {label}
      </motion.button>
      {showConfetti && (
        <Confetti
          originX={confettiOrigin.x}
          originY={confettiOrigin.y}
          onComplete={() => setShowConfetti(false)}
        />
      )}
    </>
  );
}
