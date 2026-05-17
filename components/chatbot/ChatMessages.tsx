"use client";

import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import { Message } from "@/types/chat";

interface ChatMessagesProps {
  messages: Message[];
  isLoading: boolean;
}

export default function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="p-6 md:p-8 space-y-6 md:space-y-8 flex flex-col min-h-0">
      {messages.map((message) => (
        <MessageBubble key={message.id} role={message.role as 'user' | 'assistant'} content={message.content} />
      ))}
      {isLoading && (
        <div className="pb-2">
          <TypingIndicator />
        </div>
      )}
    </div>
  );
}
