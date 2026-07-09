"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, Star } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Data ────────────────────────────────────────────────────────────────────

const featuredArticle = {
  title: "How AI-Augmented Tools Are Reshaping the Business Analyst Role",
  excerpt:
    "From Lovable to MCP automation, AI tools are not replacing Business Analysts — they are supercharging them. Here is how I use AI to cut PRD drafting time by 70% and what it means for the future of the BA profession.",
  date: "January 2025",
  readTime: "8 min read",
  category: "AI & Workflows",
};

const articles = [
  {
    title: "Writing PRDs That Engineers Actually Read",
    category: "Business Analysis",
    excerpt:
      "A PRD is only as good as its adoption. I share the structure, language, and formatting principles that have made my requirements documents the go-to reference for engineering teams.",
    date: "December 2024",
    readTime: "6 min read",
  },
  {
    title: "Agile in Global Teams: Lessons from US, Middle East & Australia",
    category: "Agile Delivery",
    excerpt:
      "Running Agile ceremonies across three time zones taught me more about communication than any certification. Here are the adaptations that actually worked.",
    date: "November 2024",
    readTime: "7 min read",
  },
  {
    title: "The UI/UX Audit Framework I Use on Every Project",
    category: "UX & Product",
    excerpt:
      "A systematic approach to comparing live products against Figma specifications. This framework helped me identify 23 critical deviations on a recent B2B SaaS engagement.",
    date: "October 2024",
    readTime: "5 min read",
  },
  {
    title: "From Software Engineer to Business Analyst: My Transition Story",
    category: "Career",
    excerpt:
      "How a software engineering background became my biggest asset as a BA — and the mindset shifts required to move from building to bridging.",
    date: "September 2024",
    readTime: "9 min read",
  },
  {
    title: "Capital Markets 101 for Business Analysts",
    category: "Domain Knowledge",
    excerpt:
      "Breaking down the key concepts, terminology, and workflows that every BA working in capital markets needs to understand before their first stakeholder meeting.",
    date: "August 2024",
    readTime: "10 min read",
  },
  {
    title: "Stakeholder Management Across Cultures: A Practical Guide",
    category: "Stakeholder Management",
    excerpt:
      "Managing stakeholders in the US, Middle East, and Australia requires more than good communication skills. Cultural intelligence is the differentiator.",
    date: "July 2024",
    readTime: "6 min read",
  },
];

// ─── Category badge colors ────────────────────────────────────────────────────

const categoryStyles: Record<string, string> = {
  "AI & Workflows":
    "bg-violet-500/15 text-violet-300 border border-violet-500/30",
  "Business Analysis":
    "bg-violet-500/15 text-violet-300 border border-violet-500/30",
  "Agile Delivery":
    "bg-blue-500/15 text-blue-300 border border-blue-500/30",
  "UX & Product":
    "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30",
  Career:
    "bg-amber-500/15 text-amber-300 border border-amber-500/30",
  "Domain Knowledge":
    "bg-sky-500/15 text-sky-300 border border-sky-500/30",
  "Stakeholder Management":
    "bg-rose-500/15 text-rose-300 border border-rose-500/30",
};

function CategoryBadge({ category }: { category: string }) {
  const style =
    categoryStyles[category] ??
    "bg-slate-500/15 text-slate-300 border border-slate-500/30";
  return (
    <span
      className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${style}`}
    >
      {category}
    </span>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function BlogPage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f13]">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="text-center space-y-6"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-block text-xs font-semibold px-4 py-2 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/30 uppercase tracking-widest">
                Insights &amp; Articles
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-100 tracking-tight"
            >
              The BA &amp; PM{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-300">
                Blog
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed"
            >
              Thoughts on Business Analysis, Agile delivery, AI-augmented
              workflows, and product management from the field.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURED ARTICLE ─────────────────────────────────────────────── */}
      <section className="pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <div className="bg-[#1a1a2e] border border-violet-500/30 rounded-2xl p-8 md:p-10 relative overflow-hidden">
              {/* Subtle glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 flex flex-col gap-6">
                {/* Badges row */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    <Star size={11} />
                    Featured
                  </span>
                  <CategoryBadge category={featuredArticle.category} />
                </div>

                {/* Title */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-100 leading-tight max-w-3xl">
                  {featuredArticle.title}
                </h2>

                {/* Excerpt */}
                <p className="text-slate-400 leading-relaxed max-w-3xl text-base md:text-lg">
                  {featuredArticle.excerpt}
                </p>

                {/* Meta + CTA */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} />
                      {featuredArticle.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} />
                      {featuredArticle.readTime}
                    </span>
                  </div>

                  <Link
                    href="#"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold rounded-lg transition-all duration-200 shadow-[0_0_16px_rgba(124,58,237,0.3)] hover:shadow-[0_0_24px_rgba(124,58,237,0.5)] w-fit"
                  >
                    Read Article
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── ARTICLES GRID ────────────────────────────────────────────────── */}
      <section className="pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-slate-100">
              All Articles
            </h2>
            <div className="mt-2 w-12 h-1 bg-violet-500 rounded-full" />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {articles.map((article) => (
              <motion.article
                key={article.title}
                variants={scaleIn}
                className="bg-[#1a1a2e] border border-white/5 rounded-xl p-6 hover:border-violet-500/30 transition-all duration-300 flex flex-col gap-4 group"
              >
                {/* Category */}
                <CategoryBadge category={article.category} />

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-100 leading-snug group-hover:text-violet-300 transition-colors duration-200">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-slate-400 leading-relaxed flex-1">
                  {article.excerpt}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {article.readTime}
                    </span>
                  </div>

                  <Link
                    href="#"
                    className="text-xs font-semibold text-violet-400 hover:text-violet-300 transition-colors duration-200 flex items-center gap-1"
                  >
                    Read More
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── NEWSLETTER ───────────────────────────────────────────────────── */}
      <section className="pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <div className="bg-[#1a1a2e] border border-violet-500/30 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 via-transparent to-purple-600/5 pointer-events-none" />

              <div className="relative z-10 max-w-xl mx-auto space-y-6">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-100">
                  Stay in the Loop
                </h2>
                <p className="text-slate-400 leading-relaxed">
                  Get new articles on BA, PM, and AI workflows delivered to
                  your inbox.
                </p>

                {subscribed ? (
                  <div className="py-4 px-6 bg-violet-600/20 border border-violet-500/30 rounded-xl text-violet-300 font-semibold">
                    ✓ You&apos;re subscribed! Thanks for joining.
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubscribe}
                    className="flex flex-col sm:flex-row gap-3"
                  >
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      required
                      className="bg-[#0f0f13] border border-white/10 rounded-lg px-4 py-3 text-slate-200 w-full placeholder:text-slate-600 focus:outline-none focus:border-violet-500/50 transition-colors duration-200"
                    />
                    <button
                      type="submit"
                      className="px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold rounded-lg transition-all duration-200 shadow-[0_0_16px_rgba(124,58,237,0.3)] hover:shadow-[0_0_24px_rgba(124,58,237,0.5)] whitespace-nowrap"
                    >
                      Subscribe
                    </button>
                  </form>
                )}

                <p className="text-xs text-slate-600">
                  No spam. Unsubscribe anytime.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
