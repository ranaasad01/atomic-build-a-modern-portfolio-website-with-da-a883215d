"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, MapPin, Clock, Send, CheckCircle, Briefcase } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";
import { brand } from "@/lib/data";

const subjectOptions = [
  "Business Analysis Role",
  "Project Management Role",
  "Product Management Role",
  "Freelance Consulting",
  "General Enquiry",
];

const stats = [
  { label: "3 Global Markets", sub: "US · Middle East · Australia" },
  { label: "5+ Years Experience", sub: "BA, PM & Product" },
  { label: "15+ Projects Delivered", sub: "Across AI, Data & Capital Markets" },
];

const lookingFor = [
  "Business Analyst roles (contract or full-time)",
  "Project Manager positions in tech",
  "Product Management opportunities",
  "Freelance BA/PM consulting engagements",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "bg-[#0f0f13] border border-white/10 focus:border-violet-500 rounded-lg px-4 py-3 text-slate-200 w-full outline-none transition duration-200 placeholder:text-slate-600";
  const labelClass = "block text-sm text-slate-400 font-medium mb-1.5";

  return (
    <div className="min-h-screen bg-[#0f0f13]">
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="pt-32 pb-20 px-6 text-center relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[120px]" />
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-3xl mx-auto"
        >
          <motion.div variants={fadeInUp}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-600/15 border border-violet-500/25 text-violet-400 text-xs font-semibold uppercase tracking-widest mb-6">
              Get In Touch
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-100 tracking-tight mb-6"
          >
            Let&apos;s Work{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-300">
              Together
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto"
          >
            Open to Business Analysis, Project Management, and Product roles —
            freelance, contract, or full-time. Based globally, working across US,
            Middle East, and Australia.
          </motion.p>
        </motion.div>
      </section>

      {/* ── TWO-COLUMN SECTION ───────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* LEFT COLUMN */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-8"
          >
            {/* Availability badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-sm font-semibold text-emerald-400">
                Available for new opportunities
              </span>
            </div>

            {/* Contact details */}
            <div className="space-y-4">
              <a
                href={`mailto:${brand.email}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-[#1a1a2e] border border-white/5 hover:border-violet-500/30 hover:bg-violet-600/5 transition-all duration-200 group"
              >
                <span className="w-10 h-10 rounded-lg bg-violet-600/15 flex items-center justify-center text-violet-400 group-hover:bg-violet-600/25 transition-colors">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-0.5">Email</p>
                  <p className="text-sm text-slate-200 font-medium">{brand.email}</p>
                </div>
              </a>

              <a
                href={brand.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-[#1a1a2e] border border-white/5 hover:border-violet-500/30 hover:bg-violet-600/5 transition-all duration-200 group"
              >
                <span className="w-10 h-10 rounded-lg bg-violet-600/15 flex items-center justify-center text-violet-400 group-hover:bg-violet-600/25 transition-colors">
                  <Briefcase size={18} />
                </span>
                <div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-0.5">LinkedIn</p>
                  <p className="text-sm text-slate-200 font-medium">Connect on LinkedIn</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-[#1a1a2e] border border-white/5">
                <span className="w-10 h-10 rounded-lg bg-violet-600/15 flex items-center justify-center text-violet-400">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-0.5">Location</p>
                  <p className="text-sm text-slate-200 font-medium">Remote — Global (US, Middle East, Australia)</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-[#1a1a2e] border border-white/5">
                <span className="w-10 h-10 rounded-lg bg-violet-600/15 flex items-center justify-center text-violet-400">
                  <Clock size={18} />
                </span>
                <div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-0.5">Response Time</p>
                  <p className="text-sm text-slate-200 font-medium">Response within 24 hours</p>
                </div>
              </div>
            </div>

            {/* What I'm looking for */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-widest">
                What I&apos;m Looking For
              </h3>
              <ul className="space-y-2.5">
                {lookingFor.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-violet-400 mt-0.5 shrink-0" />
                    <span className="text-sm text-slate-400">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quote block */}
            <blockquote className="border-l-2 border-violet-500 pl-5 py-1">
              <p className="text-sm text-slate-400 italic leading-relaxed">
                &ldquo;I bring both the technical fluency of a software engineer and the
                strategic thinking of a business analyst — giving me a unique ability
                to bridge the gap between clients and engineering teams.&rdquo;
              </p>
            </blockquote>
          </motion.div>

          {/* RIGHT COLUMN — Contact Form */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <div className="bg-[#1a1a2e] border border-white/5 rounded-2xl p-8">
              {submitted ? (
                <motion.div
                  variants={scaleIn}
                  initial="hidden"
                  animate="visible"
                  className="flex flex-col items-center justify-center text-center py-12 gap-5"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center">
                    <CheckCircle size={32} className="text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-100">Message Sent!</h3>
                  <p className="text-slate-400 max-w-xs leading-relaxed">
                    Thank you for reaching out. I will get back to you within 24
                    hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="mt-2 px-5 py-2.5 text-sm font-semibold bg-violet-600 hover:bg-violet-500 text-white rounded-lg transition-all duration-200"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className={labelClass}>
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      className={inputClass + " cursor-pointer"}
                    >
                      <option value="" disabled>
                        Select a subject…
                      </option>
                      {subjectOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#1a1a2e]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClass}>
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell me about the opportunity or project…"
                      value={form.message}
                      onChange={handleChange}
                      className={inputClass + " resize-none"}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-violet-600 hover:bg-violet-500 text-white rounded-lg transition-all duration-200 shadow-[0_0_20px_rgba(124,58,237,0.35)] hover:shadow-[0_0_28px_rgba(124,58,237,0.55)] mt-2"
                  >
                    <Send size={16} />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SOCIAL PROOF / TRUST SECTION ─────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={scaleIn}
              className="bg-[#1a1a2e] border border-white/5 rounded-xl p-6 text-center"
            >
              <p className="text-xl font-bold text-violet-400 mb-1">{stat.label}</p>
              <p className="text-sm text-slate-500">{stat.sub}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
