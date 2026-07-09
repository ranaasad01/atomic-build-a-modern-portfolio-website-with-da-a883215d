"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Download, Briefcase as LinkedinIcon, Mail, MapPin, Circle } from 'lucide-react';
import { brand } from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";

// ─── Data ────────────────────────────────────────────────────────────────────

const coreSkills = [
  "PRD/BRD Writing",
  "Requirements Engineering",
  "Agile/Scrum",
  "Stakeholder Management",
  "Sprint Planning",
  "Risk Management",
  "UI/UX Audits",
  "API Documentation",
  "Gap Analysis",
  "User Story Mapping",
];

const tools = [
  "JIRA",
  "Confluence",
  "Figma",
  "Miro",
  "Notion",
  "Postman",
  "AWS",
  "Lovable",
  "Base44",
  "V0",
  "ChatGPT",
  "Cursor",
  "MCP Automation",
  "SQL",
];

const certifications = [
  "AWS Cloud Practitioner (Fundamentals)",
  "Agile/Scrum Practitioner",
  "Business Analysis Professional",
];

const experiences = [
  {
    role: "Technical Business Analyst & Project Manager",
    company: "AI & Data Marketplace Platform",
    period: "2023 – Present",
    location: "Remote (US / Middle East / Australia)",
    highlights: [
      "Led end-to-end delivery of AI-powered data marketplace features coordinating cross-functional teams across three global time zones.",
      "Authored 12+ PRDs, BRDs, and scope documents reducing requirement ambiguity by over 40%.",
      "Facilitated bi-weekly sprint ceremonies, backlog grooming, and stakeholder demos.",
      "Conducted detailed UI/UX and functional audit reports against Figma specifications.",
      "Implemented AI-augmented workflow tools (Lovable, Base44, V0, MCP) cutting documentation time by 70%.",
    ],
  },
  {
    role: "Business Analyst – Capital Markets",
    company: "Capital Markets Technology Firm",
    period: "2021 – 2023",
    location: "Middle East",
    highlights: [
      "Translated complex trading workflow requirements into structured technical specifications.",
      "Managed stakeholder relationships across compliance, operations, and engineering.",
      "Delivered regulatory reporting modules on time with rigorous scope control.",
      "Produced detailed process flow diagrams and data mapping documents.",
    ],
  },
  {
    role: "Junior Business Analyst",
    company: "Software Development Consultancy",
    period: "2019 – 2021",
    location: "Remote",
    highlights: [
      "Supported senior BAs in requirements elicitation and documentation.",
      "Assisted in UAT coordination and defect triage across multiple projects.",
      "Developed strong technical fluency working alongside engineering and QA teams.",
    ],
  },
];

const achievements = [
  {
    stat: "40%+",
    label: "Reduction in requirement ambiguity",
  },
  {
    stat: "70%",
    label: "Faster documentation with AI tools",
  },
  {
    stat: "60%",
    label: "Reduction in time-to-data for marketplace clients",
  },
  {
    stat: "30+",
    label: "Team members trained in Agile/Scrum",
  },
];

// ─── Sidebar Card ─────────────────────────────────────────────────────────────

function SidebarCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#1a1a2e] rounded-xl p-5 border border-white/5 print:bg-white print:border-slate-200">
      <h3 className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-4 print:text-violet-700">
        {title}
      </h3>
      {children}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#0f0f13] text-slate-200 print:bg-white print:text-slate-900">
      {/* Print hint — hidden on screen, visible when printing */}
      <div className="hidden print:block text-center text-xs text-slate-500 py-2 border-b border-slate-200">
        For best print results, use Chrome and select &ldquo;Save as PDF&rdquo;.
      </div>

      {/* ── HERO ── */}
      <section className="pt-32 pb-12 px-6 print:pt-8 print:pb-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Badge */}
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-600/15 border border-violet-500/25 text-violet-400 text-xs font-semibold tracking-widest uppercase print:hidden">
                Resume / CV
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl font-extrabold text-slate-100 tracking-tight print:text-slate-900"
            >
              {brand.name}
            </motion.h1>

            {/* Title + one-liner */}
            <motion.div variants={fadeInUp} className="space-y-1">
              <p className="text-xl font-semibold text-violet-400 print:text-violet-700">
                {brand.title}
              </p>
              <p className="text-slate-400 max-w-2xl leading-relaxed print:text-slate-600">
                Technical Business Analyst and Project Manager bridging clients
                and engineering teams across AI, Data Marketplace, and Capital
                Markets domains — with a software engineering foundation and
                global delivery experience.
              </p>
            </motion.div>

            {/* Action buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center gap-4 print:hidden"
            >
              <a
                href="#"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-all duration-200 shadow-[0_0_16px_rgba(124,58,237,0.35)] hover:shadow-[0_0_24px_rgba(124,58,237,0.55)]"
              >
                <Download size={16} />
                Download PDF
              </a>
              <a
                href={brand.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-violet-500/40 text-slate-300 hover:text-violet-300 text-sm font-semibold transition-all duration-200"
              >
                <LinkedinIcon size={16} />
                View LinkedIn
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── TWO-COLUMN LAYOUT ── */}
      <section className="max-w-5xl mx-auto px-6 pb-20 print:pb-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* ── LEFT SIDEBAR (1/3) ── */}
          <motion.aside
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="w-full lg:w-1/3 space-y-5 lg:sticky lg:top-24"
          >
            {/* Contact */}
            <SidebarCard title="Contact">
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-slate-300 print:text-slate-700">
                  <Mail size={14} className="mt-0.5 text-violet-400 shrink-0" />
                  <a
                    href={`mailto:${brand.email}`}
                    className="hover:text-violet-400 transition-colors break-all"
                  >
                    {brand.email}
                  </a>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-300 print:text-slate-700">
                  <LinkedinIcon
                    size={14}
                    className="mt-0.5 text-violet-400 shrink-0"
                  />
                  <a
                    href={brand.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-violet-400 transition-colors break-all"
                  >
                    linkedin.com/in/ajwaasif
                  </a>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-300 print:text-slate-700">
                  <MapPin
                    size={14}
                    className="mt-0.5 text-violet-400 shrink-0"
                  />
                  <span>Remote (Global)</span>
                </li>
              </ul>
            </SidebarCard>

            {/* Core Skills */}
            <SidebarCard title="Core Skills">
              <ul className="space-y-2">
                {coreSkills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2 text-sm text-slate-300 print:text-slate-700"
                  >
                    <Circle
                      size={5}
                      className="fill-violet-500 text-violet-500 shrink-0"
                    />
                    {skill}
                  </li>
                ))}
              </ul>
            </SidebarCard>

            {/* Tools & Technologies */}
            <SidebarCard title="Tools & Technologies">
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-md bg-white/5 border border-white/8 text-xs text-slate-300 font-medium print:bg-slate-100 print:text-slate-700 print:border-slate-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </SidebarCard>

            {/* Education */}
            <SidebarCard title="Education">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-slate-200 print:text-slate-800">
                  Bachelor&apos;s in Software Engineering
                </p>
                <p className="text-xs text-violet-400 font-medium print:text-violet-700">
                  With Distinction
                </p>
              </div>
            </SidebarCard>

            {/* Certifications */}
            <SidebarCard title="Certifications">
              <ul className="space-y-2">
                {certifications.map((cert) => (
                  <li
                    key={cert}
                    className="flex items-start gap-2 text-sm text-slate-300 print:text-slate-700"
                  >
                    <Circle
                      size={5}
                      className="fill-violet-500 text-violet-500 shrink-0 mt-1"
                    />
                    {cert}
                  </li>
                ))}
              </ul>
            </SidebarCard>
          </motion.aside>

          {/* ── RIGHT MAIN (2/3) ── */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="w-full lg:w-2/3 space-y-12"
          >
            {/* Work Experience */}
            <div>
              <h2 className="text-2xl font-bold text-slate-100 mb-8 print:text-slate-900">
                Work Experience
              </h2>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className="space-y-10"
              >
                {experiences.map((exp, idx) => (
                  <motion.div
                    key={idx}
                    variants={fadeInUp}
                    className="relative border-l-2 border-violet-500 pl-6 print:border-violet-700"
                  >
                    {/* Timeline dot */}
                    <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-violet-600 border-2 border-[#0f0f13] print:border-white" />

                    {/* Header */}
                    <div className="mb-3">
                      <h3 className="text-lg font-bold text-slate-100 leading-snug print:text-slate-900">
                        {exp.role}
                      </h3>
                      <p className="text-violet-400 font-semibold text-sm mt-0.5 print:text-violet-700">
                        {exp.company}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 mt-1">
                        <span className="text-xs text-slate-500 font-medium print:text-slate-500">
                          {exp.period}
                        </span>
                        <span className="text-xs text-slate-600">·</span>
                        <span className="text-xs text-slate-500 print:text-slate-500">
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {/* Highlights */}
                    <ul className="space-y-2">
                      {exp.highlights.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-2 text-sm text-slate-400 leading-relaxed print:text-slate-600"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0 print:bg-violet-700" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Key Achievements */}
            <div>
              <h2 className="text-2xl font-bold text-slate-100 mb-6 print:text-slate-900">
                Key Achievements
              </h2>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {achievements.map((item, idx) => (
                  <motion.div
                    key={idx}
                    variants={scaleIn}
                    className="bg-[#1a1a2e] border border-white/5 rounded-xl p-6 print:bg-slate-50 print:border-slate-200"
                  >
                    <p className="text-3xl font-extrabold text-violet-400 mb-2 print:text-violet-700">
                      {item.stat}
                    </p>
                    <p className="text-sm text-slate-400 leading-relaxed print:text-slate-600">
                      {item.label}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Back to top / nav — hidden on print */}
            <div className="pt-4 flex flex-wrap gap-4 print:hidden">
              <Link
                href="/"
                className="text-sm text-slate-500 hover:text-violet-400 transition-colors duration-200"
              >
                ← Back to Home
              </Link>
              <Link
                href="/about"
                className="text-sm text-slate-500 hover:text-violet-400 transition-colors duration-200"
              >
                View Full About →
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/*
        @media print {
          body { background: white; color: #0f172a; }
          .print\:hidden { display: none !important; }
          .print\:block { display: block !important; }
          .print\:bg-white { background-color: white !important; }
          .print\:text-slate-900 { color: #0f172a !important; }
          .print\:border-slate-200 { border-color: #e2e8f0 !important; }
        }
      */}
    </div>
  );
}
