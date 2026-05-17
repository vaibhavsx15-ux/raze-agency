"use client";

import { motion } from "framer-motion";
import { MessageSquare, X } from "lucide-react";

interface ChatButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

export default function ChatButton({ isOpen, onClick }: ChatButtonProps) {
  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className="fixed bottom-8 right-8 w-16 h-16 bg-brand-red rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(193,18,31,0.4)] z-[100] group"
    >
      <div className="relative w-full h-full flex items-center justify-center">
        <motion.div
          initial={false}
          animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
          transition={{ duration: 0.3 }}
          className="absolute"
        >
          <MessageSquare className="w-6 h-6 text-white" />
        </motion.div>
        <motion.div
          initial={false}
          animate={{ rotate: isOpen ? 0 : -90, opacity: isOpen ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute"
        >
          <X className="w-6 h-6 text-white" />
        </motion.div>
      </div>
      
      {/* Ripple Effect */}
      <span className="absolute inset-0 rounded-full bg-brand-red animate-ping opacity-20 pointer-events-none" />
    </motion.button>
  );
}
