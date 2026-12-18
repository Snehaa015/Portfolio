"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const offsets = NAV_ITEMS.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) {
        setActiveSection(offsets[0].id);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`nav-entrance fixed top-0 inset-x-0 z-40 transition-all duration-300 ${scrolled
        ? "bg-[#EFECE6]/85 backdrop-blur-md border-b border-black/10 py-3.5 shadow-[0_4px_20px_rgba(20,22,18,0.04)]"
        : "bg-transparent py-5 sm:py-6"
        }`}
    >
      <div className="w-full px-6 sm:px-10 lg:px-16 flex items-center justify-between">
        {/* Signature Name */}
        <button
          type="button"
          onClick={() => scrollTo("hero")}
          className="cursor-pointer text-2xl sm:text-3xl font-bold text-[#141612]/90 tracking-tight hover:opacity-70 active:scale-95 transition-all"
          style={{
            fontFamily: "'Segoe Script', 'Brush Script MT', 'Snell Roundhand', cursive",
          }}
        >
          Sneha
        </button>

        {/* Minimal Frosted-Glass Pill Navigation + Theme Toggle */}
        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-6 rounded-full border border-black/10 bg-white/45 backdrop-blur-md pl-6 pr-1.5 py-1.5 shadow-[0_4px_20px_rgba(20,22,18,0.04)]">
            <nav aria-label="Portfolio Sections" className="flex items-center gap-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`group relative cursor-pointer py-1 text-sm transition-colors duration-200 active:scale-95 ${isActive
                      ? "font-semibold text-[#141612]"
                      : "font-normal text-[#141612]/70 hover:text-[#141612]"
                      }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#141612] origin-left transition-transform duration-300 ease-out ${isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100 opacity-50"
                        }`}
                    />
                  </button>
                );
              })}

              <a
                href={PERSONAL_INFO.resumePath}
                download="Sneha_Gawande_Resume.pdf"
                className="group relative cursor-pointer py-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition-colors duration-200 active:scale-95"
              >
                <span>Resume</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-emerald-700 origin-left scale-x-0 group-hover:scale-x-100 opacity-75 transition-transform duration-300 ease-out"
                />
              </a>
            </nav>

            <button
              type="button"
              aria-label="Toggle light/dark theme"
              onClick={toggleTheme}
              className="cursor-pointer inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/15 bg-white/75 text-[#141612] hover:scale-105 active:scale-95 transition-all"
            >
              {dark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>

          <button
            type="button"
            aria-label="Toggle light/dark theme"
            onClick={toggleTheme}
            className="md:hidden cursor-pointer inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white/85 text-[#141612] active:scale-95 transition-all"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden cursor-pointer inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white/85 text-[#141612] active:scale-95 transition-all"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Smooth Animated Mobile Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${mobileOpen
          ? "max-h-96 opacity-100 mt-3"
          : "max-h-0 opacity-0 pointer-events-none"
          }`}
      >
        <div className="mx-4 rounded-2xl bg-[#FAF8F5]/95 backdrop-blur-md border border-black/10 shadow-lg p-3 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={`w-full text-left rounded-xl px-4 py-3 text-sm font-medium transition-colors active:scale-[0.99] ${activeSection === item.id
                ? "bg-[#141612] text-white"
                : "text-[#141612]/80 hover:bg-black/5"
                }`}
            >
              {item.label}
            </button>
          ))}
          <a
            href={PERSONAL_INFO.resumePath}
            download="Sneha_Gawande_Resume.pdf"
            onClick={() => setMobileOpen(false)}
            className="w-full text-left rounded-xl px-4 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-500/10 transition-colors"
          >
            Resume
          </a>
        </div>
      </div>
    </header>
  );
}
