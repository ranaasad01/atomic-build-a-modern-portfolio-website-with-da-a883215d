"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, Wrench, Globe, ArrowRight } from 'lucide-react';
import { brand } from "@/lib/data";
import { fadeInUp, staggerContainer, scaleIn, fadeIn } from "@/lib/motion";

// ─── Types ──────────────────────────────────────────────────────────────────

type Project = {
  domain: string;
  tag: string;
  title: string;
  description: string;
  outcomes: string[];
  tools: string[];
  status: "Delivered" | "Ongoing";
};

// ─── Data ───────────────────────────────────────────────────────────────────

const projects: Project[] = [
  {
    domain: "AI",
    tag: "AI & Machine Learning",
    title: "AI-Powered Data Marketplace Platform",
    description:
      "Led end-to-end delivery of an AI-driven data marketplace enabling enterprise clients to discover, license, and consume structured datasets via API.",
    outcomes: [
      "Reduced time-to-data by 60% through automated ingestion pipelines",
      "Authored 12 PRDs and BRDs adopted by 3 engineering squads",
      "Achieved zero critical defects at launch via rigorous UAT coordination",
    ],
    tools: ["Jira", "Confluence", "Figma", "Lovable", "AWS", "Postman"],
    status: "Delivered",
  },
  {
    domain: "Capital Markets",
    tag: "Capital Markets",
    title: "Regulatory Reporting Module",
    description:
      "Defined requirements and managed delivery of a regulatory reporting system for a capital markets technology firm serving Middle East clients.",
    outcomes: [
      "Delivered on-time across 4 sprint cycles with zero scope creep",
      "Produced 8 detailed process flow diagrams for system integrations",
      "Reduced compliance reporting time by 35% post-launch",
    ],
    tools: ["JIRA", "Confluence", "SQL", "Visio", "Excel"],
    status: "Delivered",
  },
  {
    domain: "Product",
    tag: "Product Management",
    title: "B2B SaaS Onboarding Redesign",
    description:
      "Spearheaded requirements gathering and UX audit for a complete redesign of the client onboarding flow for a B2B SaaS platform.",
    outcomes: [
      "Identified 23 UI/UX deviations against Figma specs in audit report",
      "Reduced onboarding drop-off rate by 28% post-redesign",
      "Facilitated 6 stakeholder workshops across US and Australia",
    ],
    tools: ["Figma", "Miro", "Notion", "Hotjar", "Confluence"],
    status: "Delivered",
  },
  {
    domain: "AI",
    tag: "AI Workflows",
    title: "AI-Augmented BA Workflow Automation",
    description:
      "Designed and implemented an AI-augmented workflow using MCP automation, Lovable, and Base44 to accelerate requirements documentation and sprint planning.",
    outcomes: [
      "Cut PRD drafting time by 70% using prompt-engineered templates",
      "Automated sprint report generation saving 4 hours per week",
      "Adopted by 2 additional project teams within the organisation",
    ],
    tools: ["Lovable", "Base44", "V0", "ChatGPT", "MCP", "Cursor"],
    status: "Ongoing",
  },
  {
    domain: "Data",
    tag: "Data Marketplace",
    title: "Data Catalogue & Metadata Framework",
    description:
      "Defined the metadata schema and data catalogue requirements for a global data marketplace serving financial institutions.",
    outcomes: [
      "Delivered metadata framework covering 500+ datasets",
      "Enabled self-serve data discovery reducing analyst queries by 45%",
      "Aligned 4 cross-functional teams on unified data taxonomy",
    ],
    tools: ["Confluence", "Airtable", "Figma", "AWS Glue", "Postman"],
    status: "Delivered",
  },
  {
    domain: "Agile",
    tag: "Agile Delivery",
    title: "Global Agile Transformation Programme",
    description:
      "Supported a global Agile transformation initiative across US, Middle East, and Australia markets, embedding Scrum practices across 5 product teams.",
    outcomes: [
      "Trained 30+ team members in Agile/Scrum ceremonies and artefacts",
      "Improved sprint velocity by 40% over 6 months",
      "Established standardised Definition of Done and acceptance criteria templates",
    ],
    tools: ["JIRA", "Confluence", "Miro", "Slack", "Zoom"],
    status: "Delivered",
  },
];

const domainColors: Record<string, string> = {
  AI: "bg-violet-600/20 text-violet-300 border-violet-500/30",
  "Capital Markets": "bg-sky-600/20 text-sky-300 border-sky-500/30",
  Product: "bg-emerald-600/20 text-emerald-300 border-emerald-500/30",
  Data: "bg-amber-600/20 text-amber-300 border-amber-500/30",
  Agile: "bg-indigo-600/20 text-indigo-300 border-indigo-500/30",
};

const markets = [
  {
    region: "United States",
    flag: "🇺🇸",
    description:
      "Delivered B2B SaaS product requirements and Agile transformation programmes for US-based technology firms, facilitating stakeholder workshops across distributed teams.",
  },
  {
    region: "Middle East",
    flag: "🌙",
    description:
      "Managed regulatory reporting and capital markets technology projects for financial institutions in the Gulf region, navigating complex compliance landscapes.",
  },
  {
    region: "Australia",
    flag: "🇦🇺",
    description:
      "Coordinated cross-timezone delivery for data marketplace and SaaS onboarding projects, aligning engineering and product teams across APAC markets.",
  },
];

// ─── Component ──────────────────────────────────────────────────────────────

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#0f0f13] font-sans">
      {/* ── HERO ── */}
      <motion.section
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="pt-32 pb-20 px-6"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div variants={fadeInUp} className="mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-600/15 border border-violet-500/25 text-violet-400 text-xs font-semibold tracking-widest uppercase">
              Projects &amp; Deliverables
            </span>
          </motion.div>
          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-100 leading-tight mb-6"
          >
            Selected Work &amp;{" "}
            <span className="text-violet-400">Case Highlights</span>
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-slate-400 max-w-2xl leading-relaxed"
          >
            A curated showcase of end-to-end project deliveries spanning AI platforms, capital markets technology, data infrastructure, and Agile transformation — each grounded in rigorous requirements engineering and stakeholder alignment.
          </motion.p>
        </div>
      </motion.section>

      {/* ── PROJECTS GRID ── */}
      <motion.section
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="py-16 px-6"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {projects.map((project) => (
              <motion.div
                key={project.title}
                variants={scaleIn}
                className="bg-[#1a1a2e] border border-white/5 rounded-2xl p-6 hover:border-violet-500/30 transition-all duration-300 flex flex-col gap-4"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${
                      domainColors[project.domain] ??
                      "bg-slate-700/40 text-slate-300 border-slate-600/30"
                    }`}
                  >
                    {project.tag}
                  </span>
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                      project.status === "Delivered"
                        ? "bg-emerald-600/15 text-emerald-400 border border-emerald-500/25"
                        : "bg-amber-600/15 text-amber-400 border border-amber-500/25"
                    }`}
                  >
                    {project.status === "Delivered" ? "✓ Delivered" : "⟳ Ongoing"}
                  </span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-lg font-bold text-slate-100 mb-2 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Outcomes */}
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                    <CheckCircle size={12} className="text-violet-400" />
                    Outcomes
                  </p>
                  <ul className="space-y-1.5">
                    {project.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2 text-sm text-slate-300"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-400 flex-shrink-0" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tools */}
                <div className="mt-auto">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                    <Wrench size={12} className="text-violet-400" />
                    Tools Used
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2 py-0.5 rounded-md bg-white/5 border border-white/8 text-xs text-slate-400 font-medium"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* ── GLOBAL MARKETS ── */}
      <motion.section
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="py-20 px-6 bg-[#1a1a2e]/40"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div variants={fadeInUp} className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-600/15 border border-violet-500/25 text-violet-400 text-xs font-semibold tracking-widest uppercase mb-4">
              <Globe size={12} />
              Global Reach
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100">
              Delivered Across Global Markets
            </h2>
            <p className="mt-4 text-slate-400 max-w-xl mx-auto">
              Projects spanning three continents, navigating diverse regulatory environments, time zones, and stakeholder cultures.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {markets.map((market) => (
              <motion.div
                key={market.region}
                variants={scaleIn}
                className="bg-[#0f0f13] border border-white/5 rounded-2xl p-6 hover:border-violet-500/20 transition-all duration-300 text-center"
              >
                <div className="text-4xl mb-4">{market.flag}</div>
                <h3 className="text-lg font-bold text-slate-100 mb-3">
                  {market.region}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {market.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* ── CTA ── */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="py-24 px-6"
      >
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 mb-4">
            Want to see the full case studies?
          </h2>
          <p className="text-slate-400 mb-10">
            Dive deeper into the problem statements, approaches, and measurable outcomes behind each engagement.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm transition-all duration-200 shadow-[0_0_20px_rgba(124,58,237,0.35)] hover:shadow-[0_0_28px_rgba(124,58,237,0.55)]"
            >
              View Case Studies
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-violet-500/30 text-slate-300 hover:text-slate-100 font-semibold text-sm transition-all duration-200"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
