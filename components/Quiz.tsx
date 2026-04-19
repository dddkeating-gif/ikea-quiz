"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { products } from "@/data/products";
import { buildRound, Question } from "@/lib/game";
import StartScreen from "./StartScreen";
import QuizScreen from "./QuizScreen";
import ResultsScreen from "./ResultsScreen";

type GamePhase = "start" | "playing" | "results";

export default function Quiz() {
  const [phase, setPhase] = useState<GamePhase>("start");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [score, setScore] = useState(0);

  const handleStart = useCallback(() => {
    const round = buildRound(products, 10);
    setQuestions(round);
    setScore(0);
    setPhase("playing");
  }, []);

  const handleComplete = useCallback((finalScore: number) => {
    setScore(finalScore);
    setPhase("results");
  }, []);

  const handlePlayAgain = useCallback(() => {
    const round = buildRound(products, 10);
    setQuestions(round);
    setScore(0);
    setPhase("playing");
  }, []);

  return (
    <AnimatePresence mode="wait">
      {phase === "start" && <StartScreen key="start" onStart={handleStart} />}
      {phase === "playing" && (
        <QuizScreen key="playing" questions={questions} onComplete={handleComplete} />
      )}
      {phase === "results" && (
        <ResultsScreen
          key="results"
          score={score}
          total={questions.length}
          onPlayAgain={handlePlayAgain}
        />
      )}
    </AnimatePresence>
  );
}
