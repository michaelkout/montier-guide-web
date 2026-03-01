"use client";

import { motion } from "framer-motion";

const cities = [
  { name: "Melbourne", count: "2,400+", slug: "melbourne" },
  { name: "Sydney", count: "3,100+", slug: "sydney" },
  { name: "Tokyo", count: "8,200+", slug: "tokyo" },
  { name: "New York", count: "5,600+", slug: "new-york" },
  { name: "London", count: "4,800+", slug: "london" },
  { name: "Paris", count: "4,200+", slug: "paris" },
  { name: "Barcelona", count: "1,900+", slug: "barcelona" },
  { name: "Bangkok", count: "3,400+", slug: "bangkok" },
  { name: "Singapore", count: "2,100+", slug: "singapore" },
  { name: "Los Angeles", count: "4,100+", slug: "los-angeles" },
  { name: "Hong Kong", count: "2,800+", slug: "hong-kong" },
  { name: "Dubai", count: "1,600+", slug: "dubai" },
];

export function CityGrid() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 border-t border-[#27272A]">
      <div className="mb-10">
        <p className="text-xs text-[#71717A] uppercase tracking-widest mb-2">
          Explore
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          Every city. Every restaurant.
        </h2>
        <p className="text-[#A1A1AA] mt-3 max-w-lg">
          Monti can book anywhere. Pick a city or just tell us where you are.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {cities.map((city, i) => (
          <motion.a
            key={city.slug}
            href={`/cities/${city.slug}`}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04, duration: 0.3 }}
            className="group flex items-center justify-between bg-[#18181B] border border-[#27272A] rounded-[12px] px-5 py-4 hover:border-[#3F3F46] transition-all"
          >
            <div>
              <p className="font-semibold text-sm group-hover:text-white transition-colors">
                {city.name}
              </p>
              <p className="text-xs text-[#71717A] mt-0.5">
                {city.count} restaurants
              </p>
            </div>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#52525B"
              strokeWidth="1.5"
              className="group-hover:stroke-white transition-colors"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
