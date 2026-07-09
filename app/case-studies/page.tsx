"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { ArrowRight, CheckCircle } from 'lucide-react';

const caseStudies = [
  {
    id: "ai-data-marketplace",
    badge: "AI & Data",
    badgeColor: "bg-violet-500/20 text-violet-300 border-violet-500/30",
    accentColor: "border-violet-500/40",
    title: "Building an AI-Powered Data Marketplace from the Ground Up",
    client: "Enterprise FinTech Platform",
    duration: "18 months",
    markets: "US, Middle East, Australia",
    problem:
      "The client lacked a unified platform for enterprise data discovery and licensing. Data was siloed across 12 internal systems with no standardised API layer, causing analyst teams to spend 60% of their time on data sourcing rather than analysis.",
    approach:
      "Conducted stakeholder discovery workshops across three time zones to map the as-is data journey. Authored a comprehensive PRD defining the marketplace architecture, metadata schema, and API contract. Coordinated Agile delivery across 3 engineering squads using bi-weekly sprint ceremonies and a shared Confluence knowledge base.",
    outcome:
      "Launched the marketplace MVP in 6 months, reducing time-to-data by 60%. Zero critical defects at launch. The platform onboarded 15 enterprise clients in the first quarter post-launch.",
    tools: ["Jira", "Confluence", "Figma", "AWS", "Postman", "Lovable", "MCP Automation"],
  },
  {
    id: "capital-markets-reporting",
    badge: "Capital Markets",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    accentColor: "border-blue-500/40",
    title: "Regulatory Reporting Modernisation for a Capital Markets Firm",
    client: "Capital Markets Technology Firm",
    duration: "12 months",
    markets: "Middle East",
    problem:
      "The client's legacy reporting system could not meet evolving regulatory requirements, resulting in manual workarounds that consumed 20+ analyst hours per reporting cycle and introduced compliance risk.",
    approach:
      "Mapped the existing reporting workflow end-to-end, identifying 14 manual intervention points. Authored BRDs and process flow diagrams for a new automated reporting module. Managed change requests through a formal change control process, maintaining scope integrity across 4 sprint cycles.",
    outcome:
      "Delivered the reporting module on time and within budget. Compliance reporting time reduced by 35%. The client passed their first regulatory audit post-implementation with zero findings.",
    tools: ["JIRA", "Confluence", "SQL", "Visio", "Excel", "SharePoint"],
  },
  {
    id: "b2b-saas-ux-audit",
    badge: "Product Management",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    accentColor: "border-emerald-500/40",
    title: "UX Audit & Onboarding Redesign for a B2B SaaS Platform",
    client: "B2B SaaS Startup",
    duration: "6 months",
    markets: "US, Australia",
    problem:
      "The client was experiencing a 42% drop-off rate during the onboarding flow. The product had diverged significantly from the original Figma specifications, with 23 documented UI/UX deviations causing confusion and friction for new users.",
    approach:
      "Conducted a systematic UI/UX audit comparing the live product against Figma specifications, producing a 40-page audit report with severity ratings and remediation recommendations. Facilitated 6 stakeholder workshops to prioritise fixes and align on the redesigned onboarding flow.",
    outcome:
      "Post-redesign, onboarding drop-off reduced by 28%. User activation rate improved by 19% within 60 days. The audit methodology was adopted as a standard QA process by the product team.",
    tools: ["Figma", "Miro", "Notion", "Hotjar", "Confluence", "Jira"],
  },
];

const methodologySteps = [
  {
    number: "01",
    title: "Discovery & Stakeholder Alignment",
    description:
      "Every engagement begins with structured discovery workshops to surface pain points, map the as-is state, and align all stakeholders on goals and constraints.",
  },
  {
    number: "02",
    title: "Requirements Engineering",
    description:
      "Translating business needs into precise, developer-ready artefacts — PRDs, BRDs, user stories, acceptance criteria, and process flow diagrams.",
  },
  {
    number: "03",
    title: "Agile Delivery & Coordination",
    description:
      "Facilitating sprint ceremonies, managing backlogs, and maintaining scope integrity across cross-functional teams to keep delivery on track.",
  },
  {
    number: "04",
    title: "Outcomes & Retrospective",
    description:
      "Measuring success against defined KPIs, conducting retrospectives, and embedding learnings into the team's standard operating procedures.",
  },
];

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-[#0f0f13] text-slate-200">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm font-medium">
                Case Studies
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-100 tracking-tight leading-tight"
            >
              In-Depth{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-300">
                Engagements
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed"
            >
              Detailed walkthroughs of key projects across AI, Data Marketplace, and Capital
              Markets — covering problem, approach, and measurable outcomes.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── CASE STUDIES LIST ────────────────────────────────────────────── */}
      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto space-y-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-10"
          >
            {caseStudies.map((cs) => (
              <motion.article
                key={cs.id}
                variants={fadeInUp}
                className={`bg-[#1a1a2e] border border-white/5 rounded-2xl p-8 hover:border-violet-500/20 transition-all duration-300 group`}
              >
                {/* Badge */}
                <div className="mb-4">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${cs.badgeColor}`}
                  >
                    {cs.badge}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 mb-5 leading-snug group-hover:text-violet-200 transition-colors duration-200">
                  {cs.title}
                </h2>

                {/* Meta row */}
                <div className="flex flex-wrap gap-4 mb-8 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-500 inline-block" />
                    <span className="text-slate-400 font-medium">Client:</span> {cs.client}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-500 inline-block" />
                    <span className="text-slate-400 font-medium">Duration:</span> {cs.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-500 inline-block" />
                    <span className="text-slate-400 font-medium">Markets:</span> {cs.markets}
                  </span>
                </div>

                {/* Problem / Approach / Outcome */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                      Problem
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{cs.problem}</p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                      Approach
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{cs.approach}</p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                      Outcome
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{cs.outcome}</p>
                  </div>
                </div>

                {/* Tools Used */}
                <div className="mb-8">
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                    Tools Used
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {cs.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300 font-medium"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom row */}
                <div className="flex items-center justify-end pt-4 border-t border-white/5">
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-violet-500/40 text-violet-400 text-sm font-semibold hover:bg-violet-500/10 hover:border-violet-400 transition-all duration-200"
                  >
                    Read More
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── METHODOLOGY ──────────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-[#1a1a2e]/40">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div variants={fadeInUp} className="text-center mb-14">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm font-medium mb-4">
                Methodology
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 tracking-tight">
                My Approach to Every Engagement
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {methodologySteps.map((step) => (
                <motion.div
                  key={step.number}
                  variants={fadeInUp}
                  className="bg-[#1a1a2e] border border-white/5 rounded-2xl p-6 hover:border-violet-500/20 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center">
                      <span className="text-violet-400 text-sm font-bold font-mono">
                        {step.number}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-base font-semibold text-slate-100">{step.title}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-8"
          >
            <motion.div variants={fadeInUp} className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 tracking-tight">
                Ready to discuss your project?
              </h2>
              <p className="text-slate-400 text-lg">
                Let's explore how I can help you deliver clarity, structure, and results.
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm transition-all duration-200 shadow-[0_0_20px_rgba(124,58,237,0.35)] hover:shadow-[0_0_28px_rgba(124,58,237,0.55)]"
              >
                Get in Touch
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-slate-300 hover:text-slate-100 hover:border-white/20 font-semibold text-sm transition-all duration-200"
              >
                View All Projects
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
