import { NextResponse } from "next/server";
import { createGeminiChatCompletion } from "@/lib/gemini";
import { Message } from "@/types/chat";
import fs from "fs/promises";
import path from "path";

/**
 * Chatbot API Route
 * Handles user messages, loads knowledge base context, and calls Gemini 2.5.
 */
export async function POST(req: Request) {
  try {
    const { messages }: { messages: Message[] } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { success: false, error: "Invalid messages format." },
        { status: 400 }
      );
    }

    // 1. Load Knowledge Base & FAQ Context
    const dataDir = path.join(process.cwd(), "data");
    const [knowledge, faq, services] = await Promise.all([
      fs.readFile(path.join(dataDir, "knowledge.md"), "utf-8").catch(() => ""),
      fs.readFile(path.join(dataDir, "faq.json"), "utf-8").catch(() => ""),
      fs.readFile(path.join(dataDir, "services.json"), "utf-8").catch(() => ""),
    ]);

    // 2. Construct dynamic context message
    const contextMessage: Message = {
      id: "context",
      role: "user", // Gemini works better if context is part of the user prompt or system instruction
      content: `
ADDITIONAL KNOWLEDGE BASE CONTEXT:
---
${knowledge}
---
FAQ DATA:
${faq}
---
SERVICES DATA:
${services}
---
END OF CONTEXT. Use this information to answer accurately.
`,
      timestamp: Date.now(),
    };

    // 3. Call Gemini with full context & streaming enabled
    console.log("Chat API: Invoking Gemini completion...");
    const stream = await createGeminiChatCompletion([contextMessage, ...messages], true);

    if (stream instanceof ReadableStream) {
      console.log("Chat API: Returning ReadableStream...");
      return new Response(stream, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          "Connection": "keep-alive",
        },
      });
    }

    console.log("Chat API: Returning static JSON response.");
    return NextResponse.json({
      success: true,
      message: stream,
    });
  } catch (error: any) {
    console.error("Chat API Critical Error:", error);
    return NextResponse.json(
      { 
        success: false, 
        message: error.message || "An unexpected error occurred during chat processing." 
      },
      { status: 500 }
    );
  }
}
