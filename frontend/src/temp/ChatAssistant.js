import React, { useState, useRef, useEffect } from "react";
import api from "../services/axiosConfig";
import "./ChatAssistant.css";

function ChatAssistant() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I am your Pregnancy Assistant. Feel free to ask me any questions about pregnancy, nutrition, exercise, or health concerns. How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setLoading(true);

    try {
      // Replace with your actual endpoint
      const response = await api.post("/chat/assistant", {
        question: inputValue,
      });

      const botMessage = {
        id: messages.length + 2,
        text:
          response.data.answer ||
          "I apologize, I could not generate a response.",
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Error fetching chat response:", error);
      const errorMessage = {
        id: messages.length + 2,
        text: "Sorry, I encountered an error. Please try again.",
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-assistant-container">
      <div className="chat-header">
        <h3>💬 Pregnancy Chat Assistant</h3>
      </div>

      <div className="chat-messages">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`message ${msg.sender === "user" ? "user-message" : "bot-message"}`}
          >
            <div className="message-bubble">
              <p>{msg.text}</p>
              <small className="message-time">
                {msg.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </small>
            </div>
          </div>
        ))}
        {loading && (
          <div className="message bot-message">
            <div className="message-bubble">
              <p className="loading">Typing...</p>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="chat-form">
        <div className="input-group">
          <input
            type="text"
            className="form-control"
            placeholder="Ask your pregnancy-related question..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={loading}
          />
          <button
            className="btn btn-primary"
            type="submit"
            disabled={loading || !inputValue.trim()}
          >
            Send
          </button>
        </div>
      </form>
    </div>
  );
}

export default ChatAssistant;
