"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";
import SuggestedQuestions from "./SuggestedQuestions";
import { Message } from "@/types/chat";

interface ChatWindowProps {
  messages: Message[];
  onSendMessage: (content: string) => void;
  isLoading: boolean;
  onClose: () => void;
}

export default function ChatWindow({ messages, onSendMessage, isLoading, onClose }: ChatWindowProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on messages update
  useEffect(() => {
    if (scrollContainerRef.current) {
      const scrollContainer = scrollContainerRef.current;
      // Use requestAnimationFrame to ensure DOM is updated before scrolling
      requestAnimationFrame(() => {
        scrollContainer.scrollTo({
          top: scrollContainer.scrollHeight,
          behavior: "smooth",
        });
      });
    }
  }, [messages, isLoading]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 100, scale: 0.9, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: 100, scale: 0.9, filter: "blur(10px)" }}
      transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
      className="fixed bottom-28 right-8 w-[calc(100vw-4rem)] md:w-[450px] h-[700px] max-h-[calc(100vh-14rem)] bg-[#050505]/95 border border-white/10 rounded-[2.5rem] flex flex-col shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] z-[100] overflow-hidden backdrop-blur-3xl chatbot-glass"
      style={{ willChange: "transform, opacity, filter" }}
    >
      {/* Header Area - Fixed height */}
      <div className="flex-shrink-0">
        <ChatHeader onClose={onClose} />
      </div>
      
      {/* Content Area - Expands and scrolls */}
      <div className="flex-1 min-h-0 flex flex-col overflow-hidden bg-white/[0.01]">
        <div 
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto chat-scroll custom-scrollbar scroll-smooth overscroll-contain touch-pan-y"
        >
          <div className="px-1">
            <ChatMessages messages={messages} isLoading={isLoading} />
            <div className="pb-4">
              <SuggestedQuestions onSelectQuestion={onSendMessage} />
            </div>
          </div>
        </div>
      </div>
      
      {/* Input Area - Fixed at bottom */}
      <div className="flex-shrink-0">
        <ChatInput onSendMessage={onSendMessage} isLoading={isLoading} />
      </div>
    </motion.div>
  );
}
