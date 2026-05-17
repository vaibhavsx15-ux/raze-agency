/**
 * RAZE AI - Gemini SDK Implementation
 * Using the official @google/generative-ai library for maximum reliability.
 */

import { GoogleGenerativeAI, Content, Part } from "@google/generative-ai";
import { Message } from "@/types/chat";
import { RAZE_SYSTEM_PROMPT } from "./systemPrompt";

const GEMINI_API_KEY = process.env.GOOGLE_GENERATIVE_AI_API_KEY;

if (!GEMINI_API_KEY) {
  console.warn("RAZE AI Warning: GOOGLE_GENERATIVE_AI_API_KEY is not defined in environment variables.");
}

const genAI = GEMINI_API_KEY ? new GoogleGenerativeAI(GEMINI_API_KEY) : null;

export async function createGeminiChatCompletion(
  messages: Message[],
  stream = false
) {
  console.log(`RAZE AI: Initiating ${stream ? "streaming " : ""}completion request...`);

  if (!genAI) {
    console.error("RAZE AI Error: SDK not initialized due to missing API key.");
    throw new Error("RAZE AI: Neural credentials missing. Please check your configuration.");
  }

  try {
    // 1. Extract context and base messages
    const contextMessage = messages.find(msg => msg.id === "context");
    const baseMessages = messages.filter(msg => msg.id !== "context" && msg.role !== "system");

    // 2. Prepare system instruction
    const knowledgeContext = contextMessage ? `\n\n[AGENCY KNOWLEDGE]:\n${contextMessage.content}` : "";
    const finalSystemPrompt = `${RAZE_SYSTEM_PROMPT}${knowledgeContext}`;

    // 3. Format history for Gemini SDK
    // The SDK expects { role: "user" | "model", parts: [{ text: "..." }] }
    // It also expects the first message to be "user" and alternating roles.
    const history: Content[] = baseMessages.map(msg => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content } as Part]
    }));

    // Ensure alternating roles and starting with user
    const sanitizedHistory = sanitizeHistory(history);

    if (sanitizedHistory.length === 0) {
      console.warn("RAZE AI: No valid messages after sanitization. Using default prompt.");
      sanitizedHistory.push({
        role: "user",
        parts: [{ text: "Hello" }]
      });
    }

    // 4. Initialize model
    const modelName = "gemini-2.5-flash"; // User requested 2.5-flash
    console.log(`RAZE AI: Using model ${modelName}`);

    const model = genAI.getGenerativeModel({ 
      model: modelName,
      systemInstruction: finalSystemPrompt
    });

    const chat = model.startChat({
      history: sanitizedHistory.slice(0, -1), // Everything except the last message
      generationConfig: {
        temperature: 0.7,
        topP: 0.95,
        maxOutputTokens: 2048,
      },
    });

    const lastMessage = sanitizedHistory[sanitizedHistory.length - 1];
    const userPrompt = lastMessage.parts[0].text || "";

    if (stream) {
      console.log("RAZE AI: Starting stream...");
      const result = await chat.sendMessageStream(userPrompt);
      
      // We return a ReadableStream that formats chunks as SSE for the frontend
      return new ReadableStream({
        async start(controller) {
          const encoder = new TextEncoder();
          try {
            for await (const chunk of result.stream) {
              const text = chunk.text();
              if (text) {
                // Format as SSE: data: {"candidates": [{"content": {"parts": [{"text": "..."}]}}]}
                // This maintains compatibility with the frontend's existing parsing logic
                const sseData = {
                  candidates: [{
                    content: {
                      parts: [{ text }]
                    }
                  }]
                };
                controller.enqueue(encoder.encode(`data: ${JSON.stringify(sseData)}\n\n`));
              }
            }
            controller.enqueue(encoder.encode("data: [DONE]\n\n"));
            controller.close();
          } catch (err) {
            console.error("RAZE AI: Stream error:", err);
            controller.error(err);
          }
        }
      });
    } else {
      console.log("RAZE AI: Sending single message...");
      const result = await chat.sendMessage(userPrompt);
      const response = result.response;
      const text = response.text();
      
      console.log("RAZE AI: Response received successfully.");
      return text;
    }

  } catch (error: any) {
    console.error("RAZE AI SDK Error:", error);
    
    // Check for specific error types (like model not found)
    if (error.message?.includes("not found") || error.message?.includes("404")) {
      throw new Error(`RAZE AI: The neural model 'gemini-2.5-flash' was not found or is unavailable.`);
    }

    throw new Error(`RAZE AI: ${error.message || "Internal Neural Fault"}`);
  }
}

/**
 * Ensures history starts with user and alternates correctly.
 */
function sanitizeHistory(history: Content[]): Content[] {
  if (history.length === 0) return [];

  const sanitized: Content[] = [];
  let lastRole: string | null = null;

  for (const entry of history) {
    if (entry.role === lastRole) {
      // Merge same-role messages or skip? Usually best to skip or merge.
      // For now, we'll just merge the text.
      if (sanitized.length > 0) {
        sanitized[sanitized.length - 1].parts[0].text += `\n${entry.parts[0].text}`;
      }
      continue;
    }
    
    // Ensure we start with user
    if (sanitized.length === 0 && entry.role === "model") {
      continue;
    }

    sanitized.push(entry);
    lastRole = entry.role;
  }

  return sanitized;
}


