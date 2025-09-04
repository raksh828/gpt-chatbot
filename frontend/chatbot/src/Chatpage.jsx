import { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";
import "bootstrap/dist/css/bootstrap.min.css";
import "animate.css";

// Connect socket with stable options
const socket = io("http://localhost:5000", {
  transports: ["websocket"],
  reconnection: true,
});

function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  // ✅ Connection check
  useEffect(() => {
    socket.on("connect", () => {
      console.log("✅ Connected to backend server:", socket.id);
    });

    socket.on("connect_error", (err) => {
      console.error("❌ Connection failed:", err.message);
    });

    socket.on("disconnect", () => {
      console.warn("⚠️ Disconnected from backend");
    });

    return () => {
      socket.off("connect");
      socket.off("connect_error");
      socket.off("disconnect");
    };
  }, []);

  // ✅ Listen for bot replies
  useEffect(() => {
    socket.on("chatbot_reply", (reply) => {
      console.log("🤖 Bot replied:", reply);
      setMessages((prev) => [...prev, { text: reply, sender: "bot" }]);
    });

    return () => {
      socket.off("chatbot_reply");
    };
  }, []);

  // ✅ Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ✅ Send message
  const sendMessage = () => {
    if (input.trim()) {
      console.log("📤 Sending message:", input);
      setMessages((prev) => [...prev, { text: input, sender: "user" }]);
      socket.emit("user_message", input);
      setInput("");
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex flex-column bg-light">
      {/* Header */}
      <header className="py-3 text-center bg-white shadow-sm">
        <h1 className="fw-bold text-primary animate__animated animate__fadeInDown">
          🤖 AI Chatbot
        </h1>
        <p className="text-muted">Your smart assistant at your service</p>
      </header>

      {/* Chat Window */}
      <div className="flex-grow-1 overflow-auto p-4" style={{ maxHeight: "80vh" }}>
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`d-flex mb-3 ${
              msg.sender === "user" ? "justify-content-end" : "justify-content-start"
            }`}
          >
            <div
              className={`p-3 rounded-4 shadow-sm animate__animated animate__fadeIn ${
                msg.sender === "user"
                  ? "bg-primary text-white"
                  : "bg-white border text-dark"
              }`}
              style={{ maxWidth: "70%" }}
            >
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef}></div>
      </div>

      {/* Input */}
      <div className="p-3 bg-white border-top">
        <div className="input-group">
          <input
            type="text"
            className="form-control form-control-lg"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button className="btn btn-primary btn-lg" onClick={sendMessage}>
            Send 🚀
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatPage;
