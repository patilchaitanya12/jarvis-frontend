# 💬 JARVIS Frontend

Modern AI chatbot interface built with React + TypeScript + Material UI.

---

## 🚀 Tech Stack

- React (Vite)
- TypeScript
- Material UI (MUI)
- Axios
- Docker-ready

---

## 🧠 Features

- Clean chat UI
- Displays confidence score
- Displays response source (rule / ml / llm)
- Type-safe API integration
- Component-based architecture

---

## 📂 Project Structure

src/
 ├── api/
 │    └── chat.ts
 ├── components/
 │    ├── ChatInput.tsx
 │    └── ChatMessage.tsx
 ├── pages/
 │    └── Chat.tsx
 └── types/
      └── chat.ts

---

## ⚙️ Environment Variables

Create `.env`:

VITE_API_URL=http://localhost:8000

---

## 🏃 Run Locally

npm install
npm run dev

App runs on:

http://localhost:5173

---

## 🔌 Backend Connection

Frontend sends:

POST /chat/

Displays:
- Bot response
- Confidence score
- Source indicator

---

## 🎯 Future Improvements

- Chat history persistence
- Streaming responses
- Authentication
- Theme toggle (Dark/Light)
- Deployment to Firebase/Vercel

---

Built by Chaitanya Patil 🚀