import { Box, Button } from "@mui/material";
import { useState } from "react";
import ChatInput from "../components/ChatInput";
import ChatMessage from "../components/ChatMessage";
import { sendMessage } from "../api/chat";
import type { ChatMessageUI } from "../types/chat";

export default function Chat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessageUI[]>([]);

  const handleSend = async () => {
    if (!input.trim()) return;

    setMessages((m) => [...m, { text: input, isBot: false }]);
    setInput("");

    const res = await sendMessage({ message: input });

    setMessages((m) => [
      ...m,
      {
        text: res.response,
        isBot: true,
        confidence: res.confidence,
        source: res.source,
      },
    ]);
  };

  return (
    <Box p={3}>
      {messages.map((m, i) => (
        <ChatMessage key={i} {...m} />
      ))}

      <Box mt={2} display="flex" gap={2}>
        <ChatInput value={input} onChange={setInput} onSend={handleSend} />
        <Button variant="contained" onClick={handleSend}>
          Send
        </Button>
      </Box>
    </Box>
  );
}
