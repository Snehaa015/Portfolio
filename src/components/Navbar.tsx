"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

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
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#EFECE6]/85 backdrop-blur-md border-b border-black/10 py-3.5"
          : "bg-transparent py-5 sm:py-6"
      }`}
    >
      <div className="w-full px-6 sm:px-10 lg:px-16 flex items-center justify-between">
        {/* Signature Name */}
        <button
          type="button"
          onClick={() => scrollTo("hero")}
          className="cursor-pointer text-2xl sm:text-3xl font-light text-[#141612]/85 tracking-tight hover:opacity-70 transition-opacity"
          style={{
            fontFamily: "'Segoe Script', 'Brush Script MT', 'Snell Roundhand', cursive",
          }}
        >
          Sneha
        </button>

        {/* Minimal Text Navigation */}
        <nav
          aria-label="Portfolio Sections"
          className="hidden md:flex items-center gap-7 md:mr-10 lg:mr-20"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`cursor-pointer text-sm transition-colors ${
                  isActive
                    ? "font-semibold text-[#141612]"
                    : "font-normal text-[#141612]/65 hover:text-[#141612]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white/80 text-[#141612] active:scale-95 transition-transform"
        >
          {mobileOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden mx-4 mt-3 rounded-2xl bg-[#FAF8F5]/95 backdrop-blur-md border border-black/10 shadow-lg p-3 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={`w-full text-left rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                activeSection === item.id
                  ? "bg-[#141612] text-white"
                  : "text-[#141612]/80 hover:bg-black/5"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
