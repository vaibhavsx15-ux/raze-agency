"use client";

import { motion } from "framer-motion";

export default function TypingIndicator() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex justify-start"
    >
      <div className="bg-white/[0.03] border border-white/10 p-5 rounded-3xl rounded-tl-none flex gap-1.5 shadow-lg shadow-black/20">
        <motion.span 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="w-1.5 h-1.5 bg-brand-red rounded-full" 
        />
        <motion.span 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }}
          className="w-1.5 h-1.5 bg-brand-red/60 rounded-full" 
        />
        <motion.span 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }}
          className="w-1.5 h-1.5 bg-brand-red/30 rounded-full" 
        />
      </div>
    </motion.div>
  );
}
