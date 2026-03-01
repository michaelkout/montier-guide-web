"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

interface Message {
  id: string;
  role: "user" | "monti";
  text: string;
  timestamp: Date;
}

interface ChatPanelProps {
  onClose: () => void;
}

export function ChatPanel({ onClose }: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "monti",
      text: "Hey. Where do you want to eat?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulated response — will wire to real Monti API
    setTimeout(() => {
      const montiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "monti",
        text: getMontiResponse(userMsg.text),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, montiMsg]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", damping: 30, stiffness: 300 }}
      className="fixed inset-y-0 right-0 w-full sm:w-[420px] z-50 bg-[#0A0A0A] border-l border-[#27272A] flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#27272A]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#18181B] flex items-center justify-center text-xs font-bold">
            M
          </div>
          <div>
            <p className="text-sm font-semibold">Monti</p>
            <p className="text-xs text-[#71717A]">by montier.</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full hover:bg-[#18181B] flex items-center justify-center transition-colors"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#A1A1AA"
            strokeWidth="1.5"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-white text-black rounded-br-md"
                  : "bg-[#18181B] text-[#F5F5F5] rounded-bl-md"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-[#18181B] px-4 py-3 rounded-2xl rounded-bl-md">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-[#52525B] rounded-full animate-bounce" />
                <span
                  className="w-1.5 h-1.5 bg-[#52525B] rounded-full animate-bounce"
                  style={{ animationDelay: "0.15s" }}
                />
                <span
                  className="w-1.5 h-1.5 bg-[#52525B] rounded-full animate-bounce"
                  style={{ animationDelay: "0.3s" }}
                />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-4 border-t border-[#27272A]">
        <div className="flex items-center gap-2 bg-[#18181B] rounded-xl px-4 py-3">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Try 'book Nobu for Saturday'..."
            className="flex-1 bg-transparent text-sm text-white placeholder-[#52525B] outline-none"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim()}
            className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center disabled:opacity-20 transition-opacity"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </div>
        <p className="text-[10px] text-[#52525B] text-center mt-2">
          Monti can book any restaurant. Voice coming soon.
        </p>
      </div>
    </motion.div>
  );
}

function getMontiResponse(input: string): string {
  const q = input.toLowerCase();
  if (q.includes("sushi") || q.includes("japanese"))
    return "I know a few spots. Thinking Sukiyabashi Jiro in Tokyo, or somewhere closer? Tell me the city and I'll find the best option and book it.";
  if (q.includes("pasta") || q.includes("italian"))
    return "Italian it is. For Melbourne I'd say Tipo 00 on Little Bourke — their hand-rolled pasta is unreal. Want me to check availability tonight?";
  if (q.includes("steak") || q.includes("burger"))
    return "Good taste. If you're in New York, Peter Luger hasn't missed in 137 years. Melbourne? Rockpool Bar & Grill. When and how many?";
  if (q.includes("tonight") || q.includes("book") || q.includes("reservation"))
    return "On it. What city, how many people, and any preference on cuisine or vibe? I'll handle the rest.";
  if (q.includes("romantic") || q.includes("date"))
    return "Date night. Nice. Vue de Monde if you want to impress in Melbourne. Septime in Paris. Atomix in New York. Pick a city and I'll get you a table.";
  if (q.includes("cheap") || q.includes("budget"))
    return "Some of the best food on earth costs under $20. Liao Fan in Singapore — Michelin star, $3 chicken rice. Jay Fai in Bangkok. Where are you?";
  return "I can book any restaurant on earth — just tell me what you're in the mood for, the city, and when. I'll handle the rest.";
}
