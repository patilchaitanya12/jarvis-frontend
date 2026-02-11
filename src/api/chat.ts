import axios from "axios";
import type { ChatRequest, ChatResponse } from "../types/chat";

const API_URL = "http://127.0.0.1:8000"; 

export const sendMessage = async (
  payload: ChatRequest
): Promise<ChatResponse> => {
  const res = await axios.post<ChatResponse>(
    `${API_URL}/chat`,
    payload
  );
  return res.data;
};
