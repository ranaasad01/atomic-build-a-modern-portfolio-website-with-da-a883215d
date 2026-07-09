"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, Calendar, Briefcase, Star, Globe, ArrowRight, CheckCircle } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";
import { brand } from "@/lib/data";

const stats = [
  { value: "40%+", label: "Reduction in requirement ambiguity" },
  { value: "70%", label: "Faster documentation with AI tools" },
  { value: "3", label: "Global markets served" },
  { value: "15+", label: "Projects delivered end-to-end" },
];

const timeline = [
  {
    year: "2019",
    role: "Junior Business Analyst",
    company: "Software Development Consultancy",
    description:
      "Started career supporting senior BAs in requirements elicitation, UAT coordination, and stakeholder communication. Built foundational technical fluency working alongside engineering and QA teams.",
  },
  {
    year: "2021",
    role: "Business Analyst – Capital Markets",
    company: "Capital Markets Technology Firm",
    description:
      "Moved into the capital markets domain, translating complex trading and compliance workflows into structured technical specifications. Managed multi-department stakeholder relationships across Middle East markets.",
  },
  {
    year: "2023",
    role: "Technical Business Analyst & Project Manager",
    company: "AI & Data Marketplace Platform",
    description:
      "Took on a dual BA/PM role leading end-to-end delivery of AI-powered data marketplace features. Coordinated cross-functional teams across US, Middle East, and Australia.",
  },
  {
    year: "2024",
    role: "AI-Augmented Workflow Pioneer",
    company: "Independent / Consulting",
    description:
      "Began integrating AI tools (Lovable, Base44, V0, MCP automation) into BA workflows, cutting documentation time by 70% and establishing new standards for AI-assisted project delivery.",
  },
];

const markets = [
  {
    flag: "🇺🇸",
    name: "United States",
    description:
      "Delivered AI and data marketplace projects for US-based enterprise clients, navigating fast-paced product cycles and high expectations for documentation quality. Coordinated across distributed teams spanning multiple US time zones.",
  },
  {
    flag: "🌙",
    name: "Middle East",
    description:
      "Managed capital markets technology engagements across the Middle East, adapting communication styles and stakeholder management approaches to regional business culture. Delivered regulatory reporting modules on time within complex compliance environments.",
  },
  {
    flag: "🇦🇺",
    name: "Australia",
    description:
      "Supported cross-functional delivery for Australian market stakeholders within a global data marketplace platform. Navigated AEST time zone coordination and local regulatory considerations while maintaining alignment with global product strategy.",
  },
];

const philosophyPillars = [
  {
    icon: Star,
    title: "Clarity over complexity",
    description:
      "Every requirement, document, and conversation should reduce confusion — not add to it.",
  },
  {
    icon: CheckCircle,
    title: "Outcomes over outputs",
    description:
      "Delivering a feature means nothing if it doesn't move the needle for the business or the user.",
  },
  {
    icon: Globe,
    title: "People over process",
    description:
      "Frameworks and methodologies are tools — the real work happens through trust and communication.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0f0f13] text-slate-200">
      {/* ── 1. HERO ─────────────────────────────────────────────────────── */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            {/* Badge */}
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-600/10 border border-violet-500/20 text-violet-400 text-sm font-medium mb-6">
              <Star size={14} />
              About Me
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-bold text-slate-100 tracking-tight mb-4"
            >
              {brand.name}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-violet-400 font-medium mb-10"
            >
              {brand.title}
            </motion.p>

            {/* Meta pills */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap justify-center gap-4"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm">
                <MapPin size={14} className="text-violet-400" />
                Remote — Global
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm">
                <Briefcase size={14} className="text-violet-400" />
                Business Analyst &amp; PM
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm">
                <Calendar size={14} className="text-violet-400" />
                5+ Years Experience
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 2. PROFESSIONAL STORY ───────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left: prose */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="space-y-6"
            >
              <motion.h2
                variants={fadeInUp}
                className="text-3xl md:text-4xl font-bold text-slate-100 tracking-tight"
              >
                My Professional Story
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-slate-400 leading-relaxed">
                I am a Technical Business Analyst and Project Manager with a software engineering
                background, specialising in bridging the gap between clients and engineering teams.
                My work spans AI, Data Marketplace, and Capital Markets domains — three of the most
                complex and fast-moving areas in technology.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-slate-400 leading-relaxed">
                What sets me apart is my dual fluency: I can read a technical architecture diagram
                and then walk into a boardroom to present the same information to non-technical
                stakeholders. This ability to translate between worlds has made me an effective
                partner for engineering teams, QA specialists, AI researchers, and C-suite
                executives alike.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-slate-400 leading-relaxed">
                I have delivered projects across the US, Middle East, and Australia, navigating
                different regulatory environments, cultural communication styles, and time zones.
                Each market has taught me something different about what it means to truly
                understand a client&apos;s needs.
              </motion.p>
            </motion.div>

            {/* Right: stats grid */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={scaleIn}
                  className="bg-[#1a1a2e] border border-white/5 rounded-xl p-6 flex flex-col gap-2"
                >
                  <span className="text-3xl font-bold text-violet-400">{stat.value}</span>
                  <span className="text-sm text-slate-400 leading-snug">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 3. CAREER TIMELINE ──────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-[#0a0a0e]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold text-slate-100 tracking-tight mb-12 text-center"
            >
              Career Timeline
            </motion.h2>

            {/* Timeline */}
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-violet-600/30" />

              <div className="space-y-10">
                {timeline.map((entry, index) => (
                  <motion.div
                    key={entry.year}
                    variants={fadeInUp}
                    className="relative pl-16"
                  >
                    {/* Dot */}
                    <div className="absolute left-[18px] top-1 w-4 h-4 rounded-full bg-violet-600 border-2 border-[#0a0a0e] shadow-[0_0_12px_rgba(124,58,237,0.6)]" />

                    {/* Year badge */}
                    <span className="inline-block px-3 py-1 rounded-full bg-violet-600/15 border border-violet-500/25 text-violet-400 text-xs font-semibold mb-2">
                      {entry.year}
                    </span>

                    {/* Role */}
                    <h3 className="text-lg font-bold text-slate-100 mb-1">{entry.role}</h3>

                    {/* Company */}
                    <p className="text-sm text-slate-400 mb-3">{entry.company}</p>

                    {/* Description */}
                    <p className="text-slate-500 leading-relaxed text-sm">{entry.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 4. GLOBAL MARKETS ───────────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold text-slate-100 tracking-tight mb-12 text-center"
            >
              Global Markets Experience
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {markets.map((market) => (
                <motion.div
                  key={market.name}
                  variants={scaleIn}
                  className="bg-[#1a1a2e] border border-white/5 rounded-xl p-6 space-y-3"
                >
                  <span className="text-4xl">{market.flag}</span>
                  <h3 className="text-lg font-bold text-slate-100">{market.name}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{market.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 5. PERSONAL PHILOSOPHY ──────────────────────────────────────── */}
      <section className="py-20 px-6 bg-[#0a0a0e]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-12"
          >
            {/* Quote */}
            <motion.blockquote
              variants={fadeInUp}
              className="text-xl md:text-2xl italic text-slate-300 leading-relaxed border-l-4 border-violet-500 pl-6 text-left"
            >
              &ldquo;The best business analysts are not just requirement gatherers — they are
              translators, facilitators, and strategic partners. My goal on every engagement is to
              leave the team better equipped than when I arrived.&rdquo;
            </motion.blockquote>

            {/* Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {philosophyPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    variants={fadeInUp}
                    className="bg-[#1a1a2e] border border-white/5 rounded-xl p-6 space-y-3 text-left"
                  >
                    <div className="w-10 h-10 rounded-lg bg-violet-600/15 border border-violet-500/20 flex items-center justify-center">
                      <Icon size={18} className="text-violet-400" />
                    </div>
                    <h3 className="font-bold text-slate-100">{pillar.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{pillar.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 6. CTA ──────────────────────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-8"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold text-slate-100 tracking-tight"
            >
              Ready to collaborate?
            </motion.h2>
            <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-all duration-200 shadow-[0_0_20px_rgba(124,58,237,0.35)] hover:shadow-[0_0_28px_rgba(124,58,237,0.55)]"
              >
                Get In Touch
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/15 hover:border-violet-500/40 text-slate-300 hover:text-violet-300 font-semibold transition-all duration-200 hover:bg-violet-600/10"
              >
                View Resume
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
