// backend/server.js
import express from "express";
import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "http://localhost:5173", methods: ["GET", "POST"] },
});

const PORT = process.env.PORT || 5000;
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_MODEL = process.env.GROQ_MODEL || "llama-3.1-70b-versatile";

// When a client connects
io.on("connection", (socket) => {
  console.log("✅ Client connected:", socket.id);

  socket.on("user_message", async (msg) => {
    console.log("💬 User:", msg);

    try {
      // Call Groq API
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: GROQ_MODEL,
          messages: [{ role: "user", content: msg }],
        }),
      });

      const data = await response.json();
      console.log("🤖 Groq Response:", data);

      if (data.choices && data.choices[0].message.content) {
        socket.emit("chatbot_reply", data.choices[0].message.content);
      } else {
        socket.emit("chatbot_reply", "⚠️ No response from Groq API.");
      }
    } catch (error) {
      console.error("❌ API Error:", error);
      socket.emit("chatbot_reply", "⚠️ Error connecting to AI server.");
    }
  });

  socket.on("disconnect", () => {
    console.log("❌ Client disconnected:", socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

