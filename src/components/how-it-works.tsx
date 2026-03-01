"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Tell Monti what you want",
    desc: "Type or talk. 'I feel like sushi tonight' or 'Book Carbone for Saturday, 4 people.' Natural language. No forms.",
  },
  {
    num: "02",
    title: "Monti finds the best options",
    desc: "Curated recommendations from our editorial team plus every restaurant on Google. Filtered by your taste, location, and history.",
  },
  {
    num: "03",
    title: "Pick one. Monti books it.",
    desc: "You don't see how. Monti uses the restaurant's booking system, calls them, or emails — whatever works. You just get a confirmation.",
  },
  {
    num: "04",
    title: "Show up. Enjoy.",
    desc: "Reminders before your booking. Modify or cancel anytime through Monti. Your preferences remembered for next time.",
  },
];

export function HowItWorks() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 border-t border-[#27272A]">
      <div className="mb-14">
        <p className="text-xs text-[#71717A] uppercase tracking-widest mb-2">
          How it works
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          Four steps. Zero friction.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
          >
            <p className="text-3xl font-bold text-[#27272A] mb-4">
              {step.num}
            </p>
            <h3 className="text-base font-semibold mb-2">{step.title}</h3>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              {step.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-16 text-center">
        <p className="text-[#71717A] text-sm mb-4">
          No account needed. No fees. Ever.
        </p>
        <button className="px-8 py-3 rounded-full bg-white text-black font-medium text-sm hover:bg-white/90 transition-colors">
          Start talking to Monti
        </button>
      </div>
    </section>
  );
}
