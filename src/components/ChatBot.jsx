import React, { useState, useRef, useEffect } from "react";
import "@chatscope/chat-ui-kit-styles/dist/default/styles.min.css";
import {
  MainContainer,
  ChatContainer,
  MessageList,
  Message,
  MessageInput,
} from "@chatscope/chat-ui-kit-react";
import axios from "axios";

export default function ChatBot() {
  const [messages, setMessages] = useState([
    { message: "Hello! Ask me about mining & metallurgy.", sender: "ChatBot" },
  ]);
  const [isOpen, setIsOpen] = useState(false);
  const messageListRef = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (messageListRef.current) {
      messageListRef.current.scrollTop = messageListRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (input) => {
    if (!input.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { message: input, sender: "User" }]);

    try {
      // Call local Node.js proxy
      const response = await axios.post("http://localhost:5000/chat", { message: input });

      console.log("Proxy API response:", response.data);

      const botReply =
        response.data.choices?.[0]?.message?.content ||
        "Sorry, I didn’t understand that.";

      // Add bot reply
      setMessages((prev) => [...prev, { message: botReply, sender: "ChatBot" }]);
    } catch (error) {
      console.error("ChatBot error:", error.response?.data || error.message);
      setMessages((prev) => [
        ...prev,
        { message: "Error contacting Grok API.", sender: "ChatBot" },
      ]);
    }
  };

  return (
    <>
      {/* Floating Chat Icon */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-xl hover:bg-blue-700 transition-all z-[9999] flex items-center justify-center"
      >
        {isOpen ? "×" : "💬"}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 w-80 h-96 bg-white border rounded-xl shadow-2xl flex flex-col z-[9999] overflow-hidden">
          {/* Header */}
          <div className="bg-blue-600 text-white p-3 flex justify-between items-center font-semibold">
            AI ChatBot
            <span className="cursor-pointer" onClick={() => setIsOpen(false)}>×</span>
          </div>

          {/* Messages */}
          <div
            ref={messageListRef}
            className="flex-1 p-3 overflow-y-auto space-y-2 bg-gray-50 text-black"
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${msg.sender === "User" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`px-3 py-2 rounded-lg max-w-[75%] break-words ${
                    msg.sender === "User"
                      ? "bg-blue-300 text-black"
                      : "bg-gray-200 text-black"
                  }`}
                >
                  {msg.message}
                </div>
              </div>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-3 border-t flex gap-2">
            <MessageInput
              placeholder="Type your message..."
              onSend={handleSend}
            />
          </div>
        </div>
      )}
    </>
  );
}
