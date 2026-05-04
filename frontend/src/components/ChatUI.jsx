import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { Send, MessageCircle, Heart } from "lucide-react";

const API_ENDPOINT = "http://localhost:8000/api/chat-assistant";

const ChatUI = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI Pregnancy Assistant. How can I help you today?",
      sender: "bot",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (inputMessage.trim() === "") return;

    const newMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputMessage("");
    setIsSending(true);

    try {
      const response = await axios.post(
       "http://localhost:8000/api/chat-assistant",
        { query: inputMessage },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const botResponse = {
        id: newMessage.id + 1,
        text: typeof response.data === "string" ? response.data : JSON.stringify(response.data),
        sender: "bot",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, botResponse]);
    } catch (error) {
      const errorMessage = {
        id: newMessage.id + 1,
        text: "Sorry, I couldn't reach the API. Please try again later.",
        sender: "bot",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, errorMessage]);
      console.error("ChatAPI error:", error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div
      className="card shadow-lg border-0"
      style={{
        background: "linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)",
        // borderRadius: "1.5rem",
      }}
    >
      <div
        className="card-body p-4 d-flex flex-column"
        style={{ height: "90vh" }}
      >
        {/* Chat Header */}
        <div
          className="d-flex align-items-center gap-3 mb-3 pb-3 border-bottom"
          style={{ borderColor: "#f8bbd9 !important" }}
        >
          <div className="bg-light p-2 rounded-circle">
            <MessageCircle className="text-primary" size={20} />
          </div>
          <div>
            <h5 className="mb-0 text-dark fw-semibold">
              AI Pregnancy Assistant
            </h5>
            <small className="text-muted">Online • Ready to help</small>
          </div>
          <div className="ms-auto">
            <Heart className="text-danger" size={20} />
          </div>
        </div>

        {/* Messages Container */}
        <div className="flex-grow-1 overflow-auto mb-3">
          <div className="d-flex flex-column gap-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`d-flex ${message.sender === "user" ? "justify-content-end" : "justify-content-start"}`}
              >
                <div
                  className={`p-3 rounded-3 shadow-sm ${
                    message.sender === "user"
                      ? "bg-primary text-white"
                      : "bg-white text-dark border"
                  }`}
                  style={{
                    maxWidth: "70%",
                    borderColor:
                      message.sender === "user" ? "transparent" : "#f8bbd9",
                  }}
                >
                  <p className="mb-1 small">{message.text}</p>
                  <small
                    className={
                      message.sender === "user"
                        ? "text-light opacity-75"
                        : "text-muted"
                    }
                  >
                    {message.timestamp}
                  </small>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Message Input */}
        <form onSubmit={handleSendMessage} className="d-flex gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Type your message here..."
            className="form-control rounded-pill border-0 bg-white"
            style={{ boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}
            disabled={isSending}
          />
          <button
            type="submit"
            className="btn btn-primary rounded-circle p-2 d-flex align-items-center justify-content-center"
            style={{ width: "48px", height: "48px" }}
            disabled={isSending || inputMessage.trim() === ""}
          >
            {isSending ? (
              <span className="spinner-border spinner-border-sm text-white" role="status" aria-hidden="true"></span>
            ) : (
              <Send size={18} />
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatUI;
