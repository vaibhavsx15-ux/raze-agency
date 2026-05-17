"use client";

import { motion } from "framer-motion";

interface MessageBubbleProps {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export default function MessageBubble({ role, content }: MessageBubbleProps) {
  if (role === 'system') return null;
  
  const isAssistant = role === 'assistant';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
      className={`flex ${isAssistant ? 'justify-start' : 'justify-end'}`}
      style={{ willChange: "transform, opacity" }}
    >
      <div className={`max-w-[85%] p-5 rounded-3xl text-sm leading-relaxed tracking-wide font-light ${
        isAssistant 
          ? 'bg-white/[0.03] border border-white/10 text-white/80 rounded-tl-none shadow-[0_10px_30px_rgba(0,0,0,0.2)]' 
          : 'bg-brand-red text-white rounded-tr-none shadow-[0_10px_30px_rgba(193,18,31,0.2)] font-medium'
      }`}>
        {content}
      </div>
    </motion.div>
  );
}
