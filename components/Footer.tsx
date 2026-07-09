"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Briefcase as Linkedin, ArrowUp } from 'lucide-react';
import { navLinks, brand } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations();
  const pathname = usePathname();

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (pathname === "/" && href.startsWith("#")) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getLinkHref = (href: string) => {
    if (href.startsWith("#")) {
      return pathname === "/" ? href : `/${href}`;
    }
    return href;
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0a0a0e] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          {/* Brand column */}
          <motion.div variants={fadeInUp} className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center text-white text-sm font-bold">
                {brand.initials}
              </span>
              <span className="font-semibold text-slate-100 tracking-tight">
                {brand.name}
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              {brand.tagline}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={`mailto:${brand.email}`}
                className="p-2 rounded-lg bg-white/5 hover:bg-violet-600/20 border border-white/5 hover:border-violet-500/30 text-slate-400 hover:text-violet-400 transition-all duration-200"
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
              <a
                href={brand.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 hover:bg-violet-600/20 border border-white/5 hover:border-violet-500/30 text-slate-400 hover:text-violet-400 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </motion.div>

          {/* Nav links */}
          <motion.div variants={fadeInUp} className="space-y-4">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
              Navigation
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={getLinkHref(link.href)}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="text-sm text-slate-400 hover:text-violet-400 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Domains */}
          <motion.div variants={fadeInUp} className="space-y-4">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
              Domains
            </h3>
            <ul className="space-y-2">
              {["AI & Machine Learning", "Data Marketplace", "Capital Markets", "Product Management", "Agile Delivery"].map(
                (domain) => (
                  <li key={domain}>
                    <span className="text-sm text-slate-400">{domain}</span>
                  </li>
                )
              )}
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-slate-600">
            &copy; {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs text-slate-500 hover:text-violet-400 transition-colors duration-200 group"
          >
            Back to top
            <span className="p-1 rounded bg-white/5 group-hover:bg-violet-600/20 transition-colors duration-200">
              <ArrowUp size={12} />
            </span>
          </button>
        </motion.div>
      </div>
    </footer>
  );
}