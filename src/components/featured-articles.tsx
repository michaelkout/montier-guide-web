"use client";

import { motion } from "framer-motion";

const articles = [
  {
    slug: "how-monti-books",
    title: "How Monti Books Any Restaurant on Earth",
    excerpt: "Widget automation. Phone calls. Emails. You never see the complexity.",
    tag: "How it works",
    featured: true,
  },
  {
    slug: "best-restaurants-new-york",
    title: "The 50 Best Restaurants in New York Right Now",
    excerpt: "From Carbone's red sauce to Atomix's 20-course Korean tasting.",
    tag: "New York",
  },
  {
    slug: "best-sushi-tokyo",
    title: "Where to Eat Sushi in Tokyo",
    excerpt: "Beyond the Michelin stars — the counters that changed everything.",
    tag: "Tokyo",
  },
  {
    slug: "best-restaurants-london",
    title: "London's Essential Restaurant Guide",
    excerpt: "The Ledbury, Brat, St. John, and the new wave reshaping the city.",
    tag: "London",
  },
  {
    slug: "best-restaurants-melbourne-2026",
    title: "The 10 Best Restaurants in Melbourne Right Now",
    excerpt: "Flower Drum, Cutler & Co., and the spots the locals won't share.",
    tag: "Melbourne",
  },
  {
    slug: "best-restaurants-paris",
    title: "Paris: Beyond the Michelin Stars",
    excerpt: "Septime, Le Comptoir, and the bistronomie revolution.",
    tag: "Paris",
  },
];

export function FeaturedArticles() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-xs text-[#71717A] uppercase tracking-widest mb-2">
            Editorial
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Read before you book
          </h2>
        </div>
        <a
          href="/articles"
          className="text-sm text-[#A1A1AA] hover:text-white transition-colors hidden sm:block"
        >
          View all
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {articles.map((article, i) => (
          <motion.a
            key={article.slug}
            href={`/articles/${article.slug}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className={`group block bg-[#18181B] rounded-[12px] border border-[#27272A] hover:border-[#3F3F46] transition-all overflow-hidden ${
              article.featured ? "md:col-span-2 lg:col-span-2" : ""
            }`}
          >
            <div className="p-6">
              <span className="text-[10px] uppercase tracking-widest text-[#71717A] font-medium">
                {article.tag}
              </span>
              <h3 className="text-lg font-semibold mt-2 mb-2 group-hover:text-white transition-colors">
                {article.title}
              </h3>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                {article.excerpt}
              </p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
