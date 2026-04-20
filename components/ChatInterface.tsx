"use client";

import React, { useState, KeyboardEvent, useEffect, useRef } from "react";

export type Message = {
  role: "user" | "assistant";
  text: string;
};

interface ChatInterfaceProps {
  messages: Message[];
  onRouteRequest: (userMessage: string) => void;
  isProcessing: boolean;
}

export default function ChatInterface({ messages, onRouteRequest, isProcessing }: ChatInterfaceProps) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isProcessing]);

  const handleSubmit = () => {
    // Basic sanitization: trim and strip HTML
    const sanitized = input.replace(/<[^>]*>?/gm, "").trim();
    if (!sanitized) return;

    onRouteRequest(sanitized);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-950 text-white border-t border-gray-800">
      {/* Message History */}
      <div 
        className="flex-1 overflow-y-auto p-4 space-y-4"
        aria-live="polite"
      >
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-10">
            <p>Welcome to NaviSmart!</p>
            <p className="text-sm">Try asking: "Guide me from Registration to Hall A"</p>
          </div>
        )}
        
        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div 
              className={`max-w-[85%] rounded-lg p-3 whitespace-pre-wrap ${
                msg.role === "user" 
                  ? "bg-blue-600 text-white rounded-br-none" 
                  : "bg-gray-800 text-gray-200 rounded-bl-none"
              }`}
            >
              {msg.role === "assistant" && <span className="mr-2">🤖</span>}
              {msg.text}
            </div>
          </div>
        ))}

        {isProcessing && (
          <div className="flex justify-start">
            <div className="max-w-[85%] rounded-lg p-3 bg-gray-800 text-gray-400 rounded-bl-none animate-pulse">
              <span className="mr-2">🤖</span>
              🔍 Calculating route...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-gray-900 border-t border-gray-800">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            className="flex-1 bg-gray-800 text-white border border-gray-700 rounded-full px-4 py-2 focus:outline-none focus:border-blue-500 transition-colors"
            placeholder="e.g. Guide me from Registration to Hall A"
            aria-label="Type your navigation question"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isProcessing}
          />
          <button
            onClick={handleSubmit}
            disabled={isProcessing || !input.trim()}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-2 w-10 h-10 flex items-center justify-center transition-colors disabled:opacity-50"
            aria-label="Send message"
          >
            {/* Simple send icon */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M3.478 2.404a.75.75 0 00-.926.941l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.404z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
