"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import ChatButton from "./ChatButton";
import ChatWindow from "./ChatWindow";
import { Message } from "@/types/chat";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "initial",
      role: "assistant",
      content: "Welcome to RAZE. I am the autonomous intelligence for this agency. How may I assist your digital evolution today?",
      timestamp: Date.now(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const toggleChat = () => setIsOpen(!isOpen);

  const sendMessage = async (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    const assistantMessageId = (Date.now() + 1).toString();
    const assistantMessage: Message = {
      id: assistantMessageId,
      role: "assistant",
      content: "",
      timestamp: Date.now(),
    };

    try {
      console.log("RAZE AI: Initiating synchronization with content:", content);
      
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMessage] }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("RAZE AI: API Error Response:", errorText);
        throw new Error(`API synchronization failed: ${response.status}`);
      }

      const contentType = response.headers.get("Content-Type");
      
      if (contentType?.includes("text/event-stream") || response.body) {
        const reader = response.body?.getReader();
        if (!reader) throw new Error("Synchronization stream disrupted.");

        const decoder = new TextDecoder();
        let assistantContent = "";
        let streamStarted = false;
        let lineBuffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          lineBuffer += chunk;
          
          const lines = lineBuffer.split("\n");
          // Keep the last partial line in the buffer
          lineBuffer = lines.pop() || "";
          
          for (const line of lines) {
            const trimmedLine = line.trim();
            if (!trimmedLine || trimmedLine === "data: [DONE]") continue;
            
            if (trimmedLine.startsWith("data:")) {
              try {
                if (!streamStarted) {
                  setMessages((prev) => [...prev, assistantMessage]);
                  setIsLoading(false);
                  streamStarted = true;
                }

                const jsonStr = trimmedLine.replace("data:", "").trim();
                const data = JSON.parse(jsonStr);
                
                // Gemini SSE Format: data: {"candidates": [{"content": {"parts": [{"text": "..."}]}}]}
                const contentChunk = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
                
                if (contentChunk) {
                  assistantContent += contentChunk;
                  setMessages((prev) => 
                    prev.map((msg) => 
                      msg.id === assistantMessageId 
                        ? { ...msg, content: assistantContent } 
                        : msg
                    )
                  );
                }
              } catch (parseError) {
                console.warn("RAZE AI: Stream chunk parsing warning:", trimmedLine);
              }
            }
          }
        }
      } else {
        const data = await response.json();
        if (data.success) {
          // Support both 'message' and 'response' for maximum resilience
          const aiResponse = data.message || data.response;
          setMessages((prev) => [...prev, { ...assistantMessage, content: aiResponse }]);
        } else {
          throw new Error(data.message || data.error || "Unknown synchronization fault.");
        }
      }
    } catch (error: any) {
      console.error("RAZE AI Connection Error:", error);
      setIsLoading(false);
      
      const errorMessage: Message = {
        id: `error-${Date.now()}`,
        role: "assistant",
        content: `I encountered a synchronization fault: ${error.message || "The neural bridge is offline."} Please verify your connection or reach out to our team directly.`,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <ChatButton isOpen={isOpen} onClick={toggleChat} />
      <AnimatePresence>
        {isOpen && (
          <ChatWindow 
            messages={messages} 
            onSendMessage={sendMessage} 
            isLoading={isLoading} 
            onClose={() => setIsOpen(false)} 
          />
        )}
      </AnimatePresence>
    </>
  );
}
