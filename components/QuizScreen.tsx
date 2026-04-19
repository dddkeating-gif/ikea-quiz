"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Question } from "@/lib/game";
import ProgressBar from "./ProgressBar";
import ChoiceButton from "./ChoiceButton";

interface QuizScreenProps {
  questions: Question[];
  onComplete: (score: number) => void;
}

type AnswerState = null | {
  selectedIndex: number;
  isCorrect: boolean;
};

export default function QuizScreen({ questions, onComplete }: QuizScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answerState, setAnswerState] = useState<AnswerState>(null);

  const question = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  const handleAnswer = useCallback(
    (choiceIndex: number) => {
      if (answerState) return;
      const isCorrect = choiceIndex === question.correctIndex;
      if (isCorrect) setScore((s) => s + 1);
      setAnswerState({ selectedIndex: choiceIndex, isCorrect });
    },
    [answerState, question.correctIndex]
  );

  const handleNext = useCallback(() => {
    if (isLastQuestion) {
      const finalScore = answerState?.isCorrect ? score : score;
      onComplete(finalScore);
    } else {
      setCurrentIndex((i) => i + 1);
      setAnswerState(null);
    }
  }, [isLastQuestion, onComplete, score, answerState]);

  const getButtonState = (
    choiceIndex: number
  ): "default" | "correct" | "wrong" | "dimmed" => {
    if (!answerState) return "default";
    if (choiceIndex === question.correctIndex) return "correct";
    if (choiceIndex === answerState.selectedIndex) return "wrong";
    return "dimmed";
  };

  return (
    <motion.div
      className="min-h-[100dvh] flex flex-col px-6 py-6 max-w-[480px] mx-auto"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-[13px] font-medium" style={{ color: "#999999" }}>
          Question {currentIndex + 1} of {questions.length}
        </span>
        <span className="text-[13px] font-semibold" style={{ color: "#111111" }}>
          Score: {score}
        </span>
      </div>

      {/* Progress Bar */}
      <ProgressBar current={currentIndex + 1} total={questions.length} />

      {/* Product Image */}
      <div className="mt-6 mb-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            className="relative h-[220px] sm:h-[260px] rounded-[12px] overflow-hidden"
            style={{ backgroundColor: "#F5F5F5" }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <Image
              src={question.product.imagePath}
              alt="IKEA Product"
              fill
              sizes="(max-width: 480px) 100vw, 480px"
              className="object-contain p-4"
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Question */}
      <h2
        className="text-[18px] sm:text-[20px] font-bold text-center mb-5"
        style={{ color: "#111111" }}
      >
        What is this product called?
      </h2>

      {/* Choice buttons - 2×2 grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {question.choices.map((choice, i) => (
          <ChoiceButton
            key={`${currentIndex}-${i}`}
            label={choice}
            state={getButtonState(i)}
            disabled={!!answerState}
            onClick={() => handleAnswer(i)}
          />
        ))}
      </div>

      {/* Feedback area */}
      <AnimatePresence>
        {answerState && (
          <motion.div
            className="mt-2"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.25 }}
          >
            <p
              className="text-[15px] font-semibold text-center"
              style={{ color: answerState.isCorrect ? "#111111" : "#CC0000" }}
            >
              {answerState.isCorrect
                ? "Correct! 🎉"
                : `Wrong! It's ${question.choices[question.correctIndex]}`}
            </p>

            {/* Fun fact */}
            <motion.p
              className="text-[13px] text-center mt-2 italic"
              style={{ color: "#999999" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.3 }}
            >
              {question.product.funFact}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Next button */}
      <div className="mt-auto pt-4">
        <AnimatePresence>
          {answerState && (
            <motion.button
              onClick={handleNext}
              className="w-full min-h-[52px] rounded-[10px] text-[16px] font-semibold cursor-pointer border-0"
              style={{ backgroundColor: "#111111", color: "#FFFFFF" }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              whileTap={{ scale: 0.97 }}
            >
              {isLastQuestion ? "See Results →" : "Next →"}
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
