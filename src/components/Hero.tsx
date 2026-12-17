"use client";

import { ArrowDownRight, Download, ExternalLink, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export default function Hero() {
  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-28 pb-20 px-4 sm:px-6 lg:px-10"
    >
      {/* Animated Gradient Background */}
      <div
        aria-hidden="true"
        className="hero-animated-gradient absolute inset-0 -z-10"
      />

      <div className="mx-auto max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-8">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.03em] text-[#141612] leading-[1.05] max-w-4xl">
          Hi, I am
          <br />
          {PERSONAL_INFO.name}.
        </h1>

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
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 flex items-center justify-center mix-blend-multiply">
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
