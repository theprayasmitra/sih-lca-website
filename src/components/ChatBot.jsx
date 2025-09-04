import { useState, useRef, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import axios from "axios";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! Ask me about mining & metallurgy.", time: new Date() },
  ]);
  const [input, setInput] = useState("");
  const apiKey = import.meta.env.VITE_soumik; // Set in .env

  const chatWindowRef = useRef(null);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (chatWindowRef.current) {
      chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input, time: new Date() };
    setMessages([...messages, userMessage]);
    setInput("");

    try {
      const response = await axios.post(
        "https://api.grok.com/v1/complete", // Replace with actual Grok API endpoint
        { prompt: input, max_tokens: 150 },
        {
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
        }
      );

      const botReply = response.data.choices?.[0]?.text || "Sorry, I didn't understand that.";
      const botMessage = { sender: "bot", text: botReply, time: new Date() };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMsg = { sender: "bot", text: "Error contacting Grok API.", time: new Date() };
      setMessages((prev) => [...prev, errorMsg]);
      console.error(error);
    }
  };

  return (
    <>
      {/* Floating Chat Icon */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-xl hover:bg-blue-700 transition-all z-[9999] flex items-center justify-center"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Floating Chat Window */}
      {open && (
        <div
          ref={chatWindowRef}
          className="fixed bottom-20 right-6 w-80 h-96 bg-white border rounded-xl shadow-2xl flex flex-col z-[9999] overflow-hidden"
        >
          {/* Header */}
          <div className="bg-blue-600 text-white p-3 flex justify-between items-center font-semibold">
            AI ChatBot
            <X size={20} className="cursor-pointer" onClick={() => setOpen(false)} />
          </div>

          {/* Messages */}
          <div className="flex-1 p-3 overflow-y-auto space-y-2 bg-gray-50 text-black">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`px-3 py-2 rounded-lg max-w-[75%] break-words ${
                    msg.sender === "user"
                      ? "bg-blue-300 text-black"
                      : "bg-gray-200 text-black"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-xs text-gray-500 mt-1">
                  {msg.time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-3 border-t flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type your message..."
              className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-black"
            />
            <button
              onClick={handleSend}
              className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-all"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
