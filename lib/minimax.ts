/**
 * RAZE AI - MiniMax 2.5 API Utility
 * Optimized for production with streaming support and secure handling.
 */

import { Message } from "@/types/chat";
import { RAZE_SYSTEM_PROMPT } from "./systemPrompt";

const MINIMAX_API_KEY = process.env.MINIMAX_API_KEY;
const MINIMAX_BASE_URL = "https://api.minimax.chat/v1/text/chatcompletion_v2";

export interface MiniMaxConfig {
  model?: string;
  tokens_to_generate?: number;
  temperature?: number;
  top_p?: number;
  stream?: boolean;
}

const DEFAULT_CONFIG: MiniMaxConfig = {
  model: "abab6.5s-chat", // Optimized for speed and quality
  tokens_to_generate: 1024,
  temperature: 0.7,
  top_p: 0.95,
  stream: false,
};

/**
 * Sends a chat request to the MiniMax 2.5 API.
 */
export async function createChatCompletion(
  messages: Message[],
  config: MiniMaxConfig = {}
) {
  if (!MINIMAX_API_KEY) {
    throw new Error("MINIMAX_API_KEY is not defined in environment variables.");
  }

  const mergedConfig = { ...DEFAULT_CONFIG, ...config };

  // Prepare messages for MiniMax format
  const formattedMessages = [
    { role: "system", content: RAZE_SYSTEM_PROMPT },
    ...messages.map((msg) => ({
      role: msg.role,
      content: msg.content,
    })),
  ];

  const payload = {
    model: mergedConfig.model,
    messages: formattedMessages,
    tokens_to_generate: mergedConfig.tokens_to_generate,
    temperature: mergedConfig.temperature,
    top_p: mergedConfig.top_p,
    stream: mergedConfig.stream,
  };

  const response = await fetch(MINIMAX_BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${MINIMAX_API_KEY}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`MiniMax API Error: ${errorData?.base_resp?.status_msg || response.statusText}`);
  }

  if (mergedConfig.stream) {
    return response.body; // Return ReadableStream for streaming support
  }

  const data = await response.json();
  return data?.choices?.[0]?.message?.content || "";
}

/**
 * Utility for handling non-streaming responses directly.
 */
export async function getChatResponse(message: string): Promise<string> {
  const messages: Message[] = [
    {
      id: Date.now().toString(),
      role: "user",
      content: message,
      timestamp: Date.now(),
    },
  ];

  const result = await createChatCompletion(messages);
  return typeof result === "string" ? result : "Error: Unexpected stream response.";
}
