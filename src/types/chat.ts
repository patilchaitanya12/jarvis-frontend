// Request sent FROM frontend TO backend
export interface ChatRequest {
  message: string;
}

// Response sent FROM backend TO frontend
export interface ChatResponse {
  response: string;
  confidence: number;
  source: "rule" | "ml" | "llm";
}

// UI-only message type
export interface ChatMessageUI {
  text: string;
  isBot: boolean;
  confidence?: number;
  source?: "rule" | "ml" | "llm";
}
