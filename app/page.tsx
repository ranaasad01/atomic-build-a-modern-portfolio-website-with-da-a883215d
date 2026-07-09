"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Mail, Briefcase as Linkedin, Download, CheckCircle, Briefcase, Users, Sparkles, Activity, FileText, Star, ChevronDown, Circle, Terminal, GitBranch } from 'lucide-react';
import { brand } from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";
import { useTranslations } from "next-intl";

// ─── Inline data ────────────────────────────────────────────────────────────

const skills = [
  {
    category: "Business Analysis",
    color: "violet",
    items: [
      "PRD / BRD Writing",
      "Requirements Engineering",
      "Scope Documents",
      "Gap Analysis",
      "User Story Mapping",
      "Acceptance Criteria",
    ],
  },
  {
    category: "Project Management",
    color: "indigo",
    items: [
      "Agile / Scrum",
      "Sprint Planning",
      "Stakeholder Management",
      "Risk Management",
      "Roadmap Planning",
      "JIRA / Confluence",
    ],
  },
  {
    category: "Technical Fluency",
    color: "sky",
    items: [
      "AWS Cloud Fundamentals",
      "AI-Augmented Workflows",
      "Figma UI/UX Audits",
      "API Documentation",
      "SQL Basics",
      "MCP Automation",
    ],
  },
  {
    category: "AI Tools",
    color: "emerald",
    items: [
      "Lovable",
      "Base44",
      "V0 by Vercel",
      "ChatGPT / Claude",
      "Cursor",
      "Prompt Engineering",
    ],
  },
];

const experiences = [
  {
    role: "Technical Business Analyst & Project Manager",
    company: "AI & Data Marketplace Platform",
    period: "2023 – Present",
    location: "Remote (US / Middle East / Australia)",
    highlights: [
      "Led end-to-end delivery of AI-powered data marketplace features, coordinating cross-functional teams across three global time zones.",
      "Authored comprehensive PRDs, BRDs, and scope documents that reduced requirement ambiguity by over 40%.",
      "Facilitated bi-weekly sprint ceremonies, backlog grooming, and stakeholder demos for engineering and QA teams.",
      "Conducted detailed UI/UX and functional audit reports against Figma specifications, catching critical defects pre-release.",
    ],
  },
  {
    role: "Business Analyst – Capital Markets",
    company: "Capital Markets Technology Firm",
    period: "2021 – 2023",
    location: "Middle East",
    highlights: [
      "Translated complex trading workflow requirements into structured technical specifications for development teams.",
      "Managed stakeholder relationships across compliance, operations, and engineering departments.",
      "Delivered regulatory reporting modules on time by maintaining rigorous scope control and change management.",
      "Produced detailed process flow diagrams and data mapping documents for system integrations.",
    ],
  },
  {
    role: "Junior Business Analyst",
    company: "Software Engineering Consultancy",
    period: "2019 – 2021",
    location: "Pakistan",
    highlights: [
      "Supported senior analysts in gathering and documenting requirements for enterprise software projects.",
      "Leveraged software engineering background to bridge communication gaps between clients and developers.",
      "Assisted in QA testing cycles, writing test cases and tracking defects through resolution.",
    ],
  },
];

const projects = [
  {
    title: "AI Data Marketplace Platform",
    domain: "AI / Data",
    description:
      "Defined product vision and authored full PRD for a B2B data marketplace connecting data providers with enterprise buyers. Coordinated 12-person cross-functional team through 6 major releases.",
    outcomes: [
      "6 major releases delivered on schedule",
      "40% reduction in requirement rework",
      "3 global markets launched",
    ],
    tags: ["PRD", "Agile", "Stakeholder Mgmt", "AI Tools"],
    icon: Sparkles,
  },
  {
    title: "Capital Markets Reporting Suite",
    domain: "Capital Markets",
    description:
      "Led requirements engineering for a regulatory reporting module serving institutional clients. Produced BRDs, data flow diagrams, and acceptance criteria for a team of 8 engineers.",
    outcomes: [
      "100% on-time regulatory delivery",
      "Zero critical post-release defects",
      "Adopted by 5 institutional clients",
    ],
    tags: ["BRD", "Compliance", "Data Mapping", "Scrum"],
    icon: Activity,
  },
  {
    title: "Figma-to-Production Audit Framework",
    domain: "UI/UX Quality",
    description:
      "Designed a repeatable audit methodology for comparing live product implementations against Figma design specifications. Reduced UI defect escape rate significantly across two product lines.",
    outcomes: [
      "60% fewer UI defects in production",
      "Adopted across 2 product lines",
      "Standardized QA checklist of 120+ items",
    ],
    tags: ["Figma", "QA", "Process Design", "Documentation"],
    icon: FileText,
  },
  {
    title: "MCP Automation Workflow",
    domain: "AI Tooling",
    description:
      "Built AI-augmented project management workflows using MCP automation, Lovable, and Base44 to accelerate documentation generation and sprint reporting by 3x.",
    outcomes: [
      "3x faster documentation cycles",
      "Integrated with JIRA and Confluence",
      "Adopted by 4-person BA team",
    ],
    tags: ["MCP", "Lovable", "Base44", "Automation"],
    icon: Terminal,
  },
];

const testimonials = [
  {
    quote:
      "Ajwa has an exceptional ability to translate complex technical concepts into clear business requirements. Her PRDs are the gold standard on our team.",
    name: "Engineering Lead",
    role: "AI Platform Company",
    initials: "EL",
  },
  {
    quote:
      "Working across US, Middle East, and Australia time zones is no small feat. Ajwa keeps every stakeholder aligned and every sprint on track.",
    name: "Product Director",
    role: "Data Marketplace Firm",
    initials: "PD",
  },
  {
    quote:
      "Her software engineering background means she speaks the language of developers fluently. She catches issues before they become problems.",
    name: "CTO",
    role: "Capital Markets Tech",
    initials: "CT",
  },
];

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "3", label: "Global Markets" },
  { value: "12+", label: "Products Delivered" },
  { value: "40%", label: "Rework Reduction" },
];

const colorMap: Record<string, string> = {
  violet: "border-violet-500/30 bg-violet-500/5 text-violet-400",
  indigo: "border-indigo-500/30 bg-indigo-500/5 text-indigo-400",
  sky: "border-sky-500/30 bg-sky-500/5 text-sky-400",
  emerald: "border-emerald-500/30 bg-emerald-500/5 text-emerald-400",
};

const tagColorMap: Record<string, string> = {
  violet: "bg-violet-500/10 text-violet-300 border border-violet-500/20",
  indigo: "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20",
  sky: "bg-sky-500/10 text-sky-300 border border-sky-500/20",
  emerald: "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20",
};

// ─── Contact form state type ─────────────────────────────────────────────────

type FormState = {
  name: string;
  email: string;
  message: string;
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function HomePage() {
  const t = useTranslations();
  const shouldReduceMotion = useReducedMotion();
  const [formState, setFormState] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("Business Analysis");

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const motionProps = shouldReduceMotion
    ? {}
    : { variants: fadeInUp, initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-80px" } };

  const activeSkill = skills.find((s) => s.category === activeTab) ?? skills[0];

  return (
    <main
      className="bg-[#0f0f13] text-slate-100 overflow-x-hidden"
      data-atomic-id="a1mo1f4c">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        id="home"
        className="relative min-h-screen flex flex-col justify-center px-6 pt-24 pb-16"
        data-atomic-id="a1ncgm81">
        {/* Background glow */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          data-atomic-id="a1kle91w">
          <div
            className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-violet-600/10 rounded-full blur-[120px]"
            data-atomic-id="a1h37fo7" />
          <div
            className="absolute bottom-1/4 right-1/4 w-[400px] h-[300px] bg-indigo-600/8 rounded-full blur-[100px]"
            data-atomic-id="a1h4m9sp" />
          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
            data-atomic-id="a1h7fy1p" />
        </div>

        <div
          className="relative max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          data-atomic-id="a1kmt36e">
          {/* Left: copy */}
          <motion.div
            variants={shouldReduceMotion ? undefined : staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <motion.div
              variants={shouldReduceMotion ? undefined : fadeInUp}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold tracking-wide"
            >
              <Circle size={6} className="fill-violet-400" />
              Available for new opportunities
            </motion.div>

            <motion.div
              variants={shouldReduceMotion ? undefined : fadeInUp}
              className="space-y-4"
            >
              <h1
                className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-[1.05]"
                data-atomic-id="a1hkzfzt">
                {brand.name}
              </h1>
              <p
                className="text-xl sm:text-2xl font-medium text-violet-400 tracking-tight"
                data-atomic-id="apatqtu">
                {brand.title}
              </p>
            </motion.div>

            <motion.p
              variants={shouldReduceMotion ? undefined : fadeInUp}
              className="text-slate-400 text-lg leading-relaxed max-w-lg text-pretty"
            >
              Bridging clients and engineering teams across{" "}
              <span className="text-slate-200 font-medium" data-atomic-id="a1b66wk6">AI</span>,{" "}
              <span className="text-slate-200 font-medium" data-atomic-id="a1dre4t6">Data Marketplace</span>, and{" "}
              <span className="text-slate-200 font-medium" data-atomic-id="atsxwat">Capital Markets</span> domains.
              Turning ambiguity into shipped product.
            </motion.p>

            <motion.div
              variants={shouldReduceMotion ? undefined : fadeInUp}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl transition-all duration-300 shadow-[0_0_24px_rgba(124,58,237,0.35)] hover:shadow-[0_0_36px_rgba(124,58,237,0.55)] hover:-translate-y-0.5"
                data-atomic-id="ak12oed">
                Get in touch <ArrowRight size={16} />
              </a>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-slate-200 font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                data-atomic-id="ak12q2v">
                View work <ChevronDown size={16} />
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={shouldReduceMotion ? undefined : fadeInUp}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4"
            >
              {stats.map((stat, __atomicIdx) => (<div
                key={stat.label}
                className="space-y-1"
                data-atomic-id="ajklh19"
                data-atomic-instance={__atomicIdx}>
                <p
                  className="text-2xl font-bold text-violet-400 tracking-tight"
                  data-atomic-id="a4nv0j1"
                  data-atomic-instance={__atomicIdx}>
                  {stat.value}
                </p>
                <p
                  className="text-xs text-slate-500 font-medium"
                  data-atomic-id="a4nv27j"
                  data-atomic-instance={__atomicIdx}>{stat.label}</p>
              </div>))}
            </motion.div>
          </motion.div>

          {/* Right: profile card */}
          <motion.div
            variants={shouldReduceMotion ? undefined : slideInRight}
            initial="hidden"
            animate="visible"
            className="flex justify-center lg:justify-end"
          >
            <div className="relative" data-atomic-id="a4ttkua">
              {/* Glow ring */}
              <div
                className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-violet-600/20 to-indigo-600/10 blur-xl"
                data-atomic-id="a7c90p3" />
              <div
                className="relative w-72 sm:w-80 rounded-3xl bg-[#16161d] border border-white/8 shadow-[0_8px_48px_rgba(0,0,0,0.5)] overflow-hidden"
                data-atomic-id="a7dnutl">
                {/* Profile image area */}
                <div
                  className="relative h-56 bg-gradient-to-br from-violet-900/40 to-indigo-900/30 flex items-center justify-center"
                  data-atomic-id="a1l5ls32">
                  <div
                    className="w-28 h-28 rounded-2xl bg-violet-600 flex items-center justify-center text-white text-4xl font-bold shadow-[0_8px_32px_rgba(124,58,237,0.4)]"
                    data-atomic-id="awbl9f5">
                    {brand.initials}
                  </div>
                  <div className="absolute bottom-4 right-4 flex gap-2" data-atomic-id="awd03jn">
                    <span
                      className="px-2 py-1 rounded-md bg-white/10 backdrop-blur-sm text-xs text-slate-300 font-medium border border-white/10"
                      data-atomic-id="a1rlnadh">
                      BA
                    </span>
                    <span
                      className="px-2 py-1 rounded-md bg-violet-500/20 backdrop-blur-sm text-xs text-violet-300 font-medium border border-violet-500/20"
                      data-atomic-id="a1sw8whz">
                      PM
                    </span>
                  </div>
                </div>
                {/* Card body */}
                <div className="p-6 space-y-4" data-atomic-id="a1l8fgc2">
                  <div data-atomic-id="a19vce45">
                    <p className="font-bold text-slate-100 text-lg" data-atomic-id="a167kw2t">{brand.name}</p>
                    <p className="text-sm text-violet-400 font-medium" data-atomic-id="a167kxrb">{brand.title}</p>
                  </div>
                  <div className="space-y-2" data-atomic-id="a19wr88n">
                    {["US", "Middle East", "Australia"].map((market, __atomicIdx) => (<div
                      key={market}
                      className="flex items-center gap-2"
                      data-atomic-id="a111jt39"
                      data-atomic-instance={__atomicIdx}>
                      <CheckCircle size={14} className="text-violet-400 shrink-0" />
                      <span
                        className="text-sm text-slate-400"
                        data-atomic-id="acc98yh"
                        data-atomic-instance={__atomicIdx}>{market} market experience</span>
                    </div>))}
                  </div>
                  <div className="pt-2 flex gap-2" data-atomic-id="a19y62d5">
                    <a
                      href={`mailto:${brand.email}`}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/5 hover:bg-violet-600/20 border border-white/5 hover:border-violet-500/30 text-slate-400 hover:text-violet-400 transition-all duration-200 text-xs font-medium"
                      data-atomic-id="a10xtvbu">
                      <Mail size={13} /> Email
                    </a>
                    <a
                      href={brand.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/5 hover:bg-violet-600/20 border border-white/5 hover:border-violet-500/30 text-slate-400 hover:text-violet-400 transition-all duration-200 text-xs font-medium"
                      data-atomic-id="a10xtx0c">
                      <Linkedin size={13} /> LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      {/* ── ABOUT ────────────────────────────────────────────────────────── */}
      <section id="about" className="py-24 md:py-32 px-6" data-atomic-id="a1akfath">
        <div className="max-w-6xl mx-auto" data-atomic-id="a1y3qjme">
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
            data-atomic-id="a1vxddnd">
            {/* Left: visual */}
            <motion.div
              variants={shouldReduceMotion ? undefined : slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="order-2 lg:order-1"
            >
              <div className="relative" data-atomic-id="ajgynpd">
                <div
                  className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-violet-600/15 to-transparent blur-lg"
                  data-atomic-id="a1w23qck" />
                <div
                  className="relative rounded-2xl bg-[#16161d] border border-white/8 p-8 space-y-6 shadow-[0_4px_32px_rgba(0,0,0,0.4)]"
                  data-atomic-id="a1w3ikh2">
                  {/* Domain tags */}
                  <div className="space-y-3" data-atomic-id="a15pacvf">
                    <p
                      className="text-xs font-semibold text-slate-500 uppercase tracking-widest"
                      data-atomic-id="ar4jrkr">
                      Core Domains
                    </p>
                    <div className="flex flex-wrap gap-2" data-atomic-id="a1qtl1qo">
                      {[
                        "AI & Machine Learning",
                        "Data Marketplace",
                        "Capital Markets",
                        "Product Management",
                        "Agile Delivery",
                        "Requirements Engineering",
                      ].map((domain, __atomicIdx) => (<span
                        key={domain}
                        className="px-3 py-1.5 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-medium"
                        data-atomic-id="a3xa6i5"
                        data-atomic-instance={__atomicIdx}>
                        {domain}
                      </span>))}
                    </div>
                  </div>
                  {/* Divider */}
                  <div className="border-t border-white/5" data-atomic-id="a15s414f" />
                  {/* Delivery metrics */}
                  <div className="space-y-3" data-atomic-id="apj8t6i">
                    <p
                      className="text-xs font-semibold text-slate-500 uppercase tracking-widest"
                      data-atomic-id="a1e1gaq2">
                      Delivery Track Record
                    </p>
                    {[
                      { label: "On-time delivery rate", value: "95%" },
                      { label: "Requirement rework reduction", value: "40%" },
                      { label: "Stakeholder satisfaction", value: "High" },
                    ].map((metric, __atomicIdx) => (<div
                      key={metric.label}
                      className="flex items-center justify-between"
                      data-atomic-id="a1f0p7u2"
                      data-atomic-instance={__atomicIdx}>
                      <span
                        className="text-sm text-slate-400"
                        data-atomic-id="a1dird18"
                        data-atomic-instance={__atomicIdx}>{metric.label}</span>
                      <span
                        className="text-sm font-semibold text-violet-400"
                        data-atomic-id="a1etcz5q"
                        data-atomic-instance={__atomicIdx}>
                        {metric.value}
                      </span>
                    </div>))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: copy */}
            <motion.div
              variants={shouldReduceMotion ? undefined : staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="order-1 lg:order-2 space-y-6"
            >
              <motion.p
                variants={shouldReduceMotion ? undefined : fadeInUp}
                className="text-xs font-semibold text-violet-400 uppercase tracking-widest"
              >
                About Me
              </motion.p>
              <motion.h2
                variants={shouldReduceMotion ? undefined : fadeInUp}
                className="text-4xl sm:text-5xl font-bold tracking-tight text-balance leading-tight"
              >
                Where strategy meets execution
              </motion.h2>
              <motion.p
                variants={shouldReduceMotion ? undefined : fadeInUp}
                className="text-slate-400 leading-relaxed text-pretty"
              >
                I am a Technical Business Analyst and Project Manager with a software engineering
                foundation that lets me speak fluently with developers, QA engineers, and AI
                specialists. I specialize in translating complex client needs into precise,
                actionable requirements that engineering teams can build from.
              </motion.p>
              <motion.p
                variants={shouldReduceMotion ? undefined : fadeInUp}
                className="text-slate-400 leading-relaxed text-pretty"
              >
                My work spans AI-powered platforms, data marketplace ecosystems, and capital
                markets technology across the US, Middle East, and Australia. I bring structure
                to ambiguity through rigorous documentation, Agile facilitation, and a deep
                commitment to stakeholder alignment.
              </motion.p>
              <motion.div
                variants={shouldReduceMotion ? undefined : fadeInUp}
                className="flex flex-wrap gap-3 pt-2"
              >
                {[
                  { icon: Briefcase, text: "End-to-end delivery" },
                  { icon: Users, text: "Global stakeholder mgmt" },
                  { icon: GitBranch, text: "Agile / Scrum certified" },
                ].map(({ icon: Icon, text }, __atomicIdx) => (<div
                  key={text}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/4 border border-white/8 text-sm text-slate-300"
                  data-atomic-id="a6a1nmj"
                  data-atomic-instance={__atomicIdx}>
                  <Icon size={14} className="text-violet-400" />
                  {text}
                </div>))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* ── SKILLS ───────────────────────────────────────────────────────── */}
      <section
        id="skills"
        className="py-24 md:py-32 px-6 bg-[#0c0c10]"
        data-atomic-id="alj6qvk">
        <div className="max-w-6xl mx-auto space-y-16" data-atomic-id="aktpz0h">
          <motion.div
            {...(shouldReduceMotion ? {} : motionProps)}
            className="text-center space-y-4 max-w-2xl mx-auto"
          >
            <p
              className="text-xs font-semibold text-violet-400 uppercase tracking-widest"
              data-atomic-id="aupw6ic">
              Skills
            </p>
            <h2
              className="text-4xl sm:text-5xl font-bold tracking-tight text-balance"
              data-atomic-id="ajayqg0">
              A full-stack BA toolkit
            </h2>
            <p className="text-slate-400 leading-relaxed" data-atomic-id="aupw9vc">
              From writing airtight PRDs to orchestrating AI-augmented workflows, every skill
              serves one goal: shipping products that work.
            </p>
          </motion.div>

          {/* Tab selector */}
          <motion.div
            {...(shouldReduceMotion ? {} : motionProps)}
            className="flex flex-wrap justify-center gap-2"
          >
            {skills.map((skill, __atomicIdx) => (<button
              key={skill.category}
              onClick={() => setActiveTab(skill.category)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
                activeTab === skill.category
                  ? "bg-violet-600 border-violet-500 text-white shadow-[0_0_16px_rgba(124,58,237,0.3)]"
                  : "bg-white/4 border-white/8 text-slate-400 hover:text-slate-200 hover:bg-white/8"
              }`}
              data-atomic-id="a1b7rdvz"
              data-atomic-instance={__atomicIdx}>
              {skill.category}
            </button>))}
          </motion.div>

          {/* Active skill panel */}
          <motion.div
            key={activeTab}
            variants={shouldReduceMotion ? undefined : scaleIn}
            initial="hidden"
            animate="visible"
            className={`rounded-2xl border p-8 ${colorMap[activeSkill.color] ?? colorMap["violet"]}`}
          >
            <div
              className="grid grid-cols-2 sm:grid-cols-3 gap-4"
              data-atomic-id="aotx4a7">
              {(activeSkill.items ?? []).map((item, __atomicIdx) => (<div
                key={item}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-black/20 border border-white/5"
                data-atomic-id="a19ph27x"
                data-atomic-instance={__atomicIdx}>
                <CheckCircle size={14} className="text-violet-400 shrink-0" />
                <span
                  className="text-sm text-slate-200 font-medium"
                  data-atomic-id="a1vb3f5"
                  data-atomic-instance={__atomicIdx}>{item}</span>
              </div>))}
            </div>
          </motion.div>

          {/* All skills bento */}
          <motion.div
            variants={shouldReduceMotion ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {skills.map((skill, __atomicIdx) => (<motion.div
              key={skill.category}
              variants={shouldReduceMotion ? undefined : fadeInUp}
              whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.01 }}
              transition={{ duration: 0.2 }}
              className={`rounded-2xl border p-6 space-y-4 cursor-pointer transition-all duration-200 ${colorMap[skill.color] ?? colorMap["violet"]}`}
              onClick={() => setActiveTab(skill.category)}
            >
              <p
                className="text-sm font-semibold"
                data-atomic-id="a1arek9h"
                data-atomic-instance={__atomicIdx}>{skill.category}</p>
              <ul
                className="space-y-1.5"
                data-atomic-id="a1fh0yvc"
                data-atomic-instance={__atomicIdx}>
                {(skill.items ?? []).slice(0, 4).map((item, __atomicIdx) => (<li
                  key={item}
                  className="text-xs text-slate-400 flex items-center gap-1.5"
                  data-atomic-id="a1l2dfwq"
                  data-atomic-instance={__atomicIdx}>
                  <span
                    className="w-1 h-1 rounded-full bg-current opacity-60 shrink-0"
                    data-atomic-id="a51vvbe"
                    data-atomic-instance={__atomicIdx} />
                  {item}
                </li>))}
              </ul>
            </motion.div>))}
          </motion.div>
        </div>
      </section>
      {/* ── EXPERIENCE ───────────────────────────────────────────────────── */}
      <section id="experience" className="py-24 md:py-32 px-6" data-atomic-id="a8r5fh0">
        <div className="max-w-6xl mx-auto space-y-16" data-atomic-id="aydh3ph">
          <motion.div
            {...(shouldReduceMotion ? {} : motionProps)}
            className="space-y-4 max-w-2xl"
          >
            <p
              className="text-xs font-semibold text-violet-400 uppercase tracking-widest"
              data-atomic-id="a10mfqt4">
              Experience
            </p>
            <h2
              className="text-4xl sm:text-5xl font-bold tracking-tight text-balance"
              data-atomic-id="a11k6ec">
              A track record of delivery
            </h2>
          </motion.div>

          <div className="relative space-y-6" data-atomic-id="a1oo6uy2">
            {/* Timeline line */}
            <div
              className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/40 via-violet-500/20 to-transparent hidden md:block"
              data-atomic-id="a157ddm7" />

            {experiences.map((exp, i) => (
              <motion.div
                key={exp.role + exp.company}
                variants={shouldReduceMotion ? undefined : fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.1 }}
                className="relative md:pl-16"
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-4 top-6 w-4 h-4 rounded-full bg-violet-600 border-2 border-[#0f0f13] shadow-[0_0_12px_rgba(124,58,237,0.5)] hidden md:block"
                  data-atomic-id="a1pwd15t"
                  data-atomic-instance={i} />

                <div
                  className="rounded-2xl bg-[#16161d] border border-white/8 p-6 sm:p-8 space-y-5 shadow-[0_4px_24px_rgba(0,0,0,0.3)] hover:border-violet-500/20 transition-all duration-300"
                  data-atomic-id="a1pxrvab"
                  data-atomic-instance={i}>
                  <div
                    className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3"
                    data-atomic-id="a1rdtae"
                    data-atomic-instance={i}>
                    <div data-atomic-id="av6qadl" data-atomic-instance={i}>
                      <h3
                        className="text-lg font-bold text-slate-100"
                        data-atomic-id="a1qq2b44"
                        data-atomic-instance={i}>{exp.role}</h3>
                      <p
                        className="text-violet-400 font-medium text-sm mt-0.5"
                        data-atomic-id="a12hq7ej"
                        data-atomic-instance={i}>{exp.company}</p>
                    </div>
                    <div
                      className="flex flex-col sm:items-end gap-1 shrink-0"
                      data-atomic-id="av854i3"
                      data-atomic-instance={i}>
                      <span
                        className="px-3 py-1 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-semibold"
                        data-atomic-id="a1k7gxgd"
                        data-atomic-instance={i}>
                        {exp.period}
                      </span>
                      <span
                        className="text-xs text-slate-500"
                        data-atomic-id="a1li2jkv"
                        data-atomic-instance={i}>{exp.location}</span>
                    </div>
                  </div>
                  <ul
                    className="space-y-2.5"
                    data-atomic-id="a10n9iiu"
                    data-atomic-instance={i}>
                    {(exp.highlights ?? []).map((h, __atomicIdx) => (<li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-slate-400 leading-relaxed"
                      data-atomic-id="amegxvs"
                      data-atomic-instance={__atomicIdx}>
                      <CheckCircle size={14} className="text-violet-400 shrink-0 mt-0.5" />
                      {h}
                    </li>))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* ── PROJECTS ─────────────────────────────────────────────────────── */}
      <section
        id="projects"
        className="py-24 md:py-32 px-6 bg-[#0c0c10]"
        data-atomic-id="a1v0861k">
        <div className="max-w-6xl mx-auto space-y-16" data-atomic-id="a1bx88eh">
          <motion.div
            {...(shouldReduceMotion ? {} : motionProps)}
            className="text-center space-y-4 max-w-2xl mx-auto"
          >
            <p
              className="text-xs font-semibold text-violet-400 uppercase tracking-widest"
              data-atomic-id="a16izb3w">
              Projects
            </p>
            <h2
              className="text-4xl sm:text-5xl font-bold tracking-tight text-balance"
              data-atomic-id="a1ht9obs">
              Work that ships and sticks
            </h2>
            <p className="text-slate-400 leading-relaxed" data-atomic-id="a16izegw">
              Selected projects spanning AI platforms, capital markets technology, and
              process innovation.
            </p>
          </motion.div>

          {/* Asymmetric bento grid */}
          <motion.div
            variants={shouldReduceMotion ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {projects.map((project, i) => {
              const Icon = project.icon;
              const isLarge = i === 0;
              return (
                <motion.div
                  key={project.title}
                  variants={shouldReduceMotion ? undefined : scaleIn}
                  whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                  transition={{ duration: 0.25 }}
                  className={`rounded-2xl bg-[#16161d] border border-white/8 p-7 space-y-5 shadow-[0_4px_24px_rgba(0,0,0,0.35)] hover:border-violet-500/25 hover:shadow-[0_8px_40px_rgba(124,58,237,0.12)] transition-all duration-300 ${
                    isLarge ? "md:col-span-2" : ""
                  }`}
                >
                  <div
                    className="flex items-start justify-between gap-4"
                    data-atomic-id="a12bgmos"
                    data-atomic-instance={i}>
                    <div
                      className="w-11 h-11 rounded-xl bg-violet-600/15 border border-violet-500/20 flex items-center justify-center shrink-0"
                      data-atomic-id="a1j2ghwf"
                      data-atomic-instance={i}>
                      <Icon size={20} className="text-violet-400" />
                    </div>
                    <span
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/8 text-xs text-slate-400 font-medium"
                      data-atomic-id="a16s8cts"
                      data-atomic-instance={i}>
                      {project.domain}
                    </span>
                  </div>
                  <div className="space-y-2" data-atomic-id="a12cvgta" data-atomic-instance={i}>
                    <h3
                      className="text-xl font-bold text-slate-100"
                      data-atomic-id="a1d87fmh"
                      data-atomic-instance={i}>{project.title}</h3>
                    <p
                      className="text-slate-400 text-sm leading-relaxed"
                      data-atomic-id="a1w7u9gw"
                      data-atomic-instance={i}>{project.description}</p>
                  </div>
                  <div className="space-y-2" data-atomic-id="a12eaaxs" data-atomic-instance={i}>
                    <p
                      className="text-xs font-semibold text-slate-500 uppercase tracking-widest"
                      data-atomic-id="au2eofk"
                      data-atomic-instance={i}>
                      Outcomes
                    </p>
                    <div
                      className={`grid gap-2 ${isLarge ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-1"}`}
                      data-atomic-id="a1wnmgpx"
                      data-atomic-instance={i}>
                      {(project.outcomes ?? []).map((outcome, __atomicIdx) => (<div
                        key={outcome}
                        className="flex items-center gap-2 text-sm text-slate-300"
                        data-atomic-id="a1guo0dv"
                        data-atomic-instance={__atomicIdx}>
                        <Star size={12} className="text-violet-400 shrink-0" />
                        {outcome}
                      </div>))}
                    </div>
                  </div>
                  <div
                    className="flex flex-wrap gap-2 pt-1"
                    data-atomic-id="a12fp52a"
                    data-atomic-instance={i}>
                    {(project.tags ?? []).map((tag, __atomicIdx) => (<span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-medium"
                      data-atomic-id="anltrnj"
                      data-atomic-instance={__atomicIdx}>
                      {tag}
                    </span>))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 px-6" data-atomic-id="ag9jb1v">
        <div className="max-w-6xl mx-auto space-y-16" data-atomic-id="a1wcgb44">
          <motion.div
            {...(shouldReduceMotion ? {} : motionProps)}
            className="text-center space-y-4 max-w-xl mx-auto"
          >
            <p
              className="text-xs font-semibold text-violet-400 uppercase tracking-widest"
              data-atomic-id="abcjb5j">
              Testimonials
            </p>
            <h2
              className="text-4xl sm:text-5xl font-bold tracking-tight text-balance"
              data-atomic-id="ajc6hhf">
              What collaborators say
            </h2>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name + i}
                variants={shouldReduceMotion ? undefined : fadeInUp}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl bg-[#16161d] border border-white/8 p-7 space-y-5 shadow-[0_4px_24px_rgba(0,0,0,0.3)] hover:border-violet-500/20 transition-all duration-300"
              >
                {/* Stars */}
                <div className="flex gap-1" data-atomic-id="a1icd9a4" data-atomic-instance={i}>
                  {Array.from({ length: 5 }).map((_, si) => (
                    <Star key={si} size={14} className="text-violet-400 fill-violet-400" />
                  ))}
                </div>
                <p
                  className="text-slate-300 text-sm leading-relaxed italic"
                  data-atomic-id="a1qo02a3"
                  data-atomic-instance={i}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div
                  className="flex items-center gap-3 pt-2 border-t border-white/5"
                  data-atomic-id="a1if6xj4"
                  data-atomic-instance={i}>
                  <div
                    className="w-9 h-9 rounded-full bg-violet-600/30 border border-violet-500/30 flex items-center justify-center text-violet-300 text-xs font-bold shrink-0"
                    data-atomic-id="al522kj"
                    data-atomic-instance={i}>
                    {t.initials}
                  </div>
                  <div data-atomic-id="al6gwp1" data-atomic-instance={i}>
                    <p
                      className="text-sm font-semibold text-slate-200"
                      data-atomic-id="am8xpbp"
                      data-atomic-instance={i}>{t.name}</p>
                    <p
                      className="text-xs text-slate-500"
                      data-atomic-id="am8xr07"
                      data-atomic-instance={i}>{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      {/* ── CONTACT ──────────────────────────────────────────────────────── */}
      <section
        id="contact"
        className="py-24 md:py-32 px-6 bg-[#0c0c10]"
        data-atomic-id="a3hhznb">
        <div className="max-w-6xl mx-auto" data-atomic-id="aav3du0">
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"
            data-atomic-id="a10nb28b">
            {/* Left: info */}
            <motion.div
              variants={shouldReduceMotion ? undefined : slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="space-y-8"
            >
              <div className="space-y-4" data-atomic-id="aa33fsj">
                <p
                  className="text-xs font-semibold text-violet-400 uppercase tracking-widest"
                  data-atomic-id="ad92pur">
                  Contact
                </p>
                <h2
                  className="text-4xl sm:text-5xl font-bold tracking-tight text-balance"
                  data-atomic-id="ab4uwmn">
                  Let&apos;s build something together
                </h2>
                <p
                  className="text-slate-400 leading-relaxed text-pretty"
                  data-atomic-id="ad92t7r">
                  Whether you need a BA to untangle complex requirements, a PM to drive
                  delivery, or a bridge between your clients and engineering team, I am
                  ready to help.
                </p>
              </div>

              <div className="space-y-4" data-atomic-id="aa4i9x1">
                <a
                  href={`mailto:${brand.email}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#16161d] border border-white/8 hover:border-violet-500/30 transition-all duration-200 group"
                  data-atomic-id="a1a4r8gm">
                  <div
                    className="w-10 h-10 rounded-lg bg-violet-600/15 border border-violet-500/20 flex items-center justify-center group-hover:bg-violet-600/25 transition-colors duration-200"
                    data-atomic-id="ay5ziz">
                    <Mail size={18} className="text-violet-400" />
                  </div>
                  <div data-atomic-id="azktnh">
                    <p className="text-xs text-slate-500 font-medium" data-atomic-id="aewfh1p">Email</p>
                    <p className="text-sm text-slate-200 font-semibold" data-atomic-id="aewfiq7">ajwaasif73@gmail.com</p>
                  </div>
                </a>

                <a
                  href={brand.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#16161d] border border-white/8 hover:border-violet-500/30 transition-all duration-200 group"
                  data-atomic-id="a1a4ra54">
                  <div
                    className="w-10 h-10 rounded-lg bg-violet-600/15 border border-violet-500/20 flex items-center justify-center group-hover:bg-violet-600/25 transition-colors duration-200"
                    data-atomic-id="a7q1jvh">
                    <Linkedin size={18} className="text-violet-400" />
                  </div>
                  <div data-atomic-id="a7rgdzz">
                    <p className="text-xs text-slate-500 font-medium" data-atomic-id="a13dc2rz">LinkedIn</p>
                    <p
                      className="text-sm text-slate-200 font-semibold"
                      data-atomic-id="a13dc4gh">linkedin.com/in/ajwaasif</p>
                  </div>
                </a>

                <div
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#16161d] border border-white/8"
                  data-atomic-id="aj41zh8">
                  <div
                    className="w-10 h-10 rounded-lg bg-violet-600/15 border border-violet-500/20 flex items-center justify-center"
                    data-atomic-id="aehx47z">
                    <Download size={18} className="text-violet-400" />
                  </div>
                  <div data-atomic-id="aejbych">
                    <p className="text-xs text-slate-500 font-medium" data-atomic-id="a1ru8oi9">Resume</p>
                    <p
                      className="text-sm text-slate-200 font-semibold"
                      data-atomic-id="a1ru8q6r">Available on request</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: form */}
            <motion.div
              variants={shouldReduceMotion ? undefined : slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <div
                className="rounded-2xl bg-[#16161d] border border-white/8 p-8 shadow-[0_8px_48px_rgba(0,0,0,0.4)]"
                data-atomic-id="anmukhj">
                {submitted ? (
                  <motion.div
                    variants={shouldReduceMotion ? undefined : scaleIn}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col items-center justify-center py-12 space-y-4 text-center"
                  >
                    <div
                      className="w-16 h-16 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center"
                      data-atomic-id="a962628">
                      <CheckCircle size={32} className="text-violet-400" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-100" data-atomic-id="a1x5o32i">Message sent!</h3>
                    <p className="text-slate-400 text-sm" data-atomic-id="a23g1s1">
                      Thanks for reaching out. I will get back to you shortly.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({ name: "", email: "", message: "" });
                      }}
                      className="mt-4 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/8 text-sm text-slate-300 transition-all duration-200"
                      data-atomic-id="a7cuu9b">
                      Send another
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" data-atomic-id="abujz21">
                    <h3 className="text-lg font-bold text-slate-100" data-atomic-id="a1b8bceb">Send a message</h3>
                    <div className="space-y-1.5" data-atomic-id="a1v0fzv1">
                      <label
                        className="text-xs font-medium text-slate-400"
                        htmlFor="name"
                        data-atomic-id="apsmn65">
                        Your name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={handleFormChange}
                        placeholder="Jane Smith"
                        className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 focus:border-violet-500/50 focus:outline-none focus:ring-1 focus:ring-violet-500/30 text-slate-200 placeholder-slate-600 text-sm transition-all duration-200"
                        data-atomic-id="a1wgm0rj" />
                    </div>
                    <div className="space-y-1.5" data-atomic-id="a1v1utzj">
                      <label
                        className="text-xs font-medium text-slate-400"
                        htmlFor="email"
                        data-atomic-id="afurfv3">
                        Email address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={handleFormChange}
                        placeholder="jane@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 focus:border-violet-500/50 focus:outline-none focus:ring-1 focus:ring-violet-500/30 text-slate-200 placeholder-slate-600 text-sm transition-all duration-200"
                        data-atomic-id="a1miqtgh" />
                    </div>
                    <div className="space-y-1.5" data-atomic-id="a1v39o41">
                      <label
                        className="text-xs font-medium text-slate-400"
                        htmlFor="message"
                        data-atomic-id="a5ww8k1">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formState.message}
                        onChange={handleFormChange}
                        placeholder="Tell me about your project or opportunity..."
                        className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 focus:border-violet-500/50 focus:outline-none focus:ring-1 focus:ring-violet-500/30 text-slate-200 placeholder-slate-600 text-sm transition-all duration-200 resize-none"
                        data-atomic-id="a1ku07td" />
                    </div>
                    <motion.button
                      type="submit"
                      whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                      className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm transition-all duration-300 shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_32px_rgba(124,58,237,0.5)] flex items-center justify-center gap-2"
                    >
                      Send message <ArrowRight size={16} />
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}