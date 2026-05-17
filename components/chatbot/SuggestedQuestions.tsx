"use client";

import { motion } from "framer-motion";

const questions = [
  "Core Services",
  "UGC Strategies",
  "AI Voice Agents",
  "Contact Team"
];

interface SuggestedQuestionsProps {
  onSelectQuestion: (question: string) => void;
}

export default function SuggestedQuestions({ onSelectQuestion }: SuggestedQuestionsProps) {
  return (
    <div className="px-6 py-2 flex flex-wrap gap-2">
      {questions.map((q, i) => (
        <motion.button 
          key={q}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          onClick={() => onSelectQuestion(q)}
          className="px-4 py-2 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 rounded-full text-[9px] uppercase tracking-[0.2em] text-white/40 hover:text-white hover:border-brand-red/30 transition-all duration-500 font-medium"
        >
          {q}
        </motion.button>
      ))}
    </div>
  );
}
