"use client";

import { ArrowDownRight, Briefcase, Calendar, Download, ExternalLink, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export default function Hero() {
  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[85vh] sm:min-h-[92vh] flex items-center justify-center overflow-hidden pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-10"
    >
      {/* Animated Gradient Background */}
      <div
        aria-hidden="true"
        className="hero-animated-gradient absolute inset-0 -z-10"
      />

      {/* Subtle Editorial Corner Details */}
      <span
        aria-hidden="true"
        className="hidden sm:block absolute top-24 left-6 lg:left-16 text-[10px] font-mono uppercase tracking-[0.22em] text-[#141612]/45 select-none"
      >
        PORTFOLIO © 2026
      </span>

      {/* Tiny Hand-Drawn Sparkle Doodle (Top-Right) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="hidden sm:block absolute top-28 right-10 lg:right-20 h-5 w-5 text-[#141612]/25 animate-pulse"
      >
        <path
          d="M12 2L13.8 9.2L21 11L13.8 12.8L12 20L10.2 12.8L3 11L10.2 9.2L12 2Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>

      {/* Tiny Hand-Drawn Star Doodle (Bottom-Left) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="hidden sm:block absolute bottom-12 left-8 lg:left-16 h-4 w-4 text-[#141612]/25"
      >
        <path
          d="M12 3V21M3 12H21M5.6 5.6L18.4 18.4M18.4 5.6L5.6 18.4"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Minimal Scroll Indicator (Bottom-Right) */}
      <span
        aria-hidden="true"
        className="hidden sm:inline-flex items-center gap-1.5 absolute bottom-8 right-6 lg:right-16 text-[10px] font-mono uppercase tracking-[0.2em] text-[#141612]/50 select-none"
      >
        <span>SCROLL TO EXPLORE</span>
        <span className="animate-bounce">↓</span>
      </span>

      <div className="mx-auto max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2.5 mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-mono font-medium text-emerald-800">
              <Calendar size={13} className="text-emerald-700 shrink-0" />
              <span>Immediate Joiner • Full-Time</span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-mono font-medium text-emerald-800">
              <Briefcase size={13} className="text-emerald-700 shrink-0" />
              <span>SDE • ASE • Full Stack • MERN • Frontend</span>
            </div>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.03em] text-[#141612] leading-[1.05] max-w-4xl">
          Hi, I am
          <br />
          {PERSONAL_INFO.name}.
        </h1>

        <p className="mt-3 text-xs sm:text-sm font-mono uppercase tracking-[0.18em] text-[#141612]/60">
          SOFTWARE ENGINEER | FULL STACK DEVELOPER
        </p>

        <p className="mt-5 max-w-2xl text-base sm:text-lg text-[#141612]/70 leading-relaxed">
          {PERSONAL_INFO.tagline}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            onClick={scrollToProjects}
            className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#141612] px-6 py-3 text-sm font-medium text-[#F4F5F0] transition-all hover:bg-[#2A2D26] hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>View Featured Projects</span>
            <ArrowDownRight size={16} />
          </button>

          <a
            href={PERSONAL_INFO.resumePath}
            download="Sneha_Gawande_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-black/20 bg-white/80 backdrop-blur-sm px-6 py-3 text-sm font-medium text-[#141612] transition-all hover:bg-white hover:border-black/35"
          >
            <Download size={16} />
            <span>Download Resume</span>
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-5 text-sm text-[#141612]/75">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#141612] transition-colors"
          >
            <ExternalLink size={15} />
            <span>GitHub</span>
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#141612] transition-colors"
          >
            <ExternalLink size={15} />
            <span>LinkedIn</span>
          </a>
          <a
            href={`https://mail.google.com/mail/?view=cm&to=${PERSONAL_INFO.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#141612] transition-colors"
          >
            <Mail size={16} />
            <span>{PERSONAL_INFO.email}</span>
          </a>
        </div>
        </div>

        <div className="lg:col-span-4 flex justify-center lg:justify-end">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-96 lg:h-96 flex items-center justify-center mix-blend-multiply">
            <img
              src="/pixar-avatar.jpg"
              alt={PERSONAL_INFO.name}
              className="h-full w-full object-contain transition-transform duration-300 hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
