"use client";

import { useState, useRef } from "react";
import { SendHorizonal } from "lucide-react";
import { motion } from "framer-motion";

interface ChatInputProps {
  onSendMessage: (content: string) => void;
  isLoading: boolean;
}

export default function ChatInput({ onSendMessage, isLoading }: ChatInputProps) {
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input);
    setInput("");
  };

  return (
    <div className="p-4 px-6 bg-white/[0.02] border-t border-white/5 backdrop-blur-xl">
      <form onSubmit={handleSubmit} className="relative flex items-center group">
        <input 
          ref={inputRef}
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Initiate synchronization..."
          disabled={isLoading}
          className="w-full bg-white/[0.03] border border-white/10 rounded-full py-2.5 px-5 pr-12 text-sm focus:outline-none focus:border-brand-red/50 transition-all placeholder:text-white/20 text-white font-light disabled:opacity-50"
        />
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={!input.trim() || isLoading}
          className="absolute right-1.5 w-8 h-8 bg-brand-red rounded-full flex items-center justify-center shadow-lg shadow-brand-red/20 disabled:bg-white/5 disabled:shadow-none transition-all"
        >
          <SendHorizonal className={`w-3.5 h-3.5 transition-colors ${!input.trim() || isLoading ? 'text-white/20' : 'text-white'}`} />
        </motion.button>
      </form>
      <div className="mt-2.5 flex justify-center">
        <span className="text-[8px] text-white/5 uppercase tracking-[0.4em] font-medium">RAZE Neural Interface</span>
      </div>
    </div>
  );
}
