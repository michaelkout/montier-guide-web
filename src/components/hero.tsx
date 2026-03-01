"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface HeroProps {
  onSearch: () => void;
}

export function Hero({ onSearch }: HeroProps) {
  const [query, setQuery] = useState("");

  const suggestions = [
    "Best sushi in Tokyo",
    "Romantic dinner in Paris",
    "Late-night eats Melbourne",
    "Rooftop bar in Bangkok",
    "Steak in New York",
  ];

  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center px-6 pt-16">
      {/* Subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A] to-[#111111] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative z-10 text-center max-w-3xl"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
          Where do you
          <br />
          want to eat?
        </h1>

        <p className="text-lg md:text-xl text-[#A1A1AA] mb-10 max-w-lg mx-auto leading-relaxed">
          Talk or type. Monti books any restaurant on earth.
          <br />
          <span className="text-[#71717A]">Free forever.</span>
        </p>

        {/* Search bar */}
        <div
          onClick={onSearch}
          className="relative max-w-xl mx-auto cursor-pointer group"
        >
          <div className="flex items-center bg-[#18181B] border border-[#27272A] rounded-2xl px-5 py-4 group-hover:border-[#3F3F46] transition-colors">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#71717A"
              strokeWidth="1.5"
              className="mr-3 flex-shrink-0"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <span className="text-[#52525B] text-left">
              Try &ldquo;best pasta near me&rdquo; or &ldquo;book Nobu for
              Saturday&rdquo;
            </span>
            <div className="ml-auto flex items-center gap-2">
              {/* Mic icon */}
              <div className="w-9 h-9 rounded-full bg-[#27272A] flex items-center justify-center">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#A1A1AA"
                  strokeWidth="1.5"
                >
                  <rect x="9" y="2" width="6" height="11" rx="3" />
                  <path d="M5 10a7 7 0 0 0 14 0" />
                  <line x1="12" y1="19" x2="12" y2="22" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Suggestion chips */}
        <div className="flex flex-wrap justify-center gap-2 mt-6">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={onSearch}
              className="text-xs px-4 py-2 rounded-full border border-[#27272A] text-[#A1A1AA] hover:border-[#3F3F46] hover:text-white transition-all"
            >
              {s}
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
